import { motion, useReducedMotion } from 'motion/react';
import { FileText, Filter, Layers, Search, X } from 'lucide-react';
import type {
  KnowledgeLevel,
  KnowledgePoint,
  ModuleItem,
} from '@/types/subject';
import { SPRING_SNAPPY } from '@/lib/motion';
import { handleTabListKeyDown } from '@/lib/tabKeyboard';
import { cn } from '@/lib/cn';
import { KNOWLEDGE_LEVELS } from './helpers';

const SUMMARY_MODE_KEYS = ['kp', 'chapter'] as const;

/** 知识精讲视图总结模式：按知识点逐页精讲 | 按章节总览精要 */
export type LearnSummaryMode = 'kp' | 'chapter';

interface LearnFiltersProps {
  subjectId: string;
  hasHexAnnotations: boolean;
  summaryMode: LearnSummaryMode;
  onSummaryModeChange: (mode: LearnSummaryMode) => void;
  totalKnowledgeCount: number;
  totalDiagramCount: number;
  masteredCount: number;
  wrongCount: number;
  modules: readonly ModuleItem[];
  /** 不含专题筛选的知识点基集（用于计算各专题动态计数） */
  baseFilteredWithoutModule: readonly KnowledgePoint[];
  /** 当前科目各考核要求的全量真实考点计数（用于隐藏 0 考点项并展示数字计数） */
  levelCounts: ReadonlyMap<KnowledgeLevel, number>;
  query: string;
  onQueryChange: (next: string) => void;
  selectedLevels: ReadonlySet<KnowledgeLevel>;
  onToggleLevel: (level: KnowledgeLevel | 'all') => void;
  selectedModules: ReadonlySet<string>;
  onToggleModule: (moduleId: string | 'all') => void;
  onlyUnmastered: boolean;
  onToggleUnmastered: () => void;
}

/** 按科目定制检索框提示词，避免非数据安全科目出现串科关键词 */
const SUBJECT_SEARCH_PLACEHOLDERS: Record<string, string> = {
  'data-security':
    '搜索考点、字节偏移或关键词，如 30H、Data Run、55AA、SOF0、AHP、拉普拉斯...',
  'netsec-attack':
    '搜索考点或攻防关键词，如 SYN Flood、缓冲区溢出、SQL注入、XSS、ARP、Nmap...',
  'network-programming':
    '搜索考点或 API 关键词，如 socket、epoll、select、三次握手、TIME_WAIT、并发服务器...',
  'xi-thought':
    '搜索考点或理论关键词，如 十个明确、中国式现代化、新质生产力、高质量发展、两个结合...',
};

/**
 * Swiss 建筑感标题条 + 实时 KPI + 精密检索与多维筛选栏
 */
