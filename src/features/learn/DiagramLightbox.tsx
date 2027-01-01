import { memo, useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X, ZoomIn } from 'lucide-react';
import type { SubjectContentBundle, SvgDiagramItem } from '@/types/subject';
import { EASE_ENTER, SPRING_SNAPPY } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { RichText } from './RichText';
import { bindSvgHotspots, type SvgNodeExplanation } from './svgHotspotEngine';

type ZoomMode = 'fit' | '100' | '125' | '150';

const ZOOM_OPTIONS: readonly { key: ZoomMode; label: string; widthClass: string }[] = [
  { key: 'fit', label: '适应窗口', widthClass: 'w-full' },
  { key: '100', label: '100%', widthClass: 'w-[780px] max-w-none' },
  { key: '125', label: '125%', widthClass: 'w-[975px] max-w-none' },
  { key: '150', label: '150%', widthClass: 'w-[1170px] max-w-none' },
] as const;

interface DiagramLightboxProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kpId: string;
  diagram: SvgDiagramItem | null;
  bundle: SubjectContentBundle;
  onNodeMatch?: (label: string) => void;
}

const LightboxSvgSurface = memo(function LightboxSvgSurface({
  html,
  className,
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={cn('learn-diagram-box mx-auto', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

/**
 * 基于 @radix-ui/react-dialog 的全屏 SVG 图示放大查看器
 * 支持适应窗口 / 100% / 125% / 150% 缩放、亮暗双模式原生渲染、节点点击解析与 Esc 关闭。
 */
export function DiagramLightbox({
  open,
  onOpenChange,
  kpId,
  diagram,
  bundle,
  onNodeMatch,
}: DiagramLightboxProps) {
  const [zoom, setZoom] = useState<ZoomMode>('fit');
  const [selectedInfo, setSelectedInfo] = useState<SvgNodeExplanation | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const onNodeMatchRef = useRef(onNodeMatch);
  onNodeMatchRef.current = onNodeMatch;

  useEffect(() => {
    if (!open) {
      setSelectedInfo(null);
      setZoom('fit');
    }
  }, [open, kpId]);

  useEffect(() => {
    if (!open || !diagram) return;
    let cancelled = false;
    let rafId = 0;
    let attempt = 0;
    let hotspotCleanup: (() => void) | null = null;

    // 等待 Dialog Portal 完成挂载后绑定 SVG 热点；若首帧未就绪则有限次重试
    const tryBind = () => {
      if (cancelled) return;
      const stage = stageRef.current;
      const svg = stage?.querySelector('svg');
      if (stage && svg) {
        const { cleanup } = bindSvgHotspots(svg, {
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
        stage.dataset.hotspotBound = '1';
        hotspotCleanup = cleanup;
        return;
      }
      if (attempt < 40) {
        attempt += 1;
        rafId = window.requestAnimationFrame(tryBind);
      }
    };

    rafId = window.requestAnimationFrame(tryBind);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      hotspotCleanup?.();
      hotspotCleanup = null;
    };
  }, [open, kpId, diagram, bundle]);

  const activeZoomOpt =
    ZOOM_OPTIONS.find((opt) => opt.key === zoom) ?? ZOOM_OPTIONS[0];

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && diagram ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE_ENTER }}
                className="fixed inset-0 z-50 bg-[var(--backdrop-scrim)] backdrop-blur-xs"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount>
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: 10 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.97, y: 6 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.12 }
                    : { duration: 0.22, ease: EASE_ENTER }
                }
                className="fixed inset-3 z-50 m-auto flex max-h-[92vh] max-w-6xl flex-col overflow-hidden rounded-xl border border-strong bg-card shadow-[var(--shadow-lg)] sm:inset-6"
              >
                {/* 弹窗顶部工具栏 */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-subtle px-4 py-3 sm:px-6">
                  <div className="min-w-0">
                    <Dialog.Title className="flex items-center gap-2 text-sm font-bold text-ink sm:text-base">
                      <ZoomIn
                        className="h-4 w-4 shrink-0 text-subject"
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        <RichText content={diagram.title} mode="inline" />
                      </span>
                    </Dialog.Title>
                    <Dialog.Description className="mt-0.5 truncate text-xs text-ink-muted">
                      支持缩放检视与点击节点展开解析 · 按 Esc 关闭
                    </Dialog.Description>
                  </div>

                  <div className="flex items-center gap-2">
                    <div
                      className="flex items-center rounded-md border border-hairline bg-card p-0.5"
                      role="group"
                      aria-label="图示缩放比例"
                    >
                      {ZOOM_OPTIONS.map((opt) => {
                        const active = zoom === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setZoom(opt.key)}
                            aria-pressed={active}
                            className={cn(
                              'relative cursor-pointer rounded px-2.5 py-1 text-xs font-semibold transition-colors',
                              active
                                ? 'text-[var(--subject-on-accent)]'
                                : 'text-ink-secondary hover:text-ink',
                            )}
                          >
                            {active ? (
                              <motion.span
                                layoutId="learn-lightbox-zoom"
                                transition={
                                  shouldReduceMotion
                                    ? { duration: 0 }
                                    : SPRING_SNAPPY
                                }
                                className="absolute inset-0 rounded bg-subject"
                                aria-hidden="true"
                              />
                            ) : null}
                            <span className="relative z-10 whitespace-nowrap">
                              {opt.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="关闭全屏图示"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-hairline bg-card text-ink-secondary transition-colors hover:border-warn hover:text-warn"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>
                </div>

                {/* 可滚动画布区域 */}
                <div className="flex-1 space-y-4 overflow-auto bg-[var(--svg-bg)] p-4 sm:p-6">
                  <div ref={stageRef} className="overflow-x-auto pb-1">
                    <LightboxSvgSurface
                      html={diagram.svg}
                      className={activeZoomOpt.widthClass}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {selectedInfo ? (
                      <motion.div
                        key={selectedInfo.title}
                        initial={
                          shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
                        }
                        animate={
                          shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                        }
                        exit={
                          shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                        }
                        transition={
                          shouldReduceMotion ? { duration: 0.12 } : SPRING_SNAPPY
                        }
                        className="space-y-1.5 rounded-r-md border-y border-r border-l-4 border-hairline border-l-subject bg-card px-4 py-3 text-xs sm:text-sm"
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
                            className="shrink-0 cursor-pointer rounded p-0.5 text-ink-muted transition-colors hover:bg-subtle hover:text-ink"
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
                </div>

                {/* 底部读图要点栏 */}
                <div className="border-t border-hairline bg-card px-4 py-3 text-xs leading-relaxed text-ink-secondary sm:px-6 sm:text-[13px]">
                  <strong className="text-ink">读图要点：</strong>
                  <RichText content={diagram.note} mode="inline" />
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
