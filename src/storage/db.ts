import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { AppSettingRecord, SubjectProgressRecord } from '@/types/storage';

/** IndexedDB 数据库名称与版本号（变更表结构时必须递增） */
export const DB_NAME = 'uestc_finals_hub_db';
export const DB_SCHEMA_VERSION = 1;

/** 历史及异常降级时使用的 localStorage 键名 */
export const FALLBACK_PROGRESS_KEY = 'uestc_hub_fallback_progress_v1';
export const FALLBACK_SETTINGS_KEY = 'uestc_hub_fallback_settings_v1';

interface FinalsHubDBSchema extends DBSchema {
  subjectProgress: {
    key: string;
    value: SubjectProgressRecord;
  };
  appSettings: {
    key: string;
    value: AppSettingRecord;
  };
}

/** 供 schema 升级函数复用的表名与最小结构化接口（兼容 idb 实例与测试桩） */
export type HubStoreName = 'subjectProgress' | 'appSettings';

export interface HubSchemaUpgrader {
  objectStoreNames: {
    contains: (name: HubStoreName) => boolean;
  };
  createObjectStore: (
    name: HubStoreName,
    options?: IDBObjectStoreParameters,
  ) => unknown;
}

let dbPromise: Promise<IDBPDatabase<FinalsHubDBSchema> | null> | null = null;
let activeDb: IDBPDatabase<FinalsHubDBSchema> | null = null;
let usingFallbackStorage = false;
let persistentStoragePromise: Promise<boolean> | null = null;

function createEmptyProgress(subjectId: string): SubjectProgressRecord {
  return {
    subjectId,
    masteredIds: [],
    wrongIds: [],
    lastActiveKpId: null,
    updatedAt: 0,
  };
}

function normalizeProgressRecord(
  subjectId: string,
  record: Partial<SubjectProgressRecord>,
): SubjectProgressRecord {
  return {
    subjectId:
      typeof record.subjectId === 'string' && record.subjectId
        ? record.subjectId
        : subjectId,
    masteredIds: Array.isArray(record.masteredIds)
      ? Array.from(
          new Set(
            record.masteredIds.filter((id): id is string => typeof id === 'string'),
          ),
        )
      : [],
    wrongIds: Array.isArray(record.wrongIds)
      ? Array.from(
          new Set(
            record.wrongIds.filter((id): id is string => typeof id === 'string'),
          ),
        )
      : [],
    lastActiveKpId:
      typeof record.lastActiveKpId === 'string' ? record.lastActiveKpId : null,
    updatedAt:
      typeof record.updatedAt === 'number' &&
      Number.isFinite(record.updatedAt) &&
      record.updatedAt >= 0
        ? record.updatedAt
        : 0,
  };
}

function getLocalStorage(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    return window.localStorage;
  } catch {
    return null;
  }
}

function readFallbackRaw(storageKey: string): string | null {
  const storage = getLocalStorage();
  if (!storage) return null;
  try {
    return storage.getItem(storageKey);
  } catch {
    return null;
  }
}

function parseFallbackObject(raw: string): Record<string, unknown> | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

function readFallbackMap<T>(storageKey: string): Record<string, T> {
  const raw = readFallbackRaw(storageKey);
  if (!raw) return {};
  const parsed = parseFallbackObject(raw);
  return parsed ? (parsed as Record<string, T>) : {};
}

function writeFallbackMap<T>(storageKey: string, value: Record<string, T>): void {
  const storage = getLocalStorage();
  if (!storage) return;
  try {
    storage.setItem(storageKey, JSON.stringify(value));
  } catch {
    // 无痕模式或配额已满时静默忽略，避免中断学习操作
  }
}

function removeFallbackKey(storageKey: string): void {
  const storage = getLocalStorage();
  if (!storage) return;
  try {
    storage.removeItem(storageKey);
  } catch {
    // 无痕模式或权限受限时静默忽略
  }
}

/**
 * IndexedDB 阶梯式 Schema 升级函数（幂等）。
 * 未来升级到 v2/v3 时在此按 oldVersion 递增追加迁移分支。
 */
export function upgradeHubDbSchema(
  db: HubSchemaUpgrader,
  oldVersion: number,
): void {
  if (oldVersion < 1) {
    if (!db.objectStoreNames.contains('subjectProgress')) {
      db.createObjectStore('subjectProgress', { keyPath: 'subjectId' });
    }
    if (!db.objectStoreNames.contains('appSettings')) {
      db.createObjectStore('appSettings', { keyPath: 'key' });
    }
  }
  // 未来版本迁移预留：
  // if (oldVersion < 2) { ... }
}

