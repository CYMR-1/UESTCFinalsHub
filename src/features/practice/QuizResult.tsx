import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  Home,
  MinusCircle,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import type { ModuleItem, PracticeQuestion } from '@/types/subject';
import { cn } from '@/lib/cn';
import {
  escapeHtml,
  formatRichText,
  highlightInlineTokens,
  renderTexToHtml,
} from '@/lib/math';
import { EASE_ENTER, SPRING_GENTLE } from '@/lib/motion';

interface QuizResultProps {
  title: string;
  total: number;
  correct: number;
  items: PracticeQuestion[];
  answers: Record<string, number>;
  submitted: Record<string, boolean>;
  modules: ModuleItem[];
  wrongItems: PracticeQuestion[];
  onRetryWrong: () => void;
  onRestart: () => void;
  onBackToLauncher: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

/** 行内富文本渲染：纯单公式保持行内显示，避免放大成独立块级公式框 */
function renderInlineRichText(raw: string): string {
  if (!raw) return '';
  const safe = escapeHtml(raw);
  const trimmed = safe.trim();
  if (
    /^\$\$[\s\S]+?\$\$$/.test(trimmed) &&
    (trimmed.match(/\$\$/g)?.length ?? 0) === 2
  ) {
    return renderTexToHtml(trimmed.slice(2, -2), false);
  }
  return highlightInlineTokens(safe);
}

/** 格式化选项文本（单选题附字母徽标，判断题显示文字） */
function formatOptionLabel(q: PracticeQuestion, optionIndex: number): string {
  const optText = q.options[optionIndex] ?? '';
  if (q.type === 'tf') return optText;
  const letter = OPTION_LETTERS[optionIndex] ?? String(optionIndex + 1);
  return `${letter}. ${optText}`;
}

/**
 * 练习成绩结算页：正确率仪表条、统计卡片，以及默认展开的「一题一解析」即时复盘区
 */
export function QuizResult({
  title,
  total,
  correct,
  items,
  answers,
  submitted,
  modules,
  wrongItems,
  onRetryWrong,
  onRestart,
  onBackToLauncher,
}: QuizResultProps) {
  const prefersReducedMotion = useReducedMotion();
  const wrongCount = wrongItems.length;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  // 有错题/未答时默认聚焦错题复盘，全对时默认展示全部题目
  const [reviewFilter, setReviewFilter] = useState<'wrong' | 'all'>(() =>
    wrongCount > 0 ? 'wrong' : 'all',
  );

  useEffect(() => {
    setReviewFilter(wrongCount > 0 ? 'wrong' : 'all');
  }, [wrongCount, title, items]);

  const moduleMap = useMemo(() => {
    const map = new Map<string, ModuleItem>();
    for (const m of modules) {
      map.set(m.id, m);
    }
    return map;
  }, [modules]);

  const reviewEntries = useMemo(() => {
    return items
      .map((q, origIdx) => {
        const isAnswered = Boolean(submitted[q.id]);
        const chosenIdx = answers[q.id];
        const isCorrect = isAnswered && chosenIdx === q.answer;
        return { q, origIdx, isAnswered, chosenIdx, isCorrect };
      })
      .filter((entry) => reviewFilter === 'all' || !entry.isCorrect);
  }, [items, answers, submitted, reviewFilter]);

  // 根据正确率选择语义反馈色
  const gaugeColor =
    accuracy >= 80 ? 'bg-ok' : accuracy >= 60 ? 'bg-subject' : 'bg-warn';
  const accuracyTextColor =
    accuracy >= 80 ? 'text-ok' : accuracy >= 60 ? 'text-subject' : 'text-warn';
  const summaryLabel =
    accuracy >= 90
      ? '发挥出色，核心考点已牢固掌握'
      : accuracy >= 75
        ? '整体扎实，建议针对错题做一次查漏补缺'
        : accuracy >= 60
          ? '达到基础线，优先重练本次错题巩固薄弱点'
          : '建议先回到知识讲解复盘核心概念与公式';

  return (
    <div className="space-y-6">
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.14 }
            : { duration: 0.24, ease: EASE_ENTER }
        }
        className="space-y-6 rounded-2xl border border-hairline bg-card p-6 text-center shadow-[var(--shadow-xs)] sm:p-8"
      >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-subject-soft text-subject">
        <Award className="h-8 w-8" aria-hidden="true" />
      </div>

