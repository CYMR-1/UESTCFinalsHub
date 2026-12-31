import { useMemo, useState } from 'react';
import {
  LabField,
  PresetButton,
  StatusBanner,
  labCardClass,
  labInputClass,
  labSubPanelClass,
  safeNonNegative,
} from './shared';

const RUN_PRESETS = [
  {
    label: '课件 $Secure 双 Run（含负偏移）',
    value: '32 01 01 2D F1 07 31 01 E0 0E F8 00',
  },
  {
    label: '课件 DBR 反推例 (32 30 2E 00 00 0C)',
    value: '32 30 2E 00 00 0C 00',
  },
  {
    label: '单 Run 简单例 (11 30 10)',
    value: '11 30 10 00',
  },
] as const;

interface DecodedRun {
  index: number;
  headerHex: string;
  lenBytes: number;
  offBytes: number;
  lenHex: string[];
  offHex: string[];
  length: bigint;
  offset: bigint;
  vcnStart: bigint;
  vcnEnd: bigint;
  lcnStart: bigint | null;
}

interface DecodeOutcome {
  error: string | null;
  warnings: string[];
  runs: DecodedRun[];
  totalClusters: bigint;
}

/** 使用 BigInt 按小端序解析长度与带符号补码偏移，防止大字节数溢出为 Infinity */
function decodeRunList(input: string): DecodeOutcome {
  const cleaned = input.trim().toUpperCase().replace(/[^0-9A-F]/g, ' ').trim();
  if (!cleaned) {
    return { error: null, warnings: [], runs: [], totalClusters: 0n };
  }

  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const bytes: number[] = [];
  for (const token of tokens) {
    if (token.length % 2 !== 0) {
      return {
        error: '格式错误：请按 2 位十六进制字节输入（如 31 02 46 98 09 00）。',
        warnings: [],
        runs: [],
        totalClusters: 0n,
      };
    }
    for (let i = 0; i < token.length; i += 2) {
      bytes.push(parseInt(token.slice(i, i + 2), 16));
    }
  }

  let pos = 0;
  let runIdx = 0;
  let prevLcn = 0n;
  let vcn = 0n;
  const runs: DecodedRun[] = [];
  const warnings: string[] = [];

  while (pos < bytes.length) {
    const hdr = bytes[pos++];
    if (hdr === 0) break;

    const lenBytes = hdr & 0x0f;
    const offBytes = (hdr >> 4) & 0x0f;
    if (lenBytes === 0 || pos + lenBytes + offBytes > bytes.length) {
      warnings.push(
        `解析终止：字节不足或头字节 0x${hdr.toString(16).toUpperCase().padStart(2, '0')} 非法。`,
      );
      break;
    }

    let length = 0n;
    const lenHex: string[] = [];
    for (let i = 0; i < lenBytes; i++) {
      const b = bytes[pos++];
      lenHex.push(b.toString(16).padStart(2, '0').toUpperCase());
      length += BigInt(b) << BigInt(i * 8);
    }

    let offset = 0n;
    const offHex: string[] = [];
    for (let i = 0; i < offBytes; i++) {
      const b = bytes[pos++];
      offHex.push(b.toString(16).padStart(2, '0').toUpperCase());
      offset += BigInt(b) << BigInt(i * 8);
    }

    // 有符号补码还原偏移量
    if (offBytes > 0) {
      const totalBits = BigInt(offBytes * 8);
      const signBit = 1n << (totalBits - 1n);
      if (offset >= signBit) {
        offset -= 1n << totalBits;
      }
    }

    const curLcn = offBytes === 0 ? null : prevLcn + offset;
    if (curLcn !== null) {
      prevLcn = curLcn;
    }

    runIdx += 1;
    runs.push({
      index: runIdx,
      headerHex: hdr.toString(16).padStart(2, '0').toUpperCase(),
      lenBytes,
      offBytes,
      lenHex,
      offHex,
      length,
      offset,
      vcnStart: vcn,
      vcnEnd: vcn + length - 1n,
      lcnStart: curLcn,
    });
    vcn += length;
  }

  return { error: null, warnings, runs, totalClusters: vcn };
}