/**
 * 首次健康打开 IndexedDB 时，将历史 localStorage 降级数据一次性迁入主存储并清除降级键。
 *
 * 冲突粒度说明：
 * 当前迁移按科目/设置键的 updatedAt 取较新记录；
 * 未来若扩展云同步或跨端删除，应演进为字段级时间戳、删除墓碑或操作日志。
 */
async function migrateLegacyFallbackToDb(
  db: IDBPDatabase<FinalsHubDBSchema>,
): Promise<void> {
  const rawProgress = readFallbackRaw(FALLBACK_PROGRESS_KEY);
  if (rawProgress !== null) {
    const progressMap = parseFallbackObject(rawProgress);
    if (progressMap) {
      for (const [key, entry] of Object.entries(progressMap)) {
        if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
          continue;
        }
        const normalized = normalizeProgressRecord(
          key,
          entry as Partial<SubjectProgressRecord>,
        );
        const existing = await db.get('subjectProgress', normalized.subjectId);
        if (!existing || normalized.updatedAt > existing.updatedAt) {
          await db.put('subjectProgress', normalized);
        }
      }
      // 全部记录安全落入主存储后再删除降级键，防止中途失败造成数据丢失
      removeFallbackKey(FALLBACK_PROGRESS_KEY);
    }
  }

  const rawSettings = readFallbackRaw(FALLBACK_SETTINGS_KEY);
  if (rawSettings !== null) {
    const settingsMap = parseFallbackObject(rawSettings);
    if (settingsMap) {
      for (const [key, entry] of Object.entries(settingsMap)) {
        if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
          continue;
        }
        const candidate = entry as Partial<AppSettingRecord>;
        const settingKey =
          typeof candidate.key === 'string' && candidate.key
            ? candidate.key
            : key;
        const updatedAt =
          typeof candidate.updatedAt === 'number' &&
          Number.isFinite(candidate.updatedAt) &&
          candidate.updatedAt >= 0
            ? candidate.updatedAt
            : 0;
        const existing = await db.get('appSettings', settingKey);
        if (!existing || updatedAt > existing.updatedAt) {
          await db.put('appSettings', {
            key: settingKey,
            value: candidate.value,
            updatedAt,
          });
        }
      }
      removeFallbackKey(FALLBACK_SETTINGS_KEY);
    }
  }
}

/** 当前会话是否已进入 localStorage 降级存储模式 */
export function isUsingFallbackStorage(): boolean {
  return usingFallbackStorage;
}

/**
 * 按需请求浏览器持久化存储（幂等、每会话最多触发一次、异常静默返回 false、无 UI）。
 */
export function requestPersistentStorage(): Promise<boolean> {
  if (persistentStoragePromise) {
    return persistentStoragePromise;
  }

  persistentStoragePromise = (async () => {
    try {
      const storageManager =
        typeof navigator !== 'undefined' ? navigator.storage : undefined;
      if (!storageManager) return false;

      if (typeof storageManager.persisted === 'function') {
        const alreadyPersisted = await storageManager.persisted();
        if (alreadyPersisted) return true;
      }

      if (typeof storageManager.persist === 'function') {
        return Boolean(await storageManager.persist());
      }

      return false;
    } catch {
      return false;
    }
  })();

  return persistentStoragePromise;
}

/** 获取 IndexedDB 实例；环境不支持、打开失败或迁移异常时返回 null 并切换 localStorage 降级 */
export function getHubDb(): Promise<IDBPDatabase<FinalsHubDBSchema> | null> {
  if (dbPromise) return dbPromise;

  dbPromise = (async () => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      usingFallbackStorage = true;
      return null;
    }

    let opened: IDBPDatabase<FinalsHubDBSchema> | null = null;
    try {
      opened = await openDB<FinalsHubDBSchema>(DB_NAME, DB_SCHEMA_VERSION, {
        upgrade(db, oldVersion) {
          upgradeHubDbSchema(db, oldVersion);
        },
      });
      await migrateLegacyFallbackToDb(opened);
      activeDb = opened;
      usingFallbackStorage = false;
      return opened;
    } catch {
      try {
        opened?.close();
      } catch {
        // 忽略关闭异常
      }
      activeDb = null;
      usingFallbackStorage = true;
      return null;
    }
  })();

  return dbPromise;
}

/** 重置模块级数据库与持久化申请缓存（仅用于自动化测试隔离） */
export function resetHubDbForTests(): void {
  try {
    activeDb?.close();
  } catch {
    // 忽略测试环境关闭异常
  }
  activeDb = null;
  dbPromise = null;
  usingFallbackStorage = false;
  persistentStoragePromise = null;
}

