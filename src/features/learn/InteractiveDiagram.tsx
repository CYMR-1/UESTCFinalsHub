import { memo, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Layers, Maximize2, X } from 'lucide-react';
import type { SubjectContentBundle, SvgDiagramItem } from '@/types/subject';
import { EASE_ENTER } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { RichText } from './RichText';
import { bindSvgHotspots, type SvgNodeExplanation } from './svgHotspotEngine';

interface InteractiveDiagramProps {
  kpId: string;
  diagram: SvgDiagramItem;
  bundle: SubjectContentBundle;
  /** 打开全屏放大查看器回调 */
  onOpenZoom: () => void;
  /** 点击图中节点时触发（用于 kp29 与 WinHex 变体联动） */
  onNodeMatch?: (label: string) => void;
}

/** 记忆化原始 SVG 容器，避免点击节点更新状态时冲掉热点类与事件监听 */
const DiagramSvgSurface = memo(function DiagramSvgSurface({
  html,
}: {
  html: string;
}) {
  return (
    <div
      className="min-w-[540px]"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

/**
 * 静态原理图示交互舞台
 * 支持点击/键盘激活节点、弹簧展开节点详情与全屏 Lightbox 放大查看。
 */
export function InteractiveDiagram({
  kpId,
  diagram,
  bundle,
  onOpenZoom,
  onNodeMatch,
}: InteractiveDiagramProps) {
  const figureRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isInView, setIsInView] = useState(true);
  const [selectedInfo, setSelectedInfo] = useState<SvgNodeExplanation | null>(null);

  const onNodeMatchRef = useRef(onNodeMatch);
  onNodeMatchRef.current = onNodeMatch;
  const clearHotspotRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setSelectedInfo(null);
  }, [kpId]);

  useEffect(() => {
    const el = figureRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const svg = stage.querySelector('svg');
    if (!svg) return;

    const { clearActive, cleanup } = bindSvgHotspots(svg, {
      kpId,
      fallbackNote: diagram.note,
      bundle,
      onSelect: (info) => {
        setSelectedInfo(info);
        if (info) {
          onNodeMatchRef.current?.(info.label);
        }
      },
    });
    clearHotspotRef.current = clearActive;
    return () => {
      clearHotspotRef.current = null;
      cleanup();
    };
  }, [kpId, diagram.svg, diagram.note, bundle]);

  return (
    <figure
      ref={figureRef}
      className={cn(
        'space-y-3 rounded-lg border border-hairline bg-card p-4 shadow-[var(--shadow-xs)] sm:p-5',
        (!isInView || shouldReduceMotion) && 'svg-anim-paused',
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-hairline pb-2.5">
        <figcaption className="flex items-center gap-2 text-sm font-bold text-ink">
          <Layers className="h-4 w-4 shrink-0 text-subject" aria-hidden="true" />
          <span>
            <RichText content={diagram.title} mode="inline" />
          </span>
        </figcaption>
        <button
          type="button"
          onClick={onOpenZoom}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-hairline bg-subtle px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-subject hover:text-subject"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>放大查看</span>
        </button>
      </div>

      <div ref={stageRef} className="learn-diagram-box overflow-x-auto py-1">
        <DiagramSvgSurface html={diagram.svg} />
      </div>

      {/* 仅首次展开/收起保留轻动画；已展开切换节点时原地零延迟更新文案 */}
      <AnimatePresence initial={false}>
        {selectedInfo ? (
          <motion.div
            key="svg-node-detail-panel"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -2 }}
            transition={{ duration: shouldReduceMotion ? 0.08 : 0.12, ease: EASE_ENTER }}
            className="space-y-1.5 rounded-r-md border-y border-r border-l-4 border-hairline border-l-subject bg-subtle px-4 py-3 text-xs sm:text-[13px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-1.5 font-bold text-subject">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-warn"
                  aria-hidden="true"
                />
                <span>
                  <RichText content={selectedInfo.title} mode="inline" />
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  clearHotspotRef.current?.();
                  setSelectedInfo(null);
                }}
                aria-label="关闭节点详情"
                className="shrink-0 cursor-pointer rounded p-0.5 text-ink-muted transition-colors hover:bg-card hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="leading-[1.75] text-ink">
              <RichText content={selectedInfo.desc} mode="inline" />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <p className="border-t border-hairline pt-2 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
        <strong className="text-ink">读图要点：</strong>
        <RichText content={diagram.note} mode="inline" />
      </p>
    </figure>
  );
}
