import { useMemo, useState } from 'react';
import {
  MathFormula,
  MetricCard,
  PresetButton,
  StatusBanner,
  labCardClass,
  labSubPanelClass,
} from './shared';

/** 3 阶判断矩阵随机一致性指标 RI */
const RI_ORDER_3 = 0.58;

/** 解析正实数或分数（支持 "5"、"0.2"、"1/3"、"1/5"） */
function parsePositiveFraction(raw: string): number {
  const s = raw.trim();
  if (!s) return NaN;
  if (s.includes('/')) {
    const parts = s.split('/');
    if (parts.length !== 2) return NaN;
    const num = Number(parts[0].trim());
    const den = Number(parts[1].trim());
    if (Number.isFinite(num) && Number.isFinite(den) && num > 0 && den > 0) {
      const val = num / den;
      return Number.isFinite(val) && val > 0 ? val : NaN;
    }
    return NaN;
  }
  const v = Number(s);
  return Number.isFinite(v) && v > 0 ? v : NaN;
}

const matrixInputClass =
  'w-full rounded-[var(--p-radius-sm)] border border-[var(--subject-accent)]/45 bg-[var(--subject-accent-soft)] px-2 py-2 text-center text-xs sm:text-sm font-semibold text-ink mono transition-colors duration-150 focus:border-[var(--subject-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--subject-accent)]/30';

/**
 * AHP 3 阶判断矩阵权重与一致性检验 (CI / CR)
 * 几何平均法求归一化权重，n=3 时 RI=0.58，CR < 0.1 通过检验。
 */