/** 读取指定课程的学习进度（正常路径仅读 IndexedDB 单主存储） */
export async function readSubjectProgress(
  subjectId: string,
): Promise<SubjectProgressRecord> {
  const db = await getHubDb();
  if (db) {
    try {
      const record = await db.get('subjectProgress', subjectId);
      return record ?? createEmptyProgress(subjectId);
    } catch {
      usingFallbackStorage = true;
    }
  }
  const fallbackMap = readFallbackMap<SubjectProgressRecord>(FALLBACK_PROGRESS_KEY);
  return fallbackMap[subjectId] ?? createEmptyProgress(subjectId);
}

/** 读取所有课程的学习进度（正常路径仅读 IndexedDB 单主存储） */
export async function readAllSubjectProgress(): Promise<
  Record<string, SubjectProgressRecord>
> {
  const db = await getHubDb();
  if (db) {
    try {
      const rows = await db.getAll('subjectProgress');
      const result: Record<string, SubjectProgressRecord> = {};
      for (const row of rows) {
        result[row.subjectId] = row;
      }
      return result;
    } catch {
      usingFallbackStorage = true;
    }
  }
  return readFallbackMap<SubjectProgressRecord>(FALLBACK_PROGRESS_KEY);
}

/** 写入指定课程的学习进度（正常路径仅写 IndexedDB 单主存储） */
export async function writeSubjectProgress(
  record: SubjectProgressRecord,
): Promise<void> {
  const normalized: SubjectProgressRecord = {
    subjectId: record.subjectId,
    masteredIds: Array.from(new Set(record.masteredIds)),
    wrongIds: Array.from(new Set(record.wrongIds)),
    lastActiveKpId: record.lastActiveKpId,
    updatedAt: record.updatedAt || Date.now(),
  };

  const db = await getHubDb();
  if (db) {
    try {
      await db.put('subjectProgress', normalized);
      return;
    } catch {
      usingFallbackStorage = true;
    }
  }
  const map = readFallbackMap<SubjectProgressRecord>(FALLBACK_PROGRESS_KEY);
  map[normalized.subjectId] = normalized;
  writeFallbackMap(FALLBACK_PROGRESS_KEY, map);
}

/** 读取单个应用设置项 */
export async function readAppSetting<T = unknown>(
  key: string,
): Promise<T | undefined> {
  const db = await getHubDb();
  if (db) {
    try {
      const record = await db.get('appSettings', key);
      return record?.value as T | undefined;
    } catch {
      usingFallbackStorage = true;
    }
  }
  const map = readFallbackMap<AppSettingRecord>(FALLBACK_SETTINGS_KEY);
  return map[key]?.value as T | undefined;
}

/** 读取全部应用设置项 */
export async function readAllAppSettings(): Promise<Record<string, unknown>> {
  const db = await getHubDb();
  if (db) {
    try {
      const rows = await db.getAll('appSettings');
      const result: Record<string, unknown> = {};
      for (const row of rows) {
        result[row.key] = row.value;
      }
      return result;
    } catch {
      usingFallbackStorage = true;
    }
  }
  const map = readFallbackMap<AppSettingRecord>(FALLBACK_SETTINGS_KEY);
  const result: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(map)) {
    result[k] = v.value;
  }
  return result;
}

/** 写入单个应用设置项 */
export async function writeAppSetting(
  key: string,
  value: unknown,
): Promise<void> {
  const record: AppSettingRecord = {
    key,
    value,
    updatedAt: Date.now(),
  };

  const db = await getHubDb();
  if (db) {
    try {
      await db.put('appSettings', record);
      return;
    } catch {
      usingFallbackStorage = true;
    }
  }
  const map = readFallbackMap<AppSettingRecord>(FALLBACK_SETTINGS_KEY);
  map[key] = record;
  writeFallbackMap(FALLBACK_SETTINGS_KEY, map);
}

/** 清空指定课程（或全部）的学习进度 */
export async function clearSubjectProgress(subjectId?: string): Promise<void> {
  const db = await getHubDb();
  if (db) {
    try {
      if (subjectId) {
        await db.delete('subjectProgress', subjectId);
      } else {
        await db.clear('subjectProgress');
      }
      return;
    } catch {
      usingFallbackStorage = true;
    }
  }
  if (!subjectId) {
    writeFallbackMap(FALLBACK_PROGRESS_KEY, {});
    return;
  }
  const map = readFallbackMap<SubjectProgressRecord>(FALLBACK_PROGRESS_KEY);
  delete map[subjectId];
  writeFallbackMap(FALLBACK_PROGRESS_KEY, map);
}
