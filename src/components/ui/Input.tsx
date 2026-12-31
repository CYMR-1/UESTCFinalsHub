import {
  forwardRef,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { cn } from '@/lib/cn';

const FIELD_BASE =
  'w-full rounded-[var(--p-radius-md)] border border-[var(--border-strong)] bg-[var(--surface-card)] ' +
  'text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] ' +
  'transition-[border-color,box-shadow,background-color] duration-[140ms] ease-[var(--p-ease-enter)] ' +
  'focus-visible:border-[var(--subject-accent)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--focus-ring)] ' +
  'disabled:cursor-not-allowed disabled:bg-[var(--surface-subtle)] disabled:opacity-60';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** 是否处于校验错误态 */
  invalid?: boolean;
}

/** 文本输入框原语 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid = false, type = 'text', ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        aria-invalid={invalid || props['aria-invalid'] || undefined}
        className={cn(
          FIELD_BASE,
          'min-h-[40px] max-sm:min-h-[44px] px-3 py-2',
          invalid && 'border-[var(--status-warn)] focus-visible:outline-[var(--status-warn)]',
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = 'Input';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** 是否处于校验错误态 */
  invalid?: boolean;
}

/** 多行文本域原语 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid = false, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={invalid || props['aria-invalid'] || undefined}
        className={cn(
          FIELD_BASE,
          'min-h-[120px] resize-y px-3 py-2.5 leading-relaxed',
          invalid && 'border-[var(--status-warn)] focus-visible:outline-[var(--status-warn)]',
          className,
        )}
        {...props}
      />
    );
  },
);

Textarea.displayName = 'Textarea';
