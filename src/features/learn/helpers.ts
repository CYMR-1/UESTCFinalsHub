import type {
  KnowledgeLevel,
  KnowledgePoint,
  ModuleItem,
  SubjectContentBundle,
} from '@/types/subject';

/** LearnTab 对外 Props 契约（与 shell-ui workbenchTabs.ts 严格对齐） */
export interface LearnTabProps {
  subjectId: string;
  bundle: SubjectContentBundle;
  targetKpId?: string | null;
  onConsumeTargetKp?: () => void;
  onStartModulePractice: (moduleId: string) => void;
}

/** 6 级考核要求固定展示顺序（与基线一致） */
export const KNOWLEDGE_LEVELS: readonly KnowledgeLevel[] = [
  '熟记',
  '计算',
  '分析',
  '应用',
  '辨析',
  '理解',
] as const;

/** 考核等级标签语义样式（亮暗双模式自适应，无硬编码 hex） */
export function getLevelBadgeClass(level: KnowledgeLevel): string {
  switch (level) {
    case '熟记':
      return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70';
    case '计算':
      return 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70';
    case '分析':
      return 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70';
    case '应用':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70';
    case '辨析':
      return 'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/70';
    case '理解':
    default:
      return 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700';
  }
}

/** 按模块 ID 获取专题定义（找不到时兜底首项） */
export function getModuleById(
  modules: readonly ModuleItem[],
  id: string,
): ModuleItem | undefined {
  return modules.find((m) => m.id === id) ?? modules[0];
}

/** 构建知识点全文检索文本索引 */
export function buildKpSearchIndex(
  bundle: SubjectContentBundle,
): Map<string, string> {
  const index = new Map<string, string>();
  for (const kp of bundle.knowledgePoints) {
    const detailObj = bundle.detailedLectures[kp.id];
    const secText = (detailObj?.sections ?? [])
      .map(([title, body]) => `${title} ${body}`)
      .join(' ');
    const examQaText = (detailObj?.examItems ?? [])
      .map((item) => `${item.label} ${item.source ?? ''} ${item.stem} ${item.answer}`)
      .join(' ');
    const tblText = (bundle.lectureTables[kp.id] ?? [])
      .map((t) => `${t.title} ${t.rows.flat().join(' ')}`)
      .join(' ');
    const detailsText = (kp.details ?? []).join(' ');
    const hay = `${kp.title} ${kp.summary} ${kp.examTip} ${kp.formula ?? ''} ${detailsText} ${secText} ${examQaText} ${detailObj?.example ?? ''} ${tblText}`.toLowerCase();
    index.set(kp.id, hay);
  }
  return index;
}

export interface LearnFilterCriteria {
  query: string;
  levels: ReadonlySet<KnowledgeLevel>;
  modules: ReadonlySet<string>;
  onlyUnmastered: boolean;
}

/** 不含专题模块筛选的基集（用于动态计算各专题匹配数量） */
export function filterKnowledgeWithoutModule(
  knowledgePoints: readonly KnowledgePoint[],
  searchIndex: ReadonlyMap<string, string>,
  masteredSet: ReadonlySet<string>,
  criteria: Omit<LearnFilterCriteria, 'modules'>,
): KnowledgePoint[] {
  const q = criteria.query.trim().toLowerCase();
  return knowledgePoints.filter((kp) => {
    if (criteria.levels.size > 0 && !criteria.levels.has(kp.level)) return false;
    if (criteria.onlyUnmastered && masteredSet.has(kp.id)) return false;
    if (q) {
      const hay = searchIndex.get(kp.id) ?? `${kp.title} ${kp.summary}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  });
}

/** 全量筛选后的知识点列表 */
export function filterKnowledgePoints(
  knowledgePoints: readonly KnowledgePoint[],
  searchIndex: ReadonlyMap<string, string>,
  masteredSet: ReadonlySet<string>,
  criteria: LearnFilterCriteria,
): KnowledgePoint[] {
  const base = filterKnowledgeWithoutModule(
    knowledgePoints,
    searchIndex,
    masteredSet,
    criteria,
  );
  if (criteria.modules.size === 0) return base;
  return base.filter((kp) => criteria.modules.has(kp.module));
}

/** kp29 JPEG 图示节点点击 → WinHex 变体联动映射表 */
export const KP29_JPEG_SEGMENT_MAP: readonly [string, string][] = [
  ['FF D8', 'soi_app0'],
  ['FF E0', 'soi_app0'],
  ['FF DB', 'dqt'],
  ['FF C0', 'sof0'],
  ['FF C4', 'dht'],
  ['FF DA', 'sos'],
  ['熵编码', 'ecs_eoi'],
  ['FF D9', 'ecs_eoi'],
] as const;

/** 判断键盘事件目标是否为可编辑输入元素 */
export function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  return target.isContentEditable;
}
