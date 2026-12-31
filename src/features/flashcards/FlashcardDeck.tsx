import { useMemo, useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { Lightbulb, RefreshCw } from 'lucide-react';
import type { ModuleItem } from '@/types/subject';
import { cn } from '@/lib/cn';
import {
  escapeHtml,
  formatRichText,
  highlightInlineTokens,
  renderTexToHtml,
} from '@/lib/math';
import { EASE_ENTER } from '@/lib/motion';
import type { DeckCard } from './types';

interface FlashcardDeckProps {
  card: DeckCard;
  moduleInfo?: ModuleItem;
  total: number;
  flipped: boolean;
  /** 切卡方向：1=下一张（左滑），-1=上一张（右滑） */
  direction: 1 | -1;
  onToggleFlip: () => void;
  onStep: (delta: -1 | 1) => void;
}

/** 物理弹簧翻卡参数（题面要求 stiffness: 260, damping: 24） */
const FLIP_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 24,
  mass: 0.9,
};

/** 滑动切卡判定阈值（速度优先，位移兜底） */
const FLICK_VELOCITY_THRESHOLD = 420; // px/s
const SWIPE_DISTANCE_THRESHOLD = 90; // px
const DRAG_CLICK_GUARD_PX = 6;

/**
 * 渲染行内富文本：当整段文本本身是纯单条 $$...$$ 公式时保持行内显示，
 * 避免 highlightInlineTokens 将其放大为居中的 .math-block 框。
 */
function renderInlineRichText(raw: string): string {
  if (!raw) return '';
  const safe = escapeHtml(raw);
  const trimmed = safe.trim();
  if (/^\$\$[\s\S]+?\$\$$/.test(trimmed) && (trimmed.match(/\$\$/g)?.length ?? 0) === 2) {
    return renderTexToHtml(trimmed.slice(2, -2), false);
  }
  return highlightInlineTokens(safe);
}

