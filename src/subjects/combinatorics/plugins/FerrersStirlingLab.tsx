import { useMemo, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeftRight, Compass, GitBranch, Layers } from 'lucide-react';
import { cn } from '@/lib/cn';
import { EASE_ENTER, SPRING_CARD, SPRING_SNAPPY } from '@/lib/motion';
import {
  LabHeader,
  MathFormula,
  MetricCard,
  PresetBar,
  PresetButton,
  StatusBanner,
  binomial,
  factorial,
  labCardClass,
  labSubPanelClass,
} from './shared';

/* ============================================================================
 * 一、整数拆分与 Ferrers 共轭算法
 * ========================================================================== */

/** 枚举正整数 n 的全部降序拆分 */
function generatePartitions(n: number): number[][] {
  const res: number[][] = [];
  const cur: number[] = [];

  const dfs = (rem: number, maxPart: number) => {
    if (rem === 0) {
      res.push(cur.slice());
      return;
    }
    const upper = Math.min(rem, maxPart);
    for (let x = upper; x >= 1; x--) {
      cur.push(x);
      dfs(rem - x, x);
      cur.pop();
    }
  };

  dfs(n, n);
  return res;
}

/** 计算拆分数组的共轭拆分（行列转置） */
function conjugatePartition(parts: number[]): number[] {
  if (parts.length === 0) return [];
  const maxVal = parts[0];
  const conj: number[] = [];
  for (let col = 0; col < maxVal; col++) {
    let count = 0;
    for (const rowLen of parts) {
      if (rowLen > col) count += 1;
    }
    conj.push(count);
  }
  return conj;
}

/** DP 计算整数拆分统计：p(n), p_o(n), p_d(n), 定理 4.7/4.8 */
function computePartitionStats(n: number, m: number) {
  const dpAll = new Array<number>(n + 1).fill(0);
  dpAll[0] = 1;
  for (let k = 1; k <= n; k++) {
    for (let s = k; s <= n; s++) dpAll[s] += dpAll[s - k];
  }

  const dpOdd = new Array<number>(n + 1).fill(0);
  dpOdd[0] = 1;
  for (let k = 1; k <= n; k += 2) {
    for (let s = k; s <= n; s++) dpOdd[s] += dpOdd[s - k];
  }

  const dpDistinct = new Array<number>(n + 1).fill(0);
  dpDistinct[0] = 1;
  for (let k = 1; k <= n; k++) {
    for (let s = n; s >= k; s--) dpDistinct[s] += dpDistinct[s - k];
  }

  // 最大项 <= m 的拆分数 p_m(n)（同时等于项数 <= m 的拆分数）
  const atMost = (limit: number): number => {
    const dp = new Array<number>(n + 1).fill(0);
    dp[0] = 1;
    for (let k = 1; k <= Math.min(limit, n); k++) {
      for (let s = k; s <= n; s++) dp[s] += dp[s - k];
    }
    return dp[n];
  };

  const maxLeM = atMost(m);
  const exactM = m >= 1 ? maxLeM - atMost(m - 1) : 0;

  return {
    total: dpAll[n],
    odd: dpOdd[n],
    distinct: dpDistinct[n],
    exactM,
    maxLeM,
  };
}

/** 计算正整数 n 的唯一二进制幂次拆分（Sylvester 定理） */
function binaryPowerDecomposition(n: number): { values: number[]; tex: string } {
  const values: number[] = [];
  const powTerms: string[] = [];
  for (let bit = 0; (1 << bit) <= n; bit++) {
    if ((n & (1 << bit)) !== 0) {
      values.push(1 << bit);
      powTerms.push(`2^${bit}`);
    }
  }
  return {
    values,
    tex: `${n} = ${values.join(' + ')} = ${powTerms.join(' + ')}`,
  };
}

/** 按规则枚举前 limit 条奇整数拆分或互异拆分 */
function enumerateRestrictedPartitions(
  n: number,
  mode: 'odd' | 'distinct',
  limit = 14,
): number[][] {
  const out: number[][] = [];
  const cur: number[] = [];

  const dfs = (rem: number, maxPart: number) => {
    if (out.length >= limit) return;
    if (rem === 0) {
      out.push(cur.slice());
      return;
    }
    const start = Math.min(rem, maxPart);
    for (let x = start; x >= 1; x--) {
      if (mode === 'odd' && x % 2 === 0) continue;
      cur.push(x);
      dfs(rem - x, mode === 'distinct' ? x - 1 : x);
      cur.pop();
      if (out.length >= limit) return;
    }
  };

  dfs(n, n);
  return out;
}

interface PartitionPreset {
  id: string;
  label: string;
  n: number;
  parts: number[];
}

const PARTITION_PRESETS: PartitionPreset[] = [
  { id: 'book-16', label: '教材 16 = 6+5+3+1+1', n: 16, parts: [6, 5, 3, 1, 1] },
  { id: 'p-10', label: '10 = 4+3+2+1', n: 10, parts: [4, 3, 2, 1] },
  { id: 'p-7', label: '7 = 4+2+1', n: 7, parts: [4, 2, 1] },
  { id: 'p-6', label: '6 = 3+2+1', n: 6, parts: [3, 2, 1] },
];

/* ============================================================================
 * 二、Stirling 数与 Bell 数三角表算法
 * ========================================================================== */

type StirlingMode = 's1-signed' | 's1-unsigned' | 's2';

const STIRLING_MAX_N = 7;

