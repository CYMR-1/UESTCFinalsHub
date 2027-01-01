import type { SubjectProgressRecord } from '@/types/storage';
import {
  FALLBACK_PROGRESS_KEY,
  isUsingFallbackStorage,
} from '@/storage/db';

/** 跨标签页 BroadcastChannel 名称与 storage 降级通知键 */
export const PROGRESS_SYNC_CHANNEL = 'uestc_finals_hub_progress_sync';
export const SYNC_PING_STORAGE_KEY = 'uestc_hub_sync_ping_v1';

/** 可主动广播的多标签页同步事件 */
export type ProgressSyncBroadcastEvent =
  | {
      type: 'subject-updated';
      subjectId: string;
      updatedAt: number;
    }
  | {
      type: 'subject-reset';
      subjectId: string;
      updatedAt: number;
    }
  | {
      type: 'backup-imported';
      scope: 'all' | string;
      updatedAt: number;
    };

/** 订阅端可收到的全部同步事件（含降级存储键直接变更提示） */
export type ProgressSyncEvent =
  | ProgressSyncBroadcastEvent
  | {
      type: 'storage-changed';
      updatedAt: number;
    };

/** 带发送方标识与唯一 nonce 的传输封包 */
export type ProgressSyncEnvelope = ProgressSyncBroadcastEvent & {
  senderId: string;
  nonce: string;
};

const MAX_SEEN_ENVELOPES = 64;

let currentSenderId: string | null = null;
let sharedChannel: BroadcastChannel | null = null;
let nonceCounter = 0;
const seenEnvelopes = new Set<string>();

function createUniqueId(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** 获取当前标签页唯一的同步发送方 ID */
export function getSyncSenderId(): string {
  if (!currentSenderId) {
    currentSenderId = createUniqueId();
  }
  return currentSenderId;
}

function nextNonce(): string {
  nonceCounter += 1;
  return `${Date.now().toString(36)}-${nonceCounter}`;
}

function rememberEnvelope(envelope: ProgressSyncEnvelope): boolean {
  const token = `${envelope.senderId}:${envelope.nonce}`;
  if (seenEnvelopes.has(token)) {
    return false;
  }
  seenEnvelopes.add(token);
  if (seenEnvelopes.size > MAX_SEEN_ENVELOPES) {
    const oldest = seenEnvelopes.values().next().value;
    if (oldest !== undefined) {
      seenEnvelopes.delete(oldest);
    }
  }
  return true;
}

function getBroadcastChannelCtor():
  | (new (name: string) => BroadcastChannel)
  | null {
  // 仅读取 window.BroadcastChannel，避免测试模拟缺失时误落回 Node 全局实现
  if (typeof window !== 'undefined') {
    return typeof window.BroadcastChannel === 'function'
      ? window.BroadcastChannel
      : null;
  }
  return null;
}

function getOrCreateChannel(): BroadcastChannel | null {
  if (sharedChannel) return sharedChannel;
  const Ctor = getBroadcastChannelCtor();
  if (!Ctor) return null;
  try {
    sharedChannel = new Ctor(PROGRESS_SYNC_CHANNEL);
    return sharedChannel;
  } catch {
    return null;
  }
}

function emitStoragePing(envelope: ProgressSyncEnvelope): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(SYNC_PING_STORAGE_KEY, JSON.stringify(envelope));
  } catch {
    // 无痕模式或配额受限时静默忽略
  }
}

function isValidTimestamp(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function parseSyncEnvelope(raw: unknown): ProgressSyncEnvelope | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const obj = raw as Record<string, unknown>;
  if (
    typeof obj.senderId !== 'string' ||
    !obj.senderId ||
    typeof obj.nonce !== 'string' ||
    !obj.nonce ||
    !isValidTimestamp(obj.updatedAt)
  ) {
    return null;
  }

  if (obj.type === 'subject-updated' || obj.type === 'subject-reset') {
    if (typeof obj.subjectId !== 'string' || !obj.subjectId) {
      return null;
    }
    return {
      type: obj.type,
      subjectId: obj.subjectId,
      updatedAt: obj.updatedAt,
      senderId: obj.senderId,
      nonce: obj.nonce,
    };
  }

  if (obj.type === 'backup-imported') {
    if (typeof obj.scope !== 'string' || !obj.scope) {
      return null;
    }
    return {
      type: obj.type,
      scope: obj.scope,
      updatedAt: obj.updatedAt,
      senderId: obj.senderId,
      nonce: obj.nonce,
    };
  }

  return null;
}