/** 单张卡片内容面组件（独立持有 MotionValue，切卡时互不串扰残留位移） */
function DraggableCardStage({
  card,
  moduleInfo,
  total,
  flipped,
  onToggleFlip,
  onStep,
  reducedMotion,
}: Omit<FlashcardDeckProps, 'direction'> & { reducedMotion: boolean }) {
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-220, 0, 220], [-6, 0, 6]);
  const dragOpacity = useTransform(dragX, [-260, 0, 260], [0.78, 1, 0.78]);
  // 防止拖动松手后的 click 事件误触发翻卡
  const didDragRef = useRef(false);

  const canSwipe = total > 1 && !reducedMotion;

  const frontHtml = useMemo(() => renderInlineRichText(card.q), [card.q]);
  const backHtml = useMemo(() => formatRichText(card.a), [card.a]);
  const tipHtml = useMemo(
    () => (card.tip ? renderInlineRichText(card.tip) : ''),
    [card.tip],
  );

  const moduleBadge = moduleInfo ? `${moduleInfo.chapter} · ${moduleInfo.name}` : card.module;

  const handleDragStart = () => {
    didDragRef.current = false;
  };

  const handleDrag = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > DRAG_CLICK_GUARD_PX) {
      didDragRef.current = true;
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const ox = info.offset.x;
    const vx = info.velocity.x;

    // 拖动结束在下一帧再清除标记，避免紧随其后的 click 误翻转
    if (didDragRef.current) {
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 0);
    }

    if (total <= 1) return;

    // 速度优先；若拖向一侧后又朝反方向快速甩回，视为取消本次切卡，直接回弹
    if (Math.abs(vx) > FLICK_VELOCITY_THRESHOLD) {
      if ((ox < -12 && vx > 0) || (ox > 12 && vx < 0)) {
        return;
      }
      onStep(vx < 0 ? 1 : -1);
      return;
    }

    if (Math.abs(ox) > SWIPE_DISTANCE_THRESHOLD) {
      onStep(ox < 0 ? 1 : -1);
    }
  };

  const handleActivate = () => {
    if (didDragRef.current) {
      // 拖动结束后紧随的 click 仅被吞掉一次，随后立即复位避免影响下一次正常点击
      didDragRef.current = false;
      return;
    }
    onToggleFlip();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      onToggleFlip();
    }
  };

  const frontFaceContent = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate rounded-lg bg-subject-soft px-2.5 py-1 text-xs font-semibold text-subject">
          {moduleBadge}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-xs text-ink-muted">
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>点击翻面</span>
        </span>
      </div>

      <div className="my-auto min-w-0 py-6 text-center">
        <h3
          className="text-lg font-bold leading-snug text-ink sm:text-2xl [&_.math-inline]:max-w-full [&_.math-inline]:overflow-x-auto [&_.math-inline]:overflow-y-hidden"
          dangerouslySetInnerHTML={{ __html: frontHtml }}
        />
      </div>

      <div className="text-center text-xs text-ink-muted">
        考纲核心熟记点 · 主动回忆{total > 1 && !reducedMotion ? ' · 左右滑动切卡' : ''}
      </div>
    </>
  );

  const backFaceContent = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-subject px-2.5 py-1 text-xs font-semibold text-[var(--subject-on-accent)]">
          核心答案与速记
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-xs text-ink-muted">
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>点击翻回正面</span>
        </span>
      </div>

      <div
        className="my-auto min-w-0 py-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px] [&_.math-block]:my-2 [&_.math-block]:max-w-full [&_.math-block]:overflow-x-auto [&_.math-block]:overflow-y-hidden [&_.math-block]:px-3 [&_.math-block]:py-2 [&_.math-inline]:max-w-full [&_.math-inline]:overflow-x-auto [&_.math-inline]:overflow-y-hidden"
        dangerouslySetInnerHTML={{ __html: backHtml }}
      />

      {card.tip && (
        <div className="flex min-w-0 items-start gap-2 rounded-xl border border-subject/20 bg-subject-soft/75 px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary">
          <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-subject" aria-hidden="true" />
          <div className="min-w-0 flex-1 [&_.math-inline]:max-w-full [&_.math-inline]:overflow-x-auto [&_.math-inline]:overflow-y-hidden">
            <span className="font-semibold text-subject">速记要点：</span>
            <span dangerouslySetInnerHTML={{ __html: tipHtml }} />
          </div>
        </div>
      )}
    </>
  );

  // 减少动效模式：禁用 3D 旋转与拖拽偏移，改用柔和的淡入淡出切换正反面
  if (reducedMotion) {
    return (
      <div
        role="button"
        tabIndex={0}
        aria-label={flipped ? '闪卡背面，点击翻回正面' : '闪卡正面，点击查看答案'}
        aria-pressed={flipped}
        onClick={handleActivate}
        onKeyDown={handleKeyDown}
        className={cn(
          'cursor-pointer select-none rounded-3xl border-2 p-6 shadow-[var(--shadow-sm)] sm:p-8',
          'min-h-[300px] sm:min-h-[330px]',
          flipped
            ? 'border-subject bg-card'
            : 'border-hairline bg-card hover:border-strong',
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={flipped ? 'back' : 'front'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="flex min-h-[248px] flex-col justify-between sm:min-h-[266px]"
          >
            {flipped ? backFaceContent : frontFaceContent}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <motion.div
      drag={canSwipe ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={total > 1 ? 0.42 : 0.12}
      dragMomentum={false}
      dragSnapToOrigin
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      style={{
        x: dragX,
        rotate: dragRotate,
        opacity: dragOpacity,
        touchAction: 'pan-y',
      }}
      className={cn('cursor-pointer select-none', canSwipe && 'active:cursor-grabbing')}
    >
      <div
        role="button"
        tabIndex={0}
        aria-label={flipped ? '闪卡背面，点击翻回正面' : '闪卡正面，点击查看答案'}
        aria-pressed={flipped}
        onClick={handleActivate}
        onKeyDown={handleKeyDown}
        style={{ perspective: '1000px' }}
        className="w-full rounded-3xl outline-offset-4"
      >
        {/* 3D 物理弹簧翻转容器：采用 Grid 同格叠放，正反面自适应最大内容高度不裁切 */}
        <motion.div
          className="grid w-full"
          style={{ transformStyle: 'preserve-3d' }}
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={FLIP_SPRING}
        >
          {/* 正面 */}
          <div
            aria-hidden={flipped}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
            className={cn(
              'col-start-1 row-start-1 flex min-h-[300px] min-w-0 flex-col justify-between rounded-3xl border-2 border-hairline bg-card p-6 shadow-[var(--shadow-sm)] sm:min-h-[330px] sm:p-8',
              'transition-colors duration-150 hover:border-strong',
            )}
          >
            {frontFaceContent}
          </div>

          {/* 背面（使用高对比语义表面 + 科目主题描边，确保 KaTeX 与代码胶囊在亮暗模式下清晰可读） */}
          <div
            aria-hidden={!flipped}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className="col-start-1 row-start-1 flex min-h-[300px] min-w-0 flex-col justify-between rounded-3xl border-2 border-subject bg-card p-6 shadow-[var(--shadow-sm)] sm:min-h-[330px] sm:p-8"
          >
            {backFaceContent}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/**
 * 3D 物理弹簧闪卡舞台：支持横向橡皮筋拖拽切卡、方向感知飞入飞出与 reduced-motion 降级
 */
export function FlashcardDeck({
  card,
  moduleInfo,
  total,
  flipped,
  direction,
  onToggleFlip,
  onStep,
}: FlashcardDeckProps) {
  const prefersReducedMotion = !!useReducedMotion();

  const slideVariants = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: (dir: number) => ({ opacity: 0, x: dir * 64, scale: 0.98 }),
        animate: { opacity: 1, x: 0, scale: 1 },
        exit: (dir: number) => ({ opacity: 0, x: dir * -72, scale: 0.97 }),
      };

  return (
    <div className="mx-auto w-full max-w-2xl overflow-x-clip py-1">
      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.div
          key={card.uid}
          custom={direction}
          variants={slideVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={
            prefersReducedMotion
              ? { duration: 0.14 }
              : { duration: 0.2, ease: EASE_ENTER }
          }
        >
          <DraggableCardStage
            card={card}
            moduleInfo={moduleInfo}
            total={total}
            flipped={flipped}
            onToggleFlip={onToggleFlip}
            onStep={onStep}
            reducedMotion={prefersReducedMotion}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
