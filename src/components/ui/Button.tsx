import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

/** 按钮语义变体 */
export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger';

/** 按钮尺寸规格 */
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const BASE_CLASSES =
  'inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-[var(--p-radius-md)] font-medium touch-manipulation ' +
  'transition-[transform,background-color,border-color,color,opacity,box-shadow] duration-[140ms] ease-[var(--p-ease-enter)] ' +
  'active:scale-[0.97] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'border border-transparent bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] shadow-[var(--shadow-xs)] ' +
    'hover:opacity-90',
  secondary:
    'border border-transparent bg-[var(--surface-subtle)] text-[var(--ink-primary)] ' +
    'hover:bg-[var(--border-hairline)]',
  outline:
    'border border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-[var(--shadow-xs)] ' +
    'hover:bg-[var(--surface-subtle)]',
  ghost:
    'border border-transparent bg-transparent text-[var(--ink-secondary)] ' +
    'hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]',
  danger:
    'border border-[var(--status-warn)] bg-[var(--status-warn-soft)] text-[var(--status-warn)] ' +
    'hover:bg-[var(--status-warn)] hover:text-[var(--ink-on-accent)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[34px] max-sm:min-h-[44px] px-3 text-xs',
  md: 'min-h-[40px] max-sm:min-h-[44px] px-4 text-sm',
  lg: 'min-h-[44px] px-5 text-sm font-semibold',
  icon: 'h-10 w-10 max-sm:h-11 max-sm:w-11 p-0',
};

/** 供 Link 等非 button 元素复用的按钮样式生成器 */
export function buttonVariants({
  variant = 'outline',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 视觉变体 */
  variant?: ButtonVariant;
  /** 尺寸规格（移动端自动保证 ≥44px 触摸高度） */
  size?: ButtonSize;
}

/**
 * 基础无障碍按钮原语
 * 遵循静音、GPU 合成属性过渡与零硬编码色值约束。
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'outline', size = 'md', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={buttonVariants({ variant, size, className })}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
