import { useState } from 'react';
import {
  LabField,
  labCardClass,
  labInputClass,
  labSubPanelClass,
  terminalBoxStyle,
} from './shared';

/** 将 0–65535 十进制整数格式化为两字节大端十六进制字符串（如 "04 B0"） */
function toHex2B(n: number): string {
  const clamped = Math.max(0, Math.min(65535, Math.round(Number.isFinite(n) ? n : 0)));
  const hex = clamped.toString(16).toUpperCase().padStart(4, '0');
  return `${hex.slice(0, 2)} ${hex.slice(2, 4)}`;
}

/** 解析用户输入的两字节大端十六进制文本 */
function parseHex2B(raw: string): { formatted: string; value: number; invalid: boolean } {
  const stripped = raw.replace(/[^0-9a-fA-F]/g, '');
  const hasInvalidChars = /[^0-9a-fA-F\s]/.test(raw);
  const clipped = stripped.slice(0, 4).padStart(4, '0');
  const value = parseInt(clipped, 16) || 0;
  return {
    formatted: `${clipped.slice(0, 2)} ${clipped.slice(2, 4)}`.toUpperCase(),
    value,
    invalid: hasInvalidChars || stripped.length > 4,
  };
}

/**
 * JPEG SOF0 (FF C0) 帧头宽高大端序解析与错位诊断
 * 顺序严格为：先高度（2B 大端）后宽度（2B 大端）。
 */
