import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RefreshCw, X } from 'lucide-react';
import { DURATION_FAST, EASE_ENTER } from '@/lib/motion';
import { Button } from '@/components/ui';

/** 自定义 PWA 事件名（解耦虚拟模块依赖，确保独立类型检查零报错） */
export const PWA_UPDATE_EVENT = 'uestc-pwa-update';
export const PWA_OFFLINE_READY_EVENT = 'uestc-pwa-offline-ready';

export interface PwaUpdateEventDetail {
  /** 可选的 Service Worker 激活更新回调 */
  applyUpdate?: () => Promise<void> | void;
}

/**
 * 供入口文件（如接通 vite-plugin-pwa registerSW 后）派发更新提示事件
 */
export function notifyPwaUpdate(applyUpdate?: () => Promise<void> | void): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<PwaUpdateEventDetail>(PWA_UPDATE_EVENT, {
      detail: { applyUpdate },
    }),
  );
}

/** 派发离线就绪通知事件 */
export function notifyPwaOfflineReady(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(PWA_OFFLINE_READY_EVENT));
}

/**
 * PWA 更新提示浮层
 * 通过自定义事件与原生 ServiceWorker API 双通道监听新版本，不直接静态导入虚拟模块。
 */
export function PwaUpdateToast() {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);
  const [updating, setUpdating] = useState(false);
  const applyFnRef = useRef<(() => Promise<void> | void) | null>(null);
  const waitingWorkerRef = useRef<ServiceWorker | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleUpdateEvent = (event: Event) => {
      const custom = event as CustomEvent<PwaUpdateEventDetail | undefined>;
      if (custom.detail?.applyUpdate) {
        applyFnRef.current = custom.detail.applyUpdate;
      }
      setOfflineReady(false);
      setNeedRefresh(true);
    };

    const handleOfflineReady = () => {
      setOfflineReady(true);
    };

    window.addEventListener(PWA_UPDATE_EVENT, handleUpdateEvent);
    window.addEventListener(PWA_OFFLINE_READY_EVENT, handleOfflineReady);

    let cleanupSw: (() => void) | undefined;
    try {
      if ('serviceWorker' in navigator && navigator.serviceWorker) {
        const sw = navigator.serviceWorker;
        let reloaded = false;

        const onControllerChange = () => {
          if (reloaded) return;
          reloaded = true;
          window.location.reload();
        };

        sw.addEventListener('controllerchange', onControllerChange);

        void sw.getRegistration().then((registration) => {
          if (!registration) return;

          if (registration.waiting) {
            waitingWorkerRef.current = registration.waiting;
            setNeedRefresh(true);
          }

          const onUpdateFound = () => {
            const installing = registration.installing;
            if (!installing) return;
            installing.addEventListener('statechange', () => {
              if (installing.state === 'installed' && sw.controller) {
                waitingWorkerRef.current = installing;
                setNeedRefresh(true);
              }
            });
          };

          registration.addEventListener('updatefound', onUpdateFound);
          cleanupSw = () => {
            sw.removeEventListener('controllerchange', onControllerChange);
            registration.removeEventListener('updatefound', onUpdateFound);
          };
        }).catch(() => {
          // 忽略非安全上下文或未注册 SW 时的异常
        });
      }
    } catch {
      // 安全兜底
    }

    return () => {
      window.removeEventListener(PWA_UPDATE_EVENT, handleUpdateEvent);
      window.removeEventListener(PWA_OFFLINE_READY_EVENT, handleOfflineReady);
      cleanupSw?.();
    };
  }, []);

  useEffect(() => {
    if (!offlineReady || needRefresh) return;
    const timer = window.setTimeout(() => setOfflineReady(false), 4500);
    return () => window.clearTimeout(timer);
  }, [offlineReady, needRefresh]);

  const handleApplyUpdate = useCallback(async () => {
    setUpdating(true);
    try {
      if (applyFnRef.current) {
        await applyFnRef.current();
        return;
      }
      if (waitingWorkerRef.current) {
        waitingWorkerRef.current.postMessage({ type: 'SKIP_WAITING' });
        return;
      }
      window.location.reload();
    } catch {
      setUpdating(false);
    }
  }, []);

  const visible = needRefresh || offlineReady;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.aside
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
          className="fixed bottom-20 left-4 right-4 z-40 rounded-[var(--p-radius-lg)] border border-[var(--border-strong)] bg-[var(--surface-card)] p-4 shadow-[var(--shadow-lg)] sm:bottom-5 sm:left-5 sm:right-auto sm:w-[22rem]"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--p-radius-md)] bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]">
              <RefreshCw
                className={updating ? 'h-4 w-4 animate-spin' : 'h-4 w-4'}
                aria-hidden="true"
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[var(--ink-primary)]">
                {needRefresh ? '发现新版本内容' : '离线缓存已就绪'}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {needRefresh
                  ? '刷新页面即可切换至最新资源，本地学习进度不会丢失。'
                  : '当前课程已缓存到本地，断网状态下也可继续复习。'}
              </p>
              {needRefresh ? (
                <div className="mt-3 flex items-center gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={updating}
                    onClick={() => void handleApplyUpdate()}
                  >
                    {updating ? '正在更新…' : '立即更新'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={updating}
                    onClick={() => setNeedRefresh(false)}
                  >
                    稍后
                  </Button>
                </div>
              ) : null}
            </div>
            <button
              type="button"
              aria-label="关闭提示"
              onClick={() => {
                setNeedRefresh(false);
                setOfflineReady(false);
              }}
              className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--p-radius-sm)] text-[var(--ink-muted)] transition-[background-color,color] duration-[120ms] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] max-sm:h-9 max-sm:w-9"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
