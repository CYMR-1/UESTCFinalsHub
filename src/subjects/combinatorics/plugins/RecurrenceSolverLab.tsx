import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AlertTriangle, Calculator, CheckCircle2, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/cn';
import { EASE_ENTER } from '@/lib/motion';
import {
  LabField,
  LabHeader,
  MathFormula,
  MetricCard,
  PresetBar,
  PresetButton,
  StatusBanner,
  formatCompactNumber,
  formatTexScalar,
  labCardClass,
  labInputClass,
  labSubPanelClass,
} from './shared';

/** 递归参数集合 */
interface RecurrenceParams {
  b1: string;
  b2: string;
  c0: string;
  c1: string;
  d: string;
  beta: string;
  a0: string;
  a1: string;
}

interface RecurrencePreset {
  id: string;
  label: string;
  params: RecurrenceParams;
  summary: string;
}

const RECURRENCE_PRESETS: RecurrencePreset[] = [
  {
    id: 'fibonacci',
    label: 'Fibonacci（例 5.2.1）',
    params: { b1: '1', b2: '1', c0: '0', c1: '0', d: '0', beta: '2', a0: '1', a1: '1' },
    summary: '相异实根（黄金分割共轭无理根）',
  },
  {
    id: 'distinct-real',
    label: '相异实根齐次',
    params: { b1: '5', b2: '-6', c0: '0', c1: '0', d: '0', beta: '2', a0: '1', a1: '5' },
    summary: '两个相异整数特征根 3 与 2',
  },
  {
    id: 'double-real',
    label: '二重实根（作业 5.2①）',
    params: { b1: '4', b2: '-4', c0: '0', c1: '0', d: '0', beta: '2', a0: '1', a1: '4' },
    summary: '二重特征根 r = 2',
  },
  {
    id: 'complex-det',
    label: '共轭复根（例 5.2.3）',
    params: { b1: '1', b2: '-1', c0: '0', c1: '0', d: '0', beta: '2', a0: '1', a1: '1' },
    summary: '对角为 1 的三对角行列式（a1=1, a2=0 回推 a0=1）',
  },
  {
    id: 'hanoi',
    label: 'Hanoi 一阶退化',
    params: { b1: '2', b2: '0', c0: '1', c1: '0', d: '0', beta: '2', a0: '0', a1: '1' },
    summary: 'b2=0 退化为一阶非齐次递归',
  },
  {
    id: 'exp-resonance',
    label: '非齐次指数共振',
    params: { b1: '4', b2: '-4', c0: '0', c1: '0', d: '1', beta: '2', a0: '0', a1: '0' },
    summary: 'β=2 命中二重特征根，触发二重共振',
  },
  {
    id: 'poly-resonance',
    label: '多项式共振（1 为特征根）',
    params: { b1: '2', b2: '-1', c0: '2', c1: '0', d: '0', beta: '2', a0: '0', a1: '1' },
    summary: '常数项对应底数 1，命中二重特征根 1',
  },
];

interface ParsedParams {
  b1: number;
  b2: number;
  c0: number;
  c1: number;
  d: number;
  beta: number;
  a0: number;
  a1: number;
}

interface SolverRow {
  n: number;
  recurrenceVal: number;
  closedVal: number;
  error: number;
  independentInitial: boolean;
}

interface SolverOutput {
  ok: boolean;
  errorMsg?: string;
  orderLabel: string;
  kind: 'distinct' | 'double' | 'complex' | 'first-order' | 'explicit';
  kindLabel: string;
  recurrenceTex: string;
  charEqTex: string;
  discriminantTex: string;
  rootsTex: string;
  homogeneousTex: string;
  resonanceNoteTex: string | null;
  resonanceNote: string;
  hasResonance: boolean;
  particularTrialTex: string;
  particularTex: string;
  constantsTex: string;
  closedFormTex: string;
  firstOrderMismatch: boolean;
  betaZeroWarning: boolean;
  rows: SolverRow[];
  maxError: number;
}

const EPS = 1e-9;

/** 判断是否接近 π 的常见有理倍数，返回友好 LaTeX（含 n 倍角） */
function formatAngleMultipleTex(theta: number): string {
  const ratio = theta / Math.PI;
  const candidates: Array<[number, string]> = [
    [1 / 6, '\\frac{n\\pi}{6}'],
    [1 / 4, '\\frac{n\\pi}{4}'],
    [1 / 3, '\\frac{n\\pi}{3}'],
    [1 / 2, '\\frac{n\\pi}{2}'],
    [2 / 3, '\\frac{2n\\pi}{3}'],
    [3 / 4, '\\frac{3n\\pi}{4}'],
    [5 / 6, '\\frac{5n\\pi}{6}'],
    [1, 'n\\pi'],
  ];
  for (const [val, tex] of candidates) {
    if (Math.abs(ratio - val) < 1e-7) return tex;
  }
  return `${formatCompactNumber(theta, 4)}n`;
}

/** 格式化底数幂次（负数自动加括号） */
function formatBasePowerTex(base: number, expTex = 'n'): string {
  if (Math.abs(base - 1) < EPS && expTex === 'n') return '';
  const baseTex = formatTexScalar(base);
  if (base < 0 || baseTex.includes('frac')) {
    return `\\left(${baseTex}\\right)^{${expTex}}`;
  }
  return `${baseTex}^{${expTex}}`;
}

