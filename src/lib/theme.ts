import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ResolvedTheme, ThemePreference } from '@/types/storage';

export const THEME_STORAGE_KEY = 'uestc_hub_theme';

interface ThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setTheme: (next: ThemePreference) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function readStoredPreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system';
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') {
      return raw;
    }
  } catch {
    // 忽略读取异常
  }
  return 'system';
}

function resolveTheme(preference: ThemePreference): ResolvedTheme {
  return preference === 'system' ? getSystemTheme() : preference;
}

/** 记录尚未执行的取消回调，避免快速连续切换主题时旧回调提前解除过渡抑制 */
let pendingThemeRafCancels: Array<() => void> = [];
let themeSwitchToken = 0;

/**
 * 将主题写入 documentElement，并通过 `[data-theme-switching]` 抑制过渡闪烁
 */
function applyThemeWithoutFlash(resolved: ResolvedTheme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;

  // 取消上一次尚未完成的帧回调，防止旧回调提前移除抑制属性
  for (const cancel of pendingThemeRafCancels) cancel();
  pendingThemeRafCancels = [];

  const token = ++themeSwitchToken;
  root.setAttribute('data-theme-switching', '');
  root.dataset.theme = resolved;
  root.style.colorScheme = resolved;
  // 强制同步回流，确保所有样式在同一帧内完成切换
  void document.body?.offsetHeight;

  const raf1 = window.requestAnimationFrame(() => {
    const raf2 = window.requestAnimationFrame(() => {
      if (token === themeSwitchToken) {
        root.removeAttribute('data-theme-switching');
      }
    });
    pendingThemeRafCancels = [() => window.cancelAnimationFrame(raf2)];
  });
  pendingThemeRafCancels = [() => window.cancelAnimationFrame(raf1)];
}

/**
 * 亮暗主题 Provider（支持 light / dark / system，首帧零闪烁）
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<ThemePreference>(() =>
    readStoredPreference(),
  );
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    resolveTheme(readStoredPreference()),
  );

  // 响应系统配色变化（仅当用户选择 system 时生效）
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (preference === 'system') {
        const next = mq.matches ? 'dark' : 'light';
        setResolvedTheme(next);
        applyThemeWithoutFlash(next);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [preference]);

  const setTheme = useCallback((next: ThemePreference) => {
    setPreference(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // 忽略写入异常
    }
    const resolved = resolveTheme(next);
    setResolvedTheme(resolved);
    applyThemeWithoutFlash(resolved);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: ThemePreference = resolvedTheme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  }, [resolvedTheme, setTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ preference, resolvedTheme, setTheme, toggleTheme }),
    [preference, resolvedTheme, setTheme, toggleTheme],
  );

  return createElement(ThemeContext.Provider, { value }, children);
}

/** 读取与切换当前主题 */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme 必须在 ThemeProvider 内使用');
  }
  return ctx;
}
