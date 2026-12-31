import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Binary,
  Check,
  CheckCircle2,
  Circle,
  FileText,
  FlaskConical,
  PenTool,
  PlayCircle,
  Sigma,
} from 'lucide-react';
import type {
  KnowledgePoint,
  ModuleItem,
  SubjectContentBundle,
} from '@/types/subject';
import type { SubjectKpDemoDef } from '@/types/plugins';
import { EASE_ENTER, SPRING_SNAPPY } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { getLevelBadgeClass, KP29_JPEG_SEGMENT_MAP } from './helpers';
import { RichText } from './RichText';
import { LectureTables } from './LectureTables';
import { WinHexInspector } from './WinHexInspector';
import { AnimatedFlowSvg } from './AnimatedFlowSvg';
import { InteractiveDiagram } from './InteractiveDiagram';

export type KpSubTabKey = 'core' | 'flow' | 'data' | 'lab';

interface KnowledgeSheetProps {
  subjectId: string;
  bundle: SubjectContentBundle;
  kp: KnowledgePoint;
  seqNum: number;
  mod: ModuleItem;
  modDoneCount: number;
  modTotalCount: number;
  mastered: boolean;
  direction: number;
  subTab: KpSubTabKey;
  onSubTabChange: (tab: KpSubTabKey) => void;
  showAll: boolean;
  onToggleShowAll: () => void;
  kpDemo: SubjectKpDemoDef | null;
  hexVariantKey?: string;
  onHexVariantChange: (kpId: string, variantKey: string) => void;
  onToggleMastered: (kpId: string) => void;
  onStartModulePractice: (moduleId: string) => void;
  onOpenDiagramZoom: () => void;
  prevKp: KnowledgePoint | null;
  nextKp: KnowledgePoint | null;
  onNavigateKp: (kpId: string) => void;
}

const sheetVariants = {
  enter: ({ direction, reduced }: { direction: number; reduced: boolean }) =>
    reduced
      ? { opacity: 0 }
      : { opacity: 0, x: direction >= 0 ? 22 : -22 },
  center: { opacity: 1, x: 0 },
  exit: ({ direction, reduced }: { direction: number; reduced: boolean }) =>
    reduced
      ? { opacity: 0 }
      : { opacity: 0, x: direction >= 0 ? -18 : 18 },
};

/**
 * 单考点专题精讲卡片
 * - AnimatePresence 方向感知翻页（仅 transform / opacity）
 * - 内部聚焦分栏含 layoutId 弹簧活动标签与单页全览切换
 * - 保留 kp29 特殊排布（WinHex 置于图示分栏内并与 SVG 标记段点击联动）
 * - 底部确认反馈动效、本专题刷题按钮与上/下一考点导航卡
 */
