import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeftRight, BookOpen, Check, ChevronDown, ListTree } from 'lucide-react';
import type { KnowledgePoint, ModuleItem } from '@/types/subject';
import { DURATION_FAST, EASE_ENTER, SPRING_SNAPPY } from '@/lib/motion';
import { cn } from '@/lib/cn';
import type { LearnSummaryMode } from './LearnFilters';
import { RichText } from './RichText';

interface TocRailProps {
  subjectId: string;
  mode?: LearnSummaryMode;
  onModeChange: (mode: LearnSummaryMode) => void;
  modules: readonly ModuleItem[];
  allKnowledgePoints: readonly KnowledgePoint[];
  filteredKnowledgePoints: readonly KnowledgePoint[];
  masteredSet: ReadonlySet<string>;
  activeKpId: string | null;
  activeModuleId?: string | null;
  /** 章节总结模式下最近定位的考点 ID（用于在章节目录展开列表中提供视觉高亮） */
  activeChapterKpId?: string | null;
  isFiltered: boolean;
  onSelectKp: (kpId: string) => void;
  onSelectModule?: (moduleId: string) => void;
  /** 章节总结模式下点击展开列表中的具体考点：保持章节模式并滚动定位到该考点卡 */
  onSelectChapterKp?: (moduleId: string, kpId: string) => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}

/**
 * 统一的目录展开状态管理 Hook：
 * - 默认仅展开当前所在（或首个）分组；
 * - 启用筛选时自动展开全部命中分组，清空筛选后恢复为仅展开当前所在分组；
 * - 切换活跃分组时自动确保目标分组处于展开状态。
 */
function useAccordionExpandedGroups(
  subjectId: string,
  visibleGroupIds: readonly string[],
  activeGroupId: string | null,
  isFiltered: boolean,
) {
  const [expanded, setExpanded] = useState<Set<string>>(() => {
    const initial = activeGroupId ?? visibleGroupIds[0] ?? null;
    return initial ? new Set([initial]) : new Set();
  });

  const prevFilteredRef = useRef(isFiltered);
  const prevSubjectRef = useRef(subjectId);
  const prevVisibleIdsRef = useRef<readonly string[]>(visibleGroupIds);

  // 切换科目时重置为仅展开当前或首个分组
  useEffect(() => {
    if (prevSubjectRef.current === subjectId) return;
    prevSubjectRef.current = subjectId;
    prevFilteredRef.current = isFiltered;
    prevVisibleIdsRef.current = visibleGroupIds;
    const initial = activeGroupId ?? visibleGroupIds[0] ?? null;
    setExpanded(initial ? new Set([initial]) : new Set());
  }, [subjectId, activeGroupId, visibleGroupIds, isFiltered]);

  // 筛选态联动：仅在进入筛选态时展开全部命中组，筛选条件变化时仅补充新命中组，不覆盖用户手动折叠
  useEffect(() => {
    if (isFiltered) {
      if (!prevFilteredRef.current) {
        setExpanded(new Set(visibleGroupIds));
        prevVisibleIdsRef.current = visibleGroupIds;
      } else {
        const prevVisible = new Set(prevVisibleIdsRef.current);
        const newlyVisible = visibleGroupIds.filter((id) => !prevVisible.has(id));
        prevVisibleIdsRef.current = visibleGroupIds;
        if (newlyVisible.length > 0) {
          setExpanded((prev) => {
            const next = new Set(prev);
            for (const id of newlyVisible) next.add(id);
            return next;
          });
        }
      }
    } else if (prevFilteredRef.current) {
      const target = activeGroupId ?? visibleGroupIds[0] ?? null;
      setExpanded(target ? new Set([target]) : new Set());
      prevVisibleIdsRef.current = visibleGroupIds;
    }
    prevFilteredRef.current = isFiltered;
  }, [isFiltered, visibleGroupIds, activeGroupId]);

  // 非筛选态下切换活跃考点/章节时，确保对应分组展开
  useEffect(() => {
    if (isFiltered || !activeGroupId) return;
    setExpanded((prev) => {
      if (prev.has(activeGroupId)) return prev;
      const next = new Set(prev);
      next.add(activeGroupId);
      return next;
    });
  }, [activeGroupId, isFiltered]);

  const toggleGroup = useCallback((groupId: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  }, []);

  return { expanded, toggleGroup };
}

interface TocListContentProps {
  subjectId: string;
  layoutPrefix: string;
  modules: readonly ModuleItem[];
  allIndexMap: ReadonlyMap<string, number>;
  filteredKnowledgePoints: readonly KnowledgePoint[];
  masteredSet: ReadonlySet<string>;
  activeKpId: string | null;
  isFiltered: boolean;
  onSelectKp: (kpId: string) => void;
}

