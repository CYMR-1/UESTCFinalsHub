import { useMemo, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { renderTexToHtml } from '@/lib/math';

/**
 * 演练台与内嵌交互沙盒共享语义原语
 * 严格使用 Swiss Modernism 2.0 语义 CSS Token，不依赖 shell-ui 组件库。
 */

export const labCardClass =
  'rounded-[var(--p-radius-lg)] border border-hairline bg-card p-5 sm:p-6 shadow-[var(--shadow-xs)]';

export const labSubPanelClass =
  'rounded-[var(--p-radius-md)] border border-hairline bg-subtle p-4';

export const labInputClass =
  'w-full rounded-[var(--p-radius-sm)] border border-strong bg-card px-3 py-2 text-sm text-ink mono transition-colors duration-150 placeholder:text-ink-muted focus:border-[var(--subject-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--subject-accent)]/30';

/** 安全解析非负有限数字（非法值或 NaN/Infinity 均回退到 fallback） */
export function safeNonNegative(raw: string | number, fallback = 0): number {
  const n = typeof raw === 'number' ? raw : Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, n);
}

/** 安全解析正数（用于分母与尺度参数） */
export function safePositive(raw: string | number, fallback: number): number {
  const n = typeof raw === 'number' ? raw : Number(raw);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return n;
}

/** 整数显示保持简洁，小数保留指定位数 */
export function formatCompactNumber(val: number, maxDecimals = 2): string {
  if (!Number.isFinite(val)) return '—';
  return Number.isInteger(val) ? String(val) : val.toFixed(maxDecimals);
}

/** 本地 KaTeX 数学公式渲染组件（行内默认无块级外框，零外网依赖） */
export function MathFormula({
  tex,
  display = false,
  className,
}: {
  tex: string;
  display?: boolean;
  className?: string;
}) {
  const html = useMemo(() => renderTexToHtml(tex, display), [tex, display]);
  return (
    <span
      className={cn(
        display ? 'block' : 'inline-block align-baseline [&_.math-inline]:mx-0.5',
        className,
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** 带可见 label 的表单字段容器 */
export function LabField({
  htmlFor,
  label,
  hint,
  children,
  className,
}: {
  htmlFor: string;
  label: ReactNode;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <label
        htmlFor={htmlFor}
        className="block text-xs font-medium text-ink-secondary"
      >
        {label}
      </label>
      {children}
      {hint && <p className="text-[11px] leading-snug text-ink-muted">{hint}</p>}
    </div>
  );
}

/** 预设快捷按钮 */
export function PresetButton({
  active = false,
  tone = 'default',
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
  tone?: 'default' | 'warn';
}) {
  return (
    <button
      type="button"
      className={cn(
        'min-h-[34px] cursor-pointer rounded-[var(--p-radius-sm)] border px-3 py-1.5 text-xs font-medium transition-colors duration-150 active:scale-[0.98]',
        active
          ? 'border-[var(--subject-accent)] bg-[var(--subject-accent)] text-[var(--subject-on-accent)]'
          : tone === 'warn'
            ? 'border-hairline bg-subtle text-ink-secondary hover:border-[var(--status-warn)] hover:bg-warn-soft hover:text-warn'
            : 'border-hairline bg-subtle text-ink-secondary hover:border-[var(--subject-accent)] hover:bg-[var(--subject-accent-soft)] hover:text-[var(--subject-accent)]',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/** 语义化判定/状态提示横幅 */
export function StatusBanner({
  tone,
  children,
  className,
}: {
  tone: 'ok' | 'warn' | 'amber' | 'info' | 'violet';
  children: ReactNode;
  className?: string;
}) {
  const toneClass = {
    ok: 'border-[var(--status-ok)]/40 bg-ok-soft text-ok',
    warn: 'border-[var(--status-warn)]/40 bg-warn-soft text-warn',
    amber: 'border-[var(--status-amber)]/40 bg-amber-soft text-amber',
    info: 'border-[var(--subject-accent)]/35 bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]',
    violet: 'border-[var(--status-violet)]/40 bg-violet-soft text-violet',
  }[tone];

  return (
    <div
      role="status"
      className={cn(
        'rounded-[var(--p-radius-md)] border px-3.5 py-2.5 text-xs font-medium leading-relaxed',
        toneClass,
        className,
      )}
    >
      {children}
    </div>
  );
}

/** 等宽指标展示卡片 */
export function MetricCard({
  label,
  value,
  sub,
  tone = 'accent',
}: {
  label: ReactNode;
  value: string;
  sub?: string;
  tone?: 'accent' | 'ok' | 'warn' | 'amber' | 'ink';
}) {
  const colorClass = {
    accent: 'text-[var(--subject-accent)]',
    ok: 'text-ok',
    warn: 'text-warn',
    amber: 'text-amber',
    ink: 'text-ink',
  }[tone];

  return (
    <div className="rounded-[var(--p-radius-md)] border border-hairline bg-card p-3 text-center">
      <div className="text-[11px] font-medium text-ink-muted">{label}</div>
      <div className={cn('mono mt-0.5 text-lg font-bold tabular-nums', colorClass)}>
        {value}
      </div>
      {sub && <div className="mt-0.5 text-[10.5px] text-ink-muted">{sub}</div>}
    </div>
  );
}

/** 终端深色预览框语义样式（引用 tokens.css 原始深色阶，亮暗双模式均保持高对比） */
export const terminalBoxStyle = {
  backgroundColor: 'var(--p-slate-925)',
  borderColor: 'var(--p-slate-800)',
  color: 'var(--p-slate-200)',
} as const;
