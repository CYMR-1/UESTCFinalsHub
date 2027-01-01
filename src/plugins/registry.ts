import type { SubjectPluginBundle, SubjectPluginLoader } from '@/types/plugins';

const pluginLoaders = new Map<string, SubjectPluginLoader>([
  [
    'data-security',
    () =>
      import('../subjects/data-security/plugins/register').then(
        (m) => m.dataSecurityPlugins,
      ),
  ],
  [
    'combinatorics',
    () =>
      import('../subjects/combinatorics/plugins/register').then(
        (m) => m.combinatoricsPlugins,
      ),
  ],
]);
const pluginCache = new Map<string, SubjectPluginBundle>();
const pluginPending = new Map<string, Promise<SubjectPluginBundle | null>>();

/**
 * 注册指定课程的交互实验与内嵌演示插件延迟加载器
 */
export function registerSubjectPlugins(
  subjectId: string,
  loader: SubjectPluginLoader,
): void {
  pluginLoaders.set(subjectId, loader);
  pluginCache.delete(subjectId);
  pluginPending.delete(subjectId);
}

/**
 * 同步读取已缓存的课程插件包（未加载时返回 null）
 */
export function getSubjectPlugins(subjectId: string): SubjectPluginBundle | null {
  return pluginCache.get(subjectId) ?? null;
}

/**
 * 按需异步加载指定课程插件包，带并发去重与结果缓存
 */
export async function loadSubjectPlugins(
  subjectId: string,
): Promise<SubjectPluginBundle | null> {
  const cached = pluginCache.get(subjectId);
  if (cached) return cached;

  const inflight = pluginPending.get(subjectId);
  if (inflight) return inflight;

  const loader = pluginLoaders.get(subjectId);
  if (!loader) return null;

  const task = loader()
    .then((bundle) => {
      pluginCache.set(subjectId, bundle);
      return bundle;
    })
    .finally(() => {
      pluginPending.delete(subjectId);
    });

  pluginPending.set(subjectId, task);
  return task;
}

/**
 * 判断某课程是否已注册插件加载器
 */
export function hasSubjectPlugins(subjectId: string): boolean {
  return pluginLoaders.has(subjectId);
}
