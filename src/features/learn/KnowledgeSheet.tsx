import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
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
import { handleTabListKeyDown } from '@/lib/tabKeyboard';
import { cn } from '@/lib/cn';
import { getLevelBadgeClass, KP29_JPEG_SEGMENT_MAP } from './helpers';
import { RichText } from './RichText';
import { LectureTables } from './LectureTables';
import { WinHexInspector } from './WinHexInspector';
import { AnimatedFlowSvg } from './AnimatedFlowSvg';
import { InteractiveDiagram } from './InteractiveDiagram';
import { PairedExamQaList } from './PairedExamQaList';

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
 * - 底部保留原地确认掌握反馈与本专题刷题入口（上下考点切换统一使用顶部栏）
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
}: KnowledgeSheetProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [confirmFeedback, setConfirmFeedback] = useState<'none' | 'done' | 'undone'>('none');
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setConfirmFeedback('none');
    // 切换考点时清除上一考点尚未触发的反馈复位定时器
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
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
  const examItems = detailData?.examItems ?? [];
  const hasExamItems = examItems.length > 0;
  const diagram = bundle.kpDiagrams[kp.id] ?? null;
  const flowSvg = bundle.flowDiagrams[kp.id] ?? null;
  const tables = bundle.lectureTables[kp.id] ?? [];
  const hexCard = bundle.hexAnnotations[kp.id] ?? null;
  const hasInteractiveDemo = Boolean(kpDemo);

  // 严格保留 kp29 特殊排布：WinHex 卡片放在图示分栏内
  const hexInFlowPane = kp.id === 'kp29' && Boolean(hexCard);
  const hasFlowTab = Boolean(flowSvg || diagram);
  const hasDataTab = Boolean(tables.length > 0 || (hexCard && !hexInFlowPane));
  // 课件例题已内联到「核心精讲」正文下方，交互沙盒标签仅在存在专属沙盒组件时展示
  const hasLabTab = hasInteractiveDemo;

  const subTabs = useMemo(() => {
    const list: { key: KpSubTabKey; label: string; badge: string }[] = [
      {
        key: 'core',
        label: hasExamItems && sections.length === 0 ? '真题与解析' : '核心精讲',
        badge:
          hasExamItems && sections.length === 0
            ? `${examItems.length}题`
            : `${sections.length}节`,
      },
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
        label: '交互沙盒',
        badge: '互动',
      });
    }
    return list;
  }, [
    hasExamItems,
    examItems.length,
    sections.length,
    hasFlowTab,
    hexInFlowPane,
    flowSvg,
    hasDataTab,
    hexCard,
    tables.length,
    hasLabTab,
  ]);

  const subTabKeys = useMemo(() => subTabs.map((t) => t.key), [subTabs]);
  const effectiveSubTab: KpSubTabKey = subTabs.some((t) => t.key === subTab)
    ? subTab
    : 'core';
  const showPane = (key: KpSubTabKey) => showAll || effectiveSubTab === key;
  const handleSubTabSelect = useCallback(
    (nextKey: KpSubTabKey) => {
      if (showAll) onToggleShowAll();
      onSubTabChange(nextKey);
    },
    [onSubTabChange, onToggleShowAll, showAll],
  );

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
        className="space-y-6"
      >
        {/* 顶部章节导图（直接铺展在画布上，去掉厚重横条与嵌套白卡） */}
        <div className="flex flex-col justify-between gap-2.5 border-b border-hairline pb-4 pt-1 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="mono text-xs font-bold tracking-wide text-subject">
                {mod.chapter}
              </span>
              <h3 className="font-serif-title text-xl font-bold leading-snug tracking-tight text-ink sm:text-[23px]">
                {mod.name}
              </h3>
            </div>
            {roadmap ? (
              <p className="max-w-3xl text-xs leading-relaxed text-ink-secondary sm:text-[13.5px]">
                <RichText content={roadmap} mode="inline" />
              </p>
            ) : null}
          </div>
          <div
            className={cn(
              'mono shrink-0 text-xs font-semibold tabular-nums',
              modDoneCount === modTotalCount ? 'text-ok' : 'text-ink-muted',
            )}
          >
            本专题已掌握{' '}
            <span className="text-ink">
              {modDoneCount} / {modTotalCount}
            </span>
          </div>
        </div>

        {/* 主精讲纸面（单层清爽阅读底面，彻底去除三层套娃卡片） */}
        <article
          id={`card-${kp.id}`}
          className={cn(
            'overflow-hidden rounded-xl border bg-card',
            mastered ? 'border-ok/45' : 'border-hairline',
          )}
        >
          {/* 头部导读区 */}
          <div className="space-y-3.5 px-6 pb-6 pt-7 sm:px-9 sm:pb-7 sm:pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="mono text-sm font-bold text-subject tabular-nums">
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
                {flowSvg ? (
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-ok">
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

            <div className="space-y-2.5">
              <h4 className="font-serif-title text-[23px] font-bold leading-snug tracking-tight text-ink sm:text-[27px]">
                <RichText
                  content={kp.title}
                  mode="inline"
                  className="learn-inherit-math"
                />
              </h4>
              <p className="max-w-4xl text-[14.5px] leading-[1.85] text-ink-secondary sm:text-[15.5px]">
                <RichText content={kp.summary} mode="inline" />
              </p>
            </div>
          </div>

          {/* 内部聚焦分栏 Tab 条（轻量底色带 + layoutId 弹簧活动指示器 + 单页全览切换） */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-y border-hairline bg-subtle/50 px-6 py-2.5 sm:px-9">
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
                    id={`kp-subtab-${subjectId}-${t.key}`}
                    aria-selected={active}
                    aria-controls={`kp-subtab-panel-${subjectId}-${t.key}`}
                    tabIndex={active ? 0 : -1}
                    data-tab-key={t.key}
                    onKeyDown={(e) =>
                      handleTabListKeyDown(e, {
                        keys: subTabKeys,
                        current: t.key,
                        onSelect: handleSubTabSelect,
                      })
                    }
                    onClick={() => handleSubTabSelect(t.key)}
                    className={cn(
                      'relative inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors',
                      active
                        ? 'text-[var(--subject-on-accent)] shadow-[var(--shadow-xs)]'
                        : 'text-ink-secondary hover:bg-card/80 hover:text-ink',
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId={`learn-subtab-${subjectId}`}
                        transition={
                          shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                        }
                        className="pointer-events-none absolute inset-0 rounded-md bg-subject"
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
                  'cursor-pointer rounded-md border px-2.5 py-1 text-[11.5px] font-medium transition-colors',
                  showAll
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-hairline bg-card text-ink-secondary hover:border-ink hover:text-ink',
                )}
              >
                {showAll ? '返回分栏视图' : '单页全览'}
              </button>
            ) : null}
          </div>

          {/* 阅读内容区：直接铺展在清爽纸面上，建立四类内容视觉分型 */}
          <div className="learn-reading-surface space-y-8 bg-card px-6 py-7 sm:px-9 sm:py-8">
            {/* 分栏 1：核心精讲 */}
            {showPane('core') ? (
              <div
                id={`kp-subtab-panel-${subjectId}-core`}
                role="tabpanel"
                aria-labelledby={`kp-subtab-${subjectId}-core`}
                className="space-y-7"
              >
                {/* 分型 1：精讲正文直接铺展，靠等宽编号、清晰节标题与细横线建立刊物节奏 */}
                {sections.length > 0 ? (
                  <div className="divide-y divide-hairline">
                    {sections.map(([secTitle, secBody], idx) => (
                      <section
                        key={`${secTitle}-${idx}`}
                        className="py-6 first:pt-0 last:pb-0"
                      >
                        <div className="mb-3 flex items-baseline gap-3">
                          <span className="mono shrink-0 text-xs font-bold tracking-wider text-subject tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h5 className="text-[15.5px] font-bold leading-snug text-ink sm:text-[17px]">
                            <RichText
                              content={secTitle.replace(/^\d+\.\s*/, '')}
                              mode="inline"
                              className="learn-inherit-math"
                            />
                          </h5>
                        </div>
                        <div className="sm:pl-8">
                          <RichText content={secBody} mode="block" />
                        </div>
                      </section>
                    ))}
                  </div>
                ) : kp.details && kp.details.length > 0 ? (
                  <ul className="space-y-3">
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
                ) : null}

                {/* 分型 3：数学公式 / 关键代码 —— 微凹等宽纸面块（无四周边框） */}
                {kp.formula ? (
                  <div className="learn-formula-well space-y-2 rounded-lg px-3.5 py-3 text-sm text-ink sm:px-5 sm:py-4">
                    <div className="flex items-center gap-1.5 font-sans text-xs font-bold tracking-wide text-subject">
                      <Sigma className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>核心公式与参数</span>
                    </div>
                    <div className="min-w-0 overflow-x-auto pb-1.5 text-[15.5px] leading-[2.15] sm:text-[17px]">
                      <RichText content={kp.formula} mode="formula" />
                    </div>
                  </div>
                ) : null}

                {/* 分型 2：考点提示 / 易错点 —— 左侧彩色强调竖条 + 轻底色带（无四周边框） */}
                <div className="flex items-start gap-3 rounded-r-lg border-l-[3px] border-l-warn bg-warn-soft/75 px-5 py-4 text-sm leading-[1.8] text-ink">
                  <AlertCircle
                    className="mt-1 h-4 w-4 shrink-0 text-warn"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <strong className="font-bold text-warn">
                      考纲要点与易错提示：
                    </strong>
                    <RichText content={kp.examTip} mode="inline" />
                  </div>
                </div>

                {/* 历年真题成对问答（默认收起解析便于自测，单题点击紧贴下方展开） */}
                {hasExamItems ? (
                  <PairedExamQaList
                    paperId={kp.id}
                    items={examItems}
                    reviewNote={detailData?.example}
                  />
                ) : null}

                {/* 分型 4：课件例题 / 真题模板 —— 直接紧贴核心精讲正文下方展示，不再拆到独立子标签 */}
                {!hasExamItems && detailData?.example ? (
                  <div className="learn-example-well space-y-3.5 rounded-xl bg-subtle/80 px-5 py-5 sm:px-6 sm:py-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-subject-soft px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-subject">
                        <FileText
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>课件例题 / 真题模板</span>
                      </span>
                      <span className="text-xs text-ink-muted">
                        参考解题与作答结构
                      </span>
                    </div>
                    <RichText content={detailData.example} mode="block" />
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* 分栏 2：流程动画与图示（kp29 额外内嵌 WinHex 卡） */}
            {hasFlowTab && showPane('flow') ? (
              <div
                id={`kp-subtab-panel-${subjectId}-flow`}
                role="tabpanel"
                aria-labelledby={`kp-subtab-${subjectId}-flow`}
                className="space-y-6"
              >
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
              <div
                id={`kp-subtab-panel-${subjectId}-data`}
                role="tabpanel"
                aria-labelledby={`kp-subtab-${subjectId}-data`}
                className="space-y-6"
              >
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

            {/* 分栏 4：交互沙盒（仅在存在专属沙盒组件时显示，课件例题已内联至核心精讲） */}
            {hasLabTab && showPane('lab') ? (
              <div
                id={`kp-subtab-panel-${subjectId}-lab`}
                role="tabpanel"
                aria-labelledby={`kp-subtab-${subjectId}-lab`}
                className="space-y-6"
              >
                {DemoComponent ? (
                  <div className="space-y-3 border-b border-hairline pb-6 last:border-b-0 last:pb-0">
                    <div className="flex items-center gap-2 text-sm font-bold text-subject">
                      <FlaskConical
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{kpDemo?.title || '内嵌交互沙盒'}</span>
                    </div>
                    <Suspense
                      fallback={
                        <div className="rounded-lg bg-subtle px-4 py-8 text-center text-xs text-ink-muted">
                          正在按需加载交互沙盒组件...
                        </div>
                      }
                    >
                      <DemoComponent />
                    </Suspense>
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* 底部操作栏：原地确认掌握 + 刷本专题练习题 */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-6">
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
      </motion.div>
    </AnimatePresence>
  );
}