export function AhpLab() {
  const [a12Str, setA12Str] = useState('5');
  const [a13Str, setA13Str] = useState('7');
  const [a23Str, setA23Str] = useState('3');

  const result = useMemo(() => {
    const a12 = parsePositiveFraction(a12Str);
    const a13 = parsePositiveFraction(a13Str);
    const a23 = parsePositiveFraction(a23Str);

    if (!Number.isFinite(a12) || !Number.isFinite(a13) || !Number.isFinite(a23)) {
      return { valid: false as const };
    }

    const matrix: [number, number, number][] = [
      [1, a12, a13],
      [1 / a12, 1, a23],
      [1 / a13, 1 / a23, 1],
    ];

    // 几何平均法求特征向量近似权重
    const g = matrix.map((row) => Math.cbrt(row[0] * row[1] * row[2]));
    const sumG = g[0] + g[1] + g[2];
    if (!Number.isFinite(sumG) || sumG <= 0) {
      return { valid: false as const };
    }
    const w = g.map((v) => v / sumG);
    const aw = matrix.map((row) => row[0] * w[0] + row[1] * w[1] + row[2] * w[2]);
    const lambdaMax = (aw[0] / w[0] + aw[1] / w[1] + aw[2] / w[2]) / 3;
    const ci = Math.max(0, (lambdaMax - 3) / 2);
    const cr = ci / RI_ORDER_3;

    if (!Number.isFinite(lambdaMax) || !Number.isFinite(ci) || !Number.isFinite(cr)) {
      return { valid: false as const };
    }

    return {
      valid: true as const,
      a12,
      a13,
      a23,
      g,
      w,
      lambdaMax,
      ci,
      cr,
      passed: cr < 0.1,
    };
  }, [a12Str, a13Str, a23Str]);

  const applyPreset = (type: 'consistent' | 'inconsistent') => {
    if (type === 'consistent') {
      setA12Str('5');
      setA13Str('7');
      setA23Str('3');
    } else {
      setA12Str('2');
      setA13Str('0.5');
      setA23Str('2');
    }
  };

  return (
    <div className={`${labCardClass} space-y-5`}>
      <div>
        <h3 className="font-serif-title text-lg font-bold text-ink">
          AHP 3阶判断矩阵权重与一致性检验 (CI / CR)
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
          采用课件「几何平均法」求归一化权重向量，计算最大特征值{' '}
          <MathFormula tex="\lambda_{\max}" />、
          <MathFormula tex="CI = \frac{\lambda_{\max} - n}{n - 1}" /> 与{' '}
          <MathFormula tex="CR = \frac{CI}{RI}" />（<MathFormula tex="n=3" /> 时{' '}
          <MathFormula tex="RI = 0.58" />，<MathFormula tex="CR < 0.1" /> 通过）。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* 左侧成对比较矩阵 */}
        <div className="space-y-4">
          <div className="text-xs font-semibold text-ink-secondary">
            输入上三角成对比较值（Saaty 1–9 标度，支持小数如 0.2 或分数如 1/5）：
          </div>

          <div className="grid grid-cols-4 items-center gap-2 text-center text-xs">
            <div className="font-bold text-ink-muted">矩阵 A</div>
            <div className="font-bold text-ink-secondary">C1 个人权益</div>
            <div className="font-bold text-ink-secondary">C2 运营影响</div>
            <div className="font-bold text-ink-secondary">C3 合规风险</div>

            <div className="font-bold text-ink-secondary">C1</div>
            <div className="mono rounded-[var(--p-radius-sm)] border border-hairline bg-subtle py-2.5 text-ink-muted">
              1
            </div>
            <div>
              <label htmlFor="ahp-a12" className="mb-0.5 block text-[10px] font-medium text-ink-muted">
                <MathFormula tex="a_{12}" /> (C1/C2)
              </label>
              <input
                id="ahp-a12"
                type="text"
                inputMode="decimal"
                value={a12Str}
                onChange={(e) => setA12Str(e.target.value)}
                className={matrixInputClass}
                placeholder="如 5 或 1/3"
              />
            </div>
            <div>
              <label htmlFor="ahp-a13" className="mb-0.5 block text-[10px] font-medium text-ink-muted">
                <MathFormula tex="a_{13}" /> (C1/C3)
              </label>
              <input
                id="ahp-a13"
                type="text"
                inputMode="decimal"
                value={a13Str}
                onChange={(e) => setA13Str(e.target.value)}
                className={matrixInputClass}
                placeholder="如 7 或 1/5"
              />
            </div>

            <div className="font-bold text-ink-secondary">C2</div>
            <div className="mono rounded-[var(--p-radius-sm)] border border-hairline bg-subtle py-2.5 text-ink-muted tabular-nums">
              {result.valid ? (1 / result.a12).toFixed(2) : '—'}
            </div>
            <div className="mono rounded-[var(--p-radius-sm)] border border-hairline bg-subtle py-2.5 text-ink-muted">
              1
            </div>
            <div>
              <label htmlFor="ahp-a23" className="mb-0.5 block text-[10px] font-medium text-ink-muted">
                <MathFormula tex="a_{23}" /> (C2/C3)
              </label>
              <input
                id="ahp-a23"
                type="text"
                inputMode="decimal"
                value={a23Str}
                onChange={(e) => setA23Str(e.target.value)}
                className={matrixInputClass}
                placeholder="如 3 或 1/3"
              />
            </div>

            <div className="font-bold text-ink-secondary">C3</div>
            <div className="mono rounded-[var(--p-radius-sm)] border border-hairline bg-subtle py-2.5 text-ink-muted tabular-nums">
              {result.valid ? (1 / result.a13).toFixed(2) : '—'}
            </div>
            <div className="mono rounded-[var(--p-radius-sm)] border border-hairline bg-subtle py-2.5 text-ink-muted tabular-nums">
              {result.valid ? (1 / result.a23).toFixed(2) : '—'}
            </div>
            <div className="mono rounded-[var(--p-radius-sm)] border border-hairline bg-subtle py-2.5 text-ink-muted">
              1
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <PresetButton
              active={a12Str.trim() === '5' && a13Str.trim() === '7' && a23Str.trim() === '3'}
              onClick={() => applyPreset('consistent')}
            >
              课件一致矩阵 (5, 7, 3)
            </PresetButton>
            <PresetButton
              tone="warn"
              active={a12Str.trim() === '2' && a13Str.trim() === '0.5' && a23Str.trim() === '2'}
              onClick={() => applyPreset('inconsistent')}
            >
              矛盾非一致矩阵 (2, 0.5, 2)
            </PresetButton>
          </div>
        </div>

        {/* 右侧权重、分步演算与一致性结论 */}
        <div className={`${labSubPanelClass} space-y-3`}>
          <div className="grid grid-cols-3 gap-2">
            <MetricCard
              label={<><MathFormula tex="w_1" /> (C1)</>}
              value={result.valid ? result.w[0].toFixed(4) : '—'}
            />
            <MetricCard
              label={<><MathFormula tex="w_2" /> (C2)</>}
              value={result.valid ? result.w[1].toFixed(4) : '—'}
            />
            <MetricCard
              label={<><MathFormula tex="w_3" /> (C3)</>}
              value={result.valid ? result.w[2].toFixed(4) : '—'}
            />
          </div>

          <div className="space-y-1.5 overflow-x-auto rounded-[var(--p-radius-md)] border border-hairline bg-card p-3 text-xs leading-relaxed text-ink-secondary tabular-nums">
            {result.valid ? (
              <>
                <div>
                  几何均值{' '}
                  <MathFormula
                    tex={`M = [${result.g.map((x) => x.toFixed(4)).join(',\\ ')}]`}
                  />
                </div>
                <div>
                  最大特征值{' '}
                  <MathFormula tex={`\\lambda_{\\max} = ${result.lambdaMax.toFixed(4)}`} />
                </div>
                <div>
                  <MathFormula
                    tex={`CI = \\frac{${result.lambdaMax.toFixed(4)} - 3}{3 - 1} = ${result.ci.toFixed(4)}`}
                  />
                </div>
                <div>
                  <MathFormula
                    tex={`CR = \\frac{CI}{RI(0.58)} = \\mathbf{${result.cr.toFixed(4)}}`}
                  />
                </div>
              </>
            ) : (
              <div className="text-ink-muted">等待输入合法的正实数或分数（例：3、0.5、1/3）…</div>
            )}
          </div>

          {!result.valid ? (
            <StatusBanner tone="amber">
              请输入大于 0 的合法数字或分数（如 5 或 1/3），禁止分母为 0 或负数。
            </StatusBanner>
          ) : result.passed ? (
            <StatusBanner tone="ok">
              ✓ <MathFormula tex={`CR = ${result.cr.toFixed(4)} < 0.10`} />，判断矩阵通过一致性检验！
            </StatusBanner>
          ) : (
            <StatusBanner tone="warn">
              ✗ <MathFormula tex={`CR = ${result.cr.toFixed(4)} \\ge 0.10`} />，存在逻辑矛盾，未通过一致性检验，需调整打分。
            </StatusBanner>
          )}
        </div>
      </div>
    </div>
  );
}

export default AhpLab;
