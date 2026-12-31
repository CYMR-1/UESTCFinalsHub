import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Binary,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  FileText,
  GitBranch,
  PenTool,
  PlayCircle,
  Sigma,
  Table2,
} from 'lucide-react';
import type {
  KnowledgePoint,
  LectureTable,
  ModuleItem,
  SubjectContentBundle,
  SvgDiagramItem,
} from '@/types/subject';
import { DURATION_FAST, EASE_ENTER, SPRING_SNAPPY } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { getLevelBadgeClass } from './helpers';
import { RichText } from './RichText';
import { LectureTables } from './LectureTables';
import { AnimatedFlowSvg } from './AnimatedFlowSvg';
import { InteractiveDiagram } from './InteractiveDiagram';

interface ChapterSummaryViewProps {
  bundle: SubjectContentBundle;
  mod: ModuleItem;
  chapterIndex: number;
  totalChapters: number;
  direction: number;
  prevMod: ModuleItem | null;
  nextMod: ModuleItem | null;
  /** 当前筛选条件下本章命中的考点列表 */
  items: readonly KnowledgePoint[];
  /** 本章全部考点列表（用于计算本章真实掌握率） */
  allChapterItems: readonly KnowledgePoint[];
  /** 全局考点序号映射（0-based） */
  kpOrderMap: ReadonlyMap<string, number>;
  masteredSet: ReadonlySet<string>;
  isFiltered: boolean;
  /** 本章内平滑滚动并短暂高亮某具体考点的定位请求 */
  targetKpRequest?: { kpId: string; nonce: number } | null;
  /** 定位请求处理完成（或目标不可见）后通知父级清空一次性请求 */
  onConsumeTargetKp?: () => void;
  onNavigateModule: (moduleId: string) => void;
  onToggleMastered: (kpId: string) => void;
  /** 一键切回「按知识点总结」模式并定位到对应考点 */
  onEnterKp: (kpId: string) => void;
  onStartModulePractice: (moduleId: string) => void;
  onOpenDiagramZoom: (kpId: string) => void;
}

const chapterVariants = {
  enter: ({ direction, reduced }: { direction: number; reduced: boolean }) =>
    reduced ? { opacity: 0 } : { opacity: 0, x: direction >= 0 ? 20 : -20 },
  center: { opacity: 1, x: 0 },
  exit: ({ direction, reduced }: { direction: number; reduced: boolean }) =>
    reduced ? { opacity: 0 } : { opacity: 0, x: direction >= 0 ? -16 : 16 },
};

/**
 * 通用「按章节总结」主视图
 * 聚合呈现单章知识主线、掌握进度、全章考点精要卡、可展开完整精讲与例题，以及本章对照表与图解速览。
 */
