import type { SubjectContentBundle } from '@/types/subject';
import { getSubjectMeta } from '@/subjects/registry';

/** 课程内容包动态加载器签名 */
export type SubjectBundleLoader = () => Promise<SubjectContentBundle>;

/**
 * 动态加载映射表
 * 各课程均通过动态 import() 按需分包加载，禁止在入口处静态全量打包所有课程内容。
 */
const subjectLoaders = new Map<string, SubjectBundleLoader>([
  [
    'data-security',
    () => import('./data-security/index').then((m) => m.dataSecurityBundle),
  ],
  [
    'netsec-attack',
    () => import('./netsec-attack/index').then((m) => m.netsecAttackBundle),
  ],
  [
    'network-programming',
    () =>
      import('./network-programming/index').then(
        (m) => m.networkProgrammingBundle,
      ),
  ],
  [
    'combinatorics',
    () => import('./combinatorics/index').then((m) => m.combinatoricsBundle),
  ],
  [
    'xi-thought',
    () => import('./xi-thought/index').then((m) => m.xiThoughtBundle),
  ],
]);
const bundleCache = new Map<string, SubjectContentBundle>();
const inflightLoads = new Map<string, Promise<SubjectContentBundle | null>>();

/** 注册课程内容动态加载器 */
export function registerSubjectLoader(
  subjectId: string,
  loader: SubjectBundleLoader,
): void {
  subjectLoaders.set(subjectId, loader);
  bundleCache.delete(subjectId);
  inflightLoads.delete(subjectId);
}

/** 判断课程内容加载器是否已注册 */
export function hasSubjectLoader(subjectId: string): boolean {
  return subjectLoaders.has(subjectId);
}

/** 同步读取已缓存的课程内容包 */
export function getCachedSubjectBundle(
  subjectId: string,
): SubjectContentBundle | null {
  return bundleCache.get(subjectId) ?? null;
}

/**
 * 动态按需加载课程内容包（带内存缓存与并发去重；未上线或未注册课程返回 null）
 */
export async function loadSubjectBundle(
  subjectId: string,
): Promise<SubjectContentBundle | null> {
  const meta = getSubjectMeta(subjectId);
  if (!meta || meta.status !== 'active') {
    return null;
  }

  const cached = bundleCache.get(subjectId);
  if (cached) return cached;

  const inflight = inflightLoads.get(subjectId);
  if (inflight) return inflight;

  const loader = subjectLoaders.get(subjectId);
  if (!loader) {
    return null;
  }

  const task = loader()
    .then((bundle) => {
      bundleCache.set(subjectId, bundle);
      return bundle;
    })
    .finally(() => {
      inflightLoads.delete(subjectId);
    });

  inflightLoads.set(subjectId, task);
  return task;
}

/** 清理缓存（供测试或热重载使用） */
export function clearSubjectBundleCache(subjectId?: string): void {
  if (subjectId) {
    bundleCache.delete(subjectId);
    inflightLoads.delete(subjectId);
  } else {
    bundleCache.clear();
    inflightLoads.clear();
  }
}
