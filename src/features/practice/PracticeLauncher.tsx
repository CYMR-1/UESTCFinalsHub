import { motion } from 'motion/react';
import {
  BookmarkX,
  ChevronRight,
  FolderKanban,
  Info,
  ListChecks,
  Sigma,
  Trophy,
} from 'lucide-react';
import type { ModuleItem, PracticeQuestion } from '@/types/subject';
import { cn } from '@/lib/cn';
import { SPRING_SNAPPY } from '@/lib/motion';
import type { QuizMode } from './types';

interface PracticeLauncherProps {
  modules: ModuleItem[];
  questions: PracticeQuestion[];
  wrongSet: Set<string>;
  /** 当外部直跳错题本但错题本为空时展示的页内提示 */
  emptyWrongNotice?: boolean;
  onDismissNotice?: () => void;
  onStartQuiz: (mode: Exclude<QuizMode, 'custom'>, moduleId?: string) => void;
}

/**
 * 专项练习大厅：提供 4 种核心刷题模式卡片与按专题定向刷题网格
 */
export function PracticeLauncher({
  modules,
  questions,
  wrongSet,
  emptyWrongNotice = false,
  onDismissNotice,
  onStartQuiz,
}: PracticeLauncherProps) {
  const totalCount = questions.length;
  const mockCount = Math.min(20, totalCount);
  const calcCount = questions.filter((q) => q.isCalc).length;
  const wrongCount = questions.filter((q) => wrongSet.has(q.id)).length;

  const isAllDisabled = totalCount === 0;
  const hasCalcQuestions = calcCount > 0;
  const isWrongDisabled = wrongCount === 0;

  return (
    <div className="space-y-5">
      {/* 错题本为空直跳提示（页内就地反馈） */}
      {emptyWrongNotice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-card px-4 py-3 text-sm text-ink-secondary shadow-[var(--shadow-xs)]"
        >
          <span className="flex items-center gap-2">
            <Info className="h-4 w-4 shrink-0 text-subject" aria-hidden="true" />
            <span>当前错题本为空，完成一轮练习后答错的题目会自动收录于此。</span>
          </span>
          {onDismissNotice && (
            <button
              type="button"
              onClick={onDismissNotice}
              className="shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium text-ink-muted transition-colors hover:bg-subtle hover:text-ink"
            >
              知道了
            </button>
          )}
        </div>
      )}

      {/* 核心刷题模式网格（无计算题科目自动隐藏高频计算专项并切换 3 列均分） */}
      <div
        className={cn(
          'grid grid-cols-1 gap-3.5 sm:grid-cols-2',
          hasCalcQuestions ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
        )}
      >
        {/* 全量顺序刷题 */}
        <motion.button
          type="button"
          disabled={isAllDisabled}
          whileTap={isAllDisabled ? undefined : { scale: 0.985 }}
          transition={SPRING_SNAPPY}
          onClick={() => onStartQuiz('all')}
          className={cn(
            'group flex min-h-[144px] flex-col rounded-2xl border border-hairline bg-card p-4 text-left shadow-[var(--shadow-xs)]',
            'transition-[border-color,background-color,box-shadow] duration-150',
            isAllDisabled
              ? 'cursor-not-allowed opacity-55'
              : 'cursor-pointer hover:border-subject hover:shadow-[var(--shadow-sm)]',
          )}
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-subject-soft text-subject transition-colors duration-150 group-hover:bg-subject group-hover:text-[var(--subject-on-accent)]">
              <ListChecks className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="tabular-nums rounded-full bg-subtle px-2.5 py-0.5 text-xs font-semibold text-ink-secondary">
              {totalCount} 题
            </span>
          </div>
          <h3 className="text-[15px] font-semibold text-ink">全题库顺序刷题</h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            完整 <span className="tabular-nums font-medium text-ink-secondary">{totalCount}</span> 题地毯式排查，零死角覆盖全部考纲点
          </p>
        </motion.button>

        {/* 随机 20 题冲刺 */}
        <motion.button
          type="button"
          disabled={isAllDisabled}
          whileTap={isAllDisabled ? undefined : { scale: 0.985 }}
          transition={SPRING_SNAPPY}
          onClick={() => onStartQuiz('random')}
          className={cn(
            'group flex min-h-[144px] flex-col rounded-2xl border border-hairline bg-card p-4 text-left shadow-[var(--shadow-xs)]',
            'transition-[border-color,background-color,box-shadow] duration-150',
            isAllDisabled
              ? 'cursor-not-allowed opacity-55'
              : 'cursor-pointer hover:border-subject hover:shadow-[var(--shadow-sm)]',
          )}
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-soft text-violet transition-colors duration-150 group-hover:bg-violet group-hover:text-[var(--surface-card)]">
              <Trophy className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="tabular-nums rounded-full bg-violet-soft px-2.5 py-0.5 text-xs font-semibold text-violet">
              {mockCount} 题
            </span>
          </div>
          <h3 className="text-[15px] font-semibold text-ink">随机 {mockCount} 题冲刺</h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            随机抽取 <span className="tabular-nums font-medium text-ink-secondary">{mockCount}</span> 题，覆盖全 <span className="tabular-nums">{modules.length}</span> 大专题，检验综合水平
          </p>
        </motion.button>

        {/* 计算题专项（仅当本科目存在计算题时展示） */}
        {hasCalcQuestions ? (
          <motion.button
            type="button"
            whileTap={{ scale: 0.985 }}
            transition={SPRING_SNAPPY}
            onClick={() => onStartQuiz('calc')}
            className={cn(
              'group flex min-h-[144px] cursor-pointer flex-col rounded-2xl border border-hairline bg-card p-4 text-left shadow-[var(--shadow-xs)]',
              'transition-[border-color,background-color,box-shadow] duration-150 hover:border-amber hover:shadow-[var(--shadow-sm)]',
            )}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-soft text-amber transition-colors duration-150 group-hover:bg-amber group-hover:text-[var(--surface-card)]">
                <Sigma className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="tabular-nums rounded-full bg-amber-soft px-2.5 py-0.5 text-xs font-semibold text-amber">
                {calcCount} 题
              </span>
            </div>
            <h3 className="text-[15px] font-semibold text-ink">高频计算专项</h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              集中攻克核心公式推导与数值换算实战题
            </p>
          </motion.button>
        ) : null}

        {/* 错题本专项（空时禁用并提示） */}
        <motion.button
          type="button"
          disabled={isWrongDisabled}
          aria-disabled={isWrongDisabled}
          whileTap={isWrongDisabled ? undefined : { scale: 0.985 }}
          transition={SPRING_SNAPPY}
          onClick={() => onStartQuiz('wrong')}
          className={cn(
            'group flex min-h-[144px] flex-col rounded-2xl border border-hairline bg-card p-4 text-left shadow-[var(--shadow-xs)]',
            'transition-[border-color,background-color,box-shadow] duration-150',
            isWrongDisabled
              ? 'cursor-not-allowed opacity-65'
              : 'cursor-pointer hover:border-warn hover:shadow-[var(--shadow-sm)]',
          )}
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <div
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-150',
                isWrongDisabled
                  ? 'bg-subtle text-ink-muted'
                  : 'bg-warn-soft text-warn group-hover:bg-warn group-hover:text-[var(--surface-card)]',
              )}
            >
              <BookmarkX className="h-5 w-5" aria-hidden="true" />
            </div>
            <span
              className={cn(
                'tabular-nums rounded-full px-2.5 py-0.5 text-xs font-bold',
                isWrongDisabled ? 'bg-subtle text-ink-muted' : 'bg-warn-soft text-warn',
              )}
            >
              {wrongCount} 题
            </span>
          </div>
          <h3 className="text-[15px] font-semibold text-ink">错题本专项</h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            {isWrongDisabled
              ? '错题本暂无记录，答错题目后将自动加入'
              : '集中重练历史错题，答对后可原地移出'}
          </p>
        </motion.button>
      </div>

      {/* 按专题定向刷题 */}
      <div className="rounded-2xl border border-hairline bg-card p-5 shadow-[var(--shadow-xs)]">
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
            <FolderKanban className="h-4 w-4 text-subject" aria-hidden="true" />
            <span>按专题定向刷题</span>
          </h3>
          <span className="tabular-nums text-xs text-ink-muted">共 {modules.length} 个专题</span>
        </div>

        {modules.length === 0 ? (
          <div className="rounded-xl border border-dashed border-hairline bg-subtle px-4 py-8 text-center text-sm text-ink-muted">
            当前课程尚未配置练习专题。
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((mod) => {
              const modQuestions = questions.filter((q) => q.module === mod.id);
              const count = modQuestions.length;
              const calcCnt = modQuestions.filter((q) => q.isCalc).length;
              const modWrongCnt = modQuestions.filter((q) => wrongSet.has(q.id)).length;
              const disabled = count === 0;

              return (
                <button
                  key={mod.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => onStartQuiz('module', mod.id)}
                  className={cn(
                    'flex min-h-[78px] items-center justify-between gap-3 rounded-xl border border-hairline bg-card p-3.5 text-left',
                    'transition-[border-color,background-color] duration-150',
                    disabled
                      ? 'cursor-not-allowed opacity-50'
                      : 'cursor-pointer hover:border-subject hover:bg-subject-soft/45',
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="tabular-nums text-[11px] font-medium text-ink-muted">
                        {mod.chapter}
                      </span>
                      {modWrongCnt > 0 && (
                        <span className="tabular-nums inline-flex items-center rounded-full bg-warn-soft px-2 py-0.5 text-[11px] font-semibold text-warn">
                          错题 {modWrongCnt}
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 truncate text-sm font-semibold text-ink">
                      {mod.name}
                    </div>
                    <div className="tabular-nums mt-0.5 text-xs text-ink-muted">
                      共 {count} 题{calcCnt > 0 ? ` · 含 ${calcCnt} 道计算题` : ''}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
