import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Calculator } from 'lucide-react';
import { SPRING_SNAPPY } from '@/lib/motion';
import {
  LabField,
  MathFormula,
  PresetButton,
  labCardClass,
  labInputClass,
  labSubPanelClass,
  safeNonNegative,
} from './shared';

interface ClusterState {
  preset: 'standard' | 'mft6' | 'ch6' | 'custom';
  startLba: number;
  spc: number;
  lcn: number;
  fileBytes: number;
  mftStartCluster: number;
  mftRecordIdx: number;
}

const CLUSTER_PRESETS: Record<'standard' | 'mft6' | 'ch6', Omit<ClusterState, 'preset'>> = {
  standard: {
    startLba: 2048,
    spc: 8,
    lcn: 100,
    fileBytes: 10000,
    mftStartCluster: 786432,
    mftRecordIdx: 6,
  },
  mft6: {
    startLba: 2048,
    spc: 8,
    lcn: 786432,
    fileBytes: 1024,
    mftStartCluster: 786432,
    mftRecordIdx: 6,
  },
  ch6: {
    startLba: 63,
    spc: 8,
    lcn: 786432,
    fileBytes: 48431104,
    mftStartCluster: 786432,
    mftRecordIdx: 0,
  },
};

const SPC_OPTIONS = [1, 2, 4, 8, 16, 32, 64] as const;

/**
 * kp16 内嵌交互沙盒：簇 ↔ 扇区 ↔ 物理 LBA 与 MFT 记录地址逐步推导器
 */
