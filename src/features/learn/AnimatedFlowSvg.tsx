import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Pause, Play, RotateCcw, X } from 'lucide-react';
import type { SubjectContentBundle, SvgDiagramItem } from '@/types/subject';
import { SPRING_SNAPPY } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { RichText } from './RichText';
import {
  bindSvgHotspots,
  type SvgHotspotMeta,
  type SvgNodeExplanation,
} from './svgHotspotEngine';

gsap.registerPlugin(useGSAP);

interface AnimatedFlowSvgProps {
  kpId: string;
  diagram: SvgDiagramItem;
  bundle: SubjectContentBundle;
  /** 点击节点时可选回调（例如 kp29 与 WinHex 变体联动） */
  onNodeMatch?: (label: string) => void;
}

/** 独立记忆化 SVG 原始容器，防止父组件状态变更导致 React 重写 DOM 冲掉热点绑定与 GSAP 层 */
const SvgHtmlSurface = memo(function SvgHtmlSurface({
  html,
  className,
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * GSAP `useGSAP` 增强型 SVG 流程动画播放器
 * - 提供「播放 / 暂停」与「重播高亮」控制
 * - 通过 IntersectionObserver 离屏自动暂停，尊重 prefers-reduced-motion
 * - 顺序脉冲扫光通过独立 <g class="gsap-sweep-group"> 仅动画 transform / opacity
 * - 完整集成全量 SVG 热点点击/键盘解析引擎
 */
export function AnimatedFlowSvg({
  kpId,
  diagram,
  bundle,
  onNodeMatch,
}: AnimatedFlowSvgProps) {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const hotspotsRef = useRef<SvgHotspotMeta[]>([]);
  const overlayGroupRef = useRef<SVGGElement | null>(null);

  const shouldReduceMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [replayNonce, setReplayNonce] = useState(0);
  const [selectedInfo, setSelectedInfo] = useState<SvgNodeExplanation | null>(null);

  // 切换考点时重置局部展开态
  useEffect(() => {
    setSelectedInfo(null);
    setReplayNonce(0);
  }, [kpId]);

  const onNodeMatchRef = useRef(onNodeMatch);
  onNodeMatchRef.current = onNodeMatch;
  const [hotspotsReady, setHotspotsReady] = useState(0);

  // IntersectionObserver 监听离屏自动暂停
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 绑定 SVG 热点点击与键盘 Enter/Space 事件
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const svg = stage.querySelector('svg');
    if (!svg) return;

    const { hotspots, cleanup } = bindSvgHotspots(svg, {
      kpId,
      fallbackNote: diagram.note,
      bundle,
      onSelect: (info) => {
        setSelectedInfo(info);
        onNodeMatchRef.current?.(info.label);
      },
    });
    hotspotsRef.current = hotspots;
    setHotspotsReady((n) => n + 1);

    return () => {
      cleanup();
      hotspotsRef.current = [];
    };
  }, [kpId, diagram.svg, diagram.note, bundle]);

  const effectivelyPaused = userPaused || !isInView || Boolean(shouldReduceMotion);

  // useGSAP 绑定容器 scope：构建顺序脉冲高亮时间轴并在卸载/切换时彻底清理
  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;
      const svg = stage.querySelector('svg');
      if (!svg) return;

      // 清理旧的扫光层
      svg.querySelectorAll('[data-gsap-sweep-overlay="1"]').forEach((node) => {
        node.remove();
      });
      overlayGroupRef.current = null;
      timelineRef.current?.kill();
      timelineRef.current = null;

      if (shouldReduceMotion) return;

      const hotspots = hotspotsRef.current;
      if (hotspots.length === 0) return;

      // 创建独立的 <g> 叠加层（严守 SVG 变换必须作用于 <g> 的红线）
      const group = document.createElementNS(SVG_NS, 'g');
      group.setAttribute('data-gsap-sweep-overlay', '1');
      group.setAttribute('class', 'gsap-sweep-group');
      group.setAttribute('aria-hidden', 'true');

      const ring = document.createElementNS(SVG_NS, 'rect');
      ring.setAttribute('fill', 'none');
      ring.setAttribute('stroke', 'var(--subject-accent)');
      ring.setAttribute('stroke-width', '2.5');
      ring.setAttribute('rx', '8');
      ring.setAttribute('opacity', '1');
      group.appendChild(ring);
      svg.appendChild(group);
      overlayGroupRef.current = group;

      gsap.set(group, { opacity: 0, scale: 0.96, transformOrigin: '50% 50%' });

      const tl = gsap.timeline({
        paused: userPaused || !isInView,
        repeat: -1,
        repeatDelay: 1.4,
      });

      // 将热点元素局部 bbox 转换到根 <svg> 用户坐标系，兼容嵌套 transform / 嵌套 svg
      const toRootBBox = (element: Element, raw: DOMRect): DOMRect => {
        try {
          const graphics = element as SVGGraphicsElement;
          const elCTM = graphics.getScreenCTM?.();
          const rootCTM = svg.getScreenCTM?.();
          if (!elCTM || !rootCTM) return raw;
          const inverseRoot = rootCTM.inverse();
          const corners = [
            new DOMPoint(raw.x, raw.y),
            new DOMPoint(raw.x + raw.width, raw.y),
            new DOMPoint(raw.x, raw.y + raw.height),
            new DOMPoint(raw.x + raw.width, raw.y + raw.height),
          ].map((point) =>
            point.matrixTransform(elCTM).matrixTransform(inverseRoot),
          );
          const xs = corners.map((p) => p.x);
          const ys = corners.map((p) => p.y);
          const minX = Math.min(...xs);
          const minY = Math.min(...ys);
          const width = Math.max(...xs) - minX;
          const height = Math.max(...ys) - minY;
          return {
            x: minX,
            y: minY,
            width,
            height,
            top: minY,
            right: minX + width,
            bottom: minY + height,
            left: minX,
            toJSON: () => ({}),
          } as DOMRect;
        } catch {
          return raw;
        }
      };

      const stepNodes = hotspots;
      for (const item of stepNodes) {
        let bbox: DOMRect;
        try {
          const raw = item.element.getBBox();
          bbox = toRootBBox(item.element, raw);
        } catch {
          continue;
        }
        if (bbox.width <= 0 || bbox.height <= 0) continue;

        const rx = item.element.getAttribute('rx') ?? '8';
        tl.call(() => {
          ring.setAttribute('x', String(bbox.x - 3));
          ring.setAttribute('y', String(bbox.y - 3));
          ring.setAttribute('width', String(bbox.width + 6));
          ring.setAttribute('height', String(bbox.height + 6));
          ring.setAttribute(
            'rx',
            item.element.tagName.toLowerCase() === 'circle'
              ? String(Math.max(bbox.width, bbox.height) / 2 + 3)
              : rx,
          );
        });
        tl.fromTo(
          group,
          { opacity: 0, scale: 0.96 },
          {
            opacity: 0.92,
            scale: 1,
            duration: 0.28,
            ease: 'power2.out',
          },
        );
        tl.to(group, {
          opacity: 0,
          scale: 1.03,
          duration: 0.34,
          ease: 'power2.inOut',
        });
      }

      timelineRef.current = tl;
      if (!userPaused && isInView) {
        tl.play(0);
      }

      return () => {
        tl.kill();
        group.remove();
        overlayGroupRef.current = null;
        timelineRef.current = null;
      };
    },
    {
      scope: containerRef,
      dependencies: [kpId, diagram.svg, hotspotsReady, replayNonce, shouldReduceMotion],
    },
  );

  // 响应暂停状态与离屏变化，实时冻结或恢复 GSAP 时间轴
  useEffect(() => {
    const tl = timelineRef.current;
    if (!tl) return;
    if (effectivelyPaused) {
      tl.pause();
    } else {
      tl.play();
    }
  }, [effectivelyPaused]);

  const handleTogglePlay = useCallback(() => {
    setUserPaused((prev) => !prev);
  }, []);

  const handleReplay = useCallback(() => {
    if (shouldReduceMotion) return;
    setUserPaused(false);
    setReplayNonce((n) => n + 1);
  }, [shouldReduceMotion]);

  return (
    <figure
      ref={containerRef}
      className={cn(
        'space-y-3 rounded-lg border border-subject/35 bg-card p-4 shadow-[var(--shadow-xs)] sm:p-5',
        effectivelyPaused && 'svg-anim-paused',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-2.5">
        <figcaption className="flex items-center gap-2 text-sm font-bold text-ink">
          <span
            className={cn(
              'h-2 w-2 shrink-0 rounded-full',
              effectivelyPaused ? 'bg-ink-muted' : 'bg-ok',
            )}
            aria-hidden="true"
          />
          <span>
            <RichText content={diagram.title} mode="inline" />
          </span>
        </figcaption>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={handleTogglePlay}
            disabled={Boolean(shouldReduceMotion)}
            aria-pressed={!userPaused && !shouldReduceMotion}
            title={
              shouldReduceMotion
                ? '系统已开启减少动效，扫光动画已暂停'
                : undefined
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-subject/30 bg-subject-soft px-2.5 py-1 text-xs font-semibold text-subject transition-colors hover:border-subject disabled:cursor-not-allowed disabled:opacity-45"
          >
            {shouldReduceMotion ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>已暂停动画</span>
              </>
            ) : userPaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>播放动画</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>暂停动画</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReplay}
            disabled={Boolean(shouldReduceMotion)}
            title={
              shouldReduceMotion
                ? '系统已开启减少动效，已暂停脉冲高亮'
                : '按顺序脉冲扫过关键流程节点'
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-subtle px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>重播高亮</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-subject">
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-warn"
            aria-hidden="true"
          />
          <span>交互提示：点击图中任意流程节点，可在下方展开该步骤详细解析</span>
        </div>
        {shouldReduceMotion ? (
          <span className="text-ink-muted">已遵循系统减少动效设置（循环动画已暂停）</span>
        ) : !isInView && !userPaused ? (
          <span className="text-ink-muted">离屏已自动暂停</span>
        ) : null}
      </div>

      <div ref={stageRef} className="learn-diagram-box overflow-x-auto py-1">
        <SvgHtmlSurface html={diagram.svg} className="min-w-[540px]" />
      </div>

      <AnimatePresence mode="wait">
        {selectedInfo ? (
          <motion.div
            key={selectedInfo.title}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={shouldReduceMotion ? { duration: 0.12 } : SPRING_SNAPPY}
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
                onClick={() => setSelectedInfo(null)}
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
        <strong className="text-ink">流程要点：</strong>
        <RichText content={diagram.note} mode="inline" />
      </p>
    </figure>
  );
}