function buildStirlingTables(maxN: number) {
  const s1Signed: number[][] = Array.from({ length: maxN + 1 }, () =>
    new Array<number>(maxN + 1).fill(0),
  );
  const s1Unsigned: number[][] = Array.from({ length: maxN + 1 }, () =>
    new Array<number>(maxN + 1).fill(0),
  );
  const s2: number[][] = Array.from({ length: maxN + 1 }, () =>
    new Array<number>(maxN + 1).fill(0),
  );
  s1Signed[0][0] = 1;
  s1Unsigned[0][0] = 1;
  s2[0][0] = 1;

  for (let n = 1; n <= maxN; n++) {
    for (let k = 1; k <= n; k++) {
      s1Signed[n][k] = s1Signed[n - 1][k - 1] - (n - 1) * s1Signed[n - 1][k];
      s1Unsigned[n][k] = s1Unsigned[n - 1][k - 1] + (n - 1) * s1Unsigned[n - 1][k];
      s2[n][k] = s2[n - 1][k - 1] + k * s2[n - 1][k];
    }
  }

  const bell: number[] = [1];
  for (let n = 1; n <= maxN; n++) {
    let sum = 0;
    for (let k = 1; k <= n; k++) sum += s2[n][k];
    bell[n] = sum;
  }

  return { s1Signed, s1Unsigned, s2, bell };
}

const STIRLING_TABLES = buildStirlingTables(STIRLING_MAX_N);

/* ============================================================================
 * 三、Catalan 数与 Dyck 格路枚举算法
 * ========================================================================== */

/** 枚举全部 n 对合法括号串（"(" 表示向右 +x，")" 表示向上 +y，始终满足 x >= y） */
function generateDyckPaths(n: number): string[] {
  const res: string[] = [];
  const dfs = (open: number, close: number, cur: string) => {
    if (cur.length === 2 * n) {
      res.push(cur);
      return;
    }
    if (open < n) dfs(open + 1, close, `${cur}(`);
    if (close < open) dfs(open, close + 1, `${cur})`);
  };
  dfs(0, 0, '');
  return res;
}

/** 将括号串转为二维坐标点列及首次回碰对角线分解 (A)B */
function analyzeDyckPath(seq: string): {
  points: Array<{ x: number; y: number }>;
  touchPoints: Array<{ x: number; y: number }>;
  firstReturnIndex: number;
  partA: string;
  partB: string;
  kVal: number;
} {
  let x = 0;
  let y = 0;
  const points: Array<{ x: number; y: number }> = [{ x: 0, y: 0 }];
  const touchPoints: Array<{ x: number; y: number }> = [];
  let firstReturnIndex = -1;

  for (let i = 0; i < seq.length; i++) {
    if (seq[i] === '(') x += 1;
    else y += 1;
    points.push({ x, y });
    if (x === y) {
      touchPoints.push({ x, y });
      if (firstReturnIndex === -1) {
        firstReturnIndex = i;
      }
    }
  }

  const partA = firstReturnIndex >= 1 ? seq.slice(1, firstReturnIndex) : '';
  const partB = firstReturnIndex >= 0 ? seq.slice(firstReturnIndex + 1) : '';
  return {
    points,
    touchPoints,
    firstReturnIndex,
    partA,
    partB,
    kVal: partA.length / 2,
  };
}

/* ============================================================================
 * 子视图 1：整数拆分与 Ferrers 共轭
 * ========================================================================== */

