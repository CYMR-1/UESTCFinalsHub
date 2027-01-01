import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Eye, EyeOff } from 'lucide-react';
import type { ExamQaItem } from '@/types/subject';
import { DURATION_FAST, EASE_ENTER } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { RichText } from './RichText';

interface PairedExamQaListProps {
  /** 试卷/考点 ID，切换时自动重置为全部收起自测态 */
  paperId: string;
  items: readonly ExamQaItem[];
  /** 可选的整套试卷复盘说明（置于题单底部） */
  reviewNote?: string;
}

/**
 * 历年真题「一题一解析」成对问答列表
 * - 默认收起全部解析便于考前闭卷自测；
 * - 点击单题即可在题干正下方就地展开对应参考解析与采分点，避免题解割裂；
 * - 顶部提供一键「展开全部解析 / 收起全部解析」总开关。
 */
export function PairedExamQaList({
  paperId,
  items,
  reviewNote,
}: PairedExamQaListProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [expandedIndices, setExpandedIndices] = useState<Set<number>>(
    () => new Set(),
  );

  // 切换试卷时重置为默认收起状态，保障自测体验
  useEffect(() => {
    setExpandedIndices(new Set());
  }, [paperId]);

  const toggleItem = useCallback((idx: number) => {
    setExpandedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  }, []);

  const allExpanded =
    items.length > 0 && expandedIndices.size === items.length;

  const toggleAll = useCallback(() => {
    if (allExpanded) {
      setExpandedIndices(new Set());
    } else {
      setExpandedIndices(new Set(items.map((_, i) => i)));
    }
  }, [allExpanded, items]);

  return (
    <div className="space-y-3" data-paired-exam-list={paperId}>
      {/* 顶部控制条：题量提示 + 一键展开/收起全部解析 */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
        <span className="text-xs font-medium text-ink-muted">
          共 <span className="mono font-semibold text-ink tabular-nums">{items.length}</span> 道真题 · 点击单题核对解析
        </span>
        <button
          type="button"
          onClick={toggleAll}
          aria-pressed={allExpanded}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-card px-2.5 py-1 text-xs font-semibold text-ink-secondary transition-colors hover:border-subject hover:text-subject"
        >
          {allExpanded ? (
            <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{allExpanded ? '收起全部解析' : '展开全部解析'}</span>
        </button>
      </div>

      {/* 逐题成对框：每道题干与其对应解析严格共处同一容器 */}
      <div className="space-y-2.5">
        {items.map((item, idx) => {
          const isOpen = expandedIndices.has(idx);
          const panelId = `exam-qa-panel-${paperId}-${idx}`;
          const isMaterial = item.label.includes('材料');

          return (
            <div
              key={`${paperId}-qa-${idx}`}
              data-exam-qa-item={idx}
              className="overflow-hidden rounded-lg border border-hairline bg-card transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(idx)}
                className="flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-subtle/60"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        'mono shrink-0 rounded px-2 py-0.5 text-[11px] font-bold',
                        isMaterial
                          ? 'bg-warn-soft text-warn'
                          : 'bg-subject-soft text-subject',
                      )}
                    >
                      {item.label}
                    </span>
                    {item.source ? (
                      <span className="text-[11.5px] font-medium text-ink-muted">
                        {item.source}
                      </span>
                    ) : null}
                  </div>
                  <div className="text-[14px] font-semibold leading-[1.65] text-ink sm:text-[14.5px]">
                    <RichText
                      content={item.stem}
                      mode="inline"
                      className="learn-inherit-math"
                    />
                  </div>
                </div>

                <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-1 text-[11.5px] font-semibold text-subject">
                  <span className="hidden sm:inline">
                    {isOpen ? '收起解析' : '查看解析'}
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform duration-150',
                      isOpen && 'rotate-180',
                    )}
                    aria-hidden="true"
                  />
                </span>
              </button>

              {isOpen ? (
                <motion.div
                  id={panelId}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.08 }
                      : { duration: DURATION_FAST, ease: EASE_ENTER }
                  }
                  className="space-y-2 border-t border-hairline bg-subtle/45 px-4 py-3.5 text-[13.5px] leading-[1.8] text-ink-secondary"
                >
                  <div className="text-[11.5px] font-bold tracking-wide text-subject">
                    参考解析与采分点
                  </div>
                  <RichText content={item.answer} mode="block" />
                </motion.div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* 整卷复盘说明置于题单底部 */}
      {reviewNote ? (
        <div className="rounded-lg bg-subtle/60 px-3.5 py-2.5 text-xs leading-relaxed text-ink-muted">
          <RichText content={reviewNote} mode="inline" />
        </div>
      ) : null}
    </div>
  );
}
