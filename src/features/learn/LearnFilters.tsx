import { Filter, Search, X } from 'lucide-react';
import type {
  KnowledgeLevel,
  KnowledgePoint,
  ModuleItem,
} from '@/types/subject';
import { cn } from '@/lib/cn';
import { KNOWLEDGE_LEVELS } from './helpers';

interface LearnFiltersProps {
  totalKnowledgeCount: number;
  totalDiagramCount: number;
  masteredCount: number;
  wrongCount: number;
  modules: readonly ModuleItem[];
  /** 不含专题筛选的知识点基集（用于计算各专题动态计数） */
  baseFilteredWithoutModule: readonly KnowledgePoint[];
  query: string;
  onQueryChange: (next: string) => void;
  selectedLevels: ReadonlySet<KnowledgeLevel>;
  onToggleLevel: (level: KnowledgeLevel | 'all') => void;
  selectedModules: ReadonlySet<string>;
  onToggleModule: (moduleId: string | 'all') => void;
  onlyUnmastered: boolean;
  onToggleUnmastered: () => void;
}

/**
 * Swiss 建筑感标题条 + 实时 KPI + 精密检索与多维筛选栏
 */
export function LearnFilters({
  totalKnowledgeCount,
  totalDiagramCount,
  masteredCount,
  wrongCount,
  modules,
  baseFilteredWithoutModule,
  query,
  onQueryChange,
  selectedLevels,
  onToggleLevel,
  selectedModules,
  onToggleModule,
  onlyUnmastered,
  onToggleUnmastered,
}: LearnFiltersProps) {
  const hasNonModFilter =
    selectedLevels.size > 0 || onlyUnmastered || query.trim() !== '';
  const allModulesActive = selectedModules.size === 0;
  const allLevelsActive = selectedLevels.size === 0;

  return (
    <div className="space-y-5">
      {/* Swiss 建筑感标题条与实时 KPI */}
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end">
        <div className="max-w-4xl space-y-1.5">
          <h2 className="font-serif-title text-2xl font-bold leading-snug tracking-tight text-ink sm:text-[28px]">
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
            张可交互原理图示，支持关键词检索、WinHex 逐字节拆解与查漏补缺。
          </p>
        </div>

        <div className="flex shrink-0 items-stretch gap-3">
          <div className="min-w-[96px] rounded-lg border border-hairline bg-card px-4 py-2.5 shadow-[var(--shadow-xs)]">
            <div className="mono text-xl font-bold leading-none text-ok tabular-nums">
              {masteredCount}
            </div>
            <div className="mt-1.5 text-xs text-ink-secondary">已掌握考点</div>
          </div>
          <div className="min-w-[96px] rounded-lg border border-hairline bg-card px-4 py-2.5 shadow-[var(--shadow-xs)]">
            <div className="mono text-xl font-bold leading-none text-warn tabular-nums">
              {wrongCount}
            </div>
            <div className="mt-1.5 text-xs text-ink-secondary">待攻克错题</div>
          </div>
        </div>
      </div>

      {/* 搜索、6 级考核标签多选、专题多选与只看未掌握开关 */}
      <div className="space-y-3 rounded-lg border border-hairline bg-card p-4 shadow-[var(--shadow-xs)]">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="搜索考点、字节偏移或关键词，如 30H、Data Run、55AA、SOF0、AHP、拉普拉斯..."
              aria-label="搜索考点关键词"
              className="w-full rounded-md border border-hairline bg-subtle py-2 pl-10 pr-9 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-subject focus:bg-card focus:outline-none"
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
            className="learn-no-scrollbar flex items-center gap-1.5 overflow-x-auto"
            role="group"
            aria-label="考核要求多选筛选"
          >
            <button
              type="button"
              onClick={() => onToggleLevel('all')}
              aria-pressed={allLevelsActive}
              className={cn(
                'cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                allLevelsActive
                  ? 'bg-ink text-canvas'
                  : 'bg-subtle text-ink-secondary hover:bg-strong/40 hover:text-ink',
              )}
            >
              全部要求
            </button>
            {KNOWLEDGE_LEVELS.map((lvl) => {
              const active = selectedLevels.has(lvl);
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onToggleLevel(lvl)}
                  aria-pressed={active}
                  className={cn(
                    'cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
                    active
                      ? 'bg-ink text-canvas'
                      : 'bg-subtle text-ink-secondary hover:bg-strong/40 hover:text-ink',
                  )}
                >
                  {active ? `✓ ${lvl}` : lvl}
                </button>
              );
            })}
          </div>
        </div>

        {/* 专题模块多选 + 只看未掌握 */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2.5">
          <div
            className="learn-no-scrollbar flex items-center gap-1.5 overflow-x-auto"
            role="group"
            aria-label="专题模块多选筛选"
          >
            <button
              type="button"
              onClick={() => onToggleModule('all')}
              aria-pressed={allModulesActive}
              className={cn(
                'cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium tabular-nums transition-colors',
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
                    'cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium tabular-nums transition-colors',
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
              'inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors',
              onlyUnmastered
                ? 'border-warn bg-warn-soft font-semibold text-warn'
                : 'border-hairline bg-subtle font-medium text-ink-secondary hover:border-subject hover:text-subject',
            )}
          >
            <Filter className="h-3.5 w-3.5" aria-hidden="true" />
            <span>只看未掌握</span>
          </button>
        </div>
      </div>
    </div>
  );
}