export function KpClusterDemo() {
  const reducedMotion = useReducedMotion();
  const [state, setState] = useState<ClusterState>({
    preset: 'standard',
    ...CLUSTER_PRESETS.standard,
  });

  const calc = useMemo(() => {
    const spc = Math.max(1, Math.floor(state.spc) || 8);
    const startLba = Math.floor(safeNonNegative(state.startLba, 0));
    const lcn = Math.floor(safeNonNegative(state.lcn, 0));
    const fileBytes = Math.floor(safeNonNegative(state.fileBytes, 0));
    const bytesPerCluster = spc * 512;
    const logicalSector = lcn * spc;
    const physicalLba = startLba + logicalSector;
    const endLba = physicalLba + spc - 1;
    const clustersUsed = fileBytes > 0 ? Math.ceil(fileBytes / bytesPerCluster) : 0;
    const allocBytes = clustersUsed * bytesPerCluster;
    const slackBytes = allocBytes - fileBytes;
    const lastClusterUsedBytes =
      fileBytes === 0
        ? 0
        : fileBytes % bytesPerCluster === 0
          ? bytesPerCluster
          : fileBytes % bytesPerCluster;
    const lastClusterPct =
      bytesPerCluster > 0 ? Math.round((lastClusterUsedBytes / bytesPerCluster) * 100) : 0;
    const mftStartLba = startLba + state.mftStartCluster * spc;
    const mftRecLba = mftStartLba + state.mftRecordIdx * 2;
    const visCount = Math.min(spc, 16);

    return {
      spc,
      startLba,
      lcn,
      fileBytes,
      bytesPerCluster,
      logicalSector,
      physicalLba,
      endLba,
      clustersUsed,
      allocBytes,
      slackBytes,
      lastClusterPct,
      mftStartLba,
      mftRecLba,
      visCount,
    };
  }, [state]);

  const applyPreset = (preset: 'standard' | 'mft6' | 'ch6') => {
    setState({ preset, ...CLUSTER_PRESETS[preset] });
  };

  return (
    <div className={`${labCardClass} space-y-4`}>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <Calculator className="h-4 w-4 shrink-0 text-[var(--subject-accent)]" aria-hidden="true" />
            <span>交互式演练：簇 ↔ 扇区 ↔ 物理 LBA 逐步代入推导器</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            修改任意参数或点击下方预设例题，下方立即把每一步代入算式与扇区分布画给你看。
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <PresetButton
            active={state.preset === 'standard'}
            onClick={() => applyPreset('standard')}
            className="px-2.5 py-1 text-[11.5px]"
          >
            默认 4KB 卷
          </PresetButton>
          <PresetButton
            active={state.preset === 'mft6'}
            onClick={() => applyPreset('mft6')}
            className="px-2.5 py-1 text-[11.5px]"
          >
            定位 6 号 $Bitmap
          </PresetButton>
          <PresetButton
            active={state.preset === 'ch6'}
            onClick={() => applyPreset('ch6')}
            className="px-2.5 py-1 text-[11.5px]"
          >
            课件第 6 章原题 (48MB)
          </PresetButton>
        </div>
      </div>

      {/* 参数控制区 */}
      <div className={`${labSubPanelClass} grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4`}>
        <div className="space-y-1.5" role="group" aria-labelledby="cluster-spc-label">
          <span id="cluster-spc-label" className="block text-xs font-medium text-ink-secondary">
            每簇扇区数 (<MathFormula tex="S_c" />)
          </span>
          <div className="flex flex-wrap gap-1">
            {SPC_OPTIONS.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={calc.spc === n}
                onClick={() => setState((prev) => ({ ...prev, spc: n, preset: 'custom' }))}
                className={`mono min-h-[30px] cursor-pointer rounded-[var(--p-radius-sm)] border px-2 py-1 text-[11px] font-semibold transition-colors duration-150 active:scale-[0.97] ${
                  calc.spc === n
                    ? 'border-[var(--subject-accent)] bg-[var(--subject-accent)] text-[var(--subject-on-accent)]'
                    : 'border-hairline bg-card text-ink-secondary hover:border-[var(--subject-accent)]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-ink-muted tabular-nums">
            当前簇大小 ={' '}
            <strong className="mono text-[var(--subject-accent)]">
              {calc.bytesPerCluster.toLocaleString()} B (
              {calc.bytesPerCluster >= 1024
                ? `${calc.bytesPerCluster / 1024} KB`
                : `${calc.bytesPerCluster} B`}
              )
            </strong>
          </p>
        </div>

        <LabField
          htmlFor="cluster-start-lba"
          label={<>分区起始物理扇区 (<MathFormula tex="S_{\text{start}}" />)</>}
          hint="常见：MBR旧盘 63，Win7+ 对齐 2048"
        >
          <input
            id="cluster-start-lba"
            type="number"
            min={0}
            step={1}
            value={state.startLba}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                startLba: Math.floor(safeNonNegative(e.target.value, 0)),
                preset: 'custom',
              }))
            }
            className={`${labInputClass} py-1.5 text-xs font-semibold`}
          />
        </LabField>

        <LabField
          htmlFor="cluster-lcn"
          label="目标逻辑簇号 (LCN)"
          hint={`十六进制：0x${calc.lcn.toString(16).toUpperCase()}`}
        >
          <input
            id="cluster-lcn"
            type="number"
            min={0}
            step={1}
            value={state.lcn}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                lcn: Math.floor(safeNonNegative(e.target.value, 0)),
                preset: 'custom',
              }))
            }
            className={`${labInputClass} py-1.5 text-xs font-semibold`}
          />
        </LabField>

        <LabField
          htmlFor="cluster-file-bytes"
          label="文件实际大小（字节）"
          hint="用来观察向上取整与松弛空间"
        >
          <input
            id="cluster-file-bytes"
            type="number"
            min={0}
            step={1}
            value={state.fileBytes}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                fileBytes: Math.floor(safeNonNegative(e.target.value, 0)),
                preset: 'custom',
              }))
            }
            className={`${labInputClass} py-1.5 text-xs font-semibold`}
          />
        </LabField>
      </div>

      {/* 三步推导卡片 */}
      <div className="grid grid-cols-1 gap-3 text-xs lg:grid-cols-3">
        {/* 步骤 1：LCN -> 扇区 -> LBA */}
        <div className="space-y-2 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3.5">
          <div className="flex items-center gap-1.5 font-bold text-[var(--subject-accent)]">
            <span className="mono rounded-[var(--p-radius-sm)] bg-[var(--subject-accent-soft)] px-1.5 py-0.5 text-[10px]">
              步骤 1
            </span>
            <span>LCN #{calc.lcn.toLocaleString()} 的精确扇区定位</span>
          </div>
          <div className="space-y-1.5 leading-relaxed text-ink-secondary tabular-nums">
            <div>
              ① 卷内逻辑扇区 ={' '}
              <span className="mono font-semibold">
                {calc.lcn.toLocaleString()} × {calc.spc}
              </span>{' '}
              = <strong className="mono text-ink">{calc.logicalSector.toLocaleString()}</strong>
            </div>
            <div>
              ② 整盘物理 LBA ={' '}
              <span className="mono font-semibold">
                {calc.startLba.toLocaleString()} + {calc.logicalSector.toLocaleString()}
              </span>{' '}
              = <strong className="mono text-warn">{calc.physicalLba.toLocaleString()}</strong>
            </div>
            <div>
              ③ 该簇跨越物理扇区：
              <span className="mono font-semibold text-[var(--subject-accent)]">
                {calc.physicalLba.toLocaleString()} ~ {calc.endLba.toLocaleString()}
              </span>
              （共 {calc.spc} 个扇区）
            </div>
          </div>
          <div className="border-t border-hairline pt-2">
            <div className="mb-1.5 text-[11px] text-ink-muted">
              图示：LCN #{calc.lcn} 打包了 {calc.spc} 个连续 512B 扇区
              {calc.spc > 16 ? '（前16个示意）' : ''}
            </div>
            <div className="grid grid-cols-8 gap-1">
              {Array.from({ length: calc.visCount }, (_, idx) => (
                <div
                  key={idx}
                  title={`物理 LBA ${(calc.physicalLba + idx).toLocaleString()}`}
                  className="mono rounded-[var(--p-radius-sm)] border border-[var(--subject-accent)]/30 bg-[var(--subject-accent-soft)] py-1 text-center text-[10px] font-semibold text-[var(--subject-accent)] tabular-nums"
                >
                  +{idx}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 步骤 2：文件大小 -> 簇数与松弛空间 */}
        <div className="space-y-2 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3.5">
          <div className="flex items-center gap-1.5 font-bold text-ok">
            <span className="mono rounded-[var(--p-radius-sm)] bg-ok-soft px-1.5 py-0.5 text-[10px]">
              步骤 2
            </span>
            <span>文件占用簇数与末尾松弛空间</span>
          </div>
          <div className="space-y-1.5 leading-relaxed text-ink-secondary tabular-nums">
            <div>
              ① 占用簇数 ={' '}
              <MathFormula
                tex={`\\left\\lceil \\frac{${calc.fileBytes}}{${calc.bytesPerCluster}} \\right\\rceil`}
              />{' '}
              = <strong className="mono text-ok">{calc.clustersUsed.toLocaleString()} 簇</strong>
            </div>
            <div>
              ② 分配大小 ={' '}
              <span className="mono font-semibold">
                {calc.clustersUsed.toLocaleString()} × {calc.bytesPerCluster.toLocaleString()}
              </span>{' '}
              = <strong className="mono text-ink">{calc.allocBytes.toLocaleString()} B</strong>
            </div>
            <div>
              ③ 松弛空间 ={' '}
              <span className="mono font-semibold">
                {calc.allocBytes.toLocaleString()} - {calc.fileBytes.toLocaleString()}
              </span>{' '}
              = <strong className="mono text-warn">{calc.slackBytes.toLocaleString()} B</strong>
            </div>
          </div>
          <div className="border-t border-hairline pt-2">
            <div className="mb-1 flex items-center justify-between text-[11px] text-ink-muted tabular-nums">
              <span>最后一簇填充率：{calc.lastClusterPct}%</span>
              <span className="mono">余 {calc.slackBytes.toLocaleString()} B 松弛</span>
            </div>
            {/* 底层为松弛空间色，上层仅通过 GPU transform: scaleX 表现有效填充率 */}
            <div className="relative h-3 w-full overflow-hidden rounded-[var(--p-radius-sm)] border border-hairline bg-amber-soft">
              <motion.div
                className="h-full w-full origin-left bg-[var(--status-ok)]"
                initial={false}
                animate={{ scaleX: Math.max(0, Math.min(1, calc.lastClusterPct / 100)) }}
                transition={reducedMotion ? { duration: 0 } : SPRING_SNAPPY}
              />
            </div>
            <div className="mt-1.5 flex items-center gap-3 text-[10.5px] text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-sm bg-[var(--status-ok)]" aria-hidden="true" />
                有效文件数据
              </span>
              <span className="inline-flex items-center gap-1">
                <span
                  className="h-2 w-2 rounded-sm border border-[var(--status-amber)]/40 bg-amber-soft"
                  aria-hidden="true"
                />
                松弛空间（取证残片区）
              </span>
            </div>
          </div>
        </div>

        {/* 步骤 3：$MFT 第 #k 号记录物理扇区 */}
        <div className="space-y-2 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3.5">
          <div className="flex items-center gap-1.5 font-bold text-amber">
            <span className="mono rounded-[var(--p-radius-sm)] bg-amber-soft px-1.5 py-0.5 text-[10px]">
              步骤 3
            </span>
            <span>第 #{state.mftRecordIdx} 号 MFT 记录物理扇区</span>
          </div>
          <div className="space-y-1.5 leading-relaxed text-ink-secondary tabular-nums">
            <div>
              ① 设 DBR 中 $MFT 起始簇 ={' '}
              <span className="mono font-semibold">{state.mftStartCluster.toLocaleString()}</span>
            </div>
            <div>
              ② $MFT 起点 LBA ={' '}
              <span className="mono font-semibold">
                {calc.startLba.toLocaleString()} + {state.mftStartCluster.toLocaleString()} ×{' '}
                {calc.spc}
              </span>{' '}
              = <strong className="mono text-ink">{calc.mftStartLba.toLocaleString()}</strong>
            </div>
            <div>
              ③ 每条 MFT 占 1024B = <strong className="text-ink">2 扇区</strong>，故第 #
              {state.mftRecordIdx} 号记录：
            </div>
            <div className="mono rounded-[var(--p-radius-sm)] border border-hairline bg-subtle px-2.5 py-1.5 text-[11.5px] text-ink">
              LBA = {calc.mftStartLba.toLocaleString()} + 2 × {state.mftRecordIdx} ={' '}
              <strong className="text-warn">{calc.mftRecLba.toLocaleString()}</strong>（占{' '}
              {calc.mftRecLba.toLocaleString()} ~ {(calc.mftRecLba + 1).toLocaleString()}）
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default KpClusterDemo;
