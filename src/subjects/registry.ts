import type { SubjectMeta } from '@/types/subject';
import { DATA_SECURITY_META } from './data-security/meta';
import { NETSEC_ATTACK_META } from './netsec-attack/meta';
import { NETWORK_PROGRAMMING_META } from './network-programming/meta';
import { COMBINATORICS_META } from './combinatorics/meta';
import { XI_THOUGHT_META } from './xi-thought/meta';

/**
 * 全站课程注册清单
 * 直接引用各科目轻量的 `meta.ts` 单源导出（防漂移且不影响内容包动态分包），
 * 新增活跃课程时同步在 `src/subjects/loader.ts` 注册动态加载器。
 */
export const SUBJECT_REGISTRY: readonly SubjectMeta[] = [
  DATA_SECURITY_META,
  NETSEC_ATTACK_META,
  NETWORK_PROGRAMMING_META,
  COMBINATORICS_META,
  XI_THOUGHT_META,
] as const;

/** 按课程 ID 获取元数据 */
export function getSubjectMeta(subjectId: string): SubjectMeta | undefined {
  return SUBJECT_REGISTRY.find((s) => s.id === subjectId);
}

/** 仅获取已上线的活跃课程 */
export function getActiveSubjects(): SubjectMeta[] {
  return SUBJECT_REGISTRY.filter((s) => s.status === 'active');
}