export function KnowledgeSheet({
  subjectId,
  bundle,
  kp,
  seqNum,
  mod,
  modDoneCount,
  modTotalCount,
  mastered,
  direction,
  subTab,
  onSubTabChange,
  showAll,
  onToggleShowAll,
  kpDemo,
  hexVariantKey,
  onHexVariantChange,
  onToggleMastered,
  onStartModulePractice,
  onOpenDiagramZoom,
  prevKp,
  nextKp,
  onNavigateKp,
}: KnowledgeSheetProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [confirmFeedback, setConfirmFeedback] = useState<'none' | 'done' | 'undone'>('none');
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setConfirmFeedback('none');
  }, [kp.id]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const handleMasterClick = useCallback(() => {
    const nextState = !mastered;
    onToggleMastered(kp.id);
    setConfirmFeedback(nextState ? 'done' : 'undone');
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setConfirmFeedback('none');
    }, 1400);
  }, [kp.id, mastered, onToggleMastered]);

  const detailData = bundle.detailedLectures[kp.id];
  const sections = detailData?.sections ?? [];
  const diagram = bundle.kpDiagrams[kp.id] ?? null;
  const flowSvg = bundle.flowDiagrams[kp.id] ?? null;
  const tables = bundle.lectureTables[kp.id] ?? [];
  const hexCard = bundle.hexAnnotations[kp.id] ?? null;
  const hasInteractiveDemo = Boolean(kpDemo);

  // 严格保留 kp29 特殊排布：WinHex 卡片放在图示分栏内
  const hexInFlowPane = kp.id === 'kp29' && Boolean(hexCard);
  const hasFlowTab = Boolean(flowSvg || diagram);
  const hasDataTab = Boolean(tables.length > 0 || (hexCard && !hexInFlowPane));
  const hasLabTab = Boolean(hasInteractiveDemo || detailData?.example);

  const subTabs = useMemo(() => {
    const list: { key: KpSubTabKey; label: string; badge: string }[] = [
      { key: 'core', label: '核心精讲', badge: `${sections.length}节` },
    ];
    if (hasFlowTab) {
      list.push({
        key: 'flow',
        label: hexInFlowPane
          ? '原理图示与 WinHex'
          : flowSvg
            ? '流程动画与图示'
            : '原理图示',
        badge: hexInFlowPane ? '逐字节' : flowSvg ? '动画' : '图示',
      });
    }
    if (hasDataTab) {
      list.push({
        key: 'data',
        label: hexCard && !hexInFlowPane ? '结构表与 WinHex' : '结构对照表',
        badge: hexCard && !hexInFlowPane ? '逐字节' : `${tables.length}表`,
      });
    }
    if (hasLabTab) {
      list.push({
        key: 'lab',
        label: hasInteractiveDemo ? '交互沙盒与例题' : '课件例题',
        badge: hasInteractiveDemo ? '互动' : '算例',
      });
    }
    return list;
  }, [
    sections.length,
    hasFlowTab,
    hexInFlowPane,
    flowSvg,
    hasDataTab,
    hexCard,
    tables.length,
    hasLabTab,
    hasInteractiveDemo,
  ]);

  const effectiveSubTab: KpSubTabKey = subTabs.some((t) => t.key === subTab)
    ? subTab
    : 'core';
  const showPane = (key: KpSubTabKey) => showAll || effectiveSubTab === key;

  // kp29 SVG 点击 → 联动切换 WinHex 标记段变体
  const handleDiagramNodeMatch = useCallback(
    (label: string) => {
      if (kp.id !== 'kp29') return;
      const upper = label.toUpperCase();
      for (const [kw, vKey] of KP29_JPEG_SEGMENT_MAP) {
        if (upper.includes(kw)) {
          onHexVariantChange('kp29', vKey);
          break;
        }
      }
    },
    [kp.id, onHexVariantChange],
  );

  const DemoComponent = kpDemo?.component ?? null;
  const roadmap = bundle.chapterRoadmap[mod.id] ?? '';

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      custom={{ direction, reduced: shouldReduceMotion }}
    >
      <motion.div
        key={kp.id}
        custom={{ direction, reduced: shouldReduceMotion }}
        variants={sheetVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={
          shouldReduceMotion
            ? { duration: 0.12 }
            : { duration: 0.22, ease: EASE_ENTER }
        }
        className="space-y-5"
      >
        {/* 专题章节上下文横条 */}
        <div className="flex flex-col justify-between gap-2 border-b-2 border-ink pb-3 pt-0.5 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <div className="flex items-baseline gap-2.5">
              <span className="mono text-xs font-semibold text-subject">
                {mod.chapter}
              </span>
              <h3 className="font-serif-title text-lg font-bold text-ink sm:text-xl">
                {mod.name}
              </h3>
            </div>
            {roadmap ? (
              <p className="text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                {roadmap}
              </p>
            ) : null}
          </div>
          <div
            className={cn(
              'mono shrink-0 text-xs font-semibold tabular-nums',
              modDoneCount === modTotalCount ? 'text-ok' : 'text-ink-secondary',
            )}
          >
            本专题已掌握 {modDoneCount} / {modTotalCount}
          </div>
        </div>

        {/* 主精讲卡片 */}
        <article
          id={`card-${kp.id}`}
          className={cn(
            'overflow-hidden rounded-lg border bg-card shadow-[var(--shadow-xs)]',
            mastered ? 'border-ok/55' : 'border-hairline',
          )}
        >
          {/* 卡片头 */}
          <div className="space-y-2.5 border-b border-hairline bg-card px-5 py-5 sm:px-7 sm:py-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mono text-xs font-bold text-subject tabular-nums">
                  #{String(seqNum).padStart(2, '0')}
                </span>
                <span
                  className={cn(
                    'rounded border px-2 py-0.5 text-[11.5px] font-semibold',
                    getLevelBadgeClass(kp.level),
                  )}
                >
                  {kp.level}
                </span>
                {flowSvg ? (
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-ok">
                    <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    SVG 流程动画
                  </span>
                ) : null}
                {hexCard ? (
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-warn">
                    <Binary className="h-3 w-3" aria-hidden="true" />
                    WinHex
                  </span>
                ) : null}
                {hasInteractiveDemo ? (
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-subject">
                    <FlaskConical className="h-3 w-3" aria-hidden="true" />
                    交互沙盒
                  </span>
                ) : null}
              </div>

              <motion.button
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                onClick={handleMasterClick}
                aria-pressed={mastered}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors',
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
                <span>
                  {confirmFeedback === 'done'
                    ? '已记录掌握'
                    : confirmFeedback === 'undone'
                      ? '已取消掌握'
                      : mastered
                        ? '已掌握'
                        : '标记已掌握'}
                </span>
              </motion.button>
            </div>

            <h4 className="font-serif-title text-xl font-bold leading-snug text-ink sm:text-[22px]">
              <RichText
                content={kp.title}
                mode="inline"
                className="learn-inherit-math"
              />
            </h4>
            <p className="text-sm leading-[1.8] text-ink-secondary sm:text-[15px]">
              <RichText content={kp.summary} mode="inline" />
            </p>
          </div>

          {/* 内部聚焦分栏 Tab 条（带 layoutId 弹簧活动指示器 + 单页全览切换） */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-subtle px-5 py-2.5 sm:px-7">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="考点内容分栏"
            >
              {subTabs.map((t) => {
                const active = !showAll && effectiveSubTab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      if (showAll) onToggleShowAll();
                      onSubTabChange(t.key);
                    }}
                    className={cn(
                      'relative inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors',
                      active
                        ? 'border-subject text-[var(--subject-on-accent)] shadow-[var(--shadow-xs)]'
                        : 'border-hairline bg-card text-ink-secondary hover:border-subject hover:text-ink',
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId={`learn-subtab-${subjectId}`}
                        transition={
                          shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                        }
                        className="absolute inset-0 rounded-[5px] bg-subject"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">{t.label}</span>
                    <span
                      className={cn(
                        'mono relative z-10 rounded px-1.5 py-0.5 text-[10px] tabular-nums',
                        active
                          ? 'bg-card/20 text-[var(--subject-on-accent)]'
                          : 'bg-subtle text-ink-muted',
                      )}
                    >
                      {t.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            {subTabs.length > 1 ? (
              <button
                type="button"
                onClick={onToggleShowAll}
                aria-pressed={showAll}
                className={cn(
                  'cursor-pointer rounded border px-2.5 py-1 text-[11.5px] font-medium transition-colors',
                  showAll
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-hairline bg-card text-ink-secondary hover:border-ink hover:text-ink',
                )}
              >
                {showAll ? '返回分栏视图' : '单页全览'}
              </button>
            ) : null}
          </div>

          {/* 卡片内容区 */}
          <div className="space-y-6 bg-canvas/55 px-5 py-6 sm:px-7">
            {/* 分栏 1：核心精讲 */}
            {showPane('core') ? (
              <div className="space-y-5">
                {sections.length > 0 ? (
                  <div className="divide-y divide-hairline rounded-lg border border-hairline bg-card px-5 sm:px-6">
                    {sections.map(([secTitle, secBody], idx) => (
                      <section key={`${secTitle}-${idx}`} className="py-5">
                        <div className="mb-3 flex items-baseline gap-2.5">
                          <span className="mono shrink-0 text-xs font-bold text-subject tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h5 className="text-sm font-bold leading-snug text-ink sm:text-[15.5px]">
                            {secTitle.replace(/^\d+\.\s*/, '')}
                          </h5>
                        </div>
                        <RichText content={secBody} mode="block" />
                      </section>
                    ))}
                  </div>
                ) : kp.details && kp.details.length > 0 ? (
                  <div className="rounded-lg border border-hairline bg-card p-5 sm:p-6">
                    <ul className="space-y-2.5">
                      {kp.details.map((line, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-[1.85] text-ink-secondary sm:text-[15px]"
                        >
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-subject"
                            aria-hidden="true"
                          />
                          <div className="flex-1">
                            <RichText content={line} mode="inline" />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {kp.formula ? (
                  <div className="space-y-2 overflow-x-auto rounded-r-md border-y border-r border-l-4 border-hairline border-l-subject bg-subtle px-5 py-4 text-sm text-ink">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-subject">
                      <Sigma className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>核心公式与参数</span>
                    </div>
                    <div className="text-[13.5px] leading-[2] sm:text-sm">
                      <RichText content={kp.formula} mode="inline" />
                    </div>
                  </div>
                ) : null}

                <div className="flex items-start gap-3 rounded-r-md border-y border-r border-l-4 border-warn/30 border-l-warn bg-warn-soft p-4 text-sm leading-[1.8] text-ink">
                  <AlertCircle
                    className="mt-1 h-4 w-4 shrink-0 text-warn"
                    aria-hidden="true"
                  />
                  <div>
                    <strong className="font-bold text-warn">
                      考纲要点与易错提示：
                    </strong>
                    <RichText content={kp.examTip} mode="inline" />
                  </div>
                </div>
              </div>
            ) : null}

            {/* 分栏 2：流程动画与图示（kp29 额外内嵌 WinHex 卡） */}
            {hasFlowTab && showPane('flow') ? (
              <div className="space-y-5">
                {flowSvg ? (
                  <AnimatedFlowSvg
                    kpId={kp.id}
                    diagram={flowSvg}
                    bundle={bundle}
                    onNodeMatch={handleDiagramNodeMatch}
                  />
                ) : null}

                {diagram ? (
                  <InteractiveDiagram
                    kpId={kp.id}
                    diagram={diagram}
                    bundle={bundle}
                    onOpenZoom={onOpenDiagramZoom}
                    onNodeMatch={handleDiagramNodeMatch}
                  />
                ) : null}

                {hexInFlowPane && hexCard ? (
                  <WinHexInspector
                    kpId={kp.id}
                    annotation={hexCard}
                    variantKey={hexVariantKey}
                    onVariantChange={(nextKey) => onHexVariantChange(kp.id, nextKey)}
                  />
                ) : null}
              </div>
            ) : null}

            {/* 分栏 3：结构对照表与 WinHex */}
            {hasDataTab && showPane('data') ? (
              <div className="space-y-5">
                {tables.length > 0 ? <LectureTables tables={tables} /> : null}
                {!hexInFlowPane && hexCard ? (
                  <WinHexInspector
                    kpId={kp.id}
                    annotation={hexCard}
                    variantKey={hexVariantKey}
                    onVariantChange={(nextKey) => onHexVariantChange(kp.id, nextKey)}
                  />
                ) : null}
              </div>
            ) : null}

            {/* 分栏 4：交互沙盒与课件例题 */}
            {hasLabTab && showPane('lab') ? (
              <div className="space-y-5">
                {DemoComponent ? (
                  <div className="space-y-3 rounded-lg border border-subject/30 bg-card p-4 shadow-[var(--shadow-xs)] sm:p-5">
                    <div className="flex items-center gap-2 border-b border-hairline pb-2.5 text-sm font-bold text-subject">
                      <FlaskConical
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{kpDemo?.title || '内嵌交互沙盒'}</span>
                    </div>
                    <Suspense
                      fallback={
                        <div className="rounded-md border border-dashed border-strong bg-subtle px-4 py-8 text-center text-xs text-ink-muted">
                          正在按需加载交互沙盒组件...
                        </div>
                      }
                    >
                      <DemoComponent />
                    </Suspense>
                  </div>
                ) : null}

                {detailData?.example ? (
                  <div className="space-y-3 rounded-r-md border-y border-r border-l-4 border-hairline border-l-subject bg-card p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-subject">
                      <FileText
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>课件实例与算例拆解</span>
                    </div>
                    <RichText content={detailData.example} mode="block" />
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* 底部操作栏：原地确认掌握 + 刷本专题练习题 */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
              <motion.button
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                animate={
                  confirmFeedback === 'done' && !shouldReduceMotion
                    ? { scale: [1, 1.04, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.24, ease: EASE_ENTER }}
                onClick={handleMasterClick}
                aria-pressed={mastered}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
                  mastered
                    ? 'bg-ok text-[var(--p-slate-0)] dark:text-[var(--p-slate-950)] hover:opacity-90'
                    : 'border border-hairline bg-card text-ink hover:border-ok hover:text-ok',
                )}
              >
                {confirmFeedback === 'done' ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : mastered ? (
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {confirmFeedback === 'done'
                    ? '已标记为已掌握'
                    : confirmFeedback === 'undone'
                      ? '已移回待复习'
                      : mastered
                        ? '已掌握（点击取消）'
                        : '标记为已掌握'}
                </span>
              </motion.button>

              <button
                type="button"
                onClick={() => onStartModulePractice(kp.module)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-subject/25 bg-subject-soft px-4 py-2 text-xs font-semibold text-subject transition-colors hover:border-subject sm:text-sm"
              >
                <PenTool className="h-4 w-4" aria-hidden="true" />
                <span>刷本专题练习题</span>
              </button>
            </div>
          </div>
        </article>

        {/* 上一考点 / 下一考点导航卡 */}
        <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
          {prevKp ? (
            <button
              type="button"
              onClick={() => onNavigateKp(prevKp.id)}
              className="group cursor-pointer rounded-lg border border-hairline bg-card px-4 py-3.5 text-left transition-colors hover:border-subject"
            >
              <div className="mb-1 flex items-center gap-1 text-[11px] text-ink-muted">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>上一考点</span>
              </div>
              <div className="line-clamp-1 text-sm font-semibold text-ink transition-colors group-hover:text-subject">
                <RichText
                  content={prevKp.title}
                  mode="inline"
                  className="learn-inherit-math"
                />
              </div>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextKp ? (
            <button
              type="button"
              onClick={() => onNavigateKp(nextKp.id)}
              className="group cursor-pointer rounded-lg border border-hairline bg-card px-4 py-3.5 text-right transition-colors hover:border-subject"
            >
              <div className="mb-1 flex items-center justify-end gap-1 text-[11px] text-ink-muted">
                <span>下一考点</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
              <div className="line-clamp-1 text-sm font-semibold text-ink transition-colors group-hover:text-subject">
                <RichText
                  content={nextKp.title}
                  mode="inline"
                  className="learn-inherit-math"
                />
              </div>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