      <div>
        <h3 className="text-xl font-bold text-ink">本次练习完成</h3>
        <p className="mt-1 text-sm text-ink-muted">
          {title} · 共 <span className="tabular-nums font-medium text-ink-secondary">{total}</span> 题
        </p>
        <p className="mt-1.5 text-xs text-ink-secondary">{summaryLabel}</p>
      </div>

      {/* 正确率仪表条（scaleX 弹簧动画） */}
      <div className="mx-auto max-w-md space-y-2 text-left">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-medium text-ink-muted">综合正确率</span>
          <span className={cn('tabular-nums text-sm font-bold', accuracyTextColor)}>
            {accuracy}%
          </span>
        </div>
        <div
          className="h-2.5 w-full overflow-hidden rounded-full bg-subtle"
          role="progressbar"
          aria-label="本次练习正确率"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={accuracy}
        >
          <motion.div
            className={cn('h-full w-full rounded-full', gaugeColor)}
            style={{ transformOrigin: 'left center' }}
            initial={{ scaleX: prefersReducedMotion ? accuracy / 100 : 0 }}
            animate={{ scaleX: accuracy / 100 }}
            transition={prefersReducedMotion ? { duration: 0.1 } : SPRING_GENTLE}
          />
        </div>
      </div>

      {/* 三项统计卡片 */}
      <div className="mx-auto grid max-w-md grid-cols-3 gap-3">
        <div className="rounded-xl border border-hairline bg-subtle p-3.5">
          <div className={cn('tabular-nums text-2xl font-bold', accuracyTextColor)}>
            {accuracy}%
          </div>
          <div className="mt-0.5 text-xs text-ink-muted">正确率</div>
        </div>
        <div className="rounded-xl border border-ok/25 bg-ok-soft p-3.5">
          <div className="tabular-nums text-2xl font-bold text-ok">{correct}</div>
          <div className="mt-0.5 text-xs text-ok">答对题数</div>
        </div>
        <div className="rounded-xl border border-warn/25 bg-warn-soft p-3.5">
          <div className="tabular-nums text-2xl font-bold text-warn">{wrongCount}</div>
          <div className="mt-0.5 text-xs text-warn">错题 / 未答</div>
        </div>
      </div>

