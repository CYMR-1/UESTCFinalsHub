import { AnimatePresence, motion } from 'motion/react';
import { Monitor, Moon, Sun } from 'lucide-react';
import type { ThemePreference } from '@/types/storage';
import { useTheme } from '@/lib/theme';
import { DURATION_FAST, EASE_ENTER } from '@/lib/motion';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui';

const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'light', label: '亮色模式' },
  { value: 'dark', label: '暗色模式' },
  { value: 'system', label: '跟随系统' },
];

export interface ThemeToggleProps {
  /** 紧凑模式仅展示图标 */
  compact?: boolean;
  className?: string;
}

/**
 * 三态主题切换下拉菜单（亮色 / 暗色 / 跟随系统）
 * 底层调用 `useTheme()`，切换瞬间零过渡闪烁。
 */
export function ThemeToggle({ compact = true, className }: ThemeToggleProps) {
  const { preference, resolvedTheme, setTheme } = useTheme();

  const iconKey =
    preference === 'system' ? 'system' : resolvedTheme === 'dark' ? 'dark' : 'light';

  const currentLabel =
    preference === 'system'
      ? `跟随系统（当前${resolvedTheme === 'dark' ? '暗色' : '亮色'}）`
      : resolvedTheme === 'dark'
        ? '暗色模式'
        : '亮色模式';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size={compact ? 'icon' : 'sm'}
          aria-label={`切换主题，当前为${currentLabel}`}
          title={`主题：${currentLabel}`}
          className={className}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={iconKey}
              initial={{ opacity: 0, scale: 0.72, rotate: -18 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.72, rotate: 18 }}
              transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
              className="inline-flex items-center justify-center"
            >
              {iconKey === 'system' ? (
                <Monitor className="h-4 w-4" aria-hidden="true" />
              ) : iconKey === 'dark' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </motion.span>
          </AnimatePresence>
          {compact ? null : (
            <span>
              {preference === 'system'
                ? '系统'
                : resolvedTheme === 'dark'
                  ? '暗色'
                  : '亮色'}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuLabel>界面主题</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={preference}
          onValueChange={(next) => {
            if (next === 'light' || next === 'dark' || next === 'system') {
              setTheme(next);
            }
          }}
        >
          {THEME_OPTIONS.map((opt) => (
            <DropdownMenuRadioItem key={opt.value} value={opt.value}>
              {opt.value === 'light' ? (
                <Sun className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              ) : opt.value === 'dark' ? (
                <Moon className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              ) : (
                <Monitor className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              )}
              <span>{opt.label}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