export function JpegLab() {
  const [hHex, setHHex] = useState('04 B0');
  const [wHex, setWHex] = useState('03 C0');
  const [hDec, setHDec] = useState('1200');
  const [wDec, setWDec] = useState('960');
  const [notice, setNotice] = useState<string | null>(null);

  const previewH = toHex2B(Number(hDec));
  const previewW = toHex2B(Number(wDec));
  const safeHVal = Math.max(0, Math.min(65535, Math.round(Number(hDec) || 0)));
  const safeWVal = Math.max(0, Math.min(65535, Math.round(Number(wDec) || 0)));

  const handleHeightHexChange = (raw: string) => {
    setHHex(raw.toUpperCase());
    const parsed = parseHex2B(raw);
    setHDec(String(parsed.value));
    setNotice(parsed.invalid ? '十六进制高度仅允许 0–9/A–F，最多 2 字节（4 位）。' : null);
  };

  const handleWidthHexChange = (raw: string) => {
    setWHex(raw.toUpperCase());
    const parsed = parseHex2B(raw);
    setWDec(String(parsed.value));
    setNotice(parsed.invalid ? '十六进制宽度仅允许 0–9/A–F，最多 2 字节（4 位）。' : null);
  };

  const handleHeightDecChange = (raw: string) => {
    setHDec(raw);
    const num = Number(raw);
    if (!Number.isFinite(num)) {
      setNotice('请输入 0–65535 范围内的合法十进制高度。');
      return;
    }
    const outOfRange = num < 0 || num > 65535;
    setHHex(toHex2B(num));
    setNotice(outOfRange ? '高度已自动钳制到 2 字节无符号范围 [0, 65535]。' : null);
  };

  const handleWidthDecChange = (raw: string) => {
    setWDec(raw);
    const num = Number(raw);
    if (!Number.isFinite(num)) {
      setNotice('请输入 0–65535 范围内的合法十进制宽度。');
      return;
    }
    const outOfRange = num < 0 || num > 65535;
    setWHex(toHex2B(num));
    setNotice(outOfRange ? '宽度已自动钳制到 2 字节无符号范围 [0, 65535]。' : null);
  };

  return (
    <div className={`${labCardClass} space-y-5`}>
      <div>
        <h3 className="font-serif-title text-lg font-bold text-ink">
          JPEG SOF0 (FF C0) 帧头宽高大端序解析与错位诊断
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
          SOF0 格式：
          <span className="mono font-semibold text-ink-secondary">
            FF C0 [长度 2B=00 11] [精度 1B=08] [高度 2B 大端] [宽度 2B 大端] [分量 1B=03] ...
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* 左侧双向换算与字节流终端预览 */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <LabField htmlFor="jpg-h-hex" label="高度 Hex (2字节大端)">
              <input
                id="jpg-h-hex"
                type="text"
                value={hHex}
                onChange={(e) => handleHeightHexChange(e.target.value)}
                onBlur={() => setHHex(parseHex2B(hHex).formatted)}
                className={`${labInputClass} uppercase`}
              />
            </LabField>
            <LabField htmlFor="jpg-w-hex" label="宽度 Hex (2字节大端)">
              <input
                id="jpg-w-hex"
                type="text"
                value={wHex}
                onChange={(e) => handleWidthHexChange(e.target.value)}
                onBlur={() => setWHex(parseHex2B(wHex).formatted)}
                className={`${labInputClass} uppercase`}
              />
            </LabField>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <LabField htmlFor="jpg-h-dec" label="或输入十进制高度 (px)">
              <input
                id="jpg-h-dec"
                type="number"
                min={0}
                max={65535}
                value={hDec}
                onChange={(e) => handleHeightDecChange(e.target.value)}
                onBlur={() => setHDec(String(safeHVal))}
                className={labInputClass}
              />
            </LabField>
            <LabField htmlFor="jpg-w-dec" label="或输入十进制宽度 (px)">
              <input
                id="jpg-w-dec"
                type="number"
                min={0}
                max={65535}
                value={wDec}
                onChange={(e) => handleWidthDecChange(e.target.value)}
                onBlur={() => setWDec(String(safeWVal))}
                className={labInputClass}
              />
            </LabField>
          </div>

          {notice && (
            <p className="text-[11px] font-medium text-amber" role="status">
              {notice}
            </p>
          )}

          {/* 高对比终端风格帧头字节流预览（使用 tokens.css 原始深色阶） */}
          <div
            className="mono overflow-x-auto rounded-[var(--p-radius-md)] border p-3.5 text-xs tabular-nums"
            style={terminalBoxStyle}
          >
            <div className="mb-1.5" style={{ color: 'var(--p-slate-400)' }}>
              // 实时生成 SOF0 帧头字节流（先高度后宽度）
            </div>
            <div className="whitespace-nowrap font-medium" style={{ color: 'var(--p-emerald-400)' }}>
              FF C0 00 11 08{' '}
              <span className="font-bold" style={{ color: 'var(--p-amber-400)' }}>
                {previewH}
              </span>{' '}
              <span className="font-bold" style={{ color: 'var(--p-blue-400)' }}>
                {previewW}
              </span>{' '}
              03 01 22 00 02 11 01 03 11 01
              <span className="ml-2" style={{ color: 'var(--p-slate-400)' }}>
                // {safeWVal} × {safeHVal} px
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-3 text-[11px]">
              <span style={{ color: 'var(--p-amber-400)' }}>■ HH 高度：{safeHVal} px</span>
              <span style={{ color: 'var(--p-blue-400)' }}>■ WW 宽度：{safeWVal} px</span>
            </div>
          </div>
        </div>

        {/* 右侧考场视觉诊断卡 */}
        <div className={`${labSubPanelClass} space-y-3 text-xs`}>
          <div className="text-sm font-bold text-ink">宽高字段损坏的图像视觉诊断（必考分析）</div>

          <div className="space-y-1.5 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3">
            <div className="font-semibold text-[var(--subject-accent)]">
              1. 图像向「左下角」倾斜
            </div>
            <p className="leading-relaxed text-ink-secondary">
              说明当前 SOF0 中设置的<strong className="text-ink">宽度比实际偏大</strong>
              （每行多读了下一行像素，导致下一行起点左移），应
              <strong className="text-ink">调小</strong>宽度字节。
            </p>
          </div>

          <div className="space-y-1.5 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3">
            <div className="font-semibold text-amber">2. 图像向「右下角」倾斜</div>
            <p className="leading-relaxed text-ink-secondary">
              说明当前 SOF0 中设置的<strong className="text-ink">宽度比实际偏小</strong>
              （如课件例题：宽度设为 <span className="mono font-semibold text-ink">04 B0</span>{' '}
              向右下斜，逐步调大至 <span className="mono font-semibold text-ink">05 00</span>{' '}
              恢复正常）。
            </p>
          </div>

          <div className="space-y-1.5 rounded-[var(--p-radius-md)] border border-hairline bg-card p-3">
            <div className="font-semibold text-warn">3. 高度字段偏小 / 偏大</div>
            <p className="leading-relaxed text-ink-secondary">
              高度偏小会导致图像下半部分被截断（未解码完即停止）；高度偏大则底部出现灰色/花屏填充。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JpegLab;
