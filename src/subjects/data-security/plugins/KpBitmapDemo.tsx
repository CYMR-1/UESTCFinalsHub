import { useMemo, useState } from 'react';
import { Grid3x3 } from 'lucide-react';
import {
  LabField,
  PresetButton,
  labCardClass,
  labInputClass,
  labSubPanelClass,
  safeNonNegative,
  terminalBoxStyle,
} from './shared';

interface BitmapState {
  preset: 'dsc3101' | 'simple' | 'custom';
  bmpStartCluster: number;
  spc: number;
  targetLcn: number;
  byteVal: number;
}

const BITMAP_PRESETS: Record<'dsc3101' | 'simple', Omit<BitmapState, 'preset'>> = {
  dsc3101: {
    bmpStartCluster: 786117,
    spc: 8,
    targetLcn: 9251817,
    byteVal: 0xff,
  },
  simple: {
    bmpStartCluster: 100,
    spc: 8,
    targetLcn: 10,
    byteVal: 0x07,
  },
};

const SPC_OPTIONS = [1, 2, 4, 8, 16] as const;
const BIT_INDICES = [7, 6, 5, 4, 3, 2, 1, 0] as const;

/**
 * kp20 内嵌交互沙盒：$Bitmap 簇位四步定位器与 8-bit 字节翻转演示
 */
