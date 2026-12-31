import { useEffect, useMemo, useRef, useState } from 'react';
import { Binary, Check, Split } from 'lucide-react';
import {
  isHexVariantAnnotation,
  type HexAnnotation,
  type HexCardData,
  type HexSegment,
} from '@/types/subject';
import { cn } from '@/lib/cn';

/** 亮暗双模式协调的字段图例色块映射（无硬编码 hex） */
const LEGEND_COLOR_MAP: Record<string, string> = {
  slate:
    'bg-slate-100 border-slate-300 text-slate-900 dark:bg-slate-800/85 dark:border-slate-600 dark:text-slate-100',
  amber:
    'bg-amber-100/90 border-amber-300 text-amber-950 dark:bg-amber-950/75 dark:border-amber-700/80 dark:text-amber-200',
  orange:
    'bg-orange-100/90 border-orange-300 text-orange-950 dark:bg-orange-950/75 dark:border-orange-700/80 dark:text-orange-200',
  blue:
    'bg-blue-100/90 border-blue-300 text-blue-950 dark:bg-blue-950/75 dark:border-blue-700/80 dark:text-blue-200',
  sky:
    'bg-sky-100/90 border-sky-300 text-sky-950 dark:bg-sky-950/75 dark:border-sky-700/80 dark:text-sky-200',
  indigo:
    'bg-indigo-100/90 border-indigo-300 text-indigo-950 dark:bg-indigo-950/75 dark:border-indigo-700/80 dark:text-indigo-200',
  violet:
    'bg-violet-100/90 border-violet-300 text-violet-950 dark:bg-violet-950/75 dark:border-violet-700/80 dark:text-violet-200',
  emerald:
    'bg-emerald-100/90 border-emerald-300 text-emerald-950 dark:bg-emerald-950/75 dark:border-emerald-700/80 dark:text-emerald-200',
  teal:
    'bg-teal-100/90 border-teal-300 text-teal-950 dark:bg-teal-950/75 dark:border-teal-700/80 dark:text-teal-200',
  purple:
    'bg-purple-100/90 border-purple-300 text-purple-950 dark:bg-purple-950/75 dark:border-purple-700/80 dark:text-purple-200',
  rose:
    'bg-rose-100/90 border-rose-300 text-rose-950 dark:bg-rose-950/75 dark:border-rose-700/80 dark:text-rose-200',
  pink:
    'bg-pink-100/90 border-pink-300 text-pink-950 dark:bg-pink-950/75 dark:border-pink-700/80 dark:text-pink-200',
  green:
    'bg-green-100/90 border-green-300 text-green-950 dark:bg-green-950/75 dark:border-green-700/80 dark:text-green-200',
};

/** 十六进制终端网格中的单字节色调映射（暗色高对比护眼，无亮白刺眼底） */
const BYTE_COLOR_MAP: Record<string, string> = {
  slate:
    'bg-slate-200/90 text-slate-900 border-slate-400/80 dark:bg-slate-700/90 dark:text-slate-100 dark:border-slate-500',
  amber:
    'bg-amber-200/90 text-amber-950 border-amber-400/90 dark:bg-amber-900/85 dark:text-amber-100 dark:border-amber-500/80',
  orange:
    'bg-orange-200/90 text-orange-950 border-orange-400/90 dark:bg-orange-900/85 dark:text-orange-100 dark:border-orange-500/80',
  blue:
    'bg-blue-200/90 text-blue-950 border-blue-400/90 dark:bg-blue-900/85 dark:text-blue-100 dark:border-blue-500/80',
  sky:
    'bg-sky-200/90 text-sky-950 border-sky-400/90 dark:bg-sky-900/85 dark:text-sky-100 dark:border-sky-500/80',
  indigo:
    'bg-indigo-200/90 text-indigo-950 border-indigo-400/90 dark:bg-indigo-900/85 dark:text-indigo-100 dark:border-indigo-500/80',
  violet:
    'bg-violet-200/90 text-violet-950 border-violet-400/90 dark:bg-violet-900/85 dark:text-violet-100 dark:border-violet-500/80',
  emerald:
    'bg-emerald-200/90 text-emerald-950 border-emerald-400/90 dark:bg-emerald-900/85 dark:text-emerald-100 dark:border-emerald-500/80',
  teal:
    'bg-teal-200/90 text-teal-950 border-teal-400/90 dark:bg-teal-900/85 dark:text-teal-100 dark:border-teal-500/80',
  purple:
    'bg-purple-200/90 text-purple-950 border-purple-400/90 dark:bg-purple-900/85 dark:text-purple-100 dark:border-purple-500/80',
  rose:
    'bg-rose-200/90 text-rose-950 border-rose-400/90 dark:bg-rose-900/85 dark:text-rose-100 dark:border-rose-500/80',
  pink:
    'bg-pink-200/90 text-pink-950 border-pink-400/90 dark:bg-pink-900/85 dark:text-pink-100 dark:border-pink-500/80',
  green:
    'bg-green-200/90 text-green-950 border-green-400/90 dark:bg-green-900/85 dark:text-green-100 dark:border-green-500/80',
};