/**
 * 考点目录内容列表（目录 2：每个专题头支持独立下拉展开/收起具体考点）
 */
function TocListContent({
  subjectId,
  layoutPrefix,
  modules,
  allIndexMap,
  filteredKnowledgePoints,
  masteredSet,
  activeKpId,
  isFiltered,
  onSelectKp,
}: TocListContentProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const moduleGroups = useMemo(
    () =>
      modules
        .map((mod) => ({
          mod,
          pts: filteredKnowledgePoints.filter((kp) => kp.module === mod.id),
        }))
        .filter((g) => g.pts.length > 0),
    [modules, filteredKnowledgePoints],
  );

  const visibleGroupIds = useMemo(
    () => moduleGroups.map((g) => g.mod.id),
    [moduleGroups],
  );

  const activeKpModuleId = useMemo(() => {
    if (!activeKpId) return null;
    return (
      filteredKnowledgePoints.find((kp) => kp.id === activeKpId)?.module ?? null
    );
  }, [activeKpId, filteredKnowledgePoints]);

  const { expanded, toggleGroup } = useAccordionExpandedGroups(
    subjectId,
    visibleGroupIds,
    activeKpModuleId,
    isFiltered,
  );

  if (moduleGroups.length === 0) {
    return (
      <div className="px-3 py-6 text-center text-xs text-ink-muted">
        当前筛选条件下无匹配考点
      </div>
    );
  }

  return (
    <div className="space-y-1.5 pt-1.5">
      {moduleGroups.map(({ mod, pts }) => {
        const modDone = pts.filter((kp) => masteredSet.has(kp.id)).length;
        const allDone = modDone === pts.length;
        const isExpanded = expanded.has(mod.id);
        const containsActive = mod.id === activeKpModuleId;

        return (
          <div key={mod.id} className="space-y-1">
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-label={
                isExpanded
                  ? `收起${mod.short}考点列表`
                  : `展开${mod.short}考点列表`
              }
              onClick={() => toggleGroup(mod.id)}
              className={cn(
                'sticky top-0 z-20 flex w-full cursor-pointer items-center justify-between gap-2 rounded-md border-b border-hairline bg-card px-2 py-2 text-left text-[11.5px] font-bold transition-colors hover:bg-subtle',
                containsActive ? 'text-subject' : 'text-ink-secondary',
              )}
            >
              <span className="min-w-0 flex-1 truncate">{mod.short}</span>
              <span className="flex shrink-0 items-center gap-1.5">
                <span
                  className={cn(
                    'mono text-[10.5px] font-semibold tabular-nums',
                    allDone ? 'text-ok' : 'text-ink-muted',
                  )}
                >
                  {modDone}/{pts.length}
                </span>
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 text-ink-muted transition-transform duration-150',
                    isExpanded && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              </span>
            </button>

            {isExpanded ? (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
                className="space-y-0.5 pt-0.5"
              >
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
                          className="pointer-events-none absolute inset-0 z-0 rounded-r-md border-l-2 border-l-subject bg-subject-soft/85"
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          className="pointer-events-none absolute inset-y-0 left-0 z-0 w-0.5 bg-transparent"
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
                      <span className="relative z-[1] line-clamp-2 flex-1 leading-snug">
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
              </motion.div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

interface ChapterTocListProps {
  subjectId: string;
  layoutPrefix: string;
  modules: readonly ModuleItem[];
  allIndexMap: ReadonlyMap<string, number>;
  allKnowledgePoints: readonly KnowledgePoint[];
  filteredKnowledgePoints: readonly KnowledgePoint[];
  masteredSet: ReadonlySet<string>;
  activeModuleId: string | null;
  activeChapterKpId: string | null;
  isFiltered: boolean;
  onSelectModule: (moduleId: string) => void;
  onSelectChapterKp?: (moduleId: string, kpId: string) => void;
}

/**
 * 章节总结模式下的可展开章节目录列表（目录 3：左侧切换章节，右侧独立下拉箭头展开本章具体考点）
 */
function ChapterTocList({
  subjectId,
  layoutPrefix,
  modules,
  allIndexMap,
  allKnowledgePoints,
  filteredKnowledgePoints,
  masteredSet,
  activeModuleId,
  activeChapterKpId,
  isFiltered,
  onSelectModule,
  onSelectChapterKp,
}: ChapterTocListProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const visibleModules = useMemo(
    () =>
      modules.filter((mod) =>
        filteredKnowledgePoints.some((kp) => kp.module === mod.id),
      ),
    [modules, filteredKnowledgePoints],
  );

  const visibleModuleIds = useMemo(
    () => visibleModules.map((mod) => mod.id),
    [visibleModules],
  );

  const { expanded, toggleGroup } = useAccordionExpandedGroups(
    subjectId,
    visibleModuleIds,
    activeModuleId,
    isFiltered,
  );

  if (visibleModules.length === 0) {
    return (
      <div className="px-3 py-6 text-center text-xs text-ink-muted">
        当前筛选条件下无匹配章节
      </div>
    );
  }

  return (
    <div className="space-y-1.5 pt-2">
      {visibleModules.map((mod) => {
        const allPts = allKnowledgePoints.filter((kp) => kp.module === mod.id);
        const matchedPts = filteredKnowledgePoints.filter(
          (kp) => kp.module === mod.id,
        );
        const modDone = allPts.filter((kp) => masteredSet.has(kp.id)).length;
        const allDone = allPts.length > 0 && modDone === allPts.length;
        const isActive = mod.id === activeModuleId;
        const isExpanded = expanded.has(mod.id);

        return (
          <div key={mod.id} className="space-y-1">
            <div
              className={cn(
                'relative isolate z-0 flex items-stretch gap-0.5 rounded-r-md transition-colors',
                !isActive && 'hover:bg-subtle',
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId={layoutPrefix}
                  transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 z-0 rounded-r-md border-l-2 border-l-subject bg-subject-soft/85"
                  aria-hidden="true"
                />
              ) : (
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 z-0 w-0.5 bg-transparent"
                  aria-hidden="true"
                />
              )}

              {/* 左侧章节点击区：切换到该章节总览 */}
              <button
                type="button"
                onClick={() => onSelectModule(mod.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative z-[1] flex min-w-0 flex-1 cursor-pointer items-start justify-between gap-2 px-3 py-2 text-left transition-colors',
                  isActive
                    ? 'font-semibold text-subject'
                    : 'text-ink-secondary hover:text-ink',
                )}
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="mono text-[10.5px] font-bold text-subject">
                      {mod.chapter}
                    </span>
                    {isFiltered ? (
                      <span className="mono rounded bg-subtle px-1 py-0 text-[10px] text-ink-muted tabular-nums">
                        命中 {matchedPts.length}
                      </span>
                    ) : null}
                  </div>
                  <div className="line-clamp-2 text-xs leading-snug text-ink">
                    {mod.name}
                  </div>
                </div>

                <div className="mt-0.5 flex shrink-0 items-center gap-1">
                  <span
                    className={cn(
                      'mono text-[10.5px] font-semibold tabular-nums',
                      allDone ? 'text-ok' : 'text-ink-muted',
                    )}
                  >
                    {modDone}/{allPts.length}
                  </span>
                  {allDone ? (
                    <Check
                      className="h-3 w-3 text-ok"
                      aria-label="本章已全部掌握"
                    />
                  ) : null}
                </div>
              </button>

              {/* 右侧独立下拉箭头：展开/收起本章具体考点列表 */}
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-label={
                  isExpanded
                    ? `收起${mod.chapter}考点列表`
                    : `展开${mod.chapter}考点列表`
                }
                onClick={() => toggleGroup(mod.id)}
                className="relative z-[1] inline-flex w-8 shrink-0 cursor-pointer items-center justify-center rounded-r-md text-ink-muted transition-colors hover:text-ink"
              >
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 transition-transform duration-150',
                    isExpanded && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              </button>
            </div>

            {isExpanded ? (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
                className="ml-3 space-y-0.5 border-l border-hairline pl-2"
              >
                {matchedPts.map((kp) => {
                  const idxNum = (allIndexMap.get(kp.id) ?? 0) + 1;
                  const mastered = masteredSet.has(kp.id);
                  const isFocusedKp =
                    isActive && activeChapterKpId === kp.id;

                  return (
                    <button
                      key={`chap-kp-${kp.id}`}
                      type="button"
                      onClick={() => {
                        if (onSelectChapterKp) {
                          onSelectChapterKp(mod.id, kp.id);
                        } else {
                          onSelectModule(mod.id);
                        }
                      }}
                      className={cn(
                        'flex w-full cursor-pointer items-start gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px] transition-colors',
                        isFocusedKp
                          ? 'bg-subject-soft/75 font-semibold text-subject'
                          : 'text-ink-secondary hover:bg-subtle hover:text-ink',
                      )}
                    >
                      <span
                        className={cn(
                          'mono mt-0.5 shrink-0 text-[10px] tabular-nums',
                          mastered ? 'font-bold text-ok' : 'text-ink-muted',
                        )}
                      >
                        {String(idxNum).padStart(2, '0')}
                      </span>
                      <span className="line-clamp-1 flex-1 leading-snug">
                        <RichText
                          content={kp.title}
                          mode="inline"
                          className="learn-inherit-math"
                        />
                      </span>
                      {mastered ? (
                        <Check
                          className="mt-0.5 h-3 w-3 shrink-0 text-ok"
                          aria-label="已掌握"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </motion.div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/**
 * 桌面端 Sticky 章节/考点目录索引栏（含可折叠下拉与 layoutId 弹簧滑动指示条）
 */
export function DesktopTocRail({
  subjectId,
  mode = 'kp',
  onModeChange,
  modules,
  allKnowledgePoints,
  filteredKnowledgePoints,
  masteredSet,
  activeKpId,
  activeModuleId = null,
  activeChapterKpId = null,
  isFiltered,
  onSelectKp,
  onSelectModule,
  onSelectChapterKp,
}: Omit<TocRailProps, 'mobileOpen' | 'onMobileOpenChange'>) {
  const allIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    allKnowledgePoints.forEach((kp, i) => map.set(kp.id, i));
    return map;
  }, [allKnowledgePoints]);

  const filteredDone = filteredKnowledgePoints.filter((kp) =>
    masteredSet.has(kp.id),
  ).length;
  const totalDone = allKnowledgePoints.filter((kp) =>
    masteredSet.has(kp.id),
  ).length;
  const visibleModuleCount = modules.filter((mod) =>
    filteredKnowledgePoints.some((kp) => kp.module === mod.id),
  ).length;
  const badgeText =
    mode === 'chapter'
      ? `${visibleModuleCount}/${modules.length} 章`
      : isFiltered
        ? `${filteredDone}/${filteredKnowledgePoints.length}`
        : `${totalDone}/${allKnowledgePoints.length}`;

  return (
    <aside
      className="sticky top-20 hidden overflow-hidden rounded-xl border border-hairline/80 bg-card lg:block"
      aria-label={mode === 'chapter' ? '章节目录索引' : '考点目录索引'}
    >
      {/* 极简目录标题按钮（单击直接切换考点/章节目录）与右侧进度徽章 */}
      <div className="flex items-center justify-between gap-2 border-b border-hairline px-2.5 py-2">
        <button
          type="button"
          onClick={() => onModeChange(mode === 'kp' ? 'chapter' : 'kp')}
          title={mode === 'kp' ? '点击切换为章节目录' : '点击切换为考点目录'}
          aria-label={mode === 'kp' ? '点击切换为章节目录' : '点击切换为考点目录'}
          className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs font-bold text-ink transition-colors hover:bg-subtle hover:text-subject"
        >
          {mode === 'chapter' ? (
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-subject" aria-hidden="true" />
          ) : (
            <ListTree className="h-3.5 w-3.5 shrink-0 text-subject" aria-hidden="true" />
          )}
          <span className="whitespace-nowrap">
            {mode === 'chapter' ? '章节目录' : '考点目录'}
          </span>
          <ArrowLeftRight className="h-3 w-3 shrink-0 text-ink-muted" aria-hidden="true" />
        </button>
        <span className="mono shrink-0 px-1.5 text-[11px] font-semibold text-ink-muted tabular-nums">
          {badgeText}
        </span>
      </div>
      <div className="learn-toc-scroll max-h-[calc(100vh-10rem)] space-y-2 overflow-y-auto px-2.5 pb-3 pt-0">
        {mode === 'chapter' && onSelectModule ? (
          <ChapterTocList
            subjectId={subjectId}
            layoutPrefix={`learn-chapter-desktop-${subjectId}`}
            modules={modules}
            allIndexMap={allIndexMap}
            allKnowledgePoints={allKnowledgePoints}
            filteredKnowledgePoints={filteredKnowledgePoints}
            masteredSet={masteredSet}
            activeModuleId={activeModuleId}
            activeChapterKpId={activeChapterKpId}
            isFiltered={isFiltered}
            onSelectModule={onSelectModule}
            onSelectChapterKp={onSelectChapterKp}
          />
        ) : (
          <TocListContent
            subjectId={subjectId}
            layoutPrefix={`learn-toc-desktop-${subjectId}`}
            modules={modules}
            allIndexMap={allIndexMap}
            filteredKnowledgePoints={filteredKnowledgePoints}
            masteredSet={masteredSet}
            activeKpId={activeKpId}
            isFiltered={isFiltered}
            onSelectKp={onSelectKp}
          />
        )}
      </div>
    </aside>
  );
}

/**
 * 移动端可折叠抽屉目录（支持考点目录与章节目录双模式及分级下拉展开）
 */
export function MobileTocDrawer({
  subjectId,
  mode = 'kp',
  onModeChange,
  modules,
  allKnowledgePoints,
  filteredKnowledgePoints,
  masteredSet,
  activeKpId,
  activeModuleId = null,
  activeChapterKpId = null,
  isFiltered,
  onSelectKp,
  onSelectModule,
  onSelectChapterKp,
  mobileOpen,
  onMobileOpenChange,
}: TocRailProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const allIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    allKnowledgePoints.forEach((kp, i) => map.set(kp.id, i));
    return map;
  }, [allKnowledgePoints]);

  const filteredDone = filteredKnowledgePoints.filter((kp) =>
    masteredSet.has(kp.id),
  ).length;
  // 与桌面端口径保持一致：仅统计当前课程内已掌握考点数，避免历史残留 ID 虚增
  const totalDone = allKnowledgePoints.filter((kp) =>
    masteredSet.has(kp.id),
  ).length;
  const visibleModuleCount = modules.filter((mod) =>
    filteredKnowledgePoints.some((kp) => kp.module === mod.id),
  ).length;
  const badgeText =
    mode === 'chapter'
      ? `${visibleModuleCount}/${modules.length} 章`
      : isFiltered
        ? `${filteredDone}/${filteredKnowledgePoints.length}`
        : `${totalDone}/${allKnowledgePoints.length}`;

  return (
    <div className="lg:hidden">
      {/* 外层容器包裹两个同级兄弟按钮：左侧切换目录模式，右侧控制抽屉展开/收起 */}
      <div className="flex w-full items-stretch overflow-hidden rounded-md border border-hairline bg-card">
        <button
          type="button"
          onClick={() => onModeChange(mode === 'kp' ? 'chapter' : 'kp')}
          title={mode === 'kp' ? '点击切换为章节目录' : '点击切换为考点目录'}
          aria-label={mode === 'kp' ? '点击切换为章节目录' : '点击切换为考点目录'}
          className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 border-r border-hairline px-3.5 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-subtle hover:text-subject"
        >
          {mode === 'chapter' ? (
            <BookOpen className="h-4 w-4 shrink-0 text-subject" aria-hidden="true" />
          ) : (
            <ListTree className="h-4 w-4 shrink-0 text-subject" aria-hidden="true" />
          )}
          <span className="whitespace-nowrap">
            {mode === 'chapter' ? '章节目录' : '考点目录'}
          </span>
          <ArrowLeftRight className="h-3 w-3 shrink-0 text-ink-muted" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onMobileOpenChange(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="learn-mobile-toc-panel"
          className="flex min-h-[42px] min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
        >
          <span className="mono truncate text-[11px] font-medium text-ink-muted tabular-nums">
            ({badgeText})
          </span>
          <ChevronDown
            className={cn(
              'h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200',
              mobileOpen && 'rotate-180',
            )}
            aria-hidden="true"
          />
        </button>
      </div>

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
            className="learn-toc-scroll mt-2 max-h-80 space-y-2 overflow-y-auto rounded-xl border border-hairline bg-card px-3 pb-3 pt-0 shadow-[var(--shadow-xs)]"
          >
            {mode === 'chapter' && onSelectModule ? (
              <ChapterTocList
                subjectId={subjectId}
                layoutPrefix={`learn-chapter-mobile-${subjectId}`}
                modules={modules}
                allIndexMap={allIndexMap}
                allKnowledgePoints={allKnowledgePoints}
                filteredKnowledgePoints={filteredKnowledgePoints}
                masteredSet={masteredSet}
                activeModuleId={activeModuleId}
                activeChapterKpId={activeChapterKpId}
                isFiltered={isFiltered}
                onSelectModule={(modId) => {
                  onSelectModule(modId);
                  onMobileOpenChange(false);
                }}
                onSelectChapterKp={(modId, kpId) => {
                  onSelectChapterKp?.(modId, kpId);
                  onMobileOpenChange(false);
                }}
              />
            ) : (
              <TocListContent
                subjectId={subjectId}
                layoutPrefix={`learn-toc-mobile-${subjectId}`}
                modules={modules}
                allIndexMap={allIndexMap}
                filteredKnowledgePoints={filteredKnowledgePoints}
                masteredSet={masteredSet}
                activeKpId={activeKpId}
                isFiltered={isFiltered}
                onSelectKp={(kpId) => {
                  onSelectKp(kpId);
                  onMobileOpenChange(false);
                }}
              />
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
