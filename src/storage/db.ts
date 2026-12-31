import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { AppSettingRecord, SubjectProgressRecord } from '@/types/storage';

/** IndexedDB 数据库名称与版本号（变更表结构时必须递增） */
export const DB_NAME = 'uestc_finals_hub_db';
export const DB_SCHEMA_VERSION = 1;

const FALLBACK_PROGRESS_KEY = 'uestc_hub_fallback_progress_v1';
const FALLBACK_SETTINGS_KEY = 'uestc_hub_fallback_settings_v1';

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

let dbPromise: Promise<IDBPDatabase<FinalsHubDBSchema> | null> | null = null;

function createEmptyProgress(subjectId: string): SubjectProgressRecord {
  return {
    subjectId,
    masteredIds: [],
    wrongIds: [],
    lastActiveKpId: null,
    updatedAt: 0,
  };
}

function readFallbackMap<T>(storageKey: string): Record<string, T> {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, T>) : {};
  } catch {
    return {};
  }
}

function writeFallbackMap<T>(storageKey: string, value: Record<string, T>): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(value));
  } catch {
    // 无痕模式或配额已满时静默忽略，避免中断学习操作
  }
}

/** 获取 IndexedDB 实例；环境不支持或打开失败时返回 null 并走 localStorage 降级 */
export function getHubDb(): Promise<IDBPDatabase<FinalsHubDBSchema> | null> {
  if (dbPromise) return dbPromise;

  dbPromise = (async () => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      return null;
    }
    try {
      return await openDB<FinalsHubDBSchema>(DB_NAME, DB_SCHEMA_VERSION, {
        upgrade(db) {
          if (!db.objectStoreNames.contains('subjectProgress')) {
            db.createObjectStore('subjectProgress', { keyPath: 'subjectId' });
          }
          if (!db.objectStoreNames.contains('appSettings')) {
            db.createObjectStore('appSettings', { keyPath: 'key' });
          }
        },
      });
    } catch {
      return null;
    }
  })();

  return dbPromise;
}

/** 读取指定课程的学习进度 */
export async function readSubjectProgress(
  subjectId: string,
): Promise<SubjectProgressRecord> {
  const db = await getHubDb();
  if (db) {
    try {
      const record = await db.get('subjectProgress', subjectId);
      return record ?? createEmptyProgress(subjectId);
    } catch {
      // 回退到 localStorage
    }
  }
  const map = readFallbackMap<SubjectProgressRecord>(FALLBACK_PROGRESS_KEY);
  return map[subjectId] ?? createEmptyProgress(subjectId);
}

/** 读取所有课程的学习进度 */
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
      // 回退到 localStorage
    }
  }
  return readFallbackMap<SubjectProgressRecord>(FALLBACK_PROGRESS_KEY);
}

/** 写入指定课程的学习进度 */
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
      // 回退到 localStorage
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
      // 回退到 localStorage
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
      // 回退到 localStorage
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
      // 回退到 localStorage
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
      // 回退到 localStorage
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
