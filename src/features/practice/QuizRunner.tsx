import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Trash2,
  XCircle,
} from 'lucide-react';
import type { ModuleItem } from '@/types/subject';
import { cn } from '@/lib/cn';
import {
  escapeHtml,
  formatRichText,
  highlightInlineTokens,
  renderTexToHtml,
} from '@/lib/math';
import { DURATION_FAST, EASE_ENTER, SPRING_SNAPPY } from '@/lib/motion';
import type { QuizSession } from './types';

interface QuizRunnerProps {
  session: QuizSession;
  modules: ModuleItem[];
  wrongSet: Set<string>;
  onSelectOption: (questionId: string, optionIndex: number) => void;
  onRemoveWrong: (questionId: string) => void;
  onNavigate: (delta: -1 | 1) => void;
  onFinish: () => void;
  onQuit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

/**
 * 渲染行内富文本：当整段内容本身为纯单条 $$...$$ 公式时保持行内显示，
 * 避免 highlightInlineTokens 将其放大为居中的 .math-block 框。
 */
function renderInlineRichText(raw: string): string {
  if (!raw) return '';
  const safe = escapeHtml(raw);
  const trimmed = safe.trim();
  if (/^\$\$[\s\S]+?\$\$$/.test(trimmed) && (trimmed.match(/\$\$/g)?.length ?? 0) === 2) {
    return renderTexToHtml(trimmed.slice(2, -2), false);
  }
  return highlightInlineTokens(safe);
}

/**
 * 判断当前是否处于输入框或弹窗激活态，防止快捷键误触发
 */
function shouldIgnoreKeyEvent(target: EventTarget | null): boolean {
  if (document.querySelector('[role="dialog"]')) return true;
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  return target.isContentEditable;
}

/**
 * 刷题答题器：顶部 scaleX 弹簧进度条、方向感知切题、即时正误反馈与键盘快捷键
 */
export function QuizRunner({
  session,
  modules,
  wrongSet,
  onSelectOption,
  onRemoveWrong,
  onNavigate,
  onFinish,
  onQuit,
}: QuizRunnerProps) {
  const prefersReducedMotion = useReducedMotion();
  // 记录本次会话中已原地移出错题本的题目 ID，用于呈现就地确认态
  const [removedIds, setRemovedIds] = useState<Set<string>>(() => new Set());
  // 触发答错微晃动的计数器（仅作用于当前刚提交错选的题目）
  const [shakeToken, setShakeToken] = useState<{ qId: string; optionIdx: number; n: number } | null>(
    null,
  );

  const { items, idx, direction, answers, submitted, title } = session;
  const total = items.length;
  const q = items[idx];

  // 会话重置时清空就地移出记录与晃动状态
  useEffect(() => {
    setRemovedIds(new Set());
    setShakeToken(null);
  }, [session.title, session.items]);

  const moduleMap = useMemo(() => {
    const map = new Map<string, ModuleItem>();
    for (const m of modules) {
      map.set(m.id, m);
    }
    return map;
  }, [modules]);

  const currentMod = q ? moduleMap.get(q.module) : undefined;
  const isSubmitted = q ? !!submitted[q.id] : false;
  const chosen = q ? answers[q.id] : undefined;
  const isCorrect = q ? isSubmitted && chosen === q.answer : false;
  const isLast = idx >= total - 1;

  const correctSoFar = useMemo(
    () => items.filter((it) => submitted[it.id] && answers[it.id] === it.answer).length,
    [items, submitted, answers],
  );

  const progressRatio = total > 0 ? (idx + 1) / total : 0;

  // 渲染当前题目富文本（KaTeX 公式、代码胶囊、十六进制与 NTFS 标记；纯单公式保持行内排版）
  const stemHtml = useMemo(() => (q ? renderInlineRichText(q.stem) : ''), [q]);
  const optionHtmls = useMemo(
    () => (q ? q.options.map((opt) => renderInlineRichText(opt)) : []),
    [q],
  );
  const explanationHtml = useMemo(
    () => (q ? formatRichText(q.explanation) : ''),
    [q],
  );

  const handleChoose = useCallback(
    (optionIndex: number) => {
      if (!q || isSubmitted) return;
      if (optionIndex !== q.answer) {
        setShakeToken((prev) => ({
          qId: q.id,
          optionIdx: optionIndex,
          n: (prev?.n ?? 0) + 1,
        }));
      }
      onSelectOption(q.id, optionIndex);
    },
    [q, isSubmitted, onSelectOption],
  );

  const handleRemoveFromWrong = (questionId: string) => {
    onRemoveWrong(questionId);
    setRemovedIds((prev) => {
      const next = new Set(prev);
      next.add(questionId);
      return next;
    });
  };

  // 键盘快捷键：1-4 / A-D 快速作答，ArrowLeft / ArrowRight 切题，Enter 下一题或查看成绩
  useEffect(() => {
    if (!q) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (shouldIgnoreKeyEvent(e.target)) return;

      const key = e.key;
      const lower = key.toLowerCase();

      if (key === 'ArrowLeft') {
        if (idx > 0) {
          e.preventDefault();
          onNavigate(-1);
        }
        return;
      }

      if (key === 'ArrowRight') {
        if (!isLast) {
          e.preventDefault();
          onNavigate(1);
        }
        return;
      }

      if (key === 'Enter') {
        // 焦点位于可交互按钮或链接上时，交由原生点击事件处理；已禁用的选项按钮则允许回车切题
        if (e.target instanceof HTMLElement) {
          const btn = e.target.closest('button');
          if ((btn && !btn.disabled) || e.target.closest('a')) {
            return;
          }
        }
        if (isSubmitted) {
          e.preventDefault();
          if (isLast) {
            onFinish();
          } else {
            onNavigate(1);
          }
        }
        return;
      }

      if (isSubmitted) return;

      const digitMap: Record<string, number> = { '1': 0, '2': 1, '3': 2, '4': 3 };
      const letterMap: Record<string, number> = { a: 0, b: 1, c: 2, d: 3 };
      const optIdx = digitMap[key] ?? letterMap[lower];
      if (optIdx !== undefined && optIdx < q.options.length) {
        e.preventDefault();
        handleChoose(optIdx);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [q, idx, isLast, isSubmitted, onNavigate, onFinish, handleChoose]);

  if (!q) {
    return (
      <div className="rounded-2xl border border-hairline bg-card p-8 text-center">
        <p className="text-sm text-ink-muted">当前练习队列为空。</p>
        <button
          type="button"
          onClick={onQuit}
          className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-hairline bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          返回练习大厅
        </button>
      </div>
    );
  }

  const isInWrongBook = wrongSet.has(q.id);
  const wasRemovedInPlace = removedIds.has(q.id);

  // 方向感知切题动效（减少动效模式下仅淡入淡出）
  const cardVariants = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: (dir: number) => ({ opacity: 0, x: dir * 24 }),
        animate: { opacity: 1, x: 0 },
        exit: (dir: number) => ({ opacity: 0, x: dir * -24 }),
      };

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      {/* 顶部会话信息栏 */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline bg-card px-4 py-3 shadow-[var(--shadow-xs)]">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onQuit}
            className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>返回大厅</span>
          </button>
          <span className="h-4 w-px shrink-0 bg-hairline" aria-hidden="true" />
          <span className="truncate text-sm font-semibold text-ink">{title}</span>
        </div>

        <div className="flex shrink-0 items-center gap-2.5 text-xs font-medium">
          <span className="tabular-nums text-ink-muted">
            第 <strong className="font-semibold text-ink">{idx + 1}</strong> / {total} 题
          </span>
          <span className="tabular-nums rounded-full bg-ok-soft px-2.5 py-1 font-semibold text-ok">
            已对 {correctSoFar}
          </span>
        </div>
      </div>

      {/* 顶部 scaleX 弹簧进度条（仅动画 GPU 合成属性） */}
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-subtle"
        role="progressbar"
        aria-label="练习进度"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={idx + 1}
      >
        <motion.div
          className="h-full w-full rounded-full bg-subject"
          style={{ transformOrigin: 'left center' }}
          initial={false}
          animate={{ scaleX: progressRatio }}
          transition={prefersReducedMotion ? { duration: 0.1 } : SPRING_SNAPPY}
        />
      </div>

      {/* 题目卡片舞台 */}
      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.article
          key={q.id}
          custom={direction}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={
            prefersReducedMotion
              ? { duration: 0.12 }
              : { duration: 0.2, ease: EASE_ENTER }
          }
          className="space-y-5 rounded-2xl border border-hairline bg-card p-5 shadow-[var(--shadow-xs)] sm:p-6"
        >
          {/* 题型、计算专项与所属专题徽章 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-subject-soft px-2.5 py-0.5 text-xs font-semibold text-subject">
              {q.type === 'tf' ? '判断题' : '单选题'}
            </span>
            {q.isCalc && (
              <span className="rounded-md bg-amber-soft px-2.5 py-0.5 text-xs font-semibold text-amber">
                计算实战
              </span>
            )}
            {currentMod && (
              <span className="text-xs text-ink-muted">
                {currentMod.chapter} · {currentMod.name}
              </span>
            )}
          </div>

          {/* 题干（支持本地 KaTeX 与代码胶囊） */}
          <h3 className="min-w-0 text-base font-semibold leading-relaxed text-ink sm:text-lg [&_.math-inline]:max-w-full [&_.math-inline]:overflow-x-auto [&_.math-inline]:overflow-y-hidden">
            <span className="tabular-nums mr-1.5 text-ink-muted">{idx + 1}.</span>
            <span dangerouslySetInnerHTML={{ __html: stemHtml }} />
          </h3>

          {/* 选项列表 */}
          <div className="space-y-2.5" role="group" aria-label="答题选项">
            {q.options.map((_, oi) => {
              const isAnswerOpt = oi === q.answer;
              const isChosenOpt = oi === chosen;
              const shouldShake =
                !prefersReducedMotion &&
                shakeToken !== null &&
                shakeToken.qId === q.id &&
                shakeToken.optionIdx === oi &&
                isSubmitted &&
                !isCorrect;

              let optClass =
                'border-hairline bg-card text-ink hover:border-subject hover:bg-subject-soft/40';
              let badgeClass = 'bg-subtle text-ink-secondary';

              if (isSubmitted) {
                if (isAnswerOpt) {
                  optClass = 'border-ok bg-ok-soft text-ink';
                  badgeClass = 'bg-ok text-[var(--surface-card)]';
                } else if (isChosenOpt && !isAnswerOpt) {
                  optClass = 'border-warn bg-warn-soft text-ink';
                  badgeClass = 'bg-warn text-[var(--surface-card)]';
                } else {
                  optClass = 'border-hairline bg-subtle/40 text-ink-muted opacity-70';
                  badgeClass = 'bg-subtle text-ink-muted';
                }
              }

              const badgeLabel =
                q.type === 'tf'
                  ? oi === 0
                    ? '✓'
                    : '✗'
                  : (OPTION_LETTERS[oi] ?? String(oi + 1));

              return (
                <motion.button
                  key={`${q.id}-opt-${oi}`}
                  type="button"
                  disabled={isSubmitted}
                  aria-pressed={isChosenOpt}
                  onClick={() => handleChoose(oi)}
                  animate={
                    shouldShake
                      ? { x: [0, -7, 7, -5, 5, -2, 0] }
                      : isSubmitted && isAnswerOpt && isChosenOpt && !prefersReducedMotion
                        ? { scale: [1, 1.015, 1] }
                        : { x: 0, scale: 1 }
                  }
                  transition={
                    shouldShake
                      ? { duration: 0.34, ease: EASE_ENTER }
                      : { duration: 0.22, ease: EASE_ENTER }
                  }
                  whileTap={isSubmitted ? undefined : { scale: 0.992 }}
                  className={cn(
                    'flex min-h-[50px] w-full items-start gap-3 rounded-xl border-2 p-3.5 text-left',
                    'transition-[border-color,background-color,color,opacity] duration-150',
                    isSubmitted ? 'cursor-default' : 'cursor-pointer',
                    optClass,
                  )}
                >
                  <span
                    className={cn(
                      'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold',
                      badgeClass,
                    )}
                  >
                    {badgeLabel}
                  </span>
                  <span
                    className="min-w-0 flex-1 text-sm leading-relaxed [&_.math-inline]:max-w-full [&_.math-inline]:overflow-x-auto [&_.math-inline]:overflow-y-hidden"
                    dangerouslySetInnerHTML={{ __html: optionHtmls[oi] }}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* 即时判定与解析区 */}
          <AnimatePresence initial={false}>
            {isSubmitted && (
              <motion.div
                key={`explain-${q.id}`}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
                role="status"
                aria-live="polite"
                className={cn(
                  'space-y-2.5 rounded-2xl border p-4',
                  isCorrect ? 'border-ok/35 bg-ok-soft' : 'border-warn/35 bg-warn-soft',
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className={cn(
                      'flex items-center gap-1.5 text-sm font-semibold',
                      isCorrect ? 'text-ok' : 'text-warn',
                    )}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    {isCorrect ? (
                      <span>回答正确！</span>
                    ) : (
                      <span className="min-w-0 [&_.math-inline]:max-w-full [&_.math-inline]:overflow-x-auto [&_.math-inline]:overflow-y-hidden">
                        回答错误，正确答案：
                        {q.type === 'tf' ? (
                          <span
                            dangerouslySetInnerHTML={{
                              __html: optionHtmls[q.answer] ?? renderInlineRichText(q.options[q.answer] ?? ''),
                            }}
                          />
                        ) : (
                          (OPTION_LETTERS[q.answer] ?? String(q.answer + 1))
                        )}
                      </span>
                    )}
                  </div>

                  {/* 原地移出错题本 / 已移出确认状态 */}
                  {isCorrect && isInWrongBook && (
                    <button
                      type="button"
                      onClick={() => handleRemoveFromWrong(q.id)}
                      className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-lg border border-ok/35 bg-card px-2.5 py-1 text-xs font-semibold text-ok transition-colors hover:bg-ok hover:text-[var(--surface-card)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>移出错题本</span>
                    </button>
                  )}
                  {isCorrect && !isInWrongBook && wasRemovedInPlace && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-card px-2.5 py-1 text-xs font-semibold text-ok">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>已移出错题本</span>
                    </span>
                  )}
                  {!isCorrect && (
                    <span className="rounded-lg bg-card/80 px-2.5 py-1 text-xs font-medium text-warn">
                      已自动加入错题本
                    </span>
                  )}
                </div>

                <div className="min-w-0 space-y-1 text-sm leading-relaxed text-ink-secondary [&_.math-block]:my-2 [&_.math-block]:max-w-full [&_.math-block]:overflow-x-auto [&_.math-block]:overflow-y-hidden [&_.math-block]:px-3 [&_.math-block]:py-2 [&_.math-inline]:max-w-full [&_.math-inline]:overflow-x-auto [&_.math-inline]:overflow-y-hidden">
                  <div className="text-xs font-semibold text-ink">考点解析</div>
                  <div dangerouslySetInnerHTML={{ __html: explanationHtml }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.article>
      </AnimatePresence>

      {/* 底部切题控制与快捷键提示 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={idx === 0}
          onClick={() => onNavigate(-1)}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-hairline bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>上一题</span>
        </button>

        <span className="hidden text-xs text-ink-muted md:inline">
          <kbd className="mono rounded border border-hairline bg-subtle px-1.5 py-0.5 text-[11px] text-ink-secondary">
            1–{Math.max(2, q.options.length)}
          </kbd>{' '}
          /{' '}
          <kbd className="mono rounded border border-hairline bg-subtle px-1.5 py-0.5 text-[11px] text-ink-secondary">
            A–{OPTION_LETTERS[Math.max(1, q.options.length - 1)]}
          </kbd>{' '}
          作答 ·{' '}
          <kbd className="mono rounded border border-hairline bg-subtle px-1.5 py-0.5 text-[11px] text-ink-secondary">
            ← / →
          </kbd>{' '}
          切题 ·{' '}
          <kbd className="mono rounded border border-hairline bg-subtle px-1.5 py-0.5 text-[11px] text-ink-secondary">
            Enter
          </kbd>{' '}
          {isLast ? '查看成绩' : '下一题'}
        </span>

        <button
          type="button"
          onClick={() => (isLast ? onFinish() : onNavigate(1))}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-subject px-5 py-2 text-sm font-semibold text-[var(--subject-on-accent)] shadow-[var(--shadow-xs)] transition-opacity hover:opacity-90"
        >
          <span>{isLast ? '查看本次成绩' : '下一题'}</span>
          {!isLast && <ChevronRight className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
