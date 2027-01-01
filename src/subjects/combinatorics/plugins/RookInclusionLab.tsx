import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Ban, Check, Grid3x3, RotateCcw, Trash2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { SPRING_SNAPPY } from '@/lib/motion';
import {
  LabHeader,
  MathFormula,
  MetricCard,
  PresetBar,
  PresetButton,
  StatusBanner,
  factorial,
  formatCompactNumber,
  labCardClass,
  labSubPanelClass,
} from './shared';

/** 禁位棋盘预设结构 */
interface RookPreset {
  id: string;
  label: string;
  n: number;
  rowLabels: string[];
  colLabels: string[];
  forbiddenCoords: Array<[number, number]>;
  noteTex?: string;
  notePrefix: string;
  extraMultiplier?: { label: string; factor: number; explain: string };
}

const ROOK_PRESETS: RookPreset[] = [
  {
    id: 'derangement-4',
    label: '对角线错排 (n=4)',
    n: 4,
    rowLabels: ['1', '2', '3', '4'],
    colLabels: ['第 1 位', '第 2 位', '第 3 位', '第 4 位'],
    forbiddenCoords: [
      [0, 0],
      [1, 1],
      [2, 2],
      [3, 3],
    ],
    notePrefix: '错排禁区互不同行同列，棋子多项式退化为',
    noteTex: 'R(C)=(1+x)^4=1+4x+6x^2+4x^3+x^4',
  },
  {
    id: 'kids-354',
    label: '例 3.5.4 四位小朋友',
    n: 4,
    rowLabels: ['X1', 'X2', 'X3', 'X4'],
    colLabels: ['第 1 位', '第 2 位', '第 3 位', '第 4 位'],
    forbiddenCoords: [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 0],
      [3, 1],
      [3, 2],
    ],
    notePrefix: '课件例 3.5.4：禁位对应',
    noteTex: 'R(C)=1+6x+11x^2+7x^3+x^4,\\;N=4',
  },
  {
    id: 'menage-356',
    label: '例 3.5.6 四对夫妇 Ménage',
    n: 4,
    rowLabels: ['y1', 'y2', 'y3', 'y4'],
    colLabels: ['1 号位', '2 号位', '3 号位', '4 号位'],
    forbiddenCoords: [
      [0, 0],
      [0, 3],
      [1, 0],
      [1, 1],
      [2, 1],
      [2, 2],
      [3, 2],
      [3, 3],
    ],
    notePrefix: '课件例 3.5.6 环状阶梯禁区：',
    noteTex: 'R(C)=1+8x+20x^2+16x^3+2x^4,\\;N_{\\text{男}}=2',
    extraMultiplier: {
      label: '圆桌总入座数',
      factor: 6,
      explain: '4 位女士先入座有 (4-1)! = 6 种圆排列，再配对男士 2 种方案',
    },
  },
  {
    id: 'teachers-hw35',
    label: '作业 3.5 四教师四课程',
    n: 4,
    rowLabels: ['张', '王', '刘', '李'],
    colLabels: ['数学', '物理', '化学', '英语'],
    forbiddenCoords: [
      [0, 0],
      [0, 3],
      [1, 2],
      [2, 1],
      [2, 2],
      [3, 0],
      [3, 3],
    ],
    notePrefix: '第 3 章作业 3.5：张、李禁教数/英，王禁教化学，刘禁教物/化；',
    noteTex: 'R(C)=1+7x+15x^2+10x^3+2x^4,\\;N=4',
  },
];

/** 依据坐标构造 n×n 布尔禁位矩阵 */
function buildBoard(n: number, coords: Array<[number, number]>): boolean[][] {
  const board = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  for (const [r, c] of coords) {
    if (r >= 0 && r < n && c >= 0 && c < n) {
      board[r][c] = true;
    }
  }
  return board;
}

/** 构造默认行列标签（用于自定义尺寸或清空后） */
function defaultLabels(n: number): { rows: string[]; cols: string[] } {
  return {
    rows: Array.from({ length: n }, (_, i) => `元素 ${i + 1}`),
    cols: Array.from({ length: n }, (_, i) => `第 ${i + 1} 位`),
  };
}