function getLegendClass(color: string): string {
  return LEGEND_COLOR_MAP[color] ?? LEGEND_COLOR_MAP.slate;
}

function getByteClass(color: string, active: boolean): string {
  const base = BYTE_COLOR_MAP[color] ?? BYTE_COLOR_MAP.slate;
  return active
    ? `${base} ring-2 ring-white dark:ring-sky-300 scale-[1.06] z-10`
    : base;
}

interface FlatHexByte {
  hex: string;
  isHeader: boolean;
  isFlagToggle: boolean;
  headerOrder: number;
  collapsedColor: string;
  expandedColor: string;
  collapsedKey: string;
  expandedKey: string;
  collapsedTip: string;
  expandedTip: string;
}

interface FieldDetailInfo {
  offset?: string;
  label: string;
  bytes: string;
  desc: string;
  color: string;
  isFlag?: boolean;
}

interface WinHexInspectorProps {
  kpId: string;
  annotation: HexAnnotation;
  /** 可选受控变体键（供 kp29 图示点击联动切换） */
  variantKey?: string;
  onVariantChange?: (nextVariantKey: string) => void;
}

/**
 * WinHex 逐字节偏移检视器（100% 复刻基线 code_artifact.html 第 6602–6986 行）
 * 支持：严格 16 字节/行偏移网格、悬停/点击联动高亮与详情卡、头部子字段折叠抽屉、
 * 多变体实例切换及 0x08 常驻标志位字节实时编辑（00 ↔ 01）。
 */
