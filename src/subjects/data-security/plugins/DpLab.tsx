import { useMemo, useState } from 'react';
import {
  LabField,
  MathFormula,
  StatusBanner,
  labCardClass,
  labInputClass,
  labSubPanelClass,
  safeNonNegative,
  safePositive,
} from './shared';

/** 格式化 e^ε，避免 ε 过大时出现裸 Infinity */
function formatExpRatio(eps: number): string {
  const ratio = Math.exp(eps);
  if (!Number.isFinite(ratio)) {
    return '数值过大（> 1.79e+308）';
  }
  return ratio > 1e6 ? ratio.toExponential(3) : ratio.toFixed(3);
}

/**
 * 差分隐私三合一演练台
 * 涵盖拉普拉斯噪声尺度与组合性、随机应答法真实比例估计、t-相近总变差距离 TVD 判定。
 */
export function DpLab() {
  // 拉普拉斯与组合性参数
  const [sensStr, setSensStr] = useState('1');
  const [epsStr, setEpsStr] = useState('0.5');
  const [kStr, setKStr] = useState('4');

  // 随机应答法参数
  const [rrNStr, setRrNStr] = useState('100');
  const [rrSStr, setRrSStr] = useState('62');

  // t-相近 TVD 参数
  const [tvdPStr, setTvdPStr] = useState('0.9, 0.1');
  const [tvdQStr, setTvdQStr] = useState('0.88, 0.12');
  const [tvdTStr, setTvdTStr] = useState('0.2');

  const lapCalc = useMemo(() => {
    const sens = safePositive(sensStr, 1);
    const eps = safePositive(epsStr, 0.5);
    const k = Math.max(1, Math.round(safePositive(kStr, 1)));
    const b = sens / eps;
    return {
      sens,
      eps,
      k,
      bText: Number.isFinite(b) ? b.toFixed(3) : '—',
      ratioText: formatExpRatio(eps),
      seqText: Number.isFinite(k * eps) ? (k * eps).toFixed(3) : '—',
      parText: eps.toFixed(3),
      invalidInput:
        !(Number(sensStr) > 0 && Number.isFinite(Number(sensStr))) ||
        !(Number(epsStr) > 0 && Number.isFinite(Number(epsStr))),
    };
  }, [sensStr, epsStr, kStr]);

  const rrCalc = useMemo(() => {
    const N = Math.max(1, safePositive(rrNStr, 100));
    const S = safeNonNegative(rrSStr, 0);
    const x = 2 * S - 0.5 * N;
    const pct = (x / N) * 100;
    const lowBound = 0.25 * N;
    const highBound = 0.75 * N;
    return {
      N,
      S,
      x,
      pctText: Number.isFinite(pct) ? pct.toFixed(1) : '—',
      outOfRange: x < 0 || x > N,
      lowBound,
      highBound,
    };
  }, [rrNStr, rrSStr]);

  const tvdCalc = useMemo(() => {
    const pTokens = tvdPStr.trim().split(/[,，\s]+/).filter(Boolean);
    const qTokens = tvdQStr.trim().split(/[,，\s]+/).filter(Boolean);
    const p = pTokens.map(Number);
    const q = qTokens.map(Number);
    const t = Math.min(1, safeNonNegative(tvdTStr, 0));

    if (
      p.length === 0 ||
      p.length !== q.length ||
      p.some((v) => !Number.isFinite(v) || v < 0) ||
      q.some((v) => !Number.isFinite(v) || v < 0)
    ) {
      return {
        valid: false as const,
        reason:
          p.length === 0 || q.length === 0
            ? '分布向量不能为空，请输入逗号分隔的非负概率（如 0.9, 0.1）。'
            : p.length !== q.length
              ? `P 与 Q 维度不一致（当前 P 为 ${p.length} 维，Q 为 ${q.length} 维）。`
              : '请确保 P 与 Q 均为合法的非负数字（如 0.9, 0.1）。',
      };
    }

    let sumAbs = 0;
    let sumP = 0;
    let sumQ = 0;
    const terms: string[] = [];
    for (let i = 0; i < p.length; i++) {
      sumP += p[i];
      sumQ += q[i];
      sumAbs += Math.abs(p[i] - q[i]);
      terms.push(`|${p[i]}-${q[i]}|`);
    }
    const tvd = 0.5 * sumAbs;
    const pass = tvd <= t + 1e-9;
    const sumWarn = Math.abs(sumP - 1) > 0.01 || Math.abs(sumQ - 1) > 0.01;

    return {
      valid: true as const,
      terms,
      tvd,
      t,
      pass,
      sumP,
      sumQ,
      sumWarn,
    };
  }, [tvdPStr, tvdQStr, tvdTStr]);

  return (
    <div className={`${labCardClass} space-y-5`}>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* 1. 拉普拉斯机制与组合性 */}
        <div className={`${labSubPanelClass} space-y-3.5`}>
          <h3 className="text-sm font-bold text-ink">拉普拉斯机制噪声尺度 &amp; 组合性</h3>
          <div className="grid grid-cols-3 gap-2.5">
            <LabField htmlFor="dp-sens" label={<>全局灵敏度 <MathFormula tex="\Delta f" /></>}>
              <input
                id="dp-sens"
                type="number"
                step={0.1}
                min={0.01}
                value={sensStr}
                onChange={(e) => setSensStr(e.target.value)}
                className={labInputClass}
              />
            </LabField>
            <LabField htmlFor="dp-eps" label={<>隐私预算 <MathFormula tex="\varepsilon" /></>}>
              <input
                id="dp-eps"
                type="number"
                step={0.1}
                min={0.01}
                value={epsStr}
                onChange={(e) => setEpsStr(e.target.value)}
                className={labInputClass}
              />
            </LabField>
            <LabField htmlFor="dp-k" label={<>查询次数 <MathFormula tex="k" /></>}>
              <input
                id="dp-k"
                type="number"
                min={1}
                step={1}
                value={kStr}
                onChange={(e) => setKStr(e.target.value)}
                className={labInputClass}
              />
            </LabField>
          </div>

          <div className="space-y-1.5 overflow-x-auto rounded-[var(--p-radius-md)] border border-hairline bg-card p-3 text-xs leading-relaxed text-ink-secondary tabular-nums">
            <div>
              拉普拉斯尺度{' '}
              <MathFormula
                tex={`b = \\frac{\\Delta f}{\\varepsilon} = \\frac{${lapCalc.sens}}{${lapCalc.eps}} =`}
              />{' '}
              <strong className="mono text-[var(--subject-accent)]">{lapCalc.bText}</strong>
            </div>
            <div>
              输出分布最大倍率 <MathFormula tex="e^{\varepsilon}" /> ={' '}
              <strong className="mono text-ink">{lapCalc.ratioText}</strong>
            </div>
            <div>
              串行组合（同数据集 {lapCalc.k} 次）：
              <MathFormula tex={`\\varepsilon_{\\text{total}} =`} />{' '}
              <strong className="mono text-ink">{lapCalc.seqText}</strong>
            </div>
            <div>
              并行组合（不相交子集 {lapCalc.k} 次）：
              <MathFormula tex={`\\varepsilon_{\\text{total}} =`} />{' '}
              <strong className="mono text-ink">{lapCalc.parText}</strong>
            </div>
          </div>
          {lapCalc.invalidInput && (
            <p className="text-[11px] font-medium text-amber" role="status">
              <MathFormula tex="\Delta f" /> 与 <MathFormula tex="\varepsilon" /> 须大于 0，当前已按默认值安全兜底计算。
            </p>
          )}
        </div>

        {/* 2. 随机应答法 */}
        <div className={`${labSubPanelClass} space-y-3.5`}>
          <h3 className="text-sm font-bold text-ink">随机应答法（抛硬币 p=0.5）真实比例估计</h3>
          <div className="grid grid-cols-2 gap-2.5">
            <LabField htmlFor="rr-n" label="调查总人数 N">
              <input
                id="rr-n"
                type="number"
                min={1}
                step={1}
                value={rrNStr}
                onChange={(e) => setRrNStr(e.target.value)}
                className={labInputClass}
              />
            </LabField>
            <LabField htmlFor="rr-s" label='上报 "Yes" 人数 S'>
              <input
                id="rr-s"
                type="number"
                min={0}
                step={1}
                value={rrSStr}
                onChange={(e) => setRrSStr(e.target.value)}
                className={labInputClass}
              />
            </LabField>
          </div>

          <div className="space-y-1.5 overflow-x-auto rounded-[var(--p-radius-md)] border border-hairline bg-card p-3 text-xs leading-relaxed text-ink-secondary tabular-nums">
            <div>
              公式：
              <MathFormula
                tex={`x = 2S - 0.5N = 2 \\times ${rrCalc.S} - 0.5 \\times ${rrCalc.N}`}
              />
            </div>
            <div>
              估计真实 &quot;Yes&quot; 人数：<MathFormula tex="x =" />{' '}
              <strong className="mono text-[var(--subject-accent)]">{rrCalc.x.toFixed(1)} 人</strong>
              （真实比例 <strong className="mono text-ink">{rrCalc.pctText}%</strong>）
            </div>
            <div className="text-[11px] text-ink-muted">
              理论有效区间：
              <MathFormula
                tex={`S \\in [${rrCalc.lowBound.toFixed(1)},\\ ${rrCalc.highBound.toFixed(1)}]`}
              />
            </div>
          </div>

          {rrCalc.outOfRange && (
            <StatusBanner tone="amber">
              提示：当前 <MathFormula tex="S" /> 超出理论期望区间{' '}
              <MathFormula tex="[0.25N,\ 0.75N]" />，样本波动导致估计越界。
            </StatusBanner>
          )}
        </div>
      </div>

      {/* 3. t-相近 TVD */}
      <div className={`${labSubPanelClass} space-y-3.5`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-ink">
            t-相近：总变差距离 <MathFormula tex="\mathrm{TVD} = \frac{1}{2}\sum |P(x) - Q(x)|" /> 判定
          </h3>
          <span className="text-xs text-ink-muted">输入以逗号分隔的概率分布（和为 1）</span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <LabField htmlFor="tvd-p" label="全局分布 P（如 0.9, 0.1）">
            <input
              id="tvd-p"
              type="text"
              value={tvdPStr}
              onChange={(e) => setTvdPStr(e.target.value)}
              className={labInputClass}
            />
          </LabField>
          <LabField htmlFor="tvd-q" label="等价类分布 Q（如 0.88, 0.12）">
            <input
              id="tvd-q"
              type="text"
              value={tvdQStr}
              onChange={(e) => setTvdQStr(e.target.value)}
              className={labInputClass}
            />
          </LabField>
          <LabField htmlFor="tvd-t" label="阈值 t（常规 0.2，课件例 0.08）">
            <input
              id="tvd-t"
              type="number"
              step={0.01}
              min={0}
              max={1}
              value={tvdTStr}
              onChange={(e) => setTvdTStr(e.target.value)}
              className={labInputClass}
            />
          </LabField>
        </div>

        {!tvdCalc.valid ? (
          <StatusBanner tone="warn">{tvdCalc.reason}</StatusBanner>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 overflow-x-auto rounded-[var(--p-radius-md)] border border-hairline bg-card p-3 text-xs tabular-nums">
              <span className="text-ink-secondary">
                <MathFormula tex={`\\mathrm{TVD} = 0.5 \\times (${tvdCalc.terms.join(' + ')}) =`} />{' '}
                <strong className={`mono ${tvdCalc.pass ? 'text-ok' : 'text-warn'}`}>
                  {tvdCalc.tvd.toFixed(4)}
                </strong>
              </span>
              <span
                className={`rounded-[var(--p-radius-sm)] border px-2 py-0.5 text-xs font-semibold ${
                  tvdCalc.pass
                    ? 'border-[var(--status-ok)]/35 bg-ok-soft text-ok'
                    : 'border-[var(--status-warn)]/35 bg-warn-soft text-warn'
                }`}
              >
                {tvdCalc.pass ? (
                  <>
                    ✓ <MathFormula tex={`\\le ${tvdCalc.t}`} /> 满足 t-相近
                  </>
                ) : (
                  <>
                    ✗ <MathFormula tex={`> ${tvdCalc.t}`} /> 不满足 t-相近
                  </>
                )}
              </span>
            </div>
            {tvdCalc.sumWarn && (
              <p className="text-[11px] font-medium text-amber tabular-nums" role="status">
                提示：当前概率和 <MathFormula tex={`\\sum P = ${tvdCalc.sumP.toFixed(3)}`} />，
                <MathFormula tex={`\\sum Q = ${tvdCalc.sumQ.toFixed(3)}`} />
                （标准分布建议归一化至 1.0）。
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default DpLab;
