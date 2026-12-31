import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CircleCheck,
  CircleExclamationPoint,
  CircleX,
  Info,
  X,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { DURATION_FAST, EASE_ENTER } from '@/lib/motion';

/** Toast 通知语义类型 */
export type ToastTone = 'info' | 'ok' | 'warn' | 'error';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastInput {
  title: string;
  description?: string;
  tone?: ToastTone;
  /** 自动消失时长（毫秒）；传 0 表示需手动关闭 */
  duration?: number;
  action?: ToastAction;
}

interface ToastEntry extends ToastInput {
  id: string;
  tone: ToastTone;
}

interface ToastContextValue {
  toast: (input: ToastInput) => string;
  dismiss: (id: string) => void;
  clearAll: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TONE_STYLES: Record<ToastTone, { border: string; iconColor: string }> = {
  info: {
    border: 'border-[var(--border-strong)]',
    iconColor: 'text-[var(--accent-primary)]',
  },
  ok: {
    border: 'border-[var(--status-ok)]',
    iconColor: 'text-[var(--status-ok)]',
  },
  warn: {
    border: 'border-[var(--status-amber)]',
    iconColor: 'text-[var(--status-amber)]',
  },
  error: {
    border: 'border-[var(--status-warn)]',
    iconColor: 'text-[var(--status-warn)]',
  },
};

function ToastIcon({ tone }: { tone: ToastTone }) {
  const cls = cn('mt-0.5 h-4 w-4 shrink-0', TONE_STYLES[tone].iconColor);
  switch (tone) {
    case 'ok':
      return <CircleCheck className={cls} aria-hidden="true" />;
    case 'warn':
      return <CircleExclamationPoint className={cls} aria-hidden="true" />;
    case 'error':
      return <CircleX className={cls} aria-hidden="true" />;
    default:
      return <Info className={cls} aria-hidden="true" />;
  }
}

/**
 * 全局轻量浮层通知 Provider（全程静音无音频，仅动画 transform / opacity）
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastEntry[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());
  const seqRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    for (const timer of timersRef.current.values()) {
      window.clearTimeout(timer);
    }
    timersRef.current.clear();
    setItems([]);
  }, []);

  const toast = useCallback(
    (input: ToastInput) => {
      seqRef.current += 1;
      const id = `toast-${Date.now()}-${seqRef.current}`;
      const duration = input.duration ?? 3800;
      const entry: ToastEntry = {
        ...input,
        id,
        tone: input.tone ?? 'info',
      };

      // 最多同时保留 4 条，避免堆叠遮挡正文；被挤出的条目同步清理其自动关闭定时器
      setItems((prev) => {
        const overflow = prev.length > 3 ? prev.slice(0, prev.length - 3) : [];
        for (const dropped of overflow) {
          const timer = timersRef.current.get(dropped.id);
          if (timer !== undefined) {
            window.clearTimeout(timer);
            timersRef.current.delete(dropped.id);
          }
        }
        return [...prev.slice(-3), entry];
      });

      if (duration > 0) {
        const timer = window.setTimeout(() => {
          dismiss(id);
        }, duration);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismiss],
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) {
        window.clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  const value = useMemo<ToastContextValue>(
    () => ({ toast, dismiss, clearAll }),
    [toast, dismiss, clearAll],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        role="region"
        aria-label="系统通知"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-20 z-50 flex flex-col items-stretch gap-2.5 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[22rem] sm:items-end"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
              className={cn(
                'pointer-events-auto flex w-full items-start gap-3 rounded-[var(--p-radius-lg)] border ' +
                  'bg-[var(--surface-card)] px-4 py-3 text-[var(--ink-primary)] shadow-[var(--shadow-lg)]',
                TONE_STYLES[item.tone].border,
              )}
            >
              <ToastIcon tone={item.tone} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                  {item.title}
                </p>
                {item.description ? (
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {item.description}
                  </p>
                ) : null}
                {item.action ? (
                  <button
                    type="button"
                    onClick={() => {
                      item.action?.onClick();
                      dismiss(item.id);
                    }}
                    className="mt-2 inline-flex cursor-pointer items-center rounded-[var(--p-radius-sm)] bg-[var(--subject-accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--subject-accent)] transition-opacity duration-[120ms] hover:opacity-85"
                  >
                    {item.action.label}
                  </button>
                ) : null}
              </div>
              <button
                type="button"
                aria-label="关闭通知"
                onClick={() => dismiss(item.id)}
                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--p-radius-sm)] text-[var(--ink-muted)] transition-[background-color,color] duration-[120ms] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] max-sm:h-9 max-sm:w-9"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

/** 获取全局通知触发方法 */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast 必须在 ToastProvider 内使用');
  }
  return ctx;
}
