import { z } from 'zod';
import type { HubBackupPayload, SubjectProgressRecord } from '@/types/storage';
import {
  clearSubjectProgress,
  DB_SCHEMA_VERSION,
  readAllAppSettings,
  readAllSubjectProgress,
  readSubjectProgress,
  writeAppSetting,
  writeSubjectProgress,
} from '@/storage/db';
import { broadcastProgressSync, mergeProgressRecord } from '@/storage/sync';

const subjectProgressSchema = z.object({
  subjectId: z.string().min(1),
  masteredIds: z.array(z.string()),
  wrongIds: z.array(z.string()),
  lastActiveKpId: z.string().nullable(),
  updatedAt: z.number().nonnegative(),
});

const backupVersionHeaderSchema = z.object({
  schemaVersion: z.number().int().positive(),
});

const backupPayloadSchema = z.object({
  schemaVersion: z.number().int().positive(),
  exportedAt: z.string().min(1),
  app: z.literal('UESTCFinalsHub'),
  scope: z.string().min(1),
  progress: z.record(z.string(), subjectProgressSchema),
  settings: z.record(z.string(), z.unknown()).optional(),
});

/** 导入结果统计 */
export interface ImportBackupResult {
  importedSubjects: string[];
  totalMastered: number;
  totalWrong: number;
  mode: 'merge' | 'replace';
}

/**
 * 校验并将任意原始备份对象迁移至当前 DB_SCHEMA_VERSION。
 *
 * 迁移管线约定：
 * 1. 先检查 schemaVersion，拒绝高于当前应用版本的未知备份（避免静默丢字段）。
 * 2. 若 schemaVersion 低于 DB_SCHEMA_VERSION，按版本号阶梯逐步转换为最新结构。
 * 3. 最后执行当前版本 Zod 强校验，确保满足 HubBackupPayload 契约。
 */
export function migrateBackupPayload(raw: unknown): HubBackupPayload {
  const headerParsed = backupVersionHeaderSchema.safeParse(raw);
  if (
    headerParsed.success &&
    headerParsed.data.schemaVersion > DB_SCHEMA_VERSION
  ) {
    throw new Error(
      `备份版本（v${headerParsed.data.schemaVersion}）高于当前应用版本（v${DB_SCHEMA_VERSION}），请先升级应用`,
    );
  }

  let candidate: unknown = raw;
  if (
    headerParsed.success &&
    headerParsed.data.schemaVersion < DB_SCHEMA_VERSION
  ) {
    let workingVersion = headerParsed.data.schemaVersion;
    if (workingVersion < 1) {
      // 预留：若未来需兼容 v1 之前的历史结构，在此转换并递增 workingVersion
      workingVersion = 1;
    }
    // 未来升级至 v2+ 时按阶梯顺序追加转换：
    // if (workingVersion < 2) { candidate = migrateV1ToV2(candidate); workingVersion = 2; }
    void workingVersion;
  }

  const parsed = backupPayloadSchema.safeParse(candidate);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    throw new Error(
      `备份校验失败：${firstIssue?.path.join('.') || 'root'} - ${firstIssue?.message ?? '格式不符合要求'}`,
    );
  }

  return parsed.data;
}

/**
 * 构建备份对象（可选限定单个课程 ID）
 */
export async function buildBackupPayload(
  subjectId?: string,
): Promise<HubBackupPayload> {
  const progress: Record<string, SubjectProgressRecord> = {};
  if (subjectId) {
    progress[subjectId] = await readSubjectProgress(subjectId);
  } else {
    Object.assign(progress, await readAllSubjectProgress());
  }

  const settings = subjectId ? undefined : await readAllAppSettings();

  return {
    schemaVersion: DB_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    app: 'UESTCFinalsHub',
    scope: subjectId ?? 'all',
    progress,
    ...(settings ? { settings } : {}),
  };
}

/**
 * 导出 JSON 备份字符串（供下载或剪贴板备份）
 */
export async function exportBackup(subjectId?: string): Promise<string> {
  const payload = await buildBackupPayload(subjectId);
  return JSON.stringify(payload, null, 2);
}

/**
 * 导入 JSON 备份（支持 merge 合并与 replace 覆盖两种模式，执行版本迁移与 Zod 强校验）。
 *
 * 冲突粒度说明：merge 模式复用 mergeProgressRecord，按科目 updatedAt 决定 lastActiveKpId，
 * 并对 masteredIds / wrongIds 取集合并集；未来扩展云同步/跨端删除时应演进为字段级时间戳或墓碑。
 */
export async function importBackup(
  jsonText: string,
  mode: 'merge' | 'replace',
): Promise<ImportBackupResult> {
  let raw: unknown;
  try {
    raw = JSON.parse(jsonText);
  } catch {
    throw new Error('备份文件不是有效的 JSON 格式');
  }

  const payload = migrateBackupPayload(raw);

  if (mode === 'replace') {
    // 覆盖模式先校验 scope 与 progress 一致性，避免单科备份夹带其他科目数据导致清理范围错配
    if (payload.scope !== 'all') {
      const mismatched = Object.entries(payload.progress).some(
        ([key, record]) =>
          key !== payload.scope || record.subjectId !== payload.scope,
      );
      if (mismatched) {
        throw new Error(
          '备份校验失败：scope 与 progress 中的科目范围不一致，已中止覆盖导入',
        );
      }
    }
    if (payload.scope === 'all') {
      await clearSubjectProgress();
    } else {
      await clearSubjectProgress(payload.scope);
    }
  }

  const importedSubjects: string[] = [];
  let totalMastered = 0;
  let totalWrong = 0;

  for (const [key, incoming] of Object.entries(payload.progress)) {
    const subjectId = incoming.subjectId || key;
    let nextRecord: SubjectProgressRecord;

    if (mode === 'merge') {
      const existing = await readSubjectProgress(subjectId);
      const merged = mergeProgressRecord(
        { ...incoming, subjectId },
        existing,
      ) as SubjectProgressRecord;
      nextRecord = {
        ...merged,
        updatedAt: Math.max(merged.updatedAt, Date.now()),
      };
    } else {
      nextRecord = {
        subjectId,
        masteredIds: Array.from(new Set(incoming.masteredIds)),
        wrongIds: Array.from(new Set(incoming.wrongIds)),
        lastActiveKpId: incoming.lastActiveKpId,
        updatedAt: incoming.updatedAt || Date.now(),
      };
    }

    await writeSubjectProgress(nextRecord);
    importedSubjects.push(subjectId);
    totalMastered += nextRecord.masteredIds.length;
    totalWrong += nextRecord.wrongIds.length;
  }

  if (payload.settings) {
    for (const [k, v] of Object.entries(payload.settings)) {
      await writeAppSetting(k, v);
    }
  }

  // 通知其他已打开标签页强制刷新内存快照
  broadcastProgressSync({
    type: 'backup-imported',
    scope: payload.scope,
    updatedAt: Date.now(),
  });

  return {
    importedSubjects,
    totalMastered,
    totalWrong,
    mode,
  };
}