export function KpBitmapDemo() {
  const [state, setState] = useState<BitmapState>({
    preset: 'dsc3101',
    ...BITMAP_PRESETS.dsc3101,
  });

  const calc = useMemo(() => {
    const spc = Math.max(1, Math.floor(state.spc) || 8);
    const bmpStartCluster = Math.floor(safeNonNegative(state.bmpStartCluster, 0));
    const targetLcn = Math.floor(safeNonNegative(state.targetLcn, 0));
    const bmpStartSec = bmpStartCluster * spc;
    const secOffset = Math.floor(targetLcn / 4096);
    const targetSec = bmpStartSec + secOffset;
    const remInSec = targetLcn % 4096;
    const byteOffset = Math.floor(remInSec / 8);
    const bitOffset = remInSec % 8;
    const baseLcnOfByte = targetLcn - bitOffset;
    const byteVal = state.byteVal & 0xff;
    const targetBitOn = ((byteVal >> bitOffset) & 1) === 1;
    const hexByte = byteVal.toString(16).toUpperCase().padStart(2, '0');
    const binByte = byteVal.toString(2).padStart(8, '0');
    const onesCount = binByte.split('').filter((x) => x === '1').length;

    return {
      spc,
      bmpStartCluster,
      targetLcn,
      bmpStartSec,
      secOffset,
      targetSec,
      remInSec,
      byteOffset,
      bitOffset,
      baseLcnOfByte,
      byteVal,
      targetBitOn,
      hexByte,
      binByte,
      onesCount,
    };
  }, [state]);

  const toggleBit = (bitIdx: number) => {
    setState((prev) => ({
      ...prev,
      byteVal: (prev.byteVal ^ (1 << bitIdx)) & 0xff,
    }));
  };

  const applyPreset = (preset: 'dsc3101' | 'simple') => {
    setState({ preset, ...BITMAP_PRESETS[preset] });
  };

  return (
    <div className={`${labCardClass} space-y-4`}>
      {/* 标题与预设 */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <Grid3x3 className="h-4 w-4 shrink-0 text-[var(--subject-accent)]" aria-hidden="true" />
            <span>交互式演练：$Bitmap 簇位四步定位器 &amp; 8-bit 字节翻转沙盒</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            把任意簇号 LCN 一步步拆到「哪一扇区 → 第几字节 → 哪一位」，还能直接点击 8
            个二进制位观察十六进制变化。
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <PresetButton
            active={state.preset === 'dsc3101'}
            onClick={() => applyPreset('dsc3101')}
            className="px-2.5 py-1 text-[11.5px]"
          >
            课件原题 DSC_3101.jpg
          </PresetButton>
          <PresetButton
            active={state.preset === 'simple'}
            onClick={() => applyPreset('simple')}
            className="px-2.5 py-1 text-[11.5px]"
          >
            入门小例 (LCN=10)
          </PresetButton>
        </div>
      </div>

      {/* 参数输入区 */}
      <div className={`${labSubPanelClass} grid grid-cols-1 gap-3 text-xs sm:grid-cols-3`}>
        <LabField
          htmlFor="bmp-start-cluster"
          label="$Bitmap 起始簇号（来自 Data Run）"
          hint={`十六进制：0x${calc.bmpStartCluster.toString(16).toUpperCase()}`}
        >
          <input
            id="bmp-start-cluster"
            type="number"
            min={0}
            step={1}
            value={state.bmpStartCluster}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                bmpStartCluster: Math.floor(safeNonNegative(e.target.value, 0)),
                preset: 'custom',
              }))
            }
            className={`${labInputClass} py-1.5 text-xs font-semibold`}
          />
        </LabField>

        <div className="space-y-1.5" role="group" aria-labelledby="bmp-spc-group-label">
          <span id="bmp-spc-group-label" className="block text-xs font-medium text-ink-secondary">
            每簇扇区数 (S_c)
          </span>
          <div className="flex flex-wrap gap-1">
            {SPC_OPTIONS.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={calc.spc === n}
                onClick={() => setState((prev) => ({ ...prev, spc: n, preset: 'custom' }))}
                className={`mono min-h-[32px] cursor-pointer rounded-[var(--p-radius-sm)] border px-2.5 py-1 text-[11px] font-semibold transition-colors duration-150 active:scale-[0.97] ${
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
            起点扇区 = {calc.bmpStartCluster.toLocaleString()} × {calc.spc} ={' '}
            <strong className="mono text-[var(--subject-accent)]">
              {calc.bmpStartSec.toLocaleString()}
            </strong>
          </p>
        </div>

        <LabField
          htmlFor="bmp-target-lcn"
          label="目标文件起始簇号 (LCN)"
          hint={`十六进制：0x${calc.targetLcn.toString(16).toUpperCase()}`}
        >
          <input
            id="bmp-target-lcn"
            type="number"
            min={0}
            step={1}
            value={state.targetLcn}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                targetLcn: Math.floor(safeNonNegative(e.target.value, 0)),
                preset: 'custom',
              }))
            }
            className={`${labInputClass} py-1.5 text-xs font-semibold text-warn`}
          />
        </LabField>
      </div>

      {/* 四步可视化分解流水线 */}
      <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-1 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3">
          <div className="text-[11px] font-bold text-[var(--subject-accent)]">
            ① $Bitmap 起始逻辑扇区
          </div>
          <div className="mono text-[11px] text-ink-secondary tabular-nums">
            {calc.bmpStartCluster.toLocaleString()} × {calc.spc}
          </div>
          <div className="mono text-base font-bold text-ink tabular-nums">
            {calc.bmpStartSec.toLocaleString()}
          </div>
          <div className="text-[11px] text-ink-muted">1 扇区 = 512B × 8 = 4,096 簇</div>
        </div>

        <div className="space-y-1 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3">
          <div className="text-[11px] font-bold text-[var(--subject-accent)]">
            ② 定位到哪个扇区 (÷ 4096)
          </div>
          <div className="mono text-[11px] text-ink-secondary tabular-nums">
            {calc.targetLcn.toLocaleString()} ÷ 4096 ={' '}
            <strong className="text-ink">{calc.secOffset.toLocaleString()}</strong> 余{' '}
            {calc.remInSec}
          </div>
          <div className="mono text-base font-bold text-warn tabular-nums">
            {calc.targetSec.toLocaleString()}
          </div>
          <div className="text-[11px] text-ink-muted tabular-nums">
            = {calc.bmpStartSec.toLocaleString()} + {calc.secOffset.toLocaleString()}
          </div>
        </div>

        <div className="space-y-1 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3">
          <div className="text-[11px] font-bold text-ok">③ 扇区内第几字节 (÷ 8)</div>
          <div className="mono text-[11px] text-ink-secondary tabular-nums">
            余数 {calc.remInSec} ÷ 8 = <strong className="text-ink">{calc.byteOffset}</strong> 余{' '}
            {calc.bitOffset}
          </div>
          <div className="mono text-base font-bold text-ok tabular-nums">
            第 {calc.byteOffset} 字节 (0x
            {calc.byteOffset.toString(16).toUpperCase().padStart(3, '0')})
          </div>
          <div className="text-[11px] text-ink-muted">该扇区共 0~511 字节</div>
        </div>

        <div className="space-y-1 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3">
          <div className="text-[11px] font-bold text-amber">④ 字节内第几位 (LSB 低位在前)</div>
          <div className="mono text-[11px] text-ink-secondary tabular-nums">
            {calc.remInSec} mod 8 = <strong className="text-ink">{calc.bitOffset}</strong>
          </div>
          <div className="mono text-base font-bold text-amber tabular-nums">
            bit {calc.bitOffset}（从右数第 {calc.bitOffset + 1} 位）
          </div>
          <div className="text-[11px] text-ink-muted">
            当前状态：
            <strong className={calc.targetBitOn ? 'text-ok' : 'text-warn'}>
              {calc.targetBitOn ? '1 (已占用)' : '0 (空闲/已删)'}
            </strong>
          </div>
        </div>
      </div>

      {/* 可交互 8-bit 位单元格终端面板 */}
      <div
        className="space-y-3 rounded-[var(--p-radius-md)] border p-4"
        style={terminalBoxStyle}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 text-xs"
          style={{ borderColor: 'var(--p-slate-700)' }}
        >
          <div className="font-bold" style={{ color: 'var(--p-slate-0)' }}>
            扇区{' '}
            <span className="mono tabular-nums" style={{ color: 'var(--p-blue-400)' }}>
              {calc.targetSec.toLocaleString()}
            </span>{' '}
            偏移{' '}
            <span className="mono tabular-nums" style={{ color: 'var(--p-emerald-400)' }}>
              0x{calc.byteOffset.toString(16).toUpperCase().padStart(3, '0')}
            </span>{' '}
            处的 1 个字节（点击任意 bit 模拟分配 / 删除）：
          </div>
          <div className="mono flex flex-wrap items-center gap-3 text-xs tabular-nums">
            <span>
              Hex:{' '}
              <strong style={{ color: 'var(--p-amber-400)' }}>0x{calc.hexByte}</strong>
            </span>
            <span>
              Bin:{' '}
              <strong style={{ color: 'var(--p-blue-400)' }}>
                {calc.binByte.slice(0, 4)} {calc.binByte.slice(4)}
              </strong>
            </span>
            <span>
              本字节已用:{' '}
              <strong style={{ color: 'var(--p-emerald-400)' }}>
                {calc.onesCount} / 8 簇
              </strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {BIT_INDICES.map((bitIdx) => {
            const isOn = ((calc.byteVal >> bitIdx) & 1) === 1;
            const isTarget = bitIdx === calc.bitOffset;
            const thisLcn = calc.baseLcnOfByte + bitIdx;

            const cellStyle = isTarget
              ? {
                  backgroundColor: isOn ? 'var(--p-emerald-700)' : 'var(--p-coral-950)',
                  borderColor: 'var(--p-amber-400)',
                  color: 'var(--p-slate-0)',
                  boxShadow: '0 0 0 2px var(--p-amber-400)',
                }
              : isOn
                ? {
                    backgroundColor: 'var(--p-navy-700)',
                    borderColor: 'var(--p-blue-400)',
                    color: 'var(--p-slate-0)',
                  }
                : {
                    backgroundColor: 'var(--p-slate-800)',
                    borderColor: 'var(--p-slate-700)',
                    color: 'var(--p-slate-400)',
                  };

            return (
              <button
                key={bitIdx}
                type="button"
                aria-pressed={isOn}
                aria-label={`bit ${bitIdx}，LCN ${thisLcn}，当前为 ${isOn ? '1 已占用' : '0 空闲'}${isTarget ? '（目标簇）' : ''}`}
                onClick={() => toggleBit(bitIdx)}
                style={cellStyle}
                className="min-h-[76px] cursor-pointer rounded-[var(--p-radius-md)] border p-2 text-center transition-transform duration-150 active:scale-[0.96]"
              >
                <div className="mono text-[10px] opacity-85">
                  bit {bitIdx}
                  {bitIdx === 0 ? ' (LSB)' : bitIdx === 7 ? ' (MSB)' : ''}
                </div>
                <div className="mono my-0.5 text-lg font-bold leading-tight tabular-nums">
                  {isOn ? '1' : '0'}
                </div>
                <div
                  className="mono truncate text-[9.5px] opacity-85 tabular-nums"
                  title={`LCN ${thisLcn.toLocaleString()}`}
                >
                  LCN {thisLcn.toLocaleString()}
                </div>
                {isTarget ? (
                  <div
                    className="mt-1 rounded-[var(--p-radius-sm)] px-1 py-0.5 text-[9.5px] font-bold"
                    style={{
                      backgroundColor: 'var(--p-amber-400)',
                      color: 'var(--p-slate-950)',
                    }}
                  >
                    目标簇
                  </div>
                ) : (
                  <div className="mt-1 text-[9.5px] opacity-70">{isOn ? '已用' : '空闲'}</div>
                )}
              </button>
            );
          })}
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-2 text-[11px]"
          style={{ color: 'var(--p-slate-400)' }}
        >
          <span>
            提示：NTFS 位图按<strong style={{ color: 'var(--p-slate-0)' }}>低位在前（从右往左 bit0 → bit7）</strong>
            编号；点击高亮的{' '}
            <strong style={{ color: 'var(--p-amber-400)' }}>bit {calc.bitOffset}</strong>{' '}
            可模拟删除该文件时将此位由 1 置 0。
          </span>
          <button
            type="button"
            onClick={() => toggleBit(calc.bitOffset)}
            style={{
              backgroundColor: 'var(--p-slate-700)',
              color: 'var(--p-slate-0)',
            }}
            className="min-h-[32px] cursor-pointer rounded-[var(--p-radius-sm)] px-3 py-1 text-[11px] font-semibold transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
          >
            {calc.targetBitOn ? '模拟删除：将目标 bit 置 0' : '模拟分配：将目标 bit 置 1'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default KpBitmapDemo;