function FerrersTab() {
  const shouldReduceMotion = useReducedMotion();
  const [n, setN] = useState<number>(16);
  const [parts, setParts] = useState<number[]>([6, 5, 3, 1, 1]);
  const [conjugated, setConjugated] = useState<boolean>(false);
  const [activePreset, setActivePreset] = useState<string | null>('book-16');

  const conjParts = useMemo(() => conjugatePartition(parts), [parts]);
  const activeParts = conjugated ? conjParts : parts;
  const partCount = parts.length;
  const maxPart = parts[0] ?? 1;

  const stats = useMemo(() => computePartitionStats(n, partCount), [n, partCount]);
  const binaryInfo = useMemo(() => binaryPowerDecomposition(n), [n]);

  // n <= 12 时枚举全部拆分可供点选
  const allPartitions = useMemo(() => (n <= 12 ? generatePartitions(n) : []), [n]);
  const oddSamples = useMemo(() => enumerateRestrictedPartitions(n, 'odd', 12), [n]);
  const distinctSamples = useMemo(() => enumerateRestrictedPartitions(n, 'distinct', 12), [n]);

  // 稳定编号的圆点集合，确保共轭翻转时每个圆点平滑沿 transform 移动
  const dots = useMemo(() => {
    const list: Array<{ id: string; r: number; c: number; role: 'corner' | 'row0' | 'col0' | 'inner' }> = [];
    parts.forEach((rowLen, r) => {
      for (let c = 0; c < rowLen; c++) {
        let role: 'corner' | 'row0' | 'col0' | 'inner' = 'inner';
        if (r === 0 && c === 0) role = 'corner';
        else if (r === 0) role = 'row0';
        else if (c === 0) role = 'col0';
        list.push({ id: `${r}-${c}`, r, c, role });
      }
    });
    return list;
  }, [parts]);

  const gridDim = Math.max(parts.length, parts[0] ?? 1, 1);
  const pad = 28;
  const cell = Math.min(44, Math.floor(280 / gridDim));
  const svgSize = pad * 2 + gridDim * cell;
  const dotRadius = Math.max(6, Math.min(13, cell * 0.31));

  const chooseN = (nextN: number) => {
    setN(nextN);
    setConjugated(false);
    setActivePreset(null);
    const list = generatePartitions(nextN);
    // 选取一个非退化且有代表性的拆分（行数与最大项尽量不等，方便观察共轭）
    const pick =
      list.find((p) => p.length >= 2 && p[0] !== p.length && p[0] <= nextN - 2) ??
      list[Math.min(1, list.length - 1)];
    setParts(pick);
  };

  const applyPreset = (preset: PartitionPreset) => {
    setN(preset.n);
    setParts(preset.parts);
    setConjugated(false);
    setActivePreset(preset.id);
  };

  return (
    <div className="space-y-5">
      {/* 整数 n 选择与经典预设 */}
      <div className={labSubPanelClass}>
        <PresetBar className="mt-0">
          {PARTITION_PRESETS.map((preset) => (
            <PresetButton
              key={preset.id}
              active={activePreset === preset.id}
              aria-pressed={activePreset === preset.id}
              onClick={() => applyPreset(preset)}
            >
              {preset.label}
            </PresetButton>
          ))}
        </PresetBar>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-medium text-ink-muted">
            或选 <MathFormula tex="n \in [1, 12]" />：
          </span>
          {Array.from({ length: 12 }, (_, idx) => idx + 1).map((val) => (
            <PresetButton
              key={`pn-${val}`}
              active={n === val && activePreset === null}
              aria-pressed={n === val}
              onClick={() => chooseN(val)}
              className="min-h-[30px] min-w-[32px] px-2 py-1 text-[11px]"
            >
              {val}
            </PresetButton>
          ))}
        </div>
      </div>

      {/* 主演示区：左侧 SVG 共轭翻转 + 右侧定理与拆分列表 */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <section className={cn(labCardClass, 'xl:col-span-6')} aria-label="Ferrers 共轭翻转图">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-bold text-ink">
                Ferrers 图（当前：{conjugated ? '共轭图' : '原图'}）
              </h4>
              <p className="mt-0.5 text-xs text-ink-muted">
                <MathFormula
                  tex={`${n} = ${activeParts.join(' + ')}`}
                />
              </p>
            </div>
            <PresetButton
              active={conjugated}
              aria-pressed={conjugated}
              onClick={() => setConjugated((v) => !v)}
            >
              <span className="inline-flex items-center gap-1.5">
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                {conjugated ? '还原原图' : '共轭转置'}
              </span>
            </PresetButton>
          </div>

          <div className="flex justify-center overflow-x-auto rounded-[var(--p-radius-md)] border border-hairline bg-subtle/50 p-3">
            <svg
              viewBox={`0 0 ${svgSize} ${svgSize}`}
              fontFamily="IBM Plex Sans,Noto Sans SC,sans-serif"
              className="h-auto w-full max-w-[360px]"
              role="img"
              aria-label={`整数 ${n} 的 Ferrers ${conjugated ? '共轭' : '原始'}点阵图，拆分形式为 ${activeParts.join(' 加 ')}`}
            >
              {/* 背景与主对角转置轴 */}
              <rect
                x={6}
                y={6}
                width={svgSize - 12}
                height={svgSize - 12}
                rx={12}
                fill="var(--svg-bg)"
                stroke="var(--svg-border-soft)"
                strokeWidth={1}
              />
              <line
                x1={pad}
                y1={pad}
                x2={pad + gridDim * cell}
                y2={pad + gridDim * cell}
                stroke="var(--svg-border)"
                strokeWidth={1.2}
                strokeDasharray="4 4"
              />
              {/* 弱网格辅助线 */}
              {Array.from({ length: gridDim }, (_, i) => (
                <g key={`axis-lbl-${i}`}>
                  <text
                    x={pad + i * cell + cell / 2}
                    y={pad - 8}
                    textAnchor="middle"
                    fontSize={10}
                    fill="var(--svg-ink-muted)"
                  >
                    {i + 1}
                  </text>
                  <text
                    x={pad - 12}
                    y={pad + i * cell + cell / 2 + 3.5}
                    textAnchor="middle"
                    fontSize={10}
                    fill="var(--svg-ink-muted)"
                  >
                    {i + 1}
                  </text>
                </g>
              ))}
              {/* 平滑位移的圆点集合（仅动画 transform，严禁触发布局重排） */}
              {dots.map((dot) => {
                const targetX = pad + (conjugated ? dot.r : dot.c) * cell + cell / 2;
                const targetY = pad + (conjugated ? dot.c : dot.r) * cell + cell / 2;
                const fillVar =
                  dot.role === 'corner'
                    ? 'var(--svg-accent-solid)'
                    : dot.role === 'row0'
                      ? 'var(--svg-amber-solid)'
                      : dot.role === 'col0'
                        ? 'var(--svg-ok-solid)'
                        : 'var(--svg-accent)';
                return (
                  <motion.g
                    key={dot.id}
                    initial={false}
                    animate={{ x: targetX, y: targetY }}
                    transition={shouldReduceMotion ? { duration: 0 } : SPRING_CARD}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                  >
                    <circle
                      cx={0}
                      cy={0}
                      r={dotRadius}
                      fill={fillVar}
                      stroke="var(--svg-surface)"
                      strokeWidth={1.5}
                    />
                  </motion.g>
                );
              })}
            </svg>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--status-amber)]" />
              原第 1 行（最大项 <MathFormula tex={`${maxPart}`} />）
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--status-ok)]" />
              原第 1 列（项数 <MathFormula tex={`${partCount}`} />）
            </span>
            <span>点击「共轭转置」观察行列沿着虚线主对角对换。</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className={labSubPanelClass}>
              <div className="text-[11px] text-ink-muted">原始拆分</div>
              <div className="mt-1 text-xs font-semibold text-ink">
                <MathFormula tex={`${parts.join(' + ')}`} />
              </div>
              <div className="mt-1 text-[11px] text-ink-secondary">
                项数 <MathFormula tex={`m=${partCount}`} />，最大项 <MathFormula tex={`${maxPart}`} />
              </div>
            </div>
            <div className={labSubPanelClass}>
              <div className="text-[11px] text-ink-muted">共轭拆分</div>
              <div className="mt-1 text-xs font-semibold text-[var(--subject-accent)]">
                <MathFormula tex={`${conjParts.join(' + ')}`} />
              </div>
              <div className="mt-1 text-[11px] text-ink-secondary">
                项数 <MathFormula tex={`${conjParts.length}`} />，最大项 <MathFormula tex={`${conjParts[0] ?? 0}`} />
              </div>
            </div>
          </div>
        </section>

        {/* 右侧：定理 4.7/4.8 + Euler + Sylvester 验证 */}
        <section className={cn(labCardClass, 'flex flex-col gap-4 xl:col-span-6')} aria-label="拆分计数定理验证">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <MetricCard
              label={<MathFormula tex="p(n)" />}
              value={String(stats.total)}
              sub="无限制拆分"
              tone="ink"
            />
            <MetricCard
              label={<MathFormula tex="p_o(n)" />}
              value={String(stats.odd)}
              sub="奇整数拆分"
              tone="ok"
            />
            <MetricCard
              label={<MathFormula tex="p_d(n)" />}
              value={String(stats.distinct)}
              sub="互异整数拆分"
              tone="ok"
            />
            <MetricCard
              label={<MathFormula tex="p_t(n)" />}
              value="1"
              sub="二进制幂拆分"
              tone="violet"
            />
          </div>

          <StatusBanner tone="ok">
            <strong>Euler 定理（定理 4.4）实时验证：</strong>
            <MathFormula
              tex={`p_o(${n}) = ${stats.odd} = p_d(${n})`}
            />
            ，两者完全相等。
          </StatusBanner>

          <div className={labSubPanelClass}>
            <div className="mb-1 text-xs font-semibold text-ink">
              定理 4.7 与定理 4.8 共轭双射（取 <MathFormula tex={`m = ${partCount}`} />）
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-ink-secondary">
              <li>
                • <strong>定理 4.7：</strong>
                <MathFormula tex={`${n}`} /> 拆成恰 <MathFormula tex={`${partCount}`} /> 项的方式数{' '}
                <strong className="mono text-[var(--subject-accent)]">{stats.exactM}</strong>{' '}
                = 拆成最大项恰为 <MathFormula tex={`${partCount}`} /> 的方式数{' '}
                <strong className="mono text-[var(--subject-accent)]">{stats.exactM}</strong>。
              </li>
              <li>
                • <strong>定理 4.8：</strong>
                <MathFormula tex={`${n}`} /> 拆成不超过 <MathFormula tex={`${partCount}`} /> 项的方式数{' '}
                <strong className="mono text-[var(--subject-accent)]">{stats.maxLeM}</strong>{' '}
                = 拆成最大项不超过 <MathFormula tex={`${partCount}`} /> 的方式数{' '}
                <strong className="mono text-[var(--subject-accent)]">{stats.maxLeM}</strong>。
              </li>
            </ul>
          </div>

          <div className={labSubPanelClass}>
            <div className="mb-1 text-xs font-semibold text-ink">
              Sylvester 定理（定理 4.5）：唯一二进制拆分
            </div>
            <MathFormula tex={binaryInfo.tex} display />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className={labSubPanelClass}>
              <div className="mb-1.5 text-xs font-semibold text-ink">
                奇整数拆分示例（共 {stats.odd} 种）
              </div>
              <div className="flex flex-wrap gap-1.5">
                {oddSamples.map((p, idx) => (
                  <span
                    key={`odd-${idx}`}
                    className="mono rounded-[var(--p-radius-sm)] border border-hairline bg-card px-2 py-0.5 text-[11px] text-ink-secondary"
                  >
                    {p.join('+')}
                  </span>
                ))}
                {stats.odd > oddSamples.length && (
                  <span className="text-[11px] text-ink-muted">
                    ……其余 {stats.odd - oddSamples.length} 种略
                  </span>
                )}
              </div>
            </div>
            <div className={labSubPanelClass}>
              <div className="mb-1.5 text-xs font-semibold text-ink">
                互异整数拆分示例（共 {stats.distinct} 种）
              </div>
              <div className="flex flex-wrap gap-1.5">
                {distinctSamples.map((p, idx) => (
                  <span
                    key={`dist-${idx}`}
                    className="mono rounded-[var(--p-radius-sm)] border border-hairline bg-card px-2 py-0.5 text-[11px] text-ink-secondary"
                  >
                    {p.join('+')}
                  </span>
                ))}
                {stats.distinct > distinctSamples.length && (
                  <span className="text-[11px] text-ink-muted">
                    ……其余 {stats.distinct - distinctSamples.length} 种略
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* n <= 12 时允许直接点选全部拆分 */}
      {allPartitions.length > 0 && (
        <section className={labCardClass} aria-label="全部整数拆分点选列表">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-ink">
              点选 <MathFormula tex={`n = ${n}`} /> 的任意拆分（共 {allPartitions.length} 种）
            </h4>
            <span className="text-[11px] text-ink-muted">选择后自动同步到上方 Ferrers 图</span>
          </div>
          <div className="flex max-h-[160px] flex-wrap gap-1.5 overflow-y-auto pr-1">
            {allPartitions.map((item, idx) => {
              const key = item.join('+');
              const isSelected = parts.join('+') === key;
              return (
                <button
                  key={`part-opt-${idx}`}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setParts(item);
                    setConjugated(false);
                    setActivePreset(null);
                  }}
                  className={cn(
                    'mono cursor-pointer rounded-[var(--p-radius-sm)] border px-2 py-1 text-[11px] font-medium transition-colors duration-150',
                    isSelected
                      ? 'border-[var(--subject-accent)] bg-[var(--subject-accent)] text-[var(--subject-on-accent)]'
                      : 'border-hairline bg-subtle text-ink-secondary hover:border-[var(--subject-accent)]/60 hover:text-[var(--subject-accent)]',
                  )}
                >
                  {key}
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

/* ============================================================================
 * 子视图 2：Stirling 数与 Bell 数三角表
 * ========================================================================== */

function StirlingTab() {
  const [mode, setMode] = useState<StirlingMode>('s2');
  const [selected, setSelected] = useState<{ n: number; k: number }>({ n: 5, k: 3 });

  const table =
    mode === 's1-signed'
      ? STIRLING_TABLES.s1Signed
      : mode === 's1-unsigned'
        ? STIRLING_TABLES.s1Unsigned
        : STIRLING_TABLES.s2;

  const { n: selN, k: selK } = selected;
  const val = table[selN][selK];
  const parentLeft = table[selN - 1][selK - 1];
  const parentTop = selK <= selN - 1 ? table[selN - 1][selK] : 0;

  // 递推代入公式 LaTeX
  const recurrenceTex = useMemo(() => {
    const sym = mode === 's1-signed' ? 'S_1' : mode === 's1-unsigned' ? '|S_1|' : 'S_2';
    if (selN === 1 && selK === 1) {
      return `${sym}(1, 1) = 1 \\quad (\\text{边界初值})`;
    }
    if (mode === 's1-signed') {
      return `S_1(${selN},${selK}) = S_1(${selN - 1},${selK - 1}) - ${selN - 1} \\cdot S_1(${selN - 1},${selK}) = ${parentLeft} - ${selN - 1} \\cdot (${parentTop}) = ${val}`;
    }
    if (mode === 's1-unsigned') {
      return `|S_1(${selN},${selK})| = |S_1(${selN - 1},${selK - 1})| + ${selN - 1} \\cdot |S_1(${selN - 1},${selK})| = ${parentLeft} + ${selN - 1} \\cdot ${parentTop} = ${val}`;
    }
    return `S_2(${selN},${selK}) = S_2(${selN - 1},${selK - 1}) + ${selK} \\cdot S_2(${selN - 1},${selK}) = ${parentLeft} + ${selK} \\cdot ${parentTop} = ${val}`;
  }, [mode, parentLeft, parentTop, selK, selN, val]);

  // S_2(n, k) 容斥闭式实时校验
  const s2Inclusion = useMemo(() => {
    if (mode !== 's2') return null;
    const terms: Array<{ i: number; sign: number; comb: number; pow: number; term: number }> = [];
    let sum = 0;
    for (let i = 0; i <= selK; i++) {
      const sign = i % 2 === 0 ? 1 : -1;
      const comb = binomial(selK, i);
      const pow = Math.pow(selK - i, selN);
      const term = sign * comb * pow;
      sum += term;
      terms.push({ i, sign, comb, pow, term });
    }
    const factK = factorial(selK);
    const closedVal = sum / factK;
    const expanded = terms
      .map((t) => {
        const prefix = t.i === 0 ? '' : t.sign > 0 ? ' + ' : ' - ';
        return `${prefix}\\binom{${selK}}{${t.i}}\\cdot ${selK - t.i}^{${selN}}`;
      })
      .join('');
    return {
      closedVal,
      tex: `S_2(${selN},${selK}) = \\frac{1}{${selK}!}\\left(${expanded}\\right) = \\frac{${sum}}{${factK}} = ${closedVal}`,
      matched: closedVal === val,
    };
  }, [mode, selK, selN, val]);

  const rowSum = useMemo(() => {
    let s = 0;
    for (let k = 1; k <= selN; k++) s += table[selN][k];
    return s;
  }, [selN, table]);

  return (
    <div className="space-y-5">
      <section className={labCardClass} aria-label="Stirling 数三角表控制">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <PresetButton
              active={mode === 's1-signed'}
              aria-pressed={mode === 's1-signed'}
              onClick={() => setMode('s1-signed')}
            >
              有符号第一类 <MathFormula tex="S_1(n,k)" />
            </PresetButton>
            <PresetButton
              active={mode === 's1-unsigned'}
              aria-pressed={mode === 's1-unsigned'}
              onClick={() => setMode('s1-unsigned')}
            >
              无符号第一类 <MathFormula tex="|S_1(n,k)|" />
            </PresetButton>
            <PresetButton
              active={mode === 's2'}
              aria-pressed={mode === 's2'}
              onClick={() => setMode('s2')}
            >
              第二类 <MathFormula tex="S_2(n,k)" />
            </PresetButton>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-[var(--subject-accent)]" />
              当前项 <MathFormula tex="(n,k)" />
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-[var(--status-ok)]" />
              左上父项 <MathFormula tex="(n-1,k-1)" />
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-[var(--status-amber)]" />
              正上父项 <MathFormula tex="(n-1,k)" />
            </span>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-separate border-spacing-1 text-xs">
            <thead>
              <tr className="text-ink-muted">
                <th className="w-[52px] py-1.5 text-center font-semibold">
                  <MathFormula tex="n \backslash k" />
                </th>
                {Array.from({ length: STIRLING_MAX_N }, (_, i) => i + 1).map((k) => (
                  <th key={`th-k-${k}`} className="py-1.5 text-center font-semibold">
                    <MathFormula tex={`${k}`} />
                  </th>
                ))}
                <th className="py-1.5 text-center font-semibold text-violet">
                  Bell <MathFormula tex="B_n" />
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: STIRLING_MAX_N }, (_, i) => i + 1).map((n) => (
                <tr key={`st-row-${n}`}>
                  <th className="mono rounded-[var(--p-radius-sm)] bg-subtle py-2 text-center font-bold text-ink">
                    {n}
                  </th>
                  {Array.from({ length: STIRLING_MAX_N }, (_, j) => j + 1).map((k) => {
                    if (k > n) {
                      return <td key={`empty-${n}-${k}`} className="p-1" aria-hidden="true" />;
                    }
                    const isActive = n === selN && k === selK;
                    const isParentLeft = n === selN - 1 && k === selK - 1;
                    const isParentTop = n === selN - 1 && k === selK;
                    const cellVal = table[n][k];
                    return (
                      <td key={`cell-${n}-${k}`} className="p-0.5">
                        <button
                          type="button"
                          aria-pressed={isActive}
                          aria-label={`n 等于 ${n}，k 等于 ${k}，值为 ${cellVal}`}
                          onClick={() => setSelected({ n, k })}
                          onMouseEnter={() => setSelected({ n, k })}
                          onFocus={() => setSelected({ n, k })}
                          className={cn(
                            'mono min-h-[38px] w-full cursor-pointer rounded-[var(--p-radius-sm)] border px-2 py-1.5 text-center font-semibold tabular-nums transition-colors duration-150',
                            isActive
                              ? 'border-[var(--subject-accent)] bg-[var(--subject-accent)] text-[var(--subject-on-accent)]'
                              : isParentLeft
                                ? 'border-[var(--status-ok)] bg-ok-soft text-ok'
                                : isParentTop
                                  ? 'border-[var(--status-amber)] bg-amber-soft text-amber'
                                  : 'border-hairline bg-card text-ink-secondary hover:border-[var(--subject-accent)]/55',
                          )}
                        >
                          {cellVal}
                        </button>
                      </td>
                    );
                  })}
                  <td className="mono rounded-[var(--p-radius-sm)] border border-[var(--status-violet)]/30 bg-violet-soft px-2 py-1.5 text-center font-bold tabular-nums text-violet">
                    {STIRLING_TABLES.bell[n]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 选中单元格递推代入与容斥校验 */}
      <section className={labCardClass} aria-label="Stirling 递推与闭式验证">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className={labSubPanelClass}>
            <div className="mb-1.5 text-xs font-semibold text-ink">
              递推父项代入（悬停或点击任意单元格）
            </div>
            <MathFormula tex={recurrenceTex} display />
            <p className="mt-2 text-xs text-ink-secondary">
              {mode === 's1-signed' ? (
                <>
                  行和性质：
                  <MathFormula
                    tex={`\\sum_{k=1}^{${selN}} S_1(${selN}, k) = ${rowSum}`}
                  />
                  （当 <MathFormula tex="n \ge 2" /> 时恒为 <MathFormula tex="0" />）。
                </>
              ) : mode === 's1-unsigned' ? (
                <>
                  行和性质：
                  <MathFormula
                    tex={`\\sum_{k=1}^{${selN}} |S_1(${selN}, k)| = ${rowSum} = ${selN}!`}
                  />
                  （对应 <MathFormula tex={`${selN}`} /> 个不同元素的圆排列总数）。
                </>
              ) : (
                <>
                  行和性质（Bell 数）：
                  <MathFormula
                    tex={`B_${selN} = \\sum_{k=1}^{${selN}} S_2(${selN}, k) = ${STIRLING_TABLES.bell[selN]}`}
                  />
                  （对应 <MathFormula tex={`${selN}`} /> 元集合的全部划分总数）。
                </>
              )}
            </p>
          </div>

          <div className={labSubPanelClass}>
            {s2Inclusion ? (
              <>
                <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-ink">
                  <span>第二类 Stirling 数容斥闭式校验</span>
                  <span
                    className={cn(
                      'rounded-[var(--p-radius-sm)] px-2 py-0.5 text-[10.5px] font-semibold',
                      s2Inclusion.matched ? 'bg-ok-soft text-ok' : 'bg-warn-soft text-warn',
                    )}
                  >
                    {s2Inclusion.matched ? '递推 = 容斥' : '不一致'}
                  </span>
                </div>
                <MathFormula tex={s2Inclusion.tex} display />
                <p className="mt-2 text-[11.5px] text-ink-muted">
                  组合意义：将 <MathFormula tex={`${selN}`} /> 个不同元素分成{' '}
                  <MathFormula tex={`${selK}`} /> 个无区别非空集合的方法数。
                </p>
              </>
            ) : (
              <>
                <div className="mb-1.5 text-xs font-semibold text-ink">
                  第一类 Stirling 数说明
                </div>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  有符号 <MathFormula tex="S_1(n,k)" /> 是下降阶乘展开式{' '}
                  <MathFormula tex="(x)_n = x(x-1)\cdots(x-n+1) = \sum_{k=0}^{n} S_1(n,k) x^k" />{' '}
                  的系数；无符号 <MathFormula tex="|S_1(n,k)|" /> 表示将{' '}
                  <MathFormula tex="n" /> 个不同元素排成 <MathFormula tex="k" /> 个非空圆排列的方法数。
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 子视图 3：Catalan 数与 Dyck 格路枚举
 * ========================================================================== */

function CatalanTab() {
  const shouldReduceMotion = useReducedMotion();
  const [n, setN] = useState<number>(3);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const paths = useMemo(() => generateDyckPaths(n), [n]);
  const safeIdx = Math.min(selectedIdx, Math.max(0, paths.length - 1));
  const activeSeq = paths[safeIdx] ?? '';
  const analysis = useMemo(() => analyzeDyckPath(activeSeq), [activeSeq]);
  const catalanVal = binomial(2 * n, n) / (n + 1);

  // SVG 坐标映射（原点左下角，x 向右，y 向上）
  const sizePx = 320;
  const pad = 34;
  const inner = sizePx - pad * 2;
  const step = inner / n;
  const toX = (x: number) => pad + x * step;
  const toY = (y: number) => sizePx - pad - y * step;

  const polylinePoints = analysis.points
    .map((pt) => `${toX(pt.x).toFixed(1)},${toY(pt.y).toFixed(1)}`)
    .join(' ');

  const arrowSeq = activeSeq
    .split('')
    .map((ch) => (ch === '(' ? '→' : '↑'))
    .join(' ');

  return (
    <div className="space-y-5">
      <section className={labCardClass} aria-label="Catalan 阶数与闭式公式">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ink-secondary">
              选择 <MathFormula tex="n" />：
            </span>
            {[1, 2, 3, 4, 5].map((val) => (
              <PresetButton
                key={`cat-n-${val}`}
                active={n === val}
                aria-pressed={n === val}
                onClick={() => {
                  setN(val);
                  setSelectedIdx(0);
                }}
                className="min-w-[44px]"
              >
                <MathFormula tex={`n = ${val}`} />
              </PresetButton>
            ))}
          </div>

          <div className="rounded-[var(--p-radius-md)] border border-[var(--subject-accent)]/35 bg-[var(--subject-accent-soft)]/50 px-3.5 py-2 text-xs">
            <MathFormula
              tex={`C_${n} = \\frac{1}{${n}+1}\\binom{${2 * n}}{${n}} = \\binom{${2 * n}}{${n}} - \\binom{${2 * n}}{${n - 1}} = ${catalanVal}`}
            />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* 左侧：Dyck 格路主 SVG 舞台 */}
        <section className={cn(labCardClass, 'xl:col-span-6')} aria-label="Dyck 格路 SVG 舞台">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="flex items-center gap-2 text-sm font-bold text-ink">
              <Compass className="h-4 w-4 text-[var(--subject-accent)]" aria-hidden="true" />
              不越对角线 <MathFormula tex="y = x" /> 格路舞台
            </h4>
            <span className="mono text-xs font-semibold text-[var(--subject-accent)]">
              第 {safeIdx + 1} / {paths.length} 条
            </span>
          </div>

          <div className="flex justify-center overflow-x-auto rounded-[var(--p-radius-md)] border border-hairline bg-subtle/50 p-3">
            <svg
              viewBox={`0 0 ${sizePx} ${sizePx}`}
              fontFamily="IBM Plex Sans,Noto Sans SC,sans-serif"
              className="h-auto w-full max-w-[360px]"
              role="img"
              aria-label={`n 等于 ${n} 的 Dyck 格路，括号编码为 ${activeSeq}，从原点出发不越过 y 等于 x 对角线到达终点`}
            >
              {/* 背景画布 */}
              <rect
                x={6}
                y={6}
                width={sizePx - 12}
                height={sizePx - 12}
                rx={12}
                fill="var(--svg-bg)"
                stroke="var(--svg-border-soft)"
                strokeWidth={1}
              />

              {/* 上半禁区阴影（y > x） */}
              <polygon
                points={`${toX(0)},${toY(0)} ${toX(0)},${toY(n)} ${toX(n)},${toY(n)}`}
                fill="var(--svg-warn-soft)"
                opacity={0.78}
              />
              <text
                x={toX(n * 0.28)}
                y={toY(n * 0.78)}
                textAnchor="middle"
                fontSize={11}
                fontWeight={600}
                fill="var(--svg-warn)"
              >
                禁入区
              </text>

              {/* 网格线与坐标刻度 */}
              {Array.from({ length: n + 1 }, (_, i) => (
                <g key={`grid-${i}`}>
                  <line
                    x1={toX(i)}
                    y1={toY(0)}
                    x2={toX(i)}
                    y2={toY(n)}
                    stroke="var(--svg-border-soft)"
                    strokeWidth={1}
                  />
                  <line
                    x1={toX(0)}
                    y1={toY(i)}
                    x2={toX(n)}
                    y2={toY(i)}
                    stroke="var(--svg-border-soft)"
                    strokeWidth={1}
                  />
                  <text
                    x={toX(i)}
                    y={toY(0) + 16}
                    textAnchor="middle"
                    fontSize={10.5}
                    fill="var(--svg-ink-muted)"
                  >
                    {i}
                  </text>
                  <text
                    x={toX(0) - 14}
                    y={toY(i) + 3.5}
                    textAnchor="middle"
                    fontSize={10.5}
                    fill="var(--svg-ink-muted)"
                  >
                    {i}
                  </text>
                </g>
              ))}

              {/* y = x 对角边界线 */}
              <line
                x1={toX(0)}
                y1={toY(0)}
                x2={toX(n)}
                y2={toY(n)}
                stroke="var(--svg-warn)"
                strokeWidth={1.6}
                strokeDasharray="6 4"
              />

              {/* 当前选中 Dyck 格路（仅用 opacity 切换过渡，无布局抖动） */}
              <motion.g
                key={activeSeq}
                initial={shouldReduceMotion ? false : { opacity: 0.35 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, ease: EASE_ENTER }}
              >
                <polyline
                  points={polylinePoints}
                  fill="none"
                  stroke="var(--svg-accent-solid)"
                  strokeWidth={4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {analysis.points.map((pt, i) => {
                  const isStart = i === 0;
                  const isEnd = i === analysis.points.length - 1;
                  const isTouch = i > 0 && i < analysis.points.length - 1 && pt.x === pt.y;
                  if (isStart || isEnd) return null;
                  return (
                    <circle
                      key={`pt-${i}`}
                      cx={toX(pt.x)}
                      cy={toY(pt.y)}
                      r={isTouch ? 5.5 : 3.2}
                      fill={isTouch ? 'var(--svg-amber-solid)' : 'var(--svg-accent-solid)'}
                      stroke="var(--svg-surface)"
                      strokeWidth={1.5}
                    />
                  );
                })}
              </motion.g>

              {/* 起点与终点标记 */}
              <circle
                cx={toX(0)}
                cy={toY(0)}
                r={6.5}
                fill="var(--svg-ok-solid)"
                stroke="var(--svg-surface)"
                strokeWidth={2}
              />
              <circle
                cx={toX(n)}
                cy={toY(n)}
                r={6.5}
                fill="var(--svg-violet-solid)"
                stroke="var(--svg-surface)"
                strokeWidth={2}
              />
            </svg>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--status-ok)]" />
              起点 (0,0)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--status-violet)]" />
              终点 ({n},{n})
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--status-amber)]" />
              回碰对角线
            </span>
            <span>左括号 = 向右，右括号 = 向上。</span>
          </div>
        </section>

        {/* 右侧：首次回碰分解与全部括号串列表 */}
        <section className={cn(labCardClass, 'flex flex-col gap-4 xl:col-span-6')} aria-label="合法括号串与格路列表">
          <div className={labSubPanelClass}>
            <div className="mb-1 text-xs font-semibold text-ink">当前格路编码与步进</div>
            <div className="mono text-sm font-bold tracking-wider text-[var(--subject-accent)]">
              {activeSeq}
            </div>
            <div className="mono mt-1 text-xs text-ink-secondary">{arrowSeq}</div>
          </div>

          <div className={labSubPanelClass}>
            <div className="mb-1 text-xs font-semibold text-ink">
              Catalan 递归首次回碰分解（<MathFormula tex="P = (A)B" />）
            </div>
            <p className="text-xs leading-relaxed text-ink-secondary">
              首次回到 <MathFormula tex="y = x" /> 发生在第{' '}
              <strong className="mono text-ink">{analysis.firstReturnIndex + 1}</strong> 步：
              子段 <span className="mono font-semibold text-ok">A = &quot;{analysis.partA || '空'}&quot;</span>（对数{' '}
              <MathFormula tex={`k = ${analysis.kVal}`} />），子段{' '}
              <span className="mono font-semibold text-violet">B = &quot;{analysis.partB || '空'}&quot;</span>（对数{' '}
              <MathFormula tex={`n-1-k = ${n - 1 - analysis.kVal}`} />），对应递推项{' '}
              <MathFormula tex={`C_${analysis.kVal} \\cdot C_${n - 1 - analysis.kVal}`} />。
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-ink">
              <span>全部合法括号串（共 {paths.length} 条）</span>
              <span className="text-[11px] font-normal text-ink-muted">点击切换左侧格路</span>
            </div>
            <div className="grid max-h-[260px] grid-cols-2 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-3">
              {paths.map((seq, idx) => {
                const isSelected = idx === safeIdx;
                return (
                  <button
                    key={seq}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedIdx(idx)}
                    className={cn(
                      'mono min-h-[34px] cursor-pointer rounded-[var(--p-radius-sm)] border px-2 py-1.5 text-center text-xs font-medium tracking-wider transition-colors duration-150',
                      isSelected
                        ? 'border-[var(--subject-accent)] bg-[var(--subject-accent)] text-[var(--subject-on-accent)]'
                        : 'border-hairline bg-subtle text-ink-secondary hover:border-[var(--subject-accent)]/60 hover:text-[var(--subject-accent)]',
                    )}
                  >
                    {seq}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ============================================================================
 * 主组件：Radix Tabs 组织三视图
 * ========================================================================== */

type LabTabId = 'ferrers' | 'stirling' | 'catalan';

const TAB_ITEMS: Array<{ id: LabTabId; label: string; icon: typeof Layers }> = [
  { id: 'ferrers', label: '整数拆分与 Ferrers 共轭', icon: Layers },
  { id: 'stirling', label: 'Stirling 数与 Bell 数三角表', icon: GitBranch },
  { id: 'catalan', label: 'Catalan 数与格路枚举', icon: Compass },
];

/** Ferrers 共轭与 Stirling / Bell / Catalan 实验室 */
export function FerrersStirlingLab() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<LabTabId>('ferrers');

  return (
    <Tabs.Root
      value={activeTab}
      onValueChange={(v) => setActiveTab(v as LabTabId)}
      className="space-y-5"
    >
      <LabHeader
        badge="第 4–5 章 · 整数拆分与 Stirling"
        icon={<Layers className="h-4 w-4" />}
        title="Ferrers 共轭与 Stirling / Bell / Catalan 实验室"
        ariaLabel="Ferrers 共轭与 Stirling、Bell、Catalan 实验室"
        subtitle={
          <>
            可视化整数拆分 <MathFormula tex="p(n)" /> 共轭转置、
            <MathFormula tex="S_1(n,k)" /> / <MathFormula tex="S_2(n,k)" /> /{' '}
            <MathFormula tex="B_n" /> 递推三角，以及不越对角线的 Dyck 格路{' '}
            <MathFormula tex="C_n" /> 枚举。
          </>
        }
        actions={
          <Tabs.List
            aria-label="组合计数专题切换"
            className="flex flex-wrap gap-1.5 rounded-[var(--p-radius-md)] border border-hairline bg-subtle p-1"
          >
            {TAB_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <Tabs.Trigger
                  key={item.id}
                  value={item.id}
                  className={cn(
                    'relative inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[var(--p-radius-sm)] px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--subject-accent)]',
                    isActive
                      ? 'text-[var(--subject-on-accent)]'
                      : 'text-ink-secondary hover:text-ink',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="comb-ferrers-tab-pill"
                      transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
                      className="absolute inset-0 rounded-[var(--p-radius-sm)] bg-[var(--subject-accent)]"
                      aria-hidden="true"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">{item.label}</span>
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>
        }
      />

      <Tabs.Content value="ferrers" className="focus-visible:outline-none">
        <FerrersTab />
      </Tabs.Content>
      <Tabs.Content value="stirling" className="focus-visible:outline-none">
        <StirlingTab />
      </Tabs.Content>
      <Tabs.Content value="catalan" className="focus-visible:outline-none">
        <CatalanTab />
      </Tabs.Content>
    </Tabs.Root>
  );
}

export default FerrersStirlingLab;
