import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useState,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type HTMLAttributes,
} from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { DURATION_FAST, EASE_ENTER } from '@/lib/motion';

interface DialogOpenContextValue {
  open: boolean;
}

const DialogOpenContext = createContext<DialogOpenContextValue>({ open: false });

export type DialogProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Root>;

/** 弹窗根容器（同步开关状态供 AnimatePresence 驱动入退场动画） */
export function Dialog({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: DialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  return (
    <DialogOpenContext.Provider value={{ open }}>
      <DialogPrimitive.Root
        open={open}
        onOpenChange={handleOpenChange}
        {...props}
      >
        {children}
      </DialogPrimitive.Root>
    </DialogOpenContext.Provider>
  );
}

export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;

/** 弹窗遮罩层（仅淡入淡出 opacity） */
export const DialogOverlay = forwardRef<
  ElementRef<typeof DialogPrimitive.Overlay>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay ref={ref} asChild forceMount {...props}>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
      className={cn(
        'fixed inset-0 z-50 bg-[var(--backdrop-scrim)] backdrop-blur-[2px]',
        className,
      )}
    />
  </DialogPrimitive.Overlay>
));

DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

export interface DialogContentProps
  extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /** 是否显示右上角默认关闭按钮 */
  showClose?: boolean;
  /** 关闭按钮无障碍标签 */
  closeLabel?: string;
}

/** 弹窗主面板（缩放 0.96→1 + 轻位移 + 淡入，与遮罩同曲线同步） */
export const DialogContent = forwardRef<
  ElementRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(
  (
    { className, children, showClose = true, closeLabel = '关闭弹窗', ...props },
    ref,
  ) => {
    const { open } = useContext(DialogOpenContext);

    return (
      <AnimatePresence>
        {open ? (
          <DialogPortal forceMount>
            <DialogOverlay />
            <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
              <DialogPrimitive.Content ref={ref} asChild forceMount {...props}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 6 }}
                  transition={{ duration: DURATION_FAST + 0.04, ease: EASE_ENTER }}
                  className={cn(
                    'pointer-events-auto relative flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden ' +
                      'rounded-[var(--p-radius-xl)] border border-[var(--border-hairline)] ' +
                      'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-[var(--shadow-lg)]',
                    className,
                  )}
                >
                  {children}
                  {showClose ? (
                    <DialogPrimitive.Close
                      aria-label={closeLabel}
                      className="absolute right-3 top-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--p-radius-md)] text-[var(--ink-muted)] transition-[transform,background-color,color] duration-[140ms] ease-[var(--p-ease-enter)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] active:scale-95 max-sm:h-11 max-sm:w-11"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </DialogPrimitive.Close>
                  ) : null}
                </motion.div>
              </DialogPrimitive.Content>
            </div>
          </DialogPortal>
        ) : null}
      </AnimatePresence>
    );
  },
);

DialogContent.displayName = DialogPrimitive.Content.displayName;

/** 弹窗头部布局 */
export function DialogHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex flex-col gap-1.5 border-b border-[var(--border-hairline)] px-6 py-4 pr-14',
        className,
      )}
      {...props}
    />
  );
}

/** 弹窗底部操作栏 */
export function DialogFooter({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-end gap-2.5 border-t border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-6 py-3.5',
        className,
      )}
      {...props}
    />
  );
}

/** 弹窗标题 */
export const DialogTitle = forwardRef<
  ElementRef<typeof DialogPrimitive.Title>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      'font-serif-title text-lg font-bold leading-snug text-[var(--ink-primary)]',
      className,
    )}
    {...props}
  />
));

DialogTitle.displayName = DialogPrimitive.Title.displayName;

/** 弹窗描述说明 */
export const DialogDescription = forwardRef<
  ElementRef<typeof DialogPrimitive.Description>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-sm leading-relaxed text-[var(--ink-secondary)]', className)}
    {...props}
  />
));

DialogDescription.displayName = DialogPrimitive.Description.displayName;