/**
 * NTFS 80H Data Run 解码器与 $Bitmap 位图定位速算
 */
export function NtfsLab() {
  const [runInput, setRunInput] = useState('32 01 01 2D F1 07 31 01 E0 0E F8 00');
  // 保留“解码 Run List”按钮的显式触发体验，同时在输入变更与点击预设时即时同步结果
  const [submittedInput, setSubmittedInput] = useState('32 01 01 2D F1 07 31 01 E0 0E F8 00');

  const [bmStart, setBmStart] = useState('6288936');
  const [bmLcn, setBmLcn] = useState('9251817');
  const [bmSpc, setBmSpc] = useState('8');

  const decoded = useMemo(() => decodeRunList(submittedInput), [submittedInput]);

  const bitmapCalc = useMemo(() => {
    const start = Math.floor(safeNonNegative(bmStart, 0));
    const lcn = Math.floor(safeNonNegative(bmLcn, 0));
    const spcRaw = Math.floor(safeNonNegative(bmSpc, 8));
    const spc = Math.max(1, spcRaw || 8);
    const secOffset = Math.floor(lcn / 4096);
    const targetSec = start + secOffset;
    const byteInSec = Math.floor((lcn % 4096) / 8);
    const bitInByte = lcn % 8;
    return {
      start,
      lcn,
      spc,
      clusterBytes: spc * 512,
      clusterKb: spc * 0.5,
      secOffset,
      targetSec,
      byteInSec,
      bitInByte,
    };
  }, [bmStart, bmLcn, bmSpc]);

  const handleDecodeClick = () => {
    setSubmittedInput(runInput);
  };

  const handlePresetClick = (value: string) => {
    setRunInput(value);
    setSubmittedInput(value);
  };

  return (
    <div className={`${labCardClass} space-y-6`}>
      {/* 上半部：80H Data Run 解码 */}
      <div className="space-y-3.5">
        <div>
          <h3 className="font-serif-title text-lg font-bold text-ink">
            NTFS 80H Data Run（数据运行）解码器
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            规则：头字节高 4 位 = 偏移字节数，低 4 位 = 簇长度字节数；均按
            <strong className="font-semibold text-ink-secondary">小端序</strong>
            读取，且
            <strong className="font-semibold text-ink-secondary">偏移为有符号补码</strong>
            （累加于前一条 Run 的起始 LCN）。
          </p>
        </div>

        <form
          className="flex flex-col gap-2 sm:flex-row sm:items-end"
          onSubmit={(e) => {
            e.preventDefault();
            handleDecodeClick();
          }}
        >
          <LabField htmlFor="ntfs-run-input" label="Data Run 十六进制字节流" className="flex-1">
            <input
              id="ntfs-run-input"
              type="text"
              value={runInput}
              onChange={(e) => {
                setRunInput(e.target.value);
                setSubmittedInput(e.target.value);
              }}
              className={labInputClass}
              placeholder="例如：32 01 01 2D F1 07 31 01 E0 0E F8 00"
            />
          </LabField>
          <button
            type="submit"
            className="min-h-[38px] shrink-0 cursor-pointer rounded-[var(--p-radius-sm)] bg-[var(--subject-accent)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--subject-on-accent)] transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
          >
            解码 Run List
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {RUN_PRESETS.map((preset) => (
            <PresetButton
              key={preset.value}
              active={runInput.trim().toUpperCase() === preset.value.toUpperCase()}
              onClick={() => handlePresetClick(preset.value)}
              className="mono"
            >
              {preset.label}
            </PresetButton>
          ))}
        </div>

        <div className={`${labSubPanelClass} space-y-2 text-xs`}>
          {decoded.error ? (
            <StatusBanner tone="warn">{decoded.error}</StatusBanner>
          ) : (
            <>
              {decoded.runs.map((run) => (
                <div
                  key={run.index}
                  className="mono space-y-1 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3 tabular-nums"
                >
                  <div className="font-bold text-[var(--subject-accent)]">
                    Run #{run.index}（头字节 {run.headerHex}：偏移 {run.offBytes}B，长度{' '}
                    {run.lenBytes}B）
                  </div>
                  <div className="text-ink-secondary">
                    • 长度字节 [{run.lenHex.join(' ')}] →{' '}
                    <strong className="text-ink">{run.length.toString()} 个簇</strong>（VCN{' '}
                    {run.vcnStart.toString()} ~ {run.vcnEnd.toString()}）
                  </div>
                  <div className="text-ink-secondary">
                    • 偏移字节 [{run.offHex.length > 0 ? run.offHex.join(' ') : '无(稀疏)'}] →
                    有符号偏移{' '}
                    <strong className="text-ink">
                      {run.offset >= 0n ? `+${run.offset.toString()}` : run.offset.toString()}
                    </strong>{' '}
                    → 起始 LCN ={' '}
                    <strong className="text-ink">
                      {run.lcnStart === null ? '稀疏(0)' : run.lcnStart.toString()}
                    </strong>
                    （0x
                    {run.lcnStart !== null && run.lcnStart >= 0n
                      ? run.lcnStart.toString(16).toUpperCase()
                      : 'N/A'}
                    ）
                  </div>
                </div>
              ))}

              {decoded.warnings.map((warning) => (
                <StatusBanner key={warning} tone="warn">
                  {warning}
                </StatusBanner>
              ))}

              {decoded.runs.length > 0 ? (
                <div className="pt-1 font-semibold text-ink-secondary tabular-nums">
                  总计占用：{decoded.totalClusters.toString()} 个簇（若每簇 4KB，约{' '}
                  {(decoded.totalClusters * 4n).toLocaleString()} KB）
                </div>
              ) : (
                decoded.warnings.length === 0 && (
                  <div className="text-ink-muted">未检测到有效 Run 项。</div>
                )
              )}
            </>
          )}
        </div>
      </div>

      {/* 下半部：$Bitmap 扇区定位计算 */}
      <div className="space-y-3.5 border-t border-hairline pt-5">
        <h4 className="text-sm font-bold text-ink">NTFS $Bitmap 位图定位与簇容量速算</h4>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <LabField htmlFor="bm-start" label="$Bitmap 起始逻辑扇区">
            <input
              id="bm-start"
              type="number"
              min={0}
              step={1}
              value={bmStart}
              onChange={(e) => setBmStart(e.target.value)}
              className={labInputClass}
            />
          </LabField>
          <LabField htmlFor="bm-lcn" label="目标文件起始簇号 (LCN)">
            <input
              id="bm-lcn"
              type="number"
              min={0}
              step={1}
              value={bmLcn}
              onChange={(e) => setBmLcn(e.target.value)}
              className={labInputClass}
            />
          </LabField>
          <LabField htmlFor="bm-spc" label="每簇扇区数 (默认 8 = 4KB)">
            <input
              id="bm-spc"
              type="number"
              min={1}
              step={1}
              value={bmSpc}
              onChange={(e) => setBmSpc(e.target.value)}
              className={labInputClass}
            />
          </LabField>
        </div>

        <StatusBanner tone="info" className="mono space-y-1 tabular-nums">
          <div className="text-ink-secondary">
            簇大小 = {bitmapCalc.spc} × 512B ={' '}
            <strong className="text-ink">
              {bitmapCalc.clusterBytes.toLocaleString()} 字节 ({bitmapCalc.clusterKb} KB)
            </strong>
          </div>
          <div className="text-ink-secondary">
            $Bitmap 目标扇区 = {bitmapCalc.start} + INT({bitmapCalc.lcn} / 4096) ={' '}
            {bitmapCalc.start} + {bitmapCalc.secOffset} ={' '}
            <strong className="text-[var(--subject-accent)]">{bitmapCalc.targetSec}</strong>
          </div>
          <div className="text-ink-secondary">
            扇区内定位：第 <strong className="text-ink">{bitmapCalc.byteInSec}</strong> 字节（0x
            {bitmapCalc.byteInSec.toString(16).toUpperCase()}）的第{' '}
            <strong className="text-ink">{bitmapCalc.bitInByte}</strong> 位（从低位 0 计数）
          </div>
        </StatusBanner>
      </div>
    </div>
  );
}

export default NtfsLab;
