import { motion } from 'motion/react';
import { cn } from '@/lib/cn';
import { SPRING_GENTLE } from '@/lib/motion';

/** 进度条语义色调 */
export type ProgressBarTone = 'subject' | 'accent' | 'ok' | 'amber' | 'warn';

/** 进度条粗细 */
export type ProgressBarSize = 'xs' | 'sm' | 'md';

const FILL_CLASSES: Record<ProgressBarTone, string> = {
  subject: 'bg-[var(--subject-accent)]',
  accent: 'bg-[var(--accent-primary)]',
  ok: 'bg-[var(--status-ok)]',
  amber: 'bg-[var(--status-amber)]',
  warn: 'bg-[var(--status-warn)]',
};

const TRACK_SIZE_CLASSES: Record<ProgressBarSize, string> = {
  xs: 'h-[3px]',
  sm: 'h-1.5',
  md: 'h-2.5',
};

export interface ProgressBarProps {
  /** 当前数值 */
  value: number;
  /** 最大值 */
  max?: number;
  /** 无障碍标签或可见标题 */
  label?: string;
  /** 是否在顶部行显示标题与数值百分比 */
  showHeader?: boolean;
  /** 视觉色调 */
  tone?: ProgressBarTone;
  /** 高度规格 */
  size?: ProgressBarSize;
  /** 是否去掉轨道圆角（适合贴合报头底边） */
  flush?: boolean;
  className?: string;
}

/**
 * GPU 合成弹簧进度条
 * 严格使用 `transform: scaleX(...)` + `origin-left`，严禁动画 `width`。
 */
export function ProgressBar({
  value,
  max = 100,
  label = '学习进度',
  showHeader = false,
  tone = 'subject',
  size = 'sm',
  flush = false,
  className,
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 1;
  const clampedValue = Math.min(Math.max(value, 0), safeMax);
  const ratio = clampedValue / safeMax;
  const percent = Math.round(ratio * 100);

  return (
    <div className={cn('w-full', className)}>
      {showHeader ? (
        <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs">
          <span className="font-medium text-[var(--ink-secondary)]">{label}</span>
          <span className="mono font-semibold text-[var(--ink-primary)] tabular-nums">
            {percent}%
          </span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={Math.round(clampedValue)}
        aria-valuetext={`${percent}%`}
        className={cn(
          'w-full overflow-hidden bg-[var(--surface-subtle)]',
          !flush && 'rounded-full',
          TRACK_SIZE_CLASSES[size],
        )}
      >
        <motion.div
          initial={false}
          animate={{ scaleX: ratio }}
          transition={SPRING_GENTLE}
          className={cn(
            'h-full w-full origin-left',
            !flush && 'rounded-full',
            FILL_CLASSES[tone],
          )}
        />
      </div>
    </div>
  );
}
