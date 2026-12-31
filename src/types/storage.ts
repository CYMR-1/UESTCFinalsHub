/**
 * 持久化存储与备份数据结构契约
 */

/** 主题偏好设置 */
export type ThemePreference = 'light' | 'dark' | 'system';

/** 解析后的实际生效主题 */
export type ResolvedTheme = 'light' | 'dark';

/** 单门课程的学习进度记录（按 subjectId 隔离） */
export interface SubjectProgressRecord {
  subjectId: string;
  masteredIds: string[];
  wrongIds: string[];
  lastActiveKpId: string | null;
  updatedAt: number;
}

/** 应用级设置键值对 */
export interface AppSettingRecord {
  key: string;
  value: unknown;
  updatedAt: number;
}

/** 备份导出包结构 */
export interface HubBackupPayload {
  schemaVersion: number;
  exportedAt: string;
  app: 'UESTCFinalsHub';
  scope: 'all' | string;
  progress: Record<string, SubjectProgressRecord>;
  settings?: Record<string, unknown>;
}