export function LearnFilters({
  subjectId,
  hasHexAnnotations,
  summaryMode,
  onSummaryModeChange,
  totalKnowledgeCount,
  totalDiagramCount,
  masteredCount,
  wrongCount,
  modules,
  baseFilteredWithoutModule,
  levelCounts,
  query,
  onQueryChange,
  selectedLevels,
  onToggleLevel,
  selectedModules,
  onToggleModule,
  onlyUnmastered,
  onToggleUnmastered,
}: LearnFiltersProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const hasNonModFilter =
    selectedLevels.size > 0 || onlyUnmastered || query.trim() !== '';
  const allModulesActive = selectedModules.size === 0;
  const allLevelsActive = selectedLevels.size === 0;
  // 动态过滤：仅保留当前科目实际存在（考点数量 > 0）的考核要求
  const availableLevels = KNOWLEDGE_LEVELS.filter(
    (lvl) => (levelCounts.get(lvl) ?? 0) > 0,
  );
  const searchPlaceholder =
    SUBJECT_SEARCH_PLACEHOLDERS[subjectId] ??
    '搜索考点标题、核心概念、公式或易错关键词...';

  return (
    <div className="space-y-6">
      {/* Swiss 建筑感标题条与无框大字指标条 */}
      <div className="flex flex-col justify-between gap-5 border-b border-hairline pb-6 sm:flex-row sm:items-end">
        <div className="max-w-4xl space-y-2">
          <h2 className="font-serif-title text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[32px]">
            课程知识体系与考纲详解
          </h2>
          <p className="text-sm leading-relaxed text-ink-secondary">
            按专题系统整理全部{' '}
            <span className="mono font-semibold text-ink tabular-nums">
              {totalKnowledgeCount}
            </span>{' '}
            页考点，覆盖{' '}
            <span className="mono font-semibold text-ink tabular-nums">
              {modules.length}
            </span>{' '}
            个专题模块与{' '}
            <span className="mono font-semibold text-ink tabular-nums">
              {totalDiagramCount}
            </span>{' '}
            张可交互原理图示，支持关键词检索、
            {hasHexAnnotations ? 'WinHex 逐字节拆解' : '结构对照表'}
            与查漏补缺。
          </p>
        </div>

        {/* 无框大字指标条（细竖线分隔，去除白卡边框与阴影） */}
        <div className="flex shrink-0 items-center gap-6 sm:gap-7">
          <div className="space-y-1">
            <div className="mono text-[28px] font-bold leading-none text-ok tabular-nums sm:text-[32px]">
              {masteredCount}
            </div>
            <div className="text-[11.5px] font-medium text-ink-muted">
              已掌握考点
            </div>
          </div>
          <span
            aria-hidden="true"
            className="h-9 w-px bg-hairline"
          />
          <div className="space-y-1">
            <div className="mono text-[28px] font-bold leading-none text-warn tabular-nums sm:text-[32px]">
              {wrongCount}
            </div>
            <div className="text-[11.5px] font-medium text-ink-muted">
              待攻克错题
            </div>
          </div>
        </div>
      </div>

      {/* 开放式细横线分隔工具带（无重边框白卡外壳） */}
      <div className="space-y-4 border-b border-hairline pb-6">
        {/* 总结视图分段切换器（按知识点总结 | 按章节总结） */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="知识总结视图模式"
            className="inline-flex rounded-lg border border-hairline bg-subtle p-1"
          >
            {(
              [
                { key: 'kp', label: '按知识点总结', icon: FileText },
                { key: 'chapter', label: '按章节总结', icon: Layers },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = summaryMode === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  data-tab-key={tab.key}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(e, {
                      keys: SUMMARY_MODE_KEYS,
                      current: tab.key,
                      onSelect: onSummaryModeChange,
                    })
                  }
                  onClick={() => onSummaryModeChange(tab.key)}
                  className={cn(
                    'relative isolate inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors',
                    active
                      ? 'text-[var(--subject-on-accent)]'
                      : 'text-ink-secondary hover:text-ink',
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId={`learn-summary-mode-${subjectId}`}
                      transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
                      className="pointer-events-none absolute inset-0 z-0 rounded-md bg-subject shadow-[var(--shadow-xs)]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-ink-muted">
            {summaryMode === 'kp'
              ? '逐页聚焦单考点深度精讲、图示与交互演练'
              : '按章节通览全章考纲主线、连贯讲义流、对照表与原理图解'}
          </p>
        </div>

        {/* 检索框 + 动态考核要求多选（仅展示当前科目存在项并附带数量） */}
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative min-w-0 flex-1 xl:max-w-xl">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label="搜索考点关键词"
              className="w-full rounded-lg border border-hairline bg-subtle py-2 pl-10 pr-9 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-subject focus:bg-card focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label="清除搜索关键词"
                className="absolute right-2.5 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-ink-muted transition-colors hover:bg-card hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="考核要求多选筛选"
          >
            <button
              type="button"
              onClick={() => onToggleLevel('all')}
              aria-pressed={allLevelsActive}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
                allLevelsActive
                  ? 'bg-ink text-canvas'
                  : 'bg-subtle text-ink-secondary hover:bg-strong/40 hover:text-ink',
              )}
            >
              <span>全部要求</span>
            </button>
            {availableLevels.map((lvl) => {
              const active = selectedLevels.has(lvl);
              const count = levelCounts.get(lvl) ?? 0;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onToggleLevel(lvl)}
                  aria-pressed={active}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
                    active
                      ? 'bg-ink text-canvas'
                      : 'bg-subtle text-ink-secondary hover:bg-strong/40 hover:text-ink',
                  )}
                >
                  <span>{active ? `✓ ${lvl}` : lvl}</span>
                  <span
                    className={cn(
                      'mono text-[10.5px] tabular-nums',
                      active ? 'opacity-75' : 'text-ink-muted',
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 专题模块多选（flex-wrap 完整多行显示）+ 右侧独立「只看未掌握」开关 */}
        <div className="flex flex-col gap-2.5 border-t border-hairline/70 pt-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div
            className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5"
            role="group"
            aria-label="专题模块多选筛选"
          >
            <button
              type="button"
              onClick={() => onToggleModule('all')}
              aria-pressed={allModulesActive}
              className={cn(
                'cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-[11.5px] font-medium leading-snug tabular-nums transition-colors',
                allModulesActive
                  ? 'bg-subject text-[var(--subject-on-accent)]'
                  : 'bg-subtle text-ink-secondary hover:bg-strong/40 hover:text-ink',
              )}
            >
              全部专题 ({baseFilteredWithoutModule.length})
            </button>
            {modules.map((mod) => {
              const count = baseFilteredWithoutModule.filter(
                (kp) => kp.module === mod.id,
              ).length;
              const active = selectedModules.has(mod.id);
              if (hasNonModFilter && count === 0 && !active) return null;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onToggleModule(mod.id)}
                  aria-pressed={active}
                  className={cn(
                    'cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-[11.5px] font-medium leading-snug tabular-nums transition-colors',
                    active
                      ? 'bg-subject text-[var(--subject-on-accent)]'
                      : 'bg-subtle text-ink-secondary hover:bg-strong/40 hover:text-ink',
                  )}
                >
                  {active ? `✓ ${mod.short} (${count})` : `${mod.short} (${count})`}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleUnmastered}
            aria-pressed={onlyUnmastered}
            className={cn(
              'inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start whitespace-nowrap rounded-md border px-2.5 py-1 text-[11.5px] leading-snug transition-colors',
              onlyUnmastered
                ? 'border-warn bg-warn-soft font-semibold text-warn'
                : 'border-hairline bg-transparent font-medium text-ink-secondary hover:border-subject hover:text-subject',
            )}
          >
            <Filter className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>只看未掌握</span>
          </button>
        </div>
      </div>
    </div>
  );
}