      {/* 快捷操作按钮组 */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {wrongCount > 0 && (
          <button
            type="button"
            onClick={onRetryWrong}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-warn px-4 py-2 text-sm font-semibold text-[var(--surface-card)] shadow-[var(--shadow-xs)] transition-opacity hover:opacity-90"
          >
            <Target className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">再刷本次错题（{wrongCount}）</span>
          </button>
        )}
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-subject px-4 py-2 text-sm font-semibold text-[var(--subject-on-accent)] shadow-[var(--shadow-xs)] transition-opacity hover:opacity-90"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>重新挑战</span>
        </button>
        <button
          type="button"
          onClick={onBackToLauncher}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-hairline bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>返回练习大厅</span>
        </button>
      </div>
      </motion.div>

      {/* 本次答题「一题一解析」即时复盘区（默认直接展开完整解析） */}
      {items.length > 0 ? (
        <section
          aria-label="本次答题一题一解析复盘"
          className="space-y-4 rounded-2xl border border-hairline bg-card p-5 shadow-[var(--shadow-xs)] sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
            <div className="space-y-0.5">
              <h4 className="text-base font-bold text-ink">
                本次答题一题一解析复盘
              </h4>
              <p className="text-xs text-ink-muted">
                每道题干、作答对照与考点解析紧贴同卡展示
              </p>
            </div>

            <div
              role="group"
              aria-label="复盘题目筛选"
              className="flex items-center gap-1.5"
            >
              <button
                type="button"
                aria-pressed={reviewFilter === 'wrong'}
                onClick={() => setReviewFilter('wrong')}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors',
                  reviewFilter === 'wrong'
                    ? 'bg-warn text-[var(--surface-card)]'
                    : 'bg-subtle text-ink-secondary hover:text-ink',
                )}
              >
                <span>错题与未答 ({wrongCount})</span>
              </button>
              <button
                type="button"
                aria-pressed={reviewFilter === 'all'}
                onClick={() => setReviewFilter('all')}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors',
                  reviewFilter === 'all'
                    ? 'bg-ink text-canvas'
                    : 'bg-subtle text-ink-secondary hover:text-ink',
                )}
              >
                <span>全部题目 ({total})</span>
              </button>
            </div>
          </div>

          {reviewEntries.length === 0 ? (
            <div className="rounded-xl border border-dashed border-hairline bg-subtle/50 px-4 py-8 text-center text-sm text-ink-secondary">
              本次全部答对！可切换至「全部题目」回顾完整解析。
            </div>
          ) : (
            <div className="space-y-3.5">
              {reviewEntries.map(({ q, origIdx, isAnswered, chosenIdx, isCorrect }) => {
                const modInfo = moduleMap.get(q.module);
                const stemHtml = renderInlineRichText(q.stem);
                const correctLabelHtml = renderInlineRichText(
                  formatOptionLabel(q, q.answer),
                );
                const chosenLabelHtml = isAnswered
                  ? renderInlineRichText(formatOptionLabel(q, chosenIdx))
                  : '';
                const explainHtml = formatRichText(q.explanation);

                return (
                  <article
                    key={`review-${q.id}`}
                    data-review-item={q.id}
                    className="overflow-hidden rounded-xl border border-hairline bg-card"
                  >
                    <div className="space-y-3 p-4 sm:p-5">
                      {/* 顶部序号、题型、章节与正误徽章 */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="mono rounded bg-subtle px-2 py-0.5 text-[11px] font-bold text-ink tabular-nums">
                            #{origIdx + 1}
                          </span>
                          <span className="rounded bg-subject-soft px-2 py-0.5 text-[11px] font-semibold text-subject">
                            {q.type === 'tf' ? '判断题' : '单选题'}
                          </span>
                          {modInfo ? (
                            <span className="text-[11.5px] text-ink-muted">
                              {modInfo.chapter} · {modInfo.name}
                            </span>
                          ) : null}
                        </div>

                        <span
                          className={cn(
                            'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                            isCorrect
                              ? 'bg-ok-soft text-ok'
                              : isAnswered
                                ? 'bg-warn-soft text-warn'
                                : 'bg-subtle text-ink-muted',
                          )}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : isAnswered ? (
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {isCorrect ? '答对' : isAnswered ? '答错' : '未作答'}
                          </span>
                        </span>
                      </div>

                      {/* 题干 */}
                      <h5 className="min-w-0 text-[14.5px] font-semibold leading-relaxed text-ink [&_.math-inline]:max-w-full [&_.math-inline]:overflow-x-auto [&_.math-inline]:overflow-y-hidden">
                        <span dangerouslySetInnerHTML={{ __html: stemHtml }} />
                      </h5>

                      {/* 你的作答 vs 正确答案对照条 */}
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div
                          className={cn(
                            'rounded-lg border px-3 py-2 text-xs leading-relaxed',
                            isCorrect
                              ? 'border-ok/30 bg-ok-soft/65 text-ink'
                              : isAnswered
                                ? 'border-warn/30 bg-warn-soft/65 text-ink'
                                : 'border-hairline bg-subtle/60 text-ink-muted',
                          )}
                        >
                          <span
                            className={cn(
                              'mr-1.5 font-bold',
                              isCorrect
                                ? 'text-ok'
                                : isAnswered
                                  ? 'text-warn'
                                  : 'text-ink-muted',
                            )}
                          >
                            你的作答：
                          </span>
                          {isAnswered ? (
                            <span
                              className="[&_.math-inline]:max-w-full [&_.math-inline]:overflow-x-auto"
                              dangerouslySetInnerHTML={{ __html: chosenLabelHtml }}
                            />
                          ) : (
                            <span>未作答</span>
                          )}
                        </div>

                        <div className="rounded-lg border border-ok/30 bg-ok-soft/65 px-3 py-2 text-xs leading-relaxed text-ink">
                          <span className="mr-1.5 font-bold text-ok">
                            正确答案：
                          </span>
                          <span
                            className="[&_.math-inline]:max-w-full [&_.math-inline]:overflow-x-auto"
                            dangerouslySetInnerHTML={{ __html: correctLabelHtml }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* 紧贴同卡底部的完整考点解析 */}
                    <div className="space-y-1.5 border-t border-hairline bg-subtle/45 px-4 py-3.5 text-[13px] leading-[1.75] text-ink-secondary sm:px-5 [&_.math-block]:my-2 [&_.math-block]:max-w-full [&_.math-block]:overflow-x-auto [&_.math-block]:overflow-y-hidden [&_.math-block]:px-3 [&_.math-block]:py-2 [&_.math-inline]:max-w-full [&_.math-inline]:overflow-x-auto [&_.math-inline]:overflow-y-hidden">
                      <div className="text-[11.5px] font-bold tracking-wide text-subject">
                        考点解析
                      </div>
                      <div dangerouslySetInnerHTML={{ __html: explainHtml }} />
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