/**
 * 合并两份同科目学习进度记录（纯函数，不修改入参）。
 *
 * 冲突粒度说明：
 * 当前按科目 updatedAt 决定 lastActiveKpId 归属（同时间戳时优先 local），
 * 并对 masteredIds / wrongIds 取集合并集，避免并发写入丢失已掌握考点或错题。
 * 未来若扩展云同步或跨端删除（如取消掌握、移出错题），应演进为字段级时间戳、删除墓碑或操作日志。
 */
export function mergeProgressRecord(
  local: SubjectProgressRecord | undefined,
  remote: SubjectProgressRecord | undefined,
): SubjectProgressRecord | undefined {
  if (!local && !remote) return undefined;
  if (!local) {
    return {
      ...remote!,
      masteredIds: Array.from(new Set(remote!.masteredIds)),
      wrongIds: Array.from(new Set(remote!.wrongIds)),
    };
  }
  if (!remote) {
    return {
      ...local,
      masteredIds: Array.from(new Set(local.masteredIds)),
      wrongIds: Array.from(new Set(local.wrongIds)),
    };
  }

  const isLocalNewer = local.updatedAt >= remote.updatedAt;
  return {
    subjectId: local.subjectId || remote.subjectId,
    masteredIds: Array.from(
      new Set([...remote.masteredIds, ...local.masteredIds]),
    ),
    wrongIds: Array.from(new Set([...remote.wrongIds, ...local.wrongIds])),
    lastActiveKpId: isLocalNewer
      ? (local.lastActiveKpId ?? remote.lastActiveKpId)
      : (remote.lastActiveKpId ?? local.lastActiveKpId),
    updatedAt: Math.max(local.updatedAt, remote.updatedAt),
  };
}

/**
 * 向其他已打开标签页广播进度变更事件。
 * 优先走 BroadcastChannel；不可用、抛错或处于 localStorage 降级模式时同步写轻量 storage ping。
 */
export function broadcastProgressSync(event: ProgressSyncBroadcastEvent): void {
  const envelope: ProgressSyncEnvelope = {
    ...event,
    senderId: getSyncSenderId(),
    nonce: nextNonce(),
  };

  const fallbackMode = isUsingFallbackStorage();
  const channel = getOrCreateChannel();

  if (channel) {
    try {
      channel.postMessage(envelope);
      if (!fallbackMode) {
        return;
      }
    } catch {
      // BroadcastChannel 不可写时降级到 storage ping
    }
  }

  emitStoragePing(envelope);
}

/**
 * 订阅其他标签页的进度同步事件（严格忽略当前标签页自身 senderId 回声）。
 * 返回取消订阅函数。
 */
export function subscribeProgressSync(
  listener: (event: ProgressSyncEvent) => void,
): () => void {
  const selfId = getSyncSenderId();

  const dispatchEnvelope = (raw: unknown) => {
    const envelope = parseSyncEnvelope(raw);
    if (!envelope) return;
    if (envelope.senderId === selfId) return;
    if (!rememberEnvelope(envelope)) return;

    if (envelope.type === 'backup-imported') {
      listener({
        type: 'backup-imported',
        scope: envelope.scope,
        updatedAt: envelope.updatedAt,
      });
      return;
    }

    listener({
      type: envelope.type,
      subjectId: envelope.subjectId,
      updatedAt: envelope.updatedAt,
    });
  };

  const channel = getOrCreateChannel();
  const handleChannelMessage = (event: MessageEvent<unknown>) => {
    dispatchEnvelope(event.data);
  };

  if (channel && typeof channel.addEventListener === 'function') {
    channel.addEventListener('message', handleChannelMessage);
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === SYNC_PING_STORAGE_KEY && event.newValue) {
      try {
        dispatchEnvelope(JSON.parse(event.newValue));
      } catch {
        // 忽略损坏的通知载荷
      }
      return;
    }
    if (event.key === FALLBACK_PROGRESS_KEY) {
      listener({
        type: 'storage-changed',
        updatedAt: Date.now(),
      });
    }
  };

  const hasWindowEvents =
    typeof window !== 'undefined' &&
    typeof window.addEventListener === 'function' &&
    typeof window.removeEventListener === 'function';

  if (hasWindowEvents) {
    window.addEventListener('storage', handleStorage);
  }

  return () => {
    if (channel && typeof channel.removeEventListener === 'function') {
      channel.removeEventListener('message', handleChannelMessage);
    }
    if (hasWindowEvents) {
      window.removeEventListener('storage', handleStorage);
    }
  };
}

/** 重置多标签页同步模块缓存（仅用于自动化测试隔离） */
export function resetSyncStateForTests(): void {
  try {
    sharedChannel?.close();
  } catch {
    // 忽略测试环境关闭异常
  }
  sharedChannel = null;
  currentSenderId = null;
  nonceCounter = 0;
  seenEnvelopes.clear();
}