/** 格式化 n^k 幂次 */
function formatNPowerTex(k: number): string {
  if (k <= 0) return '';
  if (k === 1) return 'n';
  return `n^{${k}}`;
}

/** 格式化系数与基函数的乘积（基函数以数字或左括号开头时补 \cdot，避免出现 23^n） */
function formatSignedProduct(
  coeff: number,
  basisTex: string,
  isFirst: boolean,
  forceDot = false,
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
  const coeffTex = formatTexScalar(Math.abs(absVal));
  const needDot = forceDot || /^[\d(]/.test(basisTex) || basisTex.startsWith('\\left(');
  return `${sign}${coeffTex}${needDot ? ' \\cdot ' : ''}${basisTex}`;
}

/** 参数友好中文名映射 */
const PARAM_LABELS: Record<keyof RecurrenceParams, string> = {
  b1: '一阶系数 b₁',
  b2: '二阶系数 b₂',
  c0: '常数项 c₀',
  c1: '一次项系数 c₁',
  d: '指数项系数 d',
  beta: '指数底数 β',
  a0: '初值 a₀',
  a1: '初值 a₁',
};

/** 构造原始递推方程 LaTeX */
function buildRecurrenceTex(p: ParsedParams): string {
  const terms: string[] = [];
  const t1 = formatSignedProduct(p.b1, 'a_{n-1}', terms.length === 0);
  if (t1) terms.push(t1);
  const t2 = formatSignedProduct(p.b2, 'a_{n-2}', terms.length === 0);
  if (t2) terms.push(t2);
  const t3 = formatSignedProduct(p.c0, '', terms.length === 0);
  if (t3) terms.push(t3);
  const t4 = formatSignedProduct(p.c1, 'n', terms.length === 0);
  if (t4) terms.push(t4);
  if (Math.abs(p.d) > EPS) {
    const betaPow =
      Math.abs(p.beta) < EPS
        ? '0^n'
        : Math.abs(p.beta - 1) < EPS
          ? '1^n'
          : formatBasePowerTex(p.beta);
    const t5 = formatSignedProduct(p.d, betaPow, terms.length === 0, true);
    if (t5) terms.push(t5);
  }
  const rhs = terms.length > 0 ? terms.join('') : '0';
  return `a_n = ${rhs}`;
}

/** 安全格式化校验表数字（极大数转科学计数法） */
function formatTableNumber(val: number): string {
  if (!Number.isFinite(val)) return '溢出';
  const cleaned = Math.abs(val) < 1e-10 ? 0 : val;
  if (Math.abs(cleaned) >= 1e9 || (Math.abs(cleaned) > 0 && Math.abs(cleaned) < 1e-5)) {
    return cleaned.toExponential(4);
  }
  if (Math.abs(cleaned - Math.round(cleaned)) < 1e-8) {
    return String(Math.round(cleaned));
  }
  return cleaned.toFixed(4).replace(/\.?0+$/, '');
}

/**
 * 求解二阶（及一阶/显式退化）常系数线性递推关系
 * a_n = b_1 a_{n-1} + b_2 a_{n-2} + c_0 + c_1 n + d * beta^n
 */
function solveRecurrence(raw: RecurrenceParams): SolverOutput {
  const keys: Array<keyof RecurrenceParams> = ['b1', 'b2', 'c0', 'c1', 'd', 'beta', 'a0', 'a1'];
  const parsed: Record<string, number> = {};
  for (const k of keys) {
    const s = raw[k].trim();
    if (s === '' || !Number.isFinite(Number(s))) {
      return {
        ok: false,
        errorMsg: `参数「${PARAM_LABELS[k]}」请输入有效的有限实数（支持负数与小数）。`,
        orderLabel: '—',
        kind: 'distinct',
        kindLabel: '参数待修正',
        recurrenceTex: '',
        charEqTex: '',
        discriminantTex: '',
        rootsTex: '',
        homogeneousTex: '',
        resonanceNoteTex: null,
        resonanceNote: '',
        hasResonance: false,
        particularTrialTex: '',
        particularTex: '',
        constantsTex: '',
        closedFormTex: '',
        firstOrderMismatch: false,
        betaZeroWarning: false,
        rows: [],
        maxError: 0,
      };
    }
    parsed[k] = Number(s);
  }

  const p = parsed as unknown as ParsedParams;
  const recurrenceTex = buildRecurrenceTex(p);
  const betaZeroWarning = Math.abs(p.d) > EPS && Math.abs(p.beta) < EPS;

  // 合并 beta = 1 的指数项至常数项 c0
  const effC0 = Math.abs(p.d) > EPS && Math.abs(p.beta - 1) < EPS ? p.c0 + p.d : p.c0;
  const effC1 = p.c1;
  const hasExpTerm =
    Math.abs(p.d) > EPS && Math.abs(p.beta) >= EPS && Math.abs(p.beta - 1) >= EPS;
  const hasPolyTerm = Math.abs(effC0) > EPS || Math.abs(effC1) > EPS;

  const isExplicit = Math.abs(p.b2) < EPS && Math.abs(p.b1) < EPS;
  const isFirstOrder = Math.abs(p.b2) < EPS && Math.abs(p.b1) >= EPS;

  // 线性差分算子作用函数（n >= 2 安全求值）
  const applyOp = (seqFn: (k: number) => number, n: number): number =>
    seqFn(n) - p.b1 * seqFn(n - 1) - p.b2 * seqFn(n - 2);

  // 1. 求解多项式特解 c0 + c1 * n
  let polyS = 0;
  let polyA0 = 0;
  let polyA1 = 0;
  const polyTrialParts: string[] = [];
  if (hasPolyTerm) {
    if (isExplicit) {
      polyS = 0;
      polyA0 = effC0;
      polyA1 = effC1;
    } else if (isFirstOrder) {
      polyS = Math.abs(p.b1 - 1) < EPS ? 1 : 0;
    } else {
      const p1 = 1 - p.b1 - p.b2;
      const dp1 = 2 - p.b1;
      const tol1 = EPS * Math.max(1, Math.abs(p.b1), Math.abs(p.b2));
      if (Math.abs(p1) < tol1 && Math.abs(dp1) < tol1) polyS = 2;
      else if (Math.abs(p1) < tol1) polyS = 1;
      else polyS = 0;
    }

    if (!isExplicit) {
      const deg = Math.abs(effC1) > EPS ? 1 : 0;
      const b0 = (n: number) => Math.pow(n, polyS);
      const b1Fn = (n: number) => Math.pow(n, polyS + 1);
      if (deg === 0) {
        const l3 = applyOp(b0, 3);
        polyA0 = Math.abs(l3) > 1e-12 ? effC0 / l3 : 0;
      } else {
        // 在 n=3 与 n=4 处建立 2×2 线性方程组（避免 0^0 边界）
        const a11 = applyOp(b0, 3);
        const a12 = applyOp(b1Fn, 3);
        const a21 = applyOp(b0, 4);
        const a22 = applyOp(b1Fn, 4);
        const det = a11 * a22 - a12 * a21;
        const rhs3 = effC0 + effC1 * 3;
        const rhs4 = effC0 + effC1 * 4;
        if (Math.abs(det) > 1e-12) {
          polyA0 = (rhs3 * a22 - rhs4 * a12) / det;
          polyA1 = (a11 * rhs4 - a21 * rhs3) / det;
        }
      }
      polyTrialParts.push(
        deg === 0
          ? `${formatNPowerTex(polyS)}A_0`.replace(/^A_0$/, 'A_0')
          : `${formatNPowerTex(polyS)}(A_0 + A_1 n)`,
      );
    }
  }

  // 2. 求解指数特解 d * beta^n
  let expS = 0;
  let expA = 0;
  let expTrialTex = '';
  if (hasExpTerm) {
    if (isExplicit) {
      expS = 0;
      expA = p.d;
    } else if (isFirstOrder) {
      expS = Math.abs(p.b1 - p.beta) < EPS * Math.max(1, Math.abs(p.beta)) ? 1 : 0;
      if (expS === 0) {
        expA = (p.d * p.beta) / (p.beta - p.b1);
      } else {
        expA = p.d;
      }
    } else {
      const pBeta = p.beta * p.beta - p.b1 * p.beta - p.b2;
      const dpBeta = 2 * p.beta - p.b1;
      const tolB = EPS * Math.max(1, p.beta * p.beta, Math.abs(p.b1 * p.beta), Math.abs(p.b2));
      if (Math.abs(pBeta) < tolB && Math.abs(dpBeta) < tolB) {
        expS = 2;
        expA = p.d / 2;
      } else if (Math.abs(pBeta) < tolB) {
        expS = 1;
        expA = (p.d * p.beta) / dpBeta;
      } else {
        expS = 0;
        expA = (p.d * p.beta * p.beta) / pBeta;
      }
    }
    if (!isExplicit) {
      const nPow = formatNPowerTex(expS);
      const basePow = formatBasePowerTex(p.beta);
      expTrialTex = nPow ? `B${nPow} \\cdot ${basePow}` : `B \\cdot ${basePow}`;
    }
  }

  // 合并特解求值函数
  const evalParticular = (n: number): number => {
    let val = 0;
    if (hasPolyTerm) {
      const np = polyS === 0 ? 1 : Math.pow(n, polyS);
      val += np * (polyA0 + polyA1 * n);
    }
    if (hasExpTerm) {
      const ne = expS === 0 ? 1 : Math.pow(n, expS);
      val += expA * ne * Math.pow(p.beta, n);
    }
    return val;
  };

  // 构建特解 LaTeX
  const partTerms: string[] = [];
  if (hasPolyTerm) {
    const tA0 = formatSignedProduct(polyA0, formatNPowerTex(polyS), partTerms.length === 0);
    if (tA0) partTerms.push(tA0);
    const tA1 = formatSignedProduct(polyA1, formatNPowerTex(polyS + 1), partTerms.length === 0);
    if (tA1) partTerms.push(tA1);
  }
  if (hasExpTerm) {
    const nPow = formatNPowerTex(expS);
    const basePow = formatBasePowerTex(p.beta);
    const expBasis = nPow ? `${nPow} \\cdot ${basePow}` : basePow;
    const tExp = formatSignedProduct(expA, expBasis, partTerms.length === 0, true);
    if (tExp) partTerms.push(tExp);
  }
  const particularTex =
    partTerms.length > 0 ? `a_n^{(p)} = ${partTerms.join('')}` : 'a_n^{(p)} = 0';

  const hasResonance = (hasPolyTerm && polyS > 0) || (hasExpTerm && expS > 0);
  const resonanceFactors: string[] = [];
  const resonanceMsgs: string[] = [];
  if (hasPolyTerm && polyS > 0) {
    resonanceMsgs.push(`多项式项底数 1 命中 ${polyS} 重特征根`);
    resonanceFactors.push(`n^{${polyS}}`);
  }
  if (hasExpTerm && expS > 0) {
    resonanceMsgs.push(`指数项底数 ${formatCompactNumber(p.beta)} 命中 ${expS} 重特征根`);
    resonanceFactors.push(`n^{${expS}}`);
  }
  const resonanceNote = !hasPolyTerm && !hasExpTerm
    ? '齐次递归，无非齐次项，无需待定特解。'
    : hasResonance
      ? `检测到共振：${resonanceMsgs.join('；')}，需分别乘以共振因子`
      : '非齐次项底数均不与特征根重合，未触发共振。';
  const resonanceNoteTex = hasResonance ? resonanceFactors.join(',\\; ') : null;

  const trialAll = [...polyTrialParts, expTrialTex].filter(Boolean);
  const particularTrialTex =
    trialAll.length > 0 ? `a_n^{(p)} = ${trialAll.join(' + ')}` : 'a_n^{(p)} = 0';

  // 3. 特征方程求解与齐次通解合成
  let orderLabel = '二阶常系数线性递归';
  let kind: SolverOutput['kind'] = 'distinct';
  let kindLabel = '相异实根';
  let charEqTex = '';
  let discriminantTex = '';
  let rootsTex = '';
  let homogeneousTex = '';
  let constantsTex = '';
  let closedTerms: string[] = [];
  let evalHomogeneous: (n: number) => number = () => 0;
  let firstOrderMismatch = false;

  if (isExplicit) {
    orderLabel = '显式退化（b₁=b₂=0）';
    kind = 'explicit';
    kindLabel = '直接显式项';
    charEqTex = '\\text{退化为显式表达（无特征方程）}';
    discriminantTex = '\\text{不适用}';
    rootsTex = '\\text{无非零特征根}';
    homogeneousTex = 'a_n^{(h)} = 0\\;(n \\ge 2)';
    constantsTex = '\\text{无需由初值反解齐次常数}';
    closedTerms = partTerms.slice();
    firstOrderMismatch =
      Math.abs(p.a0 - evalParticular(0)) > 1e-7 || Math.abs(p.a1 - evalParticular(1)) > 1e-7;
  } else if (isFirstOrder) {
    orderLabel = '一阶退化（b₂=0）';
    kind = 'first-order';
    kindLabel = '一阶单实根';
    const r = p.b1;
    const rhs1 = p.c0 + p.c1 * 1 + (Math.abs(p.d) > EPS ? p.d * p.beta : 0);
    firstOrderMismatch = Math.abs(p.a1 - (p.b1 * p.a0 + rhs1)) > 1e-7;
    charEqTex = `x ${r >= 0 ? '-' : '+'} ${formatTexScalar(Math.abs(r))} = 0`;
    discriminantTex = '\\text{一阶方程无判别式}';
    rootsTex = `r = ${formatTexScalar(r)}`;
    homogeneousTex = `a_n^{(h)} = C_1 ${formatBasePowerTex(r)}`;
    const y1 = p.a1 - evalParticular(1);
    const c1Val = y1 / r;
    constantsTex = `C_1 = ${formatTexScalar(c1Val)}`;
    const hTerm = formatSignedProduct(c1Val, formatBasePowerTex(r), true, true);
    if (hTerm) closedTerms.push(hTerm);
    evalHomogeneous = (n: number) => c1Val * Math.pow(r, n);
  } else {
    // 二阶标准情况
    const cTerm1 = formatSignedProduct(-p.b1, 'x', false);
    const cTerm2 = formatSignedProduct(-p.b2, '', false);
    charEqTex = `x^2${cTerm1}${cTerm2} = 0`;

    const delta = p.b1 * p.b1 + 4 * p.b2;
    const deltaTol = EPS * Math.max(1, p.b1 * p.b1, Math.abs(4 * p.b2));
    discriminantTex = `\\Delta = b_1^2 + 4b_2 = ${formatTexScalar(delta)}`;

    const y0 = p.a0 - evalParticular(0);
    const y1 = p.a1 - evalParticular(1);

    if (Math.abs(delta) <= deltaTol) {
      // 二重实根
      kind = 'double';
      kindLabel = '二重实根';
      const r = p.b1 / 2;
      rootsTex = `r_1 = r_2 = ${formatTexScalar(r)}`;
      homogeneousTex = `a_n^{(h)} = (C_1 + C_2 n)${formatBasePowerTex(r)}`;
      const c1Val = y0;
      const c2Val = y1 / r - y0;
      constantsTex = `C_1 = ${formatTexScalar(c1Val)},\\; C_2 = ${formatTexScalar(c2Val)}`;
      evalHomogeneous = (n: number) => (c1Val + c2Val * n) * Math.pow(r, n);

      const baseTex = formatBasePowerTex(r);
      const tC1 = formatSignedProduct(c1Val, baseTex, true, true);
      const tC2 = formatSignedProduct(c2Val, baseTex ? `n \\cdot ${baseTex}` : 'n', !tC1, true);
      if (Math.abs(c1Val) > EPS && Math.abs(c2Val) > EPS && baseTex) {
        closedTerms.push(`(${formatTexScalar(c1Val)}${formatSignedProduct(c2Val, 'n', false)})${baseTex}`);
      } else {
        if (tC1) closedTerms.push(tC1);
        if (tC2) closedTerms.push(tC2);
      }
    } else if (delta > 0) {
      // 相异实根
      kind = 'distinct';
      kindLabel = '相异实根';
      const sqrtD = Math.sqrt(delta);
      const r1 = (p.b1 + sqrtD) / 2;
      const r2 = (p.b1 - sqrtD) / 2;
      const isGolden =
        Math.abs(p.b1 - 1) < EPS && Math.abs(p.b2 - 1) < EPS && Math.abs(p.a0 - 1) < EPS && Math.abs(p.a1 - 1) < EPS && !hasPolyTerm && !hasExpTerm;

      if (isGolden) {
        rootsTex = 'r_1 = \\frac{1+\\sqrt{5}}{2},\\; r_2 = \\frac{1-\\sqrt{5}}{2}';
        constantsTex = 'C_1 = \\frac{1+\\sqrt{5}}{2\\sqrt{5}},\\; C_2 = -\\frac{1-\\sqrt{5}}{2\\sqrt{5}}';
      } else {
        rootsTex = `r_1 = ${formatTexScalar(r1)},\\; r_2 = ${formatTexScalar(r2)}`;
      }
      homogeneousTex = `a_n^{(h)} = C_1 \\cdot ${formatBasePowerTex(r1) || '1^n'} + C_2 \\cdot ${formatBasePowerTex(r2) || '1^n'}`;
      const c1Val = (y1 - r2 * y0) / (r1 - r2);
      const c2Val = (r1 * y0 - y1) / (r1 - r2);
      if (!isGolden) {
        constantsTex = `C_1 = ${formatTexScalar(c1Val)},\\; C_2 = ${formatTexScalar(c2Val)}`;
      }
      evalHomogeneous = (n: number) => c1Val * Math.pow(r1, n) + c2Val * Math.pow(r2, n);

      if (isGolden) {
        closedTerms.push(
          '\\frac{1}{\\sqrt{5}}\\left[\\left(\\frac{1+\\sqrt{5}}{2}\\right)^{n+1} - \\left(\\frac{1-\\sqrt{5}}{2}\\right)^{n+1}\\right]',
        );
      } else {
        const tC1 = formatSignedProduct(c1Val, formatBasePowerTex(r1), true, true);
        if (tC1) closedTerms.push(tC1);
        const tC2 = formatSignedProduct(c2Val, formatBasePowerTex(r2), closedTerms.length === 0, true);
        if (tC2) closedTerms.push(tC2);
      }
    } else {
      // 共轭复根
      kind = 'complex';
      kindLabel = '共轭复根';
      const re = p.b1 / 2;
      const im = Math.sqrt(-delta) / 2;
      const rho = Math.sqrt(re * re + im * im);
      const theta = Math.atan2(im, re);
      const angleTex = formatAngleMultipleTex(theta);
      const isExample523 =
        Math.abs(p.b1 - 1) < EPS && Math.abs(p.b2 + 1) < EPS;
      const reTex = formatTexScalar(re);
      const imTex = isExample523 ? '\\frac{\\sqrt{3}}{2}' : formatTexScalar(im);
      const rhoTex = Math.abs(rho - 1) < EPS ? '1' : formatTexScalar(rho);
      rootsTex = `r_{1,2} = ${reTex} \\pm ${imTex}i,\\; \\rho = ${rhoTex},\\; \\theta = ${angleTex.replace(/n/g, '')}`;
      const rhoPow = Math.abs(rho - 1) < EPS ? '' : `${rhoTex}^n`;
      homogeneousTex = `a_n^{(h)} = ${rhoPow}\\left(C_1 \\cos\\left(${angleTex}\\right) + C_2 \\sin\\left(${angleTex}\\right)\\right)`;

      const c1Val = y0;
      const c2Val = (y1 - re * y0) / im;
      const c2Tex =
        isExample523 && Math.abs(c2Val - 1 / Math.sqrt(3)) < 1e-7
          ? '\\frac{1}{\\sqrt{3}}'
          : formatTexScalar(c2Val);
      constantsTex = `C_1 = ${formatTexScalar(c1Val)},\\; C_2 = ${c2Tex}`;
      evalHomogeneous = (n: number) =>
        Math.pow(rho, n) * (c1Val * Math.cos(n * theta) + c2Val * Math.sin(n * theta));

      const trigParts: string[] = [];
      const tCos = formatSignedProduct(c1Val, `\\cos\\left(${angleTex}\\right)`, true);
      if (tCos) trigParts.push(tCos);
      if (Math.abs(c2Val) > EPS) {
        if (isExample523 && Math.abs(c2Val - 1 / Math.sqrt(3)) < 1e-7) {
          trigParts.push(`${trigParts.length === 0 ? '' : ' + '}\\frac{1}{\\sqrt{3}}\\sin\\left(${angleTex}\\right)`);
        } else {
          const tSin = formatSignedProduct(
            c2Val,
            `\\sin\\left(${angleTex}\\right)`,
            trigParts.length === 0,
          );
          if (tSin) trigParts.push(tSin);
        }
      }
      if (trigParts.length > 0) {
        closedTerms.push(rhoPow ? `${rhoPow}\\left(${trigParts.join('')}\\right)` : trigParts.join(''));
      }
    }
  }

  // 将特解项并入总闭式表达（非显式退化已包含）
  if (!isExplicit && partTerms.length > 0) {
    for (const pt of partTerms) {
      if (closedTerms.length === 0) {
        closedTerms.push(pt);
      } else if (pt.startsWith('-') || pt.startsWith(' - ')) {
        closedTerms.push(pt.startsWith('-') ? ` - ${pt.slice(1)}` : pt);
      } else if (pt.startsWith(' + ')) {
        closedTerms.push(pt);
      } else {
        closedTerms.push(` + ${pt}`);
      }
    }
  }
  const closedFormTex = `a_n = ${closedTerms.length > 0 ? closedTerms.join('') : '0'}`;

  // 4. 计算 n = 0..9 的递推真实值与闭式校验值
  const rows: SolverRow[] = [];
  const seq: number[] = [p.a0, p.a1];
  let maxError = 0;

  for (let n = 0; n <= 9; n++) {
    if (n >= 2) {
      const fVal =
        p.c0 +
        p.c1 * n +
        (Math.abs(p.d) > EPS ? (Math.abs(p.beta) < EPS ? 0 : p.d * Math.pow(p.beta, n)) : 0);
      seq[n] = p.b1 * seq[n - 1] + p.b2 * seq[n - 2] + fVal;
    }
    const recurrenceVal = seq[n];
    const closedVal = (isExplicit ? 0 : evalHomogeneous(n)) + evalParticular(n);
    const error = Math.abs(recurrenceVal - closedVal);
    const independentInitial = (isFirstOrder && n === 0 && firstOrderMismatch) || (isExplicit && n < 2 && firstOrderMismatch);
    if (!independentInitial && Number.isFinite(error)) {
      maxError = Math.max(maxError, error);
    }
    rows.push({
      n,
      recurrenceVal,
      closedVal,
      error,
      independentInitial,
    });
  }

  return {
    ok: true,
    orderLabel,
    kind,
    kindLabel,
    recurrenceTex,
    charEqTex,
    discriminantTex,
    rootsTex,
    homogeneousTex,
    resonanceNoteTex,
    resonanceNote,
    hasResonance,
    particularTrialTex,
    particularTex,
    constantsTex,
    closedFormTex,
    firstOrderMismatch,
    betaZeroWarning,
    rows,
    maxError,
  };
}

/** 常系数线性递归求解器 */
export function RecurrenceSolverLab() {
  const shouldReduceMotion = useReducedMotion();
  const [params, setParams] = useState<RecurrenceParams>(RECURRENCE_PRESETS[0].params);
  const [activePresetId, setActivePresetId] = useState<string | null>(RECURRENCE_PRESETS[0].id);

  const solved = useMemo(() => solveRecurrence(params), [params]);

  const updateField = (key: keyof RecurrenceParams, value: string) => {
    setParams((prev) => ({ ...prev, [key]: value }));
    setActivePresetId(null);
  };

  const applyPreset = (preset: RecurrencePreset) => {
    setParams(preset.params);
    setActivePresetId(preset.id);
  };

  const allMatched = solved.ok && Number.isFinite(solved.maxError) && solved.maxError < 1e-6;

  return (
    <div className="space-y-5">
      {/* 顶部标题、预设与参数表单 */}
      <LabHeader
        badge="第 5 章 · 递归关系"
        icon={<Calculator className="h-4 w-4" />}
        title="常系数线性递归求解器"
        ariaLabel="递归参数配置与预设"
        subtitle={
          <>
            标准型：
            <MathFormula tex="a_n = b_1 a_{n-1} + b_2 a_{n-2} + c_0 + c_1 n + d \cdot \beta^n \quad (n \ge 2)" />
          </>
        }
        actions={
          <PresetButton onClick={() => applyPreset(RECURRENCE_PRESETS[0])}>
            <span className="inline-flex items-center gap-1">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              重置默认
            </span>
          </PresetButton>
        }
      >
        <PresetBar>
          {RECURRENCE_PRESETS.map((preset) => (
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

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          <LabField htmlFor="rec-b1" label={<MathFormula tex="b_1" />} hint="前 1 项系数">
            <input
              id="rec-b1"
              type="text"
              inputMode="decimal"
              value={params.b1}
              onChange={(e) => updateField('b1', e.target.value)}
              className={labInputClass}
            />
          </LabField>
          <LabField htmlFor="rec-b2" label={<MathFormula tex="b_2" />} hint="0 为一阶退化">
            <input
              id="rec-b2"
              type="text"
              inputMode="decimal"
              value={params.b2}
              onChange={(e) => updateField('b2', e.target.value)}
              className={labInputClass}
            />
          </LabField>
          <LabField htmlFor="rec-a0" label={<MathFormula tex="a_0" />} hint="初值 0">
            <input
              id="rec-a0"
              type="text"
              inputMode="decimal"
              value={params.a0}
              onChange={(e) => updateField('a0', e.target.value)}
              className={labInputClass}
            />
          </LabField>
          <LabField htmlFor="rec-a1" label={<MathFormula tex="a_1" />} hint="初值 1">
            <input
              id="rec-a1"
              type="text"
              inputMode="decimal"
              value={params.a1}
              onChange={(e) => updateField('a1', e.target.value)}
              className={labInputClass}
            />
          </LabField>
          <LabField htmlFor="rec-c0" label={<MathFormula tex="c_0" />} hint="常数项">
            <input
              id="rec-c0"
              type="text"
              inputMode="decimal"
              value={params.c0}
              onChange={(e) => updateField('c0', e.target.value)}
              className={labInputClass}
            />
          </LabField>
          <LabField htmlFor="rec-c1" label={<MathFormula tex="c_1" />} hint="一次项系数">
            <input
              id="rec-c1"
              type="text"
              inputMode="decimal"
              value={params.c1}
              onChange={(e) => updateField('c1', e.target.value)}
              className={labInputClass}
            />
          </LabField>
          <LabField htmlFor="rec-d" label={<MathFormula tex="d" />} hint="指数项系数">
            <input
              id="rec-d"
              type="text"
              inputMode="decimal"
              value={params.d}
              onChange={(e) => updateField('d', e.target.value)}
              className={labInputClass}
            />
          </LabField>
          <LabField htmlFor="rec-beta" label={<MathFormula tex="\beta" />} hint="指数项底数">
            <input
              id="rec-beta"
              type="text"
              inputMode="decimal"
              value={params.beta}
              onChange={(e) => updateField('beta', e.target.value)}
              className={labInputClass}
            />
          </LabField>
        </div>

        {!solved.ok && (
          <StatusBanner tone="warn" className="mt-4">
            {solved.errorMsg}
          </StatusBanner>
        )}
        {solved.ok && solved.betaZeroWarning && (
          <StatusBanner tone="amber" className="mt-4">
            提示：底数 <MathFormula tex="\beta = 0" /> 时，对所有{' '}
            <MathFormula tex="n \ge 2" /> 有 <MathFormula tex="0^n = 0" />，该指数项不参与递归。
          </StatusBanner>
        )}
        {solved.ok && solved.firstOrderMismatch && (
          <StatusBanner tone="amber" className="mt-4">
            退化提示：当前递归式不含有效低阶项，闭式通项以所给高阶起点为准，表中不满足退化通式的初值已标记为「独立初值」。
          </StatusBanner>
        )}
      </LabHeader>

      {solved.ok && (
        <motion.div
          key={solved.recurrenceTex + solved.closedFormTex}
          initial={shouldReduceMotion ? false : { opacity: 0.72, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE_ENTER }}
          className="space-y-5"
        >
          {/* 概览指标 */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <MetricCard label="方程阶型" value={solved.orderLabel} tone="ink" />
            <MetricCard
              label="特征根分类"
              value={solved.kindLabel}
              tone={
                solved.kind === 'complex'
                  ? 'violet'
                  : solved.kind === 'double'
                    ? 'amber'
                    : 'accent'
              }
            />
            <MetricCard
              label="共振状态"
              value={solved.hasResonance ? '触发共振' : '无共振'}
              tone={solved.hasResonance ? 'warn' : 'ok'}
            />
            <MetricCard
              label="最大校验误差"
              value={solved.maxError < 1e-10 ? '0' : solved.maxError.toExponential(2)}
              sub={allMatched ? '前 10 项精确匹配' : '存在数值误差'}
              tone={allMatched ? 'ok' : 'warn'}
            />
          </div>

          {/* 分步推导过程 */}
          <section className={labCardClass} aria-label="分步推导过程">
            <h4 className="mb-4 text-sm font-bold text-ink">分步求解推导</h4>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className={labSubPanelClass}>
                <div className="mb-1 text-xs font-semibold text-ink">
                  步骤 1：递归方程与特征方程
                </div>
                <MathFormula tex={solved.recurrenceTex} display />
                <MathFormula tex={solved.charEqTex} display />
                <div className="mt-1 text-center text-xs text-ink-secondary">
                  <MathFormula tex={solved.discriminantTex} />
                </div>
              </div>

              <div className={labSubPanelClass}>
                <div className="mb-1 text-xs font-semibold text-ink">
                  步骤 2：特征根与齐次通解
                </div>
                <MathFormula tex={solved.rootsTex} display />
                <MathFormula tex={solved.homogeneousTex} display />
              </div>

              <div className={labSubPanelClass}>
                <div className="mb-1 flex items-center justify-between gap-2 text-xs font-semibold text-ink">
                  <span>步骤 3：共振判定与待定特解</span>
                  <span
                    className={cn(
                      'rounded-[var(--p-radius-sm)] px-2 py-0.5 text-[10.5px] font-semibold',
                      solved.hasResonance
                        ? 'bg-warn-soft text-warn'
                        : 'bg-ok-soft text-ok',
                    )}
                  >
                    {solved.hasResonance ? '共振升幂' : '常规待定'}
                  </span>
                </div>
                <p className="mb-2 text-[11.5px] leading-relaxed text-ink-secondary">
                  {solved.resonanceNote}
                  {solved.resonanceNoteTex && (
                    <>
                      {' '}
                      <MathFormula tex={solved.resonanceNoteTex} />
                      。
                    </>
                  )}
                </p>
                <div className="space-y-1.5">
                  <div className="text-[11px] text-ink-muted">待定形式：</div>
                  <MathFormula tex={solved.particularTrialTex} display />
                  <div className="text-[11px] text-ink-muted">代入求解特解：</div>
                  <MathFormula tex={solved.particularTex} display />
                </div>
              </div>

              <div className={cn(labSubPanelClass, 'flex flex-col justify-between')}>
                <div>
                  <div className="mb-1 text-xs font-semibold text-ink">
                    步骤 4：代入初值合成闭式通项
                  </div>
                  <div className="mb-2 text-xs text-ink-secondary">
                    已知初值 <MathFormula tex={`a_0 = ${params.a0},\\; a_1 = ${params.a1}`} />
                    ，解得齐次常数：
                  </div>
                  <MathFormula tex={solved.constantsTex} display />
                </div>
                <div className="mt-3 rounded-[var(--p-radius-md)] border border-[var(--subject-accent)]/35 bg-[var(--subject-accent-soft)]/55 p-2">
                  <div className="mb-0.5 text-center text-[11px] font-semibold text-[var(--subject-accent)]">
                    最终闭式通项
                  </div>
                  <MathFormula tex={solved.closedFormTex} display />
                </div>
              </div>
            </div>
          </section>

          {/* 真实递推 vs 闭式代入校验表 */}
          <section className={labCardClass} aria-label="递推真实值与闭式代入校验表">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-ink">
                <MathFormula tex="n = 0 \dots 9" /> 递推真实值 vs 闭式通项代入校验
              </h4>
              <span
                className={cn(
                  'inline-flex items-center gap-1 rounded-[var(--p-radius-sm)] px-2.5 py-1 text-xs font-semibold',
                  allMatched ? 'bg-ok-soft text-ok' : 'bg-warn-soft text-warn',
                )}
              >
                {allMatched ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    全部有效项误差小于 <MathFormula tex="10^{-6}" />
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    检测到数值偏差或溢出
                  </>
                )}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-xs">
                <thead>
                  <tr className="border-b border-hairline text-left text-ink-muted">
                    <th className="py-2 pr-3 font-semibold">
                      <MathFormula tex="n" />
                    </th>
                    <th className="px-3 py-2 text-right font-semibold">递推真实值</th>
                    <th className="px-3 py-2 text-right font-semibold">闭式通项代入值</th>
                    <th className="px-3 py-2 text-right font-semibold">绝对误差</th>
                    <th className="py-2 pl-3 text-center font-semibold">校验状态</th>
                  </tr>
                </thead>
                <tbody>
                  {solved.rows.map((row) => {
                    const rowOk = Number.isFinite(row.error) && row.error < 1e-6;
                    return (
                      <tr
                        key={`rec-row-${row.n}`}
                        className="border-b border-hairline/70 hover:bg-subtle/60"
                      >
                        <td className="mono py-2 pr-3 font-bold text-ink">{row.n}</td>
                        <td className="mono px-3 py-2 text-right tabular-nums text-ink">
                          {formatTableNumber(row.recurrenceVal)}
                        </td>
                        <td className="mono px-3 py-2 text-right tabular-nums text-[var(--subject-accent)]">
                          {row.independentInitial ? '—' : formatTableNumber(row.closedVal)}
                        </td>
                        <td className="mono px-3 py-2 text-right tabular-nums text-ink-secondary">
                          {row.independentInitial
                            ? '—'
                            : row.error < 1e-10
                              ? '0'
                              : row.error.toExponential(2)}
                        </td>
                        <td className="py-2 pl-3 text-center">
                          {row.independentInitial ? (
                            <span className="rounded-[var(--p-radius-sm)] bg-amber-soft px-2 py-0.5 text-[10.5px] font-medium text-amber">
                              独立初值
                            </span>
                          ) : rowOk ? (
                            <span className="rounded-[var(--p-radius-sm)] bg-ok-soft px-2 py-0.5 text-[10.5px] font-medium text-ok">
                              精确匹配
                            </span>
                          ) : (
                            <span className="rounded-[var(--p-radius-sm)] bg-warn-soft px-2 py-0.5 text-[10.5px] font-medium text-warn">
                              待核验
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </motion.div>
      )}
    </div>
  );
}

export default RecurrenceSolverLab;