export function WinHexInspector({
  kpId,
  annotation,
  variantKey,
  onVariantChange,
}: WinHexInspectorProps) {
  const hasVariants = isHexVariantAnnotation(annotation);
  const variantKeys = hasVariants ? Object.keys(annotation.variants) : [];
  const defaultVariantKey = hasVariants
    ? annotation.defaultVariant || variantKeys[0] || ''
    : '';

  const [internalVariant, setInternalVariant] = useState(defaultVariantKey);
  const [headerExpanded, setHeaderExpanded] = useState(false);
  const [selectedKey, setSelectedKey] = useState('');
  const [hoveredKey, setHoveredKey] = useState('');
  const [swapTick, setSwapTick] = useState(0);
  const [statusMsg, setStatusMsg] = useState<{
    text: string;
    tone: 'ok' | 'warn';
  } | null>(null);
  const statusTimerRef = useRef<number | null>(null);

  const activeVariantKey = hasVariants
    ? variantKey && annotation.variants[variantKey]
      ? variantKey
      : annotation.variants[internalVariant]
        ? internalVariant
        : defaultVariantKey
    : '';

  const activeCard: HexCardData | null = hasVariants
    ? annotation.variants[activeVariantKey] ?? null
    : annotation;

  const [flagDraft, setFlagDraft] = useState(activeCard?.flagByte ?? '00');

  // 切换考点时重置内部展开与选中态
  useEffect(() => {
    setInternalVariant(defaultVariantKey);
    setHeaderExpanded(false);
    setSelectedKey('');
    setHoveredKey('');
    setStatusMsg(null);
  }, [kpId, defaultVariantKey]);

  // 外部受控 variantKey 改变时同步复位抽屉并触发淡入过渡
  const prevVariantRef = useRef(activeVariantKey);
  useEffect(() => {
    if (prevVariantRef.current !== activeVariantKey) {
      prevVariantRef.current = activeVariantKey;
      setHeaderExpanded(false);
      setSelectedKey('');
      setHoveredKey('');
      setSwapTick((n) => n + 1);
    }
  }, [activeVariantKey]);

  // 同步 0x08 输入框显示值
  useEffect(() => {
    setFlagDraft(activeCard?.flagByte ?? '00');
  }, [activeCard?.flagByte, activeVariantKey]);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current !== null) {
        window.clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

  const flashStatus = (text: string, tone: 'ok' | 'warn' = 'ok') => {
    setStatusMsg({ text, tone });
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setStatusMsg(null);
    }, 2800);
  };

  const switchVariant = (nextKey: string, fromFlag = false) => {
    if (!hasVariants || !annotation.variants[nextKey]) return;
    if (nextKey === activeVariantKey) {
      setFlagDraft(annotation.variants[nextKey].flagByte ?? '00');
      return;
    }
    setInternalVariant(nextKey);
    onVariantChange?.(nextKey);
    setHeaderExpanded(false);
    setSelectedKey('');
    setHoveredKey('');
    setSwapTick((n) => n + 1);

    if (fromFlag || annotation.showFlagInput) {
      const nextByte = annotation.variants[nextKey].flagByte ?? (nextKey === 'resident' ? '00' : '01');
      flashStatus(
        nextByte === '00'
          ? '已将偏移 0x08 修改为 00（常驻 24B 属性头）'
          : '已将偏移 0x08 修改为 01（非常驻 64B 属性头 + Data Run）',
        'ok',
      );
    } else {
      flashStatus(
        `已切换至：${annotation.variants[nextKey].shortLabel ?? nextKey}`,
        'ok',
      );
    }
  };

  const toggleFlagVariant = () => {
    if (!hasVariants || variantKeys.length < 2) return;
    const idx = variantKeys.indexOf(activeVariantKey);
    const nextKey = variantKeys[(idx + 1) % variantKeys.length];
    switchVariant(nextKey, true);
  };

  const handleFlagInput = (rawVal: string) => {
    const cleaned = rawVal.replace(/[^0-9a-fA-F]/g, '').toUpperCase().slice(0, 2);
    setFlagDraft(cleaned);
    if (!hasVariants) return;
    if (cleaned === '00') {
      if (annotation.variants.resident) switchVariant('resident', true);
    } else if (cleaned === '01') {
      if (annotation.variants.nonresident) switchVariant('nonresident', true);
    }
  };

  const commitFlagInput = (rawVal: string) => {
    if (!hasVariants) return;
    const val = rawVal.trim().toUpperCase();
    if (val === '0' || val === '00') {
      setFlagDraft('00');
      if (annotation.variants.resident) switchVariant('resident', true);
    } else if (val === '1' || val === '01') {
      setFlagDraft('01');
      if (annotation.variants.nonresident) switchVariant('nonresident', true);
    } else {
      setFlagDraft(activeCard?.flagByte ?? '00');
      flashStatus('偏移 0x08 仅支持输入 00（常驻）或 01（非常驻）', 'warn');
    }
  };

  const headerSegIdx = useMemo(() => {
    if (!activeCard) return -1;
    return activeCard.segments.findIndex(
      (s) => Array.isArray(s.subSegments) && s.subSegments.length > 0,
    );
  }, [activeCard]);

  const headerSeg: HexSegment | null =
    activeCard && headerSegIdx >= 0 ? activeCard.segments[headerSegIdx] : null;

  const { rows, detailMap } = useMemo(() => {
    const outBytes: FlatHexByte[] = [];
    const map = new Map<string, FieldDetailInfo>();
    if (!activeCard) {
      return { rows: [] as { offset: string; cells: FlatHexByte[] }[], detailMap: map };
    }

    let headerOrder = 0;
    activeCard.segments.forEach((seg, sIdx) => {
      const segKey = `seg-${sIdx}`;
      map.set(segKey, {
        label: seg.label,
        bytes: seg.bytes,
        desc: seg.desc,
        color: seg.color,
      });

      if (seg.subSegments && seg.subSegments.length > 0) {
        seg.subSegments.forEach((sub, subIdx) => {
          const subKey = `sub-${sIdx}-${subIdx}`;
          const isFlag = Boolean(sub.isFlagToggle && hasVariants);
          map.set(subKey, {
            offset: sub.offset,
            label: sub.label,
            bytes: sub.bytes,
            desc: sub.desc,
            color: sub.color,
            isFlag,
          });
          sub.bytes
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .forEach((b) => {
              outBytes.push({
                hex: b,
                isHeader: true,
                isFlagToggle: isFlag,
                headerOrder: headerOrder++,
                collapsedColor: isFlag ? 'amber' : seg.color,
                expandedColor: sub.color,
                collapsedKey: segKey,
                expandedKey: subKey,
                collapsedTip: isFlag
                  ? `[${sub.offset}] ${sub.label} = ${b}（点击直接修改常驻标志位 00 ↔ 01）`
                  : `${seg.label}：${seg.desc}（点击展开头部内部划分）`,
                expandedTip: isFlag
                  ? `[${sub.offset}] ${sub.label} = ${b}（点击直接修改常驻标志位 00 ↔ 01）`
                  : `[${sub.offset}] ${sub.label}：${sub.desc}（点击收起）`,
              });
            });
        });
      } else {
        seg.bytes
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .forEach((b) => {
            outBytes.push({
              hex: b,
              isHeader: false,
              isFlagToggle: false,
              headerOrder: 0,
              collapsedColor: seg.color,
              expandedColor: seg.color,
              collapsedKey: segKey,
              expandedKey: segKey,
              collapsedTip: `${seg.label}：${seg.desc}`,
              expandedTip: `${seg.label}：${seg.desc}`,
            });
          });
      }
    });

    const chunked: { offset: string; cells: FlatHexByte[] }[] = [];
    for (let i = 0; i < outBytes.length; i += 16) {
      chunked.push({
        offset: i.toString(16).toUpperCase().padStart(8, '0'),
        cells: outBytes.slice(i, i + 16),
      });
    }
    return { rows: chunked, detailMap: map };
  }, [activeCard, hasVariants]);

  if (!activeCard) return null;

  const activeHighlightKey = hoveredKey || selectedKey;
  const activeDetail = activeHighlightKey
    ? detailMap.get(activeHighlightKey) ?? null
    : null;
  const toggleNoun = activeCard.headerToggleName || '头部内部划分';

  const renderByteButton = (cell: FlatHexByte, idxInRow: number) => {
    const curColor =
      cell.isHeader && headerExpanded ? cell.expandedColor : cell.collapsedColor;
    const curKey =
      cell.isHeader && headerExpanded ? cell.expandedKey : cell.collapsedKey;
    const curTip =
      cell.isHeader && headerExpanded ? cell.expandedTip : cell.collapsedTip;
    const isHighlighted = activeHighlightKey === curKey;
    const delayMs = cell.isHeader ? Math.min(cell.headerOrder * 6, 180) : 0;

    return (
      <button
        key={`${idxInRow}-${cell.hex}-${cell.headerOrder}`}
        type="button"
        title={curTip}
        aria-label={curTip}
        aria-pressed={selectedKey === curKey}
        style={{ transitionDelay: `${delayMs}ms` }}
        onMouseEnter={() => setHoveredKey(curKey)}
        onMouseLeave={() => setHoveredKey('')}
        onFocus={() => setHoveredKey(curKey)}
        onBlur={() => setHoveredKey('')}
        onClick={() => {
          if (cell.isFlagToggle) {
            toggleFlagVariant();
            return;
          }
          if (cell.isHeader) {
            const nextExpanded = !headerExpanded;
            setHeaderExpanded(nextExpanded);
            if (!nextExpanded && curKey.startsWith('sub-')) {
              setSelectedKey((sel) => (sel.startsWith('sub-') ? '' : sel));
            } else {
              setSelectedKey((prev) => (prev === curKey ? '' : curKey));
            }
            return;
          }
          setSelectedKey((prev) => (prev === curKey ? '' : curKey));
        }}
        className={cn(
          'hex-byte-btn flex h-[24px] w-[26px] cursor-pointer items-center justify-center rounded-[3px] border text-[11.5px] font-semibold',
          getByteClass(curColor, isHighlighted),
          cell.isFlagToggle && 'hex-flag-editable',
        )}
      >
        {cell.hex}
      </button>
    );
  };

  return (
    <div
      className={cn(
        'space-y-4 rounded-lg border border-hairline bg-card p-4 shadow-[var(--shadow-xs)] sm:p-5',
      )}
    >
      {/* 头部标题与子字段展开按钮 */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <Binary className="h-4 w-4 shrink-0 text-warn" aria-hidden="true" />
            <span>{activeCard.title}</span>
          </div>
          {activeCard.subtitle ? (
            <p className="mt-1 text-xs text-ink-secondary">
              {activeCard.subtitle}（每行严格 16 字节，悬停或点击字节联动高亮）
            </p>
          ) : (
            <p className="mt-1 text-xs text-ink-secondary">
              每行严格 16 字节，悬停或点击字节可联动高亮字段说明
            </p>
          )}
        </div>

        {headerSeg ? (
          <button
            type="button"
            onClick={() => setHeaderExpanded((prev) => !prev)}
            aria-expanded={headerExpanded}
            className={cn(
              'inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors',
              headerExpanded
                ? 'border-subject bg-subject text-[var(--subject-on-accent)]'
                : 'border-subject/35 bg-subject-soft text-subject hover:border-subject',
            )}
          >
            <span>
              {headerExpanded ? `收起${toggleNoun} ▴` : `点击展开${toggleNoun} ▾`}
            </span>
          </button>
        ) : null}
      </div>

      {/* 多变体切换栏与 0x08 常驻标志位实时编辑框 */}
      {hasVariants ? (
        <div className="space-y-2 rounded-md border border-hairline bg-subtle px-3.5 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {annotation.showFlagInput ? (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-ink">
                  <span
                    className="h-2 w-2 rounded-full bg-amber"
                    aria-hidden="true"
                  />
                  修改 {annotation.flagLabel || '常驻标志位'}：
                </span>
                <label className="mono inline-flex items-center gap-1 rounded border border-subject/40 bg-card px-2 py-0.5 text-xs">
                  <span className="select-none text-ink-muted">0x</span>
                  <input
                    type="text"
                    maxLength={2}
                    value={flagDraft}
                    onChange={(e) => handleFlagInput(e.target.value)}
                    onBlur={(e) => commitFlagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        commitFlagInput((e.target as HTMLInputElement).value);
                      }
                    }}
                    aria-label={`修改偏移${annotation.flagOffset || '0x08'}常驻标志位（输入00或01）`}
                    className="w-[26px] bg-transparent text-center font-bold uppercase text-warn focus:outline-none"
                  />
                </label>
                <span className="text-[11px] text-ink-muted">
                  输入 <code className="lecture-code-pill">00</code>/
                  <code className="lecture-code-pill">01</code> 或点击下方琥珀框高亮字节
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs font-bold text-ink">
                <span
                  className="h-2 w-2 rounded-full bg-subject"
                  aria-hidden="true"
                />
                <span>{annotation.switcherLabel || '切换实例'}：</span>
              </div>
            )}

            <div className="flex flex-wrap gap-0.5 rounded-md border border-hairline bg-card p-0.5">
              {variantKeys.map((vKey) => {
                const vObj = annotation.variants[vKey];
                const isActive = vKey === activeVariantKey;
                return (
                  <button
                    key={vKey}
                    type="button"
                    onClick={() => switchVariant(vKey)}
                    aria-pressed={isActive}
                    className={cn(
                      'cursor-pointer rounded px-2.5 py-1 text-[11.5px] font-semibold transition-colors',
                      isActive
                        ? 'bg-subject text-[var(--subject-on-accent)] shadow-[var(--shadow-xs)]'
                        : 'text-ink-secondary hover:bg-subtle hover:text-ink',
                    )}
                  >
                    {vObj.shortLabel ?? vKey}
                  </button>
                );
              })}
            </div>
          </div>

          {statusMsg ? (
            <div
              role="status"
              aria-live="polite"
              className={cn(
                'inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11.5px] font-medium',
                statusMsg.tone === 'ok'
                  ? 'bg-ok-soft text-ok'
                  : 'bg-amber-soft text-amber',
              )}
            >
              {statusMsg.tone === 'ok' ? (
                <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
              ) : null}
              <span>{statusMsg.text}</span>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* 变体切换时仅重挂载内容区以重播过渡动画，头部与变体按钮保持挂载以保留键盘焦点 */}
      <div
        key={`hex-body-${swapTick}`}
        className={cn('space-y-4', swapTick > 0 && 'hex-variant-swap')}
      >
      {/* 严格 16 字节/行深色 WinHex 终端网格 */}
      <div className="mono overflow-x-auto rounded-md border border-slate-700/80 bg-slate-900 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950 sm:p-4">
        <div className="inline-block min-w-max space-y-1.5">
          <div className="mb-1 flex select-none items-center border-b border-slate-700 pb-1.5 text-[11px] text-slate-400">
            <span className="w-[82px] shrink-0 font-semibold">Offset</span>
            <div className="flex items-center gap-1">
              {['00', '01', '02', '03', '04', '05', '06', '07'].map((col) => (
                <span key={col} className="w-[26px] text-center">
                  {col}
                </span>
              ))}
            </div>
            <span className="w-3.5 shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {['08', '09', '0A', '0B', '0C', '0D', '0E', '0F'].map((col) => (
                <span key={col} className="w-[26px] text-center">
                  {col}
                </span>
              ))}
            </div>
          </div>

          {rows.map((row) => (
            <div key={row.offset} className="flex items-center">
              <span className="w-[82px] shrink-0 select-none text-slate-400">
                {row.offset}
              </span>
              <div className="flex items-center gap-1">
                {row.cells.slice(0, 8).map((cell, i) => renderByteButton(cell, i))}
              </div>
              <span className="w-3.5 shrink-0" aria-hidden="true" />
              <div className="flex items-center gap-1">
                {row.cells
                  .slice(8, 16)
                  .map((cell, i) => renderByteButton(cell, i + 8))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 悬停/选中字段联动详情说明卡 */}
      <div
        className={cn(
          'rounded-md border px-3.5 py-2.5 text-xs transition-colors',
          activeDetail
            ? cn(getLegendClass(activeDetail.color), 'ring-1 ring-subject/30')
            : 'border-dashed border-strong bg-subtle/60 text-ink-muted',
        )}
      >
        {activeDetail ? (
          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold">
                {activeDetail.offset ? (
                  <span className="mono mr-1.5 opacity-80">
                    [{activeDetail.offset}]
                  </span>
                ) : null}
                {activeDetail.label}
              </span>
              <span className="mono max-w-[260px] truncate text-[11px] font-semibold opacity-85">
                {activeDetail.bytes}
              </span>
            </div>
            <p className="leading-relaxed opacity-95">{activeDetail.desc}</p>
          </div>
        ) : (
          <span>悬停或点击任意字节块/图例卡片，此处将实时显示对应偏移范围与字段解析。</span>
        )}
      </div>

      {/* 头部子字段可折叠抽屉（grid-template-rows: 0fr -> 1fr） */}
      {headerSeg && headerSeg.subSegments ? (
        <div
          className={cn('hex-sub-drawer', headerExpanded && 'is-open')}
          inert={!headerExpanded}
          aria-hidden={!headerExpanded}
        >
          <div>
            <div className="space-y-3 rounded-md border border-subject/35 bg-subtle p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-subject sm:text-sm">
                  <Split className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {headerSeg.label} 内部逐字节划分（共{' '}
                    {headerSeg.subSegments.length} 个字段）
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setHeaderExpanded(false)}
                  className="cursor-pointer text-xs font-medium text-ink-secondary transition-colors hover:text-subject"
                >
                  收起
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {headerSeg.subSegments.map((sub, subIdx) => {
                  const subKey = `sub-${headerSegIdx}-${subIdx}`;
                  const isFlagSub = Boolean(sub.isFlagToggle && hasVariants);
                  const isSel = activeHighlightKey === subKey;
                  return (
                    <button
                      key={subKey}
                      type="button"
                      onMouseEnter={() => setHoveredKey(subKey)}
                      onMouseLeave={() => setHoveredKey('')}
                      onClick={() => {
                        if (isFlagSub) {
                          toggleFlagVariant();
                        } else {
                          setSelectedKey((prev) => (prev === subKey ? '' : subKey));
                        }
                      }}
                      className={cn(
                        'cursor-pointer rounded border px-3 py-2 text-left text-xs transition-colors',
                        getLegendClass(sub.color),
                        isSel && 'ring-2 ring-subject',
                        isFlagSub && 'ring-1 ring-amber hover:ring-2 hover:ring-warn',
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold">
                          <span className="mono mr-1 opacity-75">{sub.offset}</span>
                          {sub.label}
                        </span>
                        <span className="mono flex shrink-0 items-center gap-1 text-[11px] font-semibold">
                          <span>{sub.bytes}</span>
                          {isFlagSub ? (
                            <span className="rounded border border-warn/30 bg-card/90 px-1 py-0.5 text-[10px] text-warn">
                              点此切换
                            </span>
                          ) : null}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11.5px] leading-snug opacity-90">
                        {sub.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* 字段图例卡片网格 */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {activeCard.segments.map((seg, sIdx) => {
          const segKey = `seg-${sIdx}`;
          const hasSub = Boolean(seg.subSegments && seg.subSegments.length > 0);
          const isSel = activeHighlightKey === segKey;
          return (
            <button
              key={segKey}
              type="button"
              onMouseEnter={() => setHoveredKey(segKey)}
              onMouseLeave={() => setHoveredKey('')}
              onClick={() => {
                if (hasSub) {
                  setHeaderExpanded((prev) => !prev);
                } else {
                  setSelectedKey((prev) => (prev === segKey ? '' : segKey));
                }
              }}
              className={cn(
                'cursor-pointer rounded-md border px-3 py-2.5 text-left text-xs transition-colors',
                getLegendClass(seg.color),
                isSel && 'ring-2 ring-subject',
                hasSub && 'hover:ring-2 hover:ring-subject/50',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-bold">
                  <span>{seg.label}</span>
                  {hasSub ? (
                    <span className="rounded border border-subject/30 bg-card/85 px-1.5 py-0.5 text-[10px] font-semibold text-subject">
                      {headerExpanded ? '已展开 ▾' : '点击看划分 ▸'}
                    </span>
                  ) : null}
                </span>
                <span className="mono max-w-[150px] truncate text-[11px] opacity-80">
                  {seg.bytes}
                </span>
              </div>
              <div className="mt-0.5 text-[11.5px] leading-snug opacity-90">
                {seg.desc}
              </div>
            </button>
          );
        })}
      </div>
      </div>
    </div>
  );
}