/**
 * 位掩码 DP 精确计算禁区棋盘的棋子多项式系数 r[0..n]
 * 复杂度 O(n^2 · 2^n)，n <= 5 时瞬时完成。
 */
function computeRookPolynomial(forbidden: boolean[][]): number[] {
  const n = forbidden.length;
  const size = 1 << n;
  let dp = new Array<number>(size).fill(0);
  dp[0] = 1;

  for (let r = 0; r < n; r++) {
    const next = dp.slice();
    for (let mask = 0; mask < size; mask++) {
      const ways = dp[mask];
      if (ways === 0) continue;
      for (let c = 0; c < n; c++) {
        if (forbidden[r][c] && (mask & (1 << c)) === 0) {
          next[mask | (1 << c)] += ways;
        }
      }
    }
    dp = next;
  }

  const coeffs = new Array<number>(n + 1).fill(0);
  for (let mask = 0; mask < size; mask++) {
    if (dp[mask] === 0) continue;
    let k = 0;
    let tmp = mask;
    while (tmp !== 0) {
      k += tmp & 1;
      tmp >>= 1;
    }
    coeffs[k] += dp[mask];
  }
  return coeffs;
}

/** 回溯寻找一组不触碰禁区的合法排列（若不存在返回 null） */
function findValidPermutation(forbidden: boolean[][]): number[] | null {
  const n = forbidden.length;
  const used = new Array<boolean>(n).fill(false);
  const perm = new Array<number>(n).fill(-1);

  const dfs = (row: number): boolean => {
    if (row === n) return true;
    for (let col = 0; col < n; col++) {
      if (!used[col] && !forbidden[row][col]) {
        used[col] = true;
        perm[row] = col;
        if (dfs(row + 1)) return true;
        used[col] = false;
      }
    }
    return false;
  };

  return dfs(0) ? perm : null;
}

/** 生成棋子多项式 KaTeX 字符串 */
function buildRookPolyTex(coeffs: number[]): string {
  const parts: string[] = [];
  for (let k = 0; k < coeffs.length; k++) {
    const rk = coeffs[k];
    if (rk === 0) continue;
    if (k === 0) {
      parts.push(`${rk}`);
    } else if (k === 1) {
      parts.push(rk === 1 ? 'x' : `${rk}x`);
    } else {
      parts.push(rk === 1 ? `x^${k}` : `${rk}x^${k}`);
    }
  }
  return `R(C) = ${parts.length > 0 ? parts.join(' + ') : '0'}`;
}

/** 生成容斥原理交替展开 KaTeX 字符串 */
function buildInclusionExclusionTex(coeffs: number[], totalValid: number): string {
  const n = coeffs.length - 1;
  const terms: string[] = [];
  for (let k = 0; k <= n; k++) {
    const sign = k === 0 ? '' : k % 2 === 1 ? ' - ' : ' + ';
    const factPart = n - k === 0 ? '0!' : `${n - k}!`;
    terms.push(
      k === 0 ? `${n}!` : `${sign}${coeffs[k]} \\cdot ${factPart}`,
    );
  }
  return `N = ${terms.join('')} = ${totalValid}`;
}

/** 预计算 n = 1..10 的错排数 D_n 与 n!/e 近似对照表 */
interface DerangementRow {
  n: number;
  fact: number;
  dn: number;
  approx: number;
  absErr: number;
  ratio: number;
}

const E_CONST = Math.E;
const INV_E = 1 / Math.E;

const DERANGEMENT_TABLE: DerangementRow[] = (() => {
  const rows: DerangementRow[] = [];
  const d: number[] = [1, 0];
  for (let n = 1; n <= 10; n++) {
    if (n >= 2) {
      d[n] = (n - 1) * (d[n - 1] + d[n - 2]);
    }
    const fact = factorial(n);
    const approx = fact / E_CONST;
    const dn = d[n];
    rows.push({
      n,
      fact,
      dn,
      approx,
      absErr: Math.abs(dn - approx),
      ratio: dn / fact,
    });
  }
  return rows;
})();

