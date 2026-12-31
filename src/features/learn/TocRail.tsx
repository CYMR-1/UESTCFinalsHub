import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown, ListTree } from 'lucide-react';
import type { KnowledgePoint, ModuleItem } from '@/types/subject';
import { EASE_ENTER, SPRING_SNAPPY } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { RichText } from './RichText';

interface TocRailProps {
  subjectId: string;
  modules: readonly ModuleItem[];
  allKnowledgePoints: readonly KnowledgePoint[];
  filteredKnowledgePoints: readonly KnowledgePoint[];
  masteredSet: ReadonlySet<string>;
  activeKpId: string | null;
  isFiltered: boolean;
  onSelectKp: (kpId: string) => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}

interface TocListContentProps {
  layoutPrefix: string;
  modules: readonly ModuleItem[];
  allIndexMap: ReadonlyMap<string, number>;
  filteredKnowledgePoints: readonly KnowledgePoint[];
  masteredSet: ReadonlySet<string>;
  activeKpId: string | null;
  onSelectKp: (kpId: string) => void;
}

function TocListContent({
  layoutPrefix,
  modules,
  allIndexMap,
  filteredKnowledgePoints,
  masteredSet,
  activeKpId,
  onSelectKp,
}: TocListContentProps) {
  const shouldReduceMotion = useReducedMotion();

  if (filteredKnowledgePoints.length === 0) {
    return (
      <div className="px-3 py-6 text-center text-xs text-ink-muted">
        当前筛选条件下无匹配考点
      </div>
    );
  }

  return (
    <>
      {modules.map((mod) => {
        const pts = filteredKnowledgePoints.filter((kp) => kp.module === mod.id);
        if (pts.length === 0) return null;
        const modDone = pts.filter((kp) => masteredSet.has(kp.id)).length;
        const allDone = modDone === pts.length;

        return (
          <div key={mod.id} className="space-y-1">
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-hairline bg-card px-2 pb-1.5 pt-2.5 text-[11px] font-bold text-ink-secondary">
              <span className="truncate">{mod.short}</span>
              <span
                className={cn(
                  'mono shrink-0 text-[10.5px] font-semibold tabular-nums',
                  allDone ? 'text-ok' : 'text-ink-muted',
                )}
              >
                {modDone}/{pts.length}
              </span>
            </div>

            <div className="space-y-0.5 pt-0.5">
              {pts.map((kp) => {
                const idxNum = (allIndexMap.get(kp.id) ?? 0) + 1;
                const mastered = masteredSet.has(kp.id);
                const isActive = kp.id === activeKpId;

                return (
                  <button
                    key={kp.id}
                    type="button"
                    onClick={() => onSelectKp(kp.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative isolate z-0 flex w-full cursor-pointer items-start gap-2 rounded-r-md px-2.5 py-1.5 text-left text-xs transition-colors',
                      isActive
                        ? 'font-semibold text-subject'
                        : 'text-ink-secondary hover:bg-subtle hover:text-ink',
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId={layoutPrefix}
                        transition={
                          shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                        }
                        className="absolute inset-0 z-0 rounded-r-md border-l-2 border-l-subject bg-subject-soft/85"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="absolute inset-y-0 left-0 z-0 w-0.5 bg-transparent"
                        aria-hidden="true"
                      />
                    )}

                    <span
                      className={cn(
                        'mono relative z-[1] mt-0.5 shrink-0 text-[10.5px] tabular-nums',
                        mastered ? 'font-bold text-ok' : 'text-ink-muted',
                      )}
                    >
                      {String(idxNum).padStart(2, '0')}
                    </span>
                    <span className="relative z-[1] line-clamp-1 flex-1">
                      <RichText
                        content={kp.title}
                        mode="inline"
                        className="learn-inherit-math"
                      />
                    </span>
                    {mastered ? (
                      <Check
                        className="relative z-[1] mt-0.5 h-3 w-3 shrink-0 text-ok"
                        aria-label="已掌握"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </>
  );
}

/**
 * 桌面端 Sticky 章节目录索引栏（含 layoutId 弹簧滑动指示条）
 */
export function DesktopTocRail({
  subjectId,
  modules,
  allKnowledgePoints,
  filteredKnowledgePoints,
  masteredSet,
  activeKpId,
  isFiltered,
  onSelectKp,
}: Omit<TocRailProps, 'mobileOpen' | 'onMobileOpenChange'>) {
  const allIndexMap = new Map<string, number>();
  allKnowledgePoints.forEach((kp, i) => allIndexMap.set(kp.id, i));

  const filteredDone = filteredKnowledgePoints.filter((kp) =>
    masteredSet.has(kp.id),
  ).length;
  const totalDone = allKnowledgePoints.filter((kp) =>
    masteredSet.has(kp.id),
  ).length;
  const badgeText = isFiltered
    ? `${filteredDone}/${filteredKnowledgePoints.length}`
    : `${totalDone}/${allKnowledgePoints.length}`;

  return (
    <aside
      className="sticky top-20 hidden overflow-hidden rounded-lg border border-hairline bg-card shadow-[var(--shadow-xs)] lg:block"
      aria-label="考点目录索引"
    >
      <div className="flex items-center justify-between border-b border-hairline bg-subtle px-4 py-3">
        <span className="flex items-center gap-1.5 text-xs font-bold text-ink">
          <ListTree className="h-3.5 w-3.5 text-subject" aria-hidden="true" />
          <span>考点目录</span>
        </span>
        <span className="mono text-[11px] font-semibold text-ink-secondary tabular-nums">
          {badgeText}
        </span>
      </div>
      <div className="max-h-[calc(100vh-10rem)] space-y-2 overflow-y-auto px-2.5 pb-2.5 pt-0">
        <TocListContent
          layoutPrefix={`learn-toc-desktop-${subjectId}`}
          modules={modules}
          allIndexMap={allIndexMap}
          filteredKnowledgePoints={filteredKnowledgePoints}
          masteredSet={masteredSet}
          activeKpId={activeKpId}
          onSelectKp={onSelectKp}
        />
      </div>
    </aside>
  );
}

/**
 * 移动端可折叠抽屉考点目录
 */
export function MobileTocDrawer({
  subjectId,
  modules,
  allKnowledgePoints,
  filteredKnowledgePoints,
  masteredSet,
  activeKpId,
  isFiltered,
  onSelectKp,
  mobileOpen,
  onMobileOpenChange,
}: TocRailProps) {
  const shouldReduceMotion = useReducedMotion();
  const allIndexMap = new Map<string, number>();
  allKnowledgePoints.forEach((kp, i) => allIndexMap.set(kp.id, i));

  const filteredDone = filteredKnowledgePoints.filter((kp) =>
    masteredSet.has(kp.id),
  ).length;
  const badgeText = isFiltered
    ? `${filteredDone}/${filteredKnowledgePoints.length}`
    : `${masteredSet.size}/${allKnowledgePoints.length}`;

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => onMobileOpenChange(!mobileOpen)}
        aria-expanded={mobileOpen}
        aria-controls="learn-mobile-toc-panel"
        className="flex w-full cursor-pointer items-center justify-between rounded-md border border-hairline bg-card px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-subtle"
      >
        <span className="flex items-center gap-2">
          <ListTree className="h-4 w-4 text-subject" aria-hidden="true" />
          <span>考点目录索引</span>
          <span className="mono text-[11px] font-medium text-ink-muted tabular-nums">
            ({badgeText})
          </span>
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 text-ink-muted transition-transform duration-200',
            mobileOpen && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.div
            id="learn-mobile-toc-panel"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.1 }
                : { duration: 0.18, ease: EASE_ENTER }
            }
            className="mt-2 max-h-80 space-y-2 overflow-y-auto rounded-lg border border-hairline bg-card px-3 pb-3 pt-0 shadow-[var(--shadow-sm)]"
          >
            <TocListContent
              layoutPrefix={`learn-toc-mobile-${subjectId}`}
              modules={modules}
              allIndexMap={allIndexMap}
              filteredKnowledgePoints={filteredKnowledgePoints}
              masteredSet={masteredSet}
              activeKpId={activeKpId}
              onSelectKp={(kpId) => {
                onSelectKp(kpId);
                onMobileOpenChange(false);
              }}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