export function ChapterSummaryView({
  bundle,
  mod,
  chapterIndex,
  totalChapters,
  direction,
  prevMod,
  nextMod,
  items,
  allChapterItems,
  kpOrderMap,
  masteredSet,
  isFiltered,
  targetKpRequest = null,
  onConsumeTargetKp,
  onNavigateModule,
  onToggleMastered,
  onEnterKp,
  onStartModulePractice,
  onOpenDiagramZoom,
}: ChapterSummaryViewProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const [highlightedKpId, setHighlightedKpId] = useState<string | null>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const retryTimerRef = useRef<number | null>(null);
  const lastHandledNonceRef = useRef<number | null>(null);

  // 切换章节或课程时重置展开态
  useEffect(() => {
    setExpandedIds(new Set());
  }, [bundle.subjectId, mod.id]);

  // 清理短暂高亮与定位重试定时器
  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  // 响应章节目录点击具体考点：等待章节切换动画完成后平滑滚动定位并短暂高亮对应精要卡
  useEffect(() => {
    if (!targetKpRequest) {
      lastHandledNonceRef.current = null;
      return;
    }
    // 仅在新请求（nonce 变化）时执行，避免 items 变化（如标记掌握/筛选）导致重复滚动高亮
    if (lastHandledNonceRef.current === targetKpRequest.nonce) return;

    const consumeRequest = () => {
      lastHandledNonceRef.current = targetKpRequest.nonce;
      onConsumeTargetKp?.();
    };

    if (!items.some((kp) => kp.id === targetKpRequest.kpId)) {
      consumeRequest();
      return;
    }

    let cancelled = false;
    let attempt = 0;

    const tryScroll = () => {
      if (cancelled) return;
      retryTimerRef.current = null;
      const el = document.getElementById(`chapter-kp-${targetKpRequest.kpId}`);
      if (el) {
        el.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'center',
        });
        setHighlightedKpId(targetKpRequest.kpId);
        if (highlightTimerRef.current !== null) {
          window.clearTimeout(highlightTimerRef.current);
        }
        highlightTimerRef.current = window.setTimeout(() => {
          setHighlightedKpId(null);
        }, 1800);
        consumeRequest();
        return;
      }
      if (attempt < 12) {
        attempt += 1;
        retryTimerRef.current = window.setTimeout(tryScroll, 45);
      } else {
        consumeRequest();
      }
    };

    retryTimerRef.current = window.setTimeout(tryScroll, 30);
    return () => {
      cancelled = true;
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }
    };
  }, [targetKpRequest, items, shouldReduceMotion, onConsumeTargetKp]);

  const toggleExpand = useCallback((kpId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(kpId)) next.delete(kpId);
      else next.add(kpId);
      return next;
    });
  }, []);

  const expandableKpIds = useMemo(
    () =>
      items
        .filter((kp) => {
          const lec = bundle.detailedLectures[kp.id];
          return Boolean(lec && (lec.sections.length > 0 || lec.example));
        })
        .map((kp) => kp.id),
    [items, bundle.detailedLectures],
  );

  const allExpanded =
    expandableKpIds.length > 0 &&
    expandableKpIds.every((id) => expandedIds.has(id));

  const handleToggleExpandAll = useCallback(() => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(expandableKpIds));
    }
  }, [allExpanded, expandableKpIds]);

  const modTotalCount = allChapterItems.length;
  const modDoneCount = useMemo(
    () => allChapterItems.filter((kp) => masteredSet.has(kp.id)).length,
    [allChapterItems, masteredSet],
  );
  const progressRatio = modTotalCount > 0 ? modDoneCount / modTotalCount : 0;
  const progressPercent = Math.round(progressRatio * 100);
  const roadmap = bundle.chapterRoadmap[mod.id] ?? '';

  // 汇总本章涉及的所有结构对照表
  const chapterTables = useMemo<
    { kp: KnowledgePoint; seqNum: number; tables: LectureTable[] }[]
  >(() => {
    const result: { kp: KnowledgePoint; seqNum: number; tables: LectureTable[] }[] = [];
    for (const kp of items) {
      const tbls = bundle.lectureTables[kp.id];
      if (tbls && tbls.length > 0) {
        result.push({
          kp,
          seqNum: (kpOrderMap.get(kp.id) ?? 0) + 1,
          tables: tbls,
        });
      }
    }
    return result;
  }, [items, bundle.lectureTables, kpOrderMap]);

  // 汇总本章涉及的所有动态流程图与静态原理图解
  const chapterDiagrams = useMemo<
    {
      kp: KnowledgePoint;
      seqNum: number;
      flow: SvgDiagramItem | null;
      diagram: SvgDiagramItem | null;
    }[]
  >(() => {
    const result: {
      kp: KnowledgePoint;
      seqNum: number;
      flow: SvgDiagramItem | null;
      diagram: SvgDiagramItem | null;
    }[] = [];
    for (const kp of items) {
      const flow = bundle.flowDiagrams[kp.id] ?? null;
      const diagram = bundle.kpDiagrams[kp.id] ?? null;
      if (flow || diagram) {
        result.push({
          kp,
          seqNum: (kpOrderMap.get(kp.id) ?? 0) + 1,
          flow,
          diagram,
        });
      }
    }
    return result;
  }, [items, bundle.flowDiagrams, bundle.kpDiagrams, kpOrderMap]);

  const totalTableCount = useMemo(
    () => chapterTables.reduce((sum, entry) => sum + entry.tables.length, 0),
    [chapterTables],
  );
  const totalDiagramCount = useMemo(
    () =>
      chapterDiagrams.reduce(
        (sum, entry) => sum + (entry.flow ? 1 : 0) + (entry.diagram ? 1 : 0),
        0,
      ),
    [chapterDiagrams],
  );

  return (
    <div className="space-y-4">
      {/* 顶部章节页码与上一章 / 下一章翻页条 */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5 text-xs text-ink-secondary">
        <span className="mono font-semibold text-ink tabular-nums">
          第 {chapterIndex + 1} / {totalChapters} 章 · {mod.chapter} {mod.name}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!prevMod}
            onClick={() => prevMod && onNavigateModule(prevMod.id)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-hairline bg-card px-3 py-1.5 font-medium text-ink transition-colors hover:border-subject hover:text-subject disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>上一章</span>
          </button>
          <button
            type="button"
            disabled={!nextMod}
            onClick={() => nextMod && onNavigateModule(nextMod.id)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-hairline bg-card px-3 py-1.5 font-medium text-ink transition-colors hover:border-subject hover:text-subject disabled:pointer-events-none disabled:opacity-40"
          >
            <span>下一章</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence
        mode="wait"
        initial={false}
        custom={{ direction, reduced: shouldReduceMotion }}
      >
        <motion.div
          key={`${bundle.subjectId}-chapter-${mod.id}`}
          custom={{ direction, reduced: shouldReduceMotion }}
          variants={chapterVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={
            shouldReduceMotion
              ? { duration: 0.12 }
              : { duration: 0.2, ease: EASE_ENTER }
          }
          className="space-y-5"
        >
          {/* 章节总览卡：主线导图、掌握率进度条与快捷操作 */}
          <section
            aria-label={`${mod.chapter} ${mod.name} 章节总览`}
            className="overflow-hidden rounded-lg border border-hairline bg-card shadow-[var(--shadow-xs)]"
          >
            <div className="h-1 w-full bg-subject" aria-hidden="true" />
            <div className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mono rounded bg-subject-soft px-2 py-0.5 text-xs font-bold text-subject">
                      {mod.chapter}
                    </span>
                    <span className="mono text-xs text-ink-muted tabular-nums">
                      {isFiltered
                        ? `筛选命中 ${items.length} / ${modTotalCount} 个考点`
                        : `本章共 ${modTotalCount} 个核心考点`}
                    </span>
                    {totalTableCount > 0 ? (
                      <span className="mono text-xs text-ink-muted tabular-nums">
                        · {totalTableCount} 张对照表
                      </span>
                    ) : null}
                    {totalDiagramCount > 0 ? (
                      <span className="mono text-xs text-ink-muted tabular-nums">
                        · {totalDiagramCount} 张原理图
                      </span>
                    ) : null}
                  </div>
                  <h3 className="font-serif-title text-xl font-bold leading-snug text-ink sm:text-2xl">
                    {mod.name}
                  </h3>
                  {roadmap ? (
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {roadmap}
                    </p>
                  ) : null}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {expandableKpIds.length > 0 ? (
                    <button
                      type="button"
                      onClick={handleToggleExpandAll}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-subtle px-3 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:border-subject hover:text-ink"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{allExpanded ? '收起全部精讲' : '展开全部精讲'}</span>
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => onStartModulePractice(mod.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-subject/25 bg-subject-soft px-3.5 py-2 text-xs font-semibold text-subject transition-colors hover:border-subject"
                  >
                    <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>本章专题刷题</span>
                  </button>
                </div>
              </div>

              {/* 本章掌握率进度条（GPU scaleX 弹簧动画） */}
              <div className="rounded-md border border-hairline bg-subtle px-4 py-3">
                <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-semibold text-ink-secondary">
                    本章掌握进度：
                    <strong className="mono ml-1 text-ink tabular-nums">
                      {modDoneCount} / {modTotalCount}
                    </strong>
                  </span>
                  <span
                    className={cn(
                      'mono font-bold tabular-nums',
                      modDoneCount === modTotalCount && modTotalCount > 0
                        ? 'text-ok'
                        : 'text-subject',
                    )}
                  >
                    {progressPercent}%
                  </span>
                </div>
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-card"
                  role="progressbar"
                  aria-label={`${mod.name}掌握进度`}
                  aria-valuemin={0}
                  aria-valuemax={modTotalCount || 1}
                  aria-valuenow={modDoneCount}
                >
                  <motion.div
                    className="h-full w-full rounded-full bg-subject"
                    style={{ transformOrigin: 'left center' }}
                    initial={false}
                    animate={{ scaleX: progressRatio }}
                    transition={shouldReduceMotion ? { duration: 0.1 } : SPRING_SNAPPY}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 本章全部核心考点精要列表 */}
          <div className="space-y-4">
            {items.map((kp) => {
              const seqNum = (kpOrderMap.get(kp.id) ?? 0) + 1;
              const mastered = masteredSet.has(kp.id);
              const detailData = bundle.detailedLectures[kp.id];
              const hasLecture = Boolean(
                detailData && (detailData.sections.length > 0 || detailData.example),
              );
              const isExpanded = expandedIds.has(kp.id);
              const kpTableCount = bundle.lectureTables[kp.id]?.length ?? 0;
              const hasFlow = Boolean(bundle.flowDiagrams[kp.id]);
              const hasDiagram = Boolean(bundle.kpDiagrams[kp.id]);
              const hasHex = Boolean(bundle.hexAnnotations[kp.id]);

              const isHighlighted = highlightedKpId === kp.id;

              return (
                <article
                  key={kp.id}
                  id={`chapter-kp-${kp.id}`}
                  className={cn(
                    'scroll-mt-24 overflow-hidden rounded-lg border bg-card shadow-[var(--shadow-xs)] transition-[box-shadow,border-color] duration-200',
                    isHighlighted
                      ? 'border-subject ring-2 ring-subject ring-offset-2 ring-offset-canvas'
                      : mastered
                        ? 'border-ok/55'
                        : 'border-hairline',
                  )}
                >
                  {/* 考点精要头部 */}
                  <div className="space-y-2.5 px-5 py-4 sm:px-6 sm:py-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="mono text-xs font-bold text-subject tabular-nums">
                          #{String(seqNum).padStart(2, '0')}
                        </span>
                        <span
                          className={cn(
                            'rounded border px-2 py-0.5 text-[11px] font-semibold',
                            getLevelBadgeClass(kp.level),
                          )}
                        >
                          {kp.level}
                        </span>
                        {hasFlow ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ok">
                            <PlayCircle className="h-3 w-3" aria-hidden="true" />
                            <span>流程动画</span>
                          </span>
                        ) : null}
                        {hasDiagram ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
                            <GitBranch className="h-3 w-3" aria-hidden="true" />
                            <span>原理图</span>
                          </span>
                        ) : null}
                        {kpTableCount > 0 ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
                            <Table2 className="h-3 w-3" aria-hidden="true" />
                            <span>{kpTableCount}表</span>
                          </span>
                        ) : null}
                        {hasHex ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-warn">
                            <Binary className="h-3 w-3" aria-hidden="true" />
                            <span>WinHex</span>
                          </span>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <motion.button
                          type="button"
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                          onClick={() => onToggleMastered(kp.id)}
                          aria-pressed={mastered}
                          className={cn(
                            'inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors',
                            mastered
                              ? 'bg-ok text-[var(--p-slate-0)] dark:text-[var(--p-slate-950)] hover:opacity-90'
                              : 'border border-hairline bg-subtle text-ink hover:border-ok hover:text-ok',
                          )}
                        >
                          {mastered ? (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{mastered ? '已掌握' : '标记已掌握'}</span>
                        </motion.button>

                        <button
                          type="button"
                          onClick={() => onEnterKp(kp.id)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-subject/30 bg-subject-soft px-2.5 py-1 text-xs font-semibold text-subject transition-colors hover:border-subject"
                        >
                          <span>进入单考点精讲</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <h4 className="font-serif-title text-lg font-bold leading-snug text-ink sm:text-[19px]">
                      <RichText
                        content={kp.title}
                        mode="inline"
                        className="learn-inherit-math"
                      />
                    </h4>

                    <p className="text-sm leading-[1.8] text-ink-secondary">
                      <RichText content={kp.summary} mode="inline" />
                    </p>

                    {kp.details && kp.details.length > 0 ? (
                      <ul className="space-y-1.5 rounded-md border border-hairline bg-subtle/60 px-4 py-3">
                        {kp.details.map((line, i) => (
                          <li
                            key={`${kp.id}-detail-${i}`}
                            className="flex items-start gap-2 text-xs leading-[1.8] text-ink-secondary sm:text-[13.5px]"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-subject"
                              aria-hidden="true"
                            />
                            <div className="min-w-0 flex-1">
                              <RichText content={line} mode="inline" />
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {kp.formula ? (
                      <div className="space-y-1.5 overflow-x-auto rounded-r-md border-y border-r border-l-4 border-hairline border-l-subject bg-subtle px-4 py-3 text-sm text-ink">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-subject">
                          <Sigma className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>核心公式与参数</span>
                        </div>
                        <div className="text-[13px] leading-[1.9] sm:text-sm">
                          <RichText content={kp.formula} mode="inline" />
                        </div>
                      </div>
                    ) : null}

                    {kp.examTip ? (
                      <div className="flex items-start gap-2.5 rounded-r-md border-y border-r border-l-4 border-warn/30 border-l-warn bg-warn-soft px-3.5 py-2.5 text-xs leading-[1.75] text-ink sm:text-[13.5px]">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-warn"
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <strong className="font-bold text-warn">考纲要点：</strong>
                          <RichText content={kp.examTip} mode="inline" />
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* 可展开完整精讲与例题折叠区（纯 opacity 过渡，禁止 height 动画） */}
                  {hasLecture && detailData ? (
                    <div className="border-t border-hairline bg-subtle/45">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleExpand(kp.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 px-5 py-2.5 text-left text-xs font-semibold text-ink-secondary transition-colors hover:bg-subtle hover:text-ink sm:px-6"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <FileText
                            className="h-3.5 w-3.5 text-subject"
                            aria-hidden="true"
                          />
                          <span>
                            完整精讲与例题（{detailData.sections.length} 节
                            {detailData.example ? ' + 例题' : ''}）
                          </span>
                        </span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150',
                            isExpanded && 'rotate-180',
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      {isExpanded ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
                          className="space-y-4 border-t border-hairline bg-canvas/55 px-5 py-5 sm:px-6"
                        >
                          {detailData.sections.length > 0 ? (
                            <div className="divide-y divide-hairline rounded-lg border border-hairline bg-card px-4 sm:px-5">
                              {detailData.sections.map(([secTitle, secBody], idx) => (
                                <section
                                  key={`${kp.id}-sec-${idx}`}
                                  className="py-4"
                                >
                                  <div className="mb-2 flex items-baseline gap-2">
                                    <span className="mono shrink-0 text-xs font-bold text-subject tabular-nums">
                                      {String(idx + 1).padStart(2, '0')}
                                    </span>
                                    <h5 className="text-sm font-bold leading-snug text-ink">
                                      {secTitle.replace(/^\d+\.\s*/, '')}
                                    </h5>
                                  </div>
                                  <RichText content={secBody} mode="block" />
                                </section>
                              ))}
                            </div>
                          ) : null}

                          {detailData.example ? (
                            <div className="space-y-2.5 rounded-r-md border-y border-r border-l-4 border-hairline border-l-subject bg-card p-4">
                              <div className="flex items-center gap-1.5 text-xs font-bold text-subject">
                                <FileText
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>典型例题与解析</span>
                              </div>
                              <RichText content={detailData.example} mode="block" />
                            </div>
                          ) : null}
                        </motion.div>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>

          {/* 本章结构对照表与原理图解速览汇总 */}
          {chapterTables.length > 0 || chapterDiagrams.length > 0 ? (
            <section
              aria-label="本章结构对照表与原理图解速览"
              className="space-y-5 rounded-lg border border-hairline bg-card p-5 shadow-[var(--shadow-xs)] sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-3">
                <h4 className="font-serif-title text-lg font-bold text-ink">
                  本章结构对照表与原理图解速览
                </h4>
                <span className="mono text-xs text-ink-muted tabular-nums">
                  {totalTableCount} 张对照表 · {totalDiagramCount} 张图解
                </span>
              </div>

              {chapterTables.length > 0 ? (
                <div className="space-y-5">
                  {chapterTables.map(({ kp, seqNum, tables }) => (
                    <div key={`tbl-group-${kp.id}`} className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink-secondary">
                          <span className="mono font-bold text-subject tabular-nums">
                            #{String(seqNum).padStart(2, '0')}
                          </span>
                          <RichText
                            content={kp.title}
                            mode="inline"
                            className="learn-inherit-math"
                          />
                        </span>
                        <button
                          type="button"
                          onClick={() => onEnterKp(kp.id)}
                          className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-subject hover:underline"
                        >
                          <span>查看所属考点</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                      <LectureTables tables={tables} />
                    </div>
                  ))}
                </div>
              ) : null}

              {chapterDiagrams.length > 0 ? (
                <div className="space-y-5 border-t border-hairline pt-5">
                  {chapterDiagrams.map(({ kp, seqNum, flow, diagram }) => (
                    <div key={`diag-group-${kp.id}`} className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink-secondary">
                          <span className="mono font-bold text-subject tabular-nums">
                            #{String(seqNum).padStart(2, '0')}
                          </span>
                          <RichText
                            content={kp.title}
                            mode="inline"
                            className="learn-inherit-math"
                          />
                        </span>
                        <button
                          type="button"
                          onClick={() => onEnterKp(kp.id)}
                          className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-subject hover:underline"
                        >
                          <span>查看所属考点</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                      {flow ? (
                        <AnimatedFlowSvg
                          kpId={kp.id}
                          diagram={flow}
                          bundle={bundle}
                        />
                      ) : null}
                      {diagram ? (
                        <InteractiveDiagram
                          kpId={kp.id}
                          diagram={diagram}
                          bundle={bundle}
                          onOpenZoom={() => onOpenDiagramZoom(kp.id)}
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
            </section>
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