/** 渲染符号化的行标签（将 X1..X4 / y1..y4 渲染为 KaTeX 下标） */
function renderRowLabel(label: string) {
  const match = label.match(/^([Xy])(\d+)$/);
  if (match) {
    return <MathFormula tex={`${match[1]}_${match[2]}`} />;
  }
  return <span>{label}</span>;
}

/** 容斥原理、错排与棋子多项式实验室 */
export function RookInclusionLab() {
  const shouldReduceMotion = useReducedMotion();
  const initialPreset = ROOK_PRESETS[1]; // 默认加载课件例 3.5.4

  const [size, setSize] = useState<number>(initialPreset.n);
  const [board, setBoard] = useState<boolean[][]>(() =>
    buildBoard(initialPreset.n, initialPreset.forbiddenCoords),
  );
  const [activePresetId, setActivePresetId] = useState<string | null>(initialPreset.id);
  const [rowLabels, setRowLabels] = useState<string[]>(initialPreset.rowLabels);
  const [colLabels, setColLabels] = useState<string[]>(initialPreset.colLabels);
  const [showWitness, setShowWitness] = useState<boolean>(true);
  const [hoverCell, setHoverCell] = useState<{ r: number; c: number } | null>(null);

  const activePreset = useMemo(
    () => ROOK_PRESETS.find((p) => p.id === activePresetId) ?? null,
    [activePresetId],
  );

  // 实时计算棋子多项式、容斥结果与一组可行解
  const result = useMemo(() => {
    const coeffs = computeRookPolynomial(board);
    const totalFact = factorial(size);
    let validCount = 0;
    const terms: Array<{ k: number; rk: number; factRemain: number; signedVal: number }> = [];
    for (let k = 0; k <= size; k++) {
      const factRemain = factorial(size - k);
      const signedVal = (k % 2 === 0 ? 1 : -1) * coeffs[k] * factRemain;
      validCount += signedVal;
      terms.push({ k, rk: coeffs[k], factRemain, signedVal });
    }
    const forbiddenCount = coeffs[1] ?? 0;
    const rowAllowed = board.map((row) => row.filter((v) => !v).length);
    const colAllowed = Array.from({ length: size }, (_, c) =>
      board.reduce((acc, row) => acc + (row[c] ? 0 : 1), 0),
    );
    const blockedRows = rowAllowed
      .map((cnt, idx) => (cnt === 0 ? idx : -1))
      .filter((idx) => idx >= 0);
    const blockedCols = colAllowed
      .map((cnt, idx) => (cnt === 0 ? idx : -1))
      .filter((idx) => idx >= 0);
    const witness = validCount > 0 ? findValidPermutation(board) : null;

    return {
      coeffs,
      totalFact,
      validCount,
      terms,
      forbiddenCount,
      rowAllowed,
      colAllowed,
      blockedRows,
      blockedCols,
      witness,
      rookPolyTex: buildRookPolyTex(coeffs),
      inclusionTex: buildInclusionExclusionTex(coeffs, validCount),
    };
  }, [board, size]);

  /** 切换预设 */
  const applyPreset = (preset: RookPreset) => {
    setSize(preset.n);
    setBoard(buildBoard(preset.n, preset.forbiddenCoords));
    setRowLabels(preset.rowLabels);
    setColLabels(preset.colLabels);
    setActivePresetId(preset.id);
    setHoverCell(null);
  };

  /** 切换棋盘阶数 n = 2..5 */
  const changeSize = (nextN: number) => {
    const labels = defaultLabels(nextN);
    setSize(nextN);
    // 默认生成对角线错排禁位，便于直接对比 D_n
    const diag: Array<[number, number]> = Array.from({ length: nextN }, (_, i) => [i, i]);
    setBoard(buildBoard(nextN, diag));
    setRowLabels(labels.rows);
    setColLabels(labels.cols);
    setActivePresetId(nextN === 4 ? 'derangement-4' : null);
    setHoverCell(null);
  };

  /** 切换单个格子禁区/允许 */
  const toggleCell = (r: number, c: number) => {
    setBoard((prev) =>
      prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row)),
    );
    setActivePresetId(null);
  };

  /** 清空全部禁位 */
  const clearBoard = () => {
    setBoard(buildBoard(size, []));
    setActivePresetId(null);
  };

  const ratioPct = result.totalFact > 0 ? (result.validCount / result.totalFact) * 100 : 0;

  return (
    <div className="space-y-5">
      {/* 顶部控制卡片：统一页头、阶数选择与预设 */}
      <LabHeader
        badge="第 3 章 · 容斥与棋子多项式"
        icon={<Grid3x3 className="h-4 w-4" />}
        title="容斥原理、错排与棋子多项式实验室"
        ariaLabel="禁位棋盘控制与预设"
        subtitle={
          <>
            点击或使用键盘回车/空格切换禁区单元格，实时由位掩码动态规划求解{' '}
            <MathFormula tex="R(C) = \sum_{k=0}^{n} r_k x^k" /> 并展开容斥交错和。
          </>
        }
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-ink-muted">棋盘阶数</span>
            {[2, 3, 4, 5].map((n) => (
              <PresetButton
                key={n}
                active={size === n}
                aria-pressed={size === n}
                onClick={() => changeSize(n)}
                className="min-w-[46px] px-2.5"
              >
                <MathFormula tex={`${n}\\times ${n}`} />
              </PresetButton>
            ))}
          </div>
        }
      >
        <PresetBar
          trailing={
            <PresetButton tone="warn" onClick={clearBoard}>
              <span className="inline-flex items-center gap-1">
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                清空禁位
              </span>
            </PresetButton>
          }
        >
          {ROOK_PRESETS.map((preset) => (
            <PresetButton
              key={preset.id}
              active={activePresetId === preset.id}
              aria-pressed={activePresetId === preset.id}
              onClick={() => applyPreset(preset)}
            >
              {preset.label}
            </PresetButton>
          ))}
        </PresetBar>

        {activePreset && (
          <StatusBanner
            tone={activePreset.extraMultiplier ? 'violet' : 'info'}
            className="mt-3"
          >
            <span className="mr-1">{activePreset.notePrefix}</span>
            {activePreset.noteTex && <MathFormula tex={activePreset.noteTex} />}
            {activePreset.extraMultiplier && (
              <span className="ml-1">
                。{activePreset.extraMultiplier.explain}，因此总数为{' '}
                <MathFormula
                  tex={`${activePreset.extraMultiplier.factor} \\times ${result.validCount} = ${
                    activePreset.extraMultiplier.factor * result.validCount
                  }`}
                />
                。
              </span>
            )}
          </StatusBanner>
        )}
      </LabHeader>

      {/* 中部双栏：交互棋盘 + 实时指标与容斥公式 */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* 左侧：交互式 n×n 禁位棋盘 */}
        <section className={cn(labCardClass, 'xl:col-span-6')} aria-label="交互式禁位棋盘">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-ink">
              禁位棋盘（<MathFormula tex={`${size} \\times ${size}`} />）
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              <PresetButton
                active={showWitness}
                aria-pressed={showWitness}
                onClick={() => setShowWitness((v) => !v)}
              >
                <span className="inline-flex items-center gap-1">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {showWitness ? '隐藏可行解' : '高亮一组可行解'}
                </span>
              </PresetButton>
              <PresetButton
                onClick={() => {
                  const labels = defaultLabels(size);
                  const diag: Array<[number, number]> = Array.from({ length: size }, (_, i) => [
                    i,
                    i,
                  ]);
                  setBoard(buildBoard(size, diag));
                  setRowLabels(labels.rows);
                  setColLabels(labels.cols);
                  setActivePresetId(size === 4 ? 'derangement-4' : null);
                }}
              >
                <span className="inline-flex items-center gap-1">
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  设为错排
                </span>
              </PresetButton>
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <div
              className="mx-auto grid min-w-[280px] max-w-[460px] gap-1.5"
              style={{
                gridTemplateColumns: `minmax(54px, 0.9fr) repeat(${size}, minmax(44px, 1fr))`,
              }}
              onMouseLeave={() => setHoverCell(null)}
            >
              {/* 左上角占位 */}
              <div className="flex items-center justify-center text-[10.5px] font-medium text-ink-muted">
                行 \ 列
              </div>
              {/* 列标题与冲突指示 */}
              {colLabels.map((label, c) => {
                const blocked = result.colAllowed[c] === 0;
                const isHoverCol = hoverCell?.c === c;
                return (
                  <div
                    key={`col-${c}`}
                    className={cn(
                      'flex flex-col items-center justify-center rounded-[var(--p-radius-sm)] border px-1 py-1.5 text-center text-[11px] font-semibold transition-colors duration-150',
                      blocked
                        ? 'border-[var(--status-warn)]/60 bg-warn-soft text-warn'
                        : isHoverCol
                          ? 'border-[var(--subject-accent)]/50 bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]'
                          : 'border-hairline bg-subtle text-ink-secondary',
                    )}
                  >
                    <span className="truncate">{label}</span>
                    <span className="mono text-[10px] font-normal opacity-80">
                      {blocked ? '全禁' : `余 ${result.colAllowed[c]}`}
                    </span>
                  </div>
                );
              })}

              {/* 各行标题与棋盘单元 */}
              {Array.from({ length: size }, (_, r) => {
                const rowBlocked = result.rowAllowed[r] === 0;
                const isHoverRow = hoverCell?.r === r;
                return (
                  <div key={`row-wrap-${r}`} className="contents">
                    <div
                      className={cn(
                        'flex flex-col items-center justify-center rounded-[var(--p-radius-sm)] border px-1.5 py-1 text-center text-[11px] font-semibold transition-colors duration-150',
                        rowBlocked
                          ? 'border-[var(--status-warn)]/60 bg-warn-soft text-warn'
                          : isHoverRow
                            ? 'border-[var(--subject-accent)]/50 bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]'
                            : 'border-hairline bg-subtle text-ink-secondary',
                      )}
                    >
                      <span>{renderRowLabel(rowLabels[r])}</span>
                      <span className="mono text-[10px] font-normal opacity-80">
                        {rowBlocked ? '全禁' : `余 ${result.rowAllowed[r]}`}
                      </span>
                    </div>

                    {Array.from({ length: size }, (_, c) => {
                      const isForbidden = board[r][c];
                      const isWitness = showWitness && !isForbidden && result.witness?.[r] === c;
                      const isConflictHighlight = rowBlocked || result.colAllowed[c] === 0;
                      const isCross =
                        hoverCell !== null && (hoverCell.r === r || hoverCell.c === c);

                      return (
                        <motion.button
                          key={`cell-${r}-${c}`}
                          type="button"
                          aria-pressed={isForbidden}
                          aria-label={`第 ${r + 1} 行 ${rowLabels[r]}，${colLabels[c]}，当前${
                            isForbidden ? '禁止放置' : isWitness ? '允许且属于示例可行解' : '允许放置'
                          }，点击切换`}
                          onClick={() => toggleCell(r, c)}
                          onMouseEnter={() => setHoverCell({ r, c })}
                          onFocus={() => setHoverCell({ r, c })}
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                          transition={SPRING_SNAPPY}
                          className={cn(
                            'flex aspect-square min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-[var(--p-radius-sm)] border text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--subject-accent)]',
                            isForbidden
                              ? isConflictHighlight
                                ? 'border-[var(--status-warn)] bg-warn-soft text-warn'
                                : 'border-[var(--status-warn)]/65 bg-warn-soft/85 text-warn'
                              : isWitness
                                ? 'border-[var(--status-ok)] bg-ok-soft text-ok'
                                : isCross
                                  ? 'border-[var(--subject-accent)]/40 bg-[var(--subject-accent-soft)]/55 text-ink-secondary'
                                  : 'border-hairline bg-card text-ink-muted hover:border-[var(--subject-accent)]/50 hover:bg-subtle',
                          )}
                        >
                          {isForbidden ? (
                            <>
                              <Ban className="h-4 w-4" aria-hidden="true" />
                              <span className="mt-0.5 text-[10px]">禁</span>
                            </>
                          ) : isWitness ? (
                            <>
                              <Check className="h-4 w-4" aria-hidden="true" />
                              <span className="mt-0.5 text-[10px]">选</span>
                            </>
                          ) : (
                            <span className="mono text-[10px] opacity-60">
                              {r + 1},{c + 1}
                            </span>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 图例与冲突提示 */}
          <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded-[3px] border border-[var(--status-warn)]/70 bg-warn-soft" />
              禁区格（放置棋子）
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded-[3px] border border-hairline bg-card" />
              允许格
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded-[3px] border border-[var(--status-ok)] bg-ok-soft" />
              可行排列示例
            </span>
          </div>

          {result.validCount === 0 && (
            <StatusBanner tone="warn" className="mt-3">
              {result.blockedRows.length > 0 || result.blockedCols.length > 0
                ? `检测到全禁冲突：${
                    result.blockedRows.length > 0
                      ? `第 ${result.blockedRows.map((i) => i + 1).join('、')} 行无可用位置`
                      : ''
                  }${
                    result.blockedRows.length > 0 && result.blockedCols.length > 0 ? '；' : ''
                  }${
                    result.blockedCols.length > 0
                      ? `第 ${result.blockedCols.map((i) => i + 1).join('、')} 列无可用位置`
                      : ''
                  }，因此合法排列数为 0。`
                : '当前禁位分布不满足完美匹配（Hall 条件受阻），合法排列数为 0。'}
            </StatusBanner>
          )}
        </section>

        {/* 右侧：实时计算结果与容斥展开 */}
        <section className={cn(labCardClass, 'flex flex-col gap-4 xl:col-span-6')} aria-label="棋子多项式与容斥计算结果">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <MetricCard
              label="禁区格数"
              value={String(result.forbiddenCount)}
              sub={<MathFormula tex={`r_1 = ${result.forbiddenCount}`} />}
              tone="warn"
            />
            <MetricCard
              label={<MathFormula tex={`${size}!`} />}
              value={String(result.totalFact)}
              sub="无限制全排列"
              tone="ink"
            />
            <MetricCard
              label={
                <>
                  合法排列 <MathFormula tex="N" />
                </>
              }
              value={String(result.validCount)}
              sub={result.validCount > 0 ? '已验证存在' : '冲突无解'}
              tone={result.validCount > 0 ? 'ok' : 'warn'}
            />
            <MetricCard
              label={
                <>
                  占比 <MathFormula tex="N/n!" />
                </>
              }
              value={`${formatCompactNumber(ratioPct, 1)}%`}
              sub="保留率"
              tone="accent"
            />
          </div>

          <div className={labSubPanelClass}>
            <div className="mb-1.5 text-xs font-semibold text-ink">
              禁区棋子多项式（<MathFormula tex="r_k" /> 为禁区放 <MathFormula tex="k" /> 个互不攻击棋子的方式数）
            </div>
            <MathFormula tex={result.rookPolyTex} display />
          </div>

          <div className={labSubPanelClass}>
            <div className="mb-1.5 text-xs font-semibold text-ink">
              容斥原理交替展开（定理 3.7）
            </div>
            <MathFormula tex={result.inclusionTex} display />
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {result.terms.map((t) => (
                <div
                  key={`term-${t.k}`}
                  className={cn(
                    'rounded-[var(--p-radius-sm)] border px-2.5 py-2 text-center text-[11px]',
                    t.k % 2 === 0
                      ? 'border-[var(--status-ok)]/35 bg-ok-soft/60 text-ok'
                      : 'border-[var(--status-warn)]/35 bg-warn-soft/60 text-warn',
                  )}
                >
                  <div className="opacity-85">
                    <MathFormula tex={`k = ${t.k},\\; r_${t.k} = ${t.rk}`} />
                  </div>
                  <div className="mono mt-0.5 text-xs font-bold tabular-nums">
                    {t.signedVal >= 0 ? `+${t.signedVal}` : `${t.signedVal}`}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {activePreset?.extraMultiplier && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <MetricCard
                label="女士圆排列"
                value={`${activePreset.extraMultiplier.factor}`}
                sub={<MathFormula tex="(4-1)! = 6" />}
                tone="violet"
              />
              <MetricCard
                label={activePreset.extraMultiplier.label}
                value={`${activePreset.extraMultiplier.factor * result.validCount}`}
                sub={
                  <MathFormula
                    tex={`${activePreset.extraMultiplier.factor} \\times ${result.validCount}`}
                  />
                }
                tone="accent"
              />
            </div>
          )}
        </section>
      </div>

      {/* 底部：n = 1..10 错排数 D_n 与 n!/e 近似对比 */}
      <section className={labCardClass} aria-label="错排数与阶乘除以欧拉常数近似对比">
        <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h4 className="text-sm font-bold text-ink">
              错排数 <MathFormula tex="D_n" /> 与 <MathFormula tex="n!/e" /> 近似对比（
              <MathFormula tex="n = 1 \dots 10" />）
            </h4>
            <p className="mt-0.5 text-xs text-ink-muted">
              当 <MathFormula tex="n \ge 1" /> 时，
              <MathFormula tex="D_n = \left\lfloor \frac{n!}{e} + \frac{1}{2} \right\rfloor" />
              ，误差严格小于 <MathFormula tex="0.5" />，且比率{' '}
              <MathFormula tex="D_n / n! \to 1/e \approx 0.3679" />。
            </p>
          </div>
          <span className="mono text-[11px] font-medium text-[var(--subject-accent)]">
            <MathFormula tex="1/e \approx 0.367879" />
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-xs">
            <thead>
              <tr className="border-b border-hairline text-left text-ink-muted">
                <th className="py-2 pr-3 font-semibold">
                  <MathFormula tex="n" />
                </th>
                <th className="px-3 py-2 text-right font-semibold">
                  <MathFormula tex="n!" />
                </th>
                <th className="px-3 py-2 text-right font-semibold">
                  精确值 <MathFormula tex="D_n" />
                </th>
                <th className="px-3 py-2 text-right font-semibold">
                  <MathFormula tex="n!/e" />
                </th>
                <th className="px-3 py-2 text-right font-semibold">
                  <MathFormula tex="|D_n - n!/e|" />
                </th>
                <th className="py-2 pl-4 font-semibold">
                  错排概率 <MathFormula tex="D_n / n!" /> 收敛条
                </th>
              </tr>
            </thead>
            <tbody>
              {DERANGEMENT_TABLE.map((row) => {
                const isCurrent = row.n === size;
                const scaleX = Math.min(1, row.ratio / 0.55);
                return (
                  <tr
                    key={`dn-${row.n}`}
                    className={cn(
                      'border-b border-hairline/70 transition-colors duration-150',
                      isCurrent ? 'bg-[var(--subject-accent-soft)]/55' : 'hover:bg-subtle/60',
                    )}
                  >
                    <td className="mono py-2 pr-3 font-bold text-ink">
                      {row.n}
                      {isCurrent && (
                        <span className="ml-1.5 rounded-[var(--p-radius-sm)] bg-[var(--subject-accent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--subject-on-accent)]">
                          当前阶
                        </span>
                      )}
                    </td>
                    <td className="mono px-3 py-2 text-right tabular-nums text-ink-secondary">
                      {row.fact.toLocaleString()}
                    </td>
                    <td className="mono px-3 py-2 text-right font-bold tabular-nums text-[var(--subject-accent)]">
                      {row.dn.toLocaleString()}
                    </td>
                    <td className="mono px-3 py-2 text-right tabular-nums text-ink-secondary">
                      {row.approx.toFixed(3)}
                    </td>
                    <td className="mono px-3 py-2 text-right tabular-nums text-ok">
                      {row.absErr.toFixed(4)}
                    </td>
                    <td className="py-2 pl-4">
                      <div className="flex items-center gap-2.5">
                        <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-subtle">
                          {/* 1/e 参考线 */}
                          <div
                            className="absolute inset-y-0 w-[1.5px] bg-[var(--status-warn)]"
                            style={{ left: `${(INV_E / 0.55) * 100}%` }}
                            aria-hidden="true"
                          />
                          <motion.div
                            className="h-full origin-left rounded-full bg-[var(--subject-accent)]"
                            initial={false}
                            animate={{ scaleX }}
                            transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
                          />
                        </div>
                        <span className="mono w-[56px] text-right text-[11px] tabular-nums text-ink-secondary">
                          {(row.ratio * 100).toFixed(2)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default RookInclusionLab;
