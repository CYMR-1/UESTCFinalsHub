import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SPRING_SNAPPY } from '@/lib/motion';
import {
  LabField,
  MathFormula,
  PresetButton,
  formatCompactNumber,
  labCardClass,
  labInputClass,
  labSubPanelClass,
  safeNonNegative,
} from './shared';

/** 课件第 2 章在线商品销售系统预设 */
const DFD_PRESETS = {
  orig: { label: '课件初始状态 (6,1,5)', values: [6, 1, 5] as const },
  opt1: { label: '移除存储+合并进程 (2,0,3)', values: [2, 0, 3] as const },
  opt2: { label: '再加链路加密 (0,0,3)', values: [0, 0, 3] as const },
};

type DfdPresetKey = keyof typeof DFD_PRESETS;

/**
 * DFD 敏感数据攻击面量化计算器
 * 复刻公式：N = w_m × m + w_n × n + w_k × k
 */
export function DfdLab() {
  const reducedMotion = useReducedMotion();
  const [m, setM] = useState('6');
  const [n, setN] = useState('1');
  const [k, setK] = useState('5');
  const [wm, setWm] = useState('1');
  const [wn, setWn] = useState('2');
  const [wk, setWk] = useState('1');

  const calc = useMemo(() => {
    const mv = safeNonNegative(m);
    const nv = safeNonNegative(n);
    const kv = safeNonNegative(k);
    const wmv = safeNonNegative(wm);
    const wnv = safeNonNegative(wn);
    const wkv = safeNonNegative(wk);
    const value = wmv * mv + wnv * nv + wkv * kv;
    // 基于当前权重计算与课件初始状态 (6,1,5) 的缩减幅度
    const baseline = wmv * 6 + wnv * 1 + wkv * 5;
    const delta = value - baseline;
    const reductionPct = baseline > 0 ? ((baseline - value) / baseline) * 100 : 0;
    const barRatio = Math.min(1, Math.max(0, value / Math.max(baseline, value, 1)));

    let matchedPreset: DfdPresetKey | null = null;
    for (const [key, item] of Object.entries(DFD_PRESETS) as [
      DfdPresetKey,
      (typeof DFD_PRESETS)[DfdPresetKey],
    ][]) {
      if (mv === item.values[0] && nv === item.values[1] && kv === item.values[2]) {
        matchedPreset = key;
        break;
      }
    }

    return { mv, nv, kv, wmv, wnv, wkv, value, baseline, delta, reductionPct, barRatio, matchedPreset };
  }, [m, n, k, wm, wn, wk]);

  const applyPreset = (key: DfdPresetKey) => {
    const [pm, pn, pk] = DFD_PRESETS[key].values;
    setM(String(pm));
    setN(String(pn));
    setK(String(pk));
  };

  const formattedN = formatCompactNumber(calc.value, 2);

  return (
    <div className={`${labCardClass} space-y-5`}>
      <div>
        <h3 className="font-serif-title text-lg font-bold text-ink">
          DFD 敏感数据攻击面量化计算器
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
          公式：
          <MathFormula
            tex="N = w_m \cdot m + w_n \cdot n + w_k \cdot k"
            className="font-semibold text-ink-secondary"
          />
          （<MathFormula tex="m" />：明文传输链路数，<MathFormula tex="n" />：明文数据存储数，
          <MathFormula tex="k" />：处理过程数）。预设为课件第2章在线商品销售系统案例。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* 左侧参数输入与预设 */}
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <LabField htmlFor="dfd-m" label="传输链路 m">
              <input
                id="dfd-m"
                type="number"
                min={0}
                step={1}
                value={m}
                onChange={(e) => setM(e.target.value)}
                className={labInputClass}
              />
            </LabField>
            <LabField htmlFor="dfd-n" label="数据存储 n">
              <input
                id="dfd-n"
                type="number"
                min={0}
                step={1}
                value={n}
                onChange={(e) => setN(e.target.value)}
                className={labInputClass}
              />
            </LabField>
            <LabField htmlFor="dfd-k" label="处理过程 k">
              <input
                id="dfd-k"
                type="number"
                min={0}
                step={1}
                value={k}
                onChange={(e) => setK(e.target.value)}
                className={labInputClass}
              />
            </LabField>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <LabField htmlFor="dfd-wm" label={<>传输权重 <MathFormula tex="w_m" /></>}>
              <input
                id="dfd-wm"
                type="number"
                min={0}
                step={0.5}
                value={wm}
                onChange={(e) => setWm(e.target.value)}
                className={labInputClass}
              />
            </LabField>
            <LabField htmlFor="dfd-wn" label={<>存储权重 <MathFormula tex="w_n" /></>}>
              <input
                id="dfd-wn"
                type="number"
                min={0}
                step={0.5}
                value={wn}
                onChange={(e) => setWn(e.target.value)}
                className={labInputClass}
              />
            </LabField>
            <LabField htmlFor="dfd-wk" label={<>处理权重 <MathFormula tex="w_k" /></>}>
              <input
                id="dfd-wk"
                type="number"
                min={0}
                step={0.5}
                value={wk}
                onChange={(e) => setWk(e.target.value)}
                className={labInputClass}
              />
            </LabField>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {(Object.keys(DFD_PRESETS) as DfdPresetKey[]).map((key) => (
              <PresetButton
                key={key}
                active={calc.matchedPreset === key}
                onClick={() => applyPreset(key)}
              >
                {DFD_PRESETS[key].label}
              </PresetButton>
            ))}
          </div>
        </div>

        {/* 右侧计算结果、缩减幅度与四大方法 */}
        <div className={`${labSubPanelClass} flex flex-col justify-between space-y-4`}>
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-ink-muted">当前攻击面估值 N</div>
                <div className="mono mt-1 text-4xl font-extrabold tabular-nums text-[var(--subject-accent)]">
                  {formattedN}
                </div>
              </div>
              {calc.baseline > 0 && (
                <span
                  className={`mono rounded-[var(--p-radius-sm)] border px-2.5 py-1 text-xs font-semibold tabular-nums ${
                    calc.delta < 0
                      ? 'border-[var(--status-ok)]/35 bg-ok-soft text-ok'
                      : calc.delta > 0
                        ? 'border-[var(--status-warn)]/35 bg-warn-soft text-warn'
                        : 'border-hairline bg-card text-ink-muted'
                  }`}
                >
                  {calc.delta < 0
                    ? `较初始缩减 ${calc.reductionPct.toFixed(1)}%`
                    : calc.delta > 0
                      ? `较初始增加 +${formatCompactNumber(calc.delta)}`
                      : '当前等于初始基线'}
                </span>
              )}
            </div>

            <div className="overflow-x-auto rounded-[var(--p-radius-sm)] border border-hairline bg-card px-3 py-2 text-xs text-ink-secondary tabular-nums">
              <MathFormula
                tex={`N = ${formatCompactNumber(calc.wmv)} \\cdot ${formatCompactNumber(calc.mv)} + ${formatCompactNumber(calc.wnv)} \\cdot ${formatCompactNumber(calc.nv)} + ${formatCompactNumber(calc.wkv)} \\cdot ${formatCompactNumber(calc.kv)} = \\mathbf{${formattedN}}`}
              />
            </div>

            {/* 仅用 GPU scaleX 表现相对初始基线的攻击面比例 */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] text-ink-muted tabular-nums">
                <span>相对初始基线 ({formatCompactNumber(calc.baseline)}) 占比</span>
                <span className="mono">
                  {calc.baseline > 0
                    ? `${Math.min(999, (calc.value / calc.baseline) * 100).toFixed(1)}%`
                    : '—'}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full border border-hairline bg-card">
                <motion.div
                  className="h-full origin-left rounded-full bg-[var(--subject-accent)]"
                  initial={false}
                  animate={{ scaleX: calc.barRatio }}
                  transition={reducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                />
              </div>
            </div>
          </div>

          <div className="space-y-1 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3 text-xs leading-relaxed text-ink-secondary">
            <div className="font-semibold text-ink">四大架构缩减方法（考纲重点）：</div>
            <div>
              1. <strong className="text-ink">Make useless</strong>：加密/匿名化使明文消失（从攻击面移除）
            </div>
            <div>
              2. <strong className="text-ink">Combine</strong>：合并存储/进程，但注意单点泄露影响增大
            </div>
            <div>
              3. <strong className="text-ink">Deny access</strong>：离线部署或硬件隔离阻断可达性
            </div>
            <div>
              4. <strong className="text-ink">Remove</strong>：删除非必需敏感存储与数据流
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DfdLab;
