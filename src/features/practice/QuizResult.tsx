import { motion, useReducedMotion } from 'motion/react';
import { Award, Home, RotateCcw, Target } from 'lucide-react';
import type { PracticeQuestion } from '@/types/subject';
import { cn } from '@/lib/cn';
import { EASE_ENTER, SPRING_GENTLE } from '@/lib/motion';

interface QuizResultProps {
  title: string;
  total: number;
  correct: number;
  wrongItems: PracticeQuestion[];
  onRetryWrong: () => void;
  onRestart: () => void;
  onBackToLauncher: () => void;
}

/**
 * 练习成绩结算页：正确率等宽大字与 scaleX 仪表条动效、统计卡片及快捷操作
 */
export function QuizResult({
  title,
  total,
  correct,
  wrongItems,
  onRetryWrong,
  onRestart,
  onBackToLauncher,
}: QuizResultProps) {
  const prefersReducedMotion = useReducedMotion();
  const wrongCount = wrongItems.length;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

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
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={prefersReducedMotion ? { duration: 0.14 } : { duration: 0.24, ease: EASE_ENTER }}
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
  );
}
