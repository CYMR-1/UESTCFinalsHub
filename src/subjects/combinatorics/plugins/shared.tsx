import { useMemo, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/cn';
import { renderTexToHtml } from '@/lib/math';

/**
 * 组合数学交互实验共享语义原语
 * 严格遵循 Swiss Modernism 2.0 三层语义 Token，零硬编码色值。
 */

export const labCardClass =
  'rounded-[var(--p-radius-lg)] border border-hairline bg-card p-5 sm:p-6 shadow-[var(--shadow-xs)]';

export const labSubPanelClass =
  'rounded-[var(--p-radius-md)] border border-hairline bg-subtle p-4';

export const labInputClass =
  'w-full rounded-[var(--p-radius-sm)] border border-strong bg-card px-3 py-2 text-sm text-ink mono transition-colors duration-150 placeholder:text-ink-muted focus:border-[var(--subject-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--subject-accent)]/30';

/** 安全解析任意有限实数（允许负数与小数，非法值或 NaN/Infinity 回退到 fallback） */
export function safeFiniteNumber(raw: string | number, fallback = 0): number {
  if (typeof raw === 'string' && raw.trim() === '') return fallback;
  const n = typeof raw === 'number' ? raw : Number(raw);
  return Number.isFinite(n) ? n : fallback;
}

/** 安全解析区间内的整数 */
export function safeIntInRange(
  raw: string | number,
  min: number,
  max: number,
  fallback: number,
): number {
  const n = typeof raw === 'number' ? raw : Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

/** 消除浮点负零并按上限小数位输出简洁数字字符串 */
export function formatCompactNumber(val: number, maxDecimals = 4): string {
  if (!Number.isFinite(val)) return '—';
  const cleaned = Math.abs(val) < 1e-10 ? 0 : val;
  if (Number.isInteger(cleaned)) return String(cleaned);
  return cleaned.toFixed(maxDecimals).replace(/\.?0+$/, '');
}

/** 精确阶乘（用于小规模组合计数，n <= 18 时无精度损失） */
export function factorial(n: number): number {
  if (n <= 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) {
    res *= i;
  }
  return res;
}

/** 精确二项式系数 C(n, k) */
export function binomial(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  const m = Math.min(k, n - k);
  let res = 1;
  for (let i = 1; i <= m; i++) {
    res = (res * (n - m + i)) / i;
  }
  return Math.round(res);
}

/** 求两个非负整数的最大公约数 */
function gcdInt(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

/**
 * 将有限小数近似为简短分数 LaTeX（仅在误差小于 1e-9 且分母 <= 120 时返回分数形式）
 */
export function toRationalParts(
  val: number,
  maxDenom = 120,
): { num: number; den: number } | null {
  if (!Number.isFinite(val)) return null;
  if (Math.abs(val) < 1e-10) return { num: 0, den: 1 };
  const sign = val < 0 ? -1 : 1;
  const target = Math.abs(val);
  let bestNum = Math.round(target);
  let bestDen = 1;
  let bestErr = Math.abs(target - bestNum);

  for (let den = 1; den <= maxDenom; den++) {
    const num = Math.round(target * den);
    const err = Math.abs(target - num / den);
    if (err < bestErr - 1e-12) {
      bestErr = err;
      bestNum = num;
      bestDen = den;
      if (err < 1e-9) break;
    }
  }
  if (bestErr > 1e-9) return null;
  const g = gcdInt(bestNum, bestDen);
  return { num: sign * (bestNum / g), den: bestDen / g };
}

/** 将实数格式化为教材风格 LaTeX（优先整数与小分母分数） */
export function formatTexScalar(val: number, maxDecimals = 4): string {
  if (!Number.isFinite(val)) return '\\text{—}';
  const cleaned = Math.abs(val) < 1e-10 ? 0 : val;
  if (Number.isInteger(cleaned)) return String(cleaned);
  const frac = toRationalParts(cleaned, 120);
  if (frac && frac.den !== 1) {
    return frac.num < 0
      ? `-\\frac{${Math.abs(frac.num)}}{${frac.den}}`
      : `\\frac{${frac.num}}{${frac.den}}`;
  }
  return formatCompactNumber(cleaned, maxDecimals);
}

/** 格式化线性组合中的单个系数项（返回空串表示零项跳过） */
export function formatSignedTerm(
  coeff: number,
  basisTex: string,
  isFirst: boolean,
): string {
  if (Math.abs(coeff) < 1e-10) return '';
  const absVal = Math.abs(coeff);
  const neg = coeff < 0;
  const sign = isFirst ? (neg ? '-' : '') : neg ? ' - ' : ' + ';
  if (!basisTex) {
    return `${sign}${formatTexScalar(absVal)}`;
  }
  if (Math.abs(absVal - 1) < 1e-10) {
    return `${sign}${basisTex}`;
  }
  const frac = toRationalParts(absVal, 120);
  const coeffTex =
    frac && frac.den !== 1
      ? `\\frac{${frac.num}}{${frac.den}}`
      : formatCompactNumber(absVal, 4);
  return `${sign}${coeffTex}${basisTex}`;
}

/** 本地 KaTeX 数学公式渲染组件（零外网 CDN 依赖） */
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
        display
          ? 'block overflow-x-auto [&_.katex]:text-[1.14em]'
          : 'inline-block align-baseline [&_.katex]:text-[1.04em] [&_.math-inline]:mx-0.5',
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

/** 语义化判定与状态提示横幅 */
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

/** 演练台统一页头容器（章节徽章 + 标题图标 + 公式副标题 + 右侧操作槽） */
export function LabHeader({
  badge,
  icon,
  title,
  subtitle,
  actions,
  ariaLabel,
  children,
}: {
  badge: string;
  icon: ReactNode;
  title: string;
  subtitle: ReactNode;
  actions?: ReactNode;
  ariaLabel: string;
  children?: ReactNode;
}) {
  return (
    <section className={labCardClass} aria-label={ariaLabel}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5">
          <span className="inline-flex w-fit items-center rounded-[var(--p-radius-sm)] border border-[var(--subject-accent)]/30 bg-[var(--subject-accent-soft)] px-2 py-0.5 text-[10.5px] font-semibold tracking-wide text-[var(--subject-accent)]">
            {badge}
          </span>
          <h3 className="flex items-center gap-2 text-base font-bold text-ink">
            <span className="shrink-0 text-[var(--subject-accent)]" aria-hidden="true">
              {icon}
            </span>
            <span>{title}</span>
          </h3>
          <p className="text-xs leading-relaxed text-ink-secondary">{subtitle}</p>
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
      {children}
    </section>
  );
}

/** 演练台统一预设快捷栏 */
export function PresetBar({
  label = '经典预设：',
  trailing,
  className,
  children,
}: {
  label?: string;
  trailing?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn('mt-4 flex flex-wrap items-center gap-2', className)}>
      <span className="mr-1 inline-flex items-center gap-1 text-xs font-medium text-ink-muted">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        {label}
      </span>
      {children}
      {trailing && <div className="ml-auto flex items-center gap-2">{trailing}</div>}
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
  sub?: ReactNode;
  tone?: 'accent' | 'ok' | 'warn' | 'amber' | 'violet' | 'ink';
}) {
  const colorClass = {
    accent: 'text-[var(--subject-accent)]',
    ok: 'text-ok',
    warn: 'text-warn',
    amber: 'text-amber',
    violet: 'text-violet',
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
