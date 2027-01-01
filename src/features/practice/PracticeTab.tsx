import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PracticeQuestion } from '@/types/subject';
import { useSubjectProgress } from '@/storage/progress';
import { PracticeLauncher } from './PracticeLauncher';
import { QuizRunner } from './QuizRunner';
import { QuizResult } from './QuizResult';
import type { PracticeTabProps, QuizMode, QuizSession } from './types';

export type { PracticeLaunchRequest, PracticeTabProps } from './types';

type PracticeView = 'launcher' | 'runner' | 'result';

/** 使用 Fisher-Yates 洗牌算法生成随机副本 */
function shuffleQuestions(source: PracticeQuestion[]): PracticeQuestion[] {
  const arr = [...source];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * 专项练习引擎主入口（PracticeTab）
 * 集成刷题大厅、答题器、成绩结算页，并支持外部 launchRequest 直跳与错题本持久化。
 */
export function PracticeTab({
  subjectId,
  bundle,
  launchRequest,
  onConsumeLaunchRequest,
}: PracticeTabProps) {
  const { isReady, wrongSet, addWrong, removeWrong } = useSubjectProgress(subjectId);
  const [view, setView] = useState<PracticeView>('launcher');
  const [session, setSession] = useState<QuizSession | null>(null);
  const [emptyWrongNotice, setEmptyWrongNotice] = useState(false);

  // 记录已消费的外部请求标识，避免 StrictMode 双执行导致重复洗牌
  const lastConsumedKeyRef = useRef<string | null>(null);

  // 切换课程时重置练习状态
  useEffect(() => {
    setView('launcher');
    setSession(null);
    setEmptyWrongNotice(false);
    lastConsumedKeyRef.current = null;
  }, [subjectId]);

  const startQuiz = useCallback(
    (mode: QuizMode, param?: string | PracticeQuestion[]) => {
      const allQuestions = bundle.questions;
      let pool: PracticeQuestion[] = [];
      let title = '';
      let moduleId: string | undefined;

      if (mode === 'random') {
        const picked = shuffleQuestions(allQuestions).slice(0, 20);
        pool = picked;
        title = `随机 ${picked.length} 题冲刺`;
      } else if (mode === 'calc') {
        pool = allQuestions.filter((q) => q.isCalc);
        title = `高频计算专项（${pool.length} 题）`;
      } else if (mode === 'all') {
        pool = [...allQuestions];
        title = `全题库顺序刷题（${pool.length} 题）`;
      } else if (mode === 'wrong') {
        pool = allQuestions.filter((q) => wrongSet.has(q.id));
        if (pool.length === 0) {
          setEmptyWrongNotice(true);
          setView('launcher');
          setSession(null);
          return;
        }
        title = `错题本专项（${pool.length} 题）`;
      } else if (mode === 'module' && typeof param === 'string') {
        moduleId = param;
        const mod = bundle.modules.find((m) => m.id === param);
        pool = allQuestions.filter((q) => q.module === param);
        title = mod
          ? `${mod.chapter} · ${mod.name}（${pool.length} 题）`
          : `专题刷题（${pool.length} 题）`;
      } else if (mode === 'custom' && Array.isArray(param)) {
        pool = [...param];
        title = `错题重练（${pool.length} 题）`;
      }

      if (pool.length === 0) {
        setView('launcher');
        setSession(null);
        return;
      }

      setEmptyWrongNotice(false);
      setSession({
        mode,
        moduleId,
        title,
        items: pool,
        idx: 0,
        direction: 1,
        answers: {},
        submitted: {},
      });
      setView('runner');
    },
    [bundle.modules, bundle.questions, wrongSet],
  );

  // 响应外部 launchRequest（如知识讲解“刷本专题”或 ⌘K 直跳错题本）
  useEffect(() => {
    if (!launchRequest) return;
    // 若直跳错题本且 IndexedDB 尚未完成首帧加载，等待就绪后再判定错题本是否为空
    if (launchRequest.mode === 'wrong' && !isReady) return;

    const reqKey = `${subjectId}:${launchRequest.nonce}`;
    if (lastConsumedKeyRef.current === reqKey) return;
    lastConsumedKeyRef.current = reqKey;

    if (launchRequest.mode === 'module') {
      startQuiz('module', launchRequest.moduleId);
    } else {
      startQuiz(launchRequest.mode);
    }
    onConsumeLaunchRequest?.();
  }, [launchRequest, isReady, subjectId, startQuiz, onConsumeLaunchRequest]);

  const handleSelectOption = useCallback(
    (questionId: string, optionIndex: number) => {
      // 在事件处理阶段完成判定与副作用，避免在 setSession updater 内触发跨 Provider 更新
      if (!session || session.submitted[questionId]) return;
      const q = session.items.find((item) => item.id === questionId);
      if (q && optionIndex !== q.answer) {
        addWrong(questionId);
      }
      setSession({
        ...session,
        answers: { ...session.answers, [questionId]: optionIndex },
        submitted: { ...session.submitted, [questionId]: true },
      });
    },
    [addWrong, session],
  );

  const handleNavigate = useCallback((delta: -1 | 1) => {
    setSession((prev) => {
      if (!prev) return prev;
      const nextIdx = prev.idx + delta;
      if (nextIdx < 0 || nextIdx >= prev.items.length) return prev;
      return { ...prev, idx: nextIdx, direction: delta };
    });
  }, []);

  const handleFinish = useCallback(() => {
    setView('result');
  }, []);

  const handleQuit = useCallback(() => {
    setView('launcher');
    setSession(null);
  }, []);

  // 计算结算统计
  const resultStats = useMemo(() => {
    if (!session) return { total: 0, correct: 0, wrongItems: [] as PracticeQuestion[] };
    const correct = session.items.filter(
      (it) => session.submitted[it.id] && session.answers[it.id] === it.answer,
    ).length;
    const wrongItems = session.items.filter(
      (it) => !session.submitted[it.id] || session.answers[it.id] !== it.answer,
    );
    return { total: session.items.length, correct, wrongItems };
  }, [session]);

  const handleRestart = useCallback(() => {
    if (!session) return;
    if (session.mode === 'custom' || session.mode === 'wrong') {
      // 错题本重练按原题集重启，避免中途移出错题导致题目数量变化
      startQuiz('custom', session.items);
    } else if (session.mode === 'module') {
      startQuiz('module', session.moduleId);
    } else {
      startQuiz(session.mode);
    }
  }, [session, startQuiz]);

  const handleRetryWrong = useCallback(() => {
    if (resultStats.wrongItems.length === 0) return;
    startQuiz('custom', resultStats.wrongItems);
  }, [resultStats.wrongItems, startQuiz]);

  return (
    <section aria-label="专项练习" className="space-y-5">
      {view === 'launcher' && (
        <PracticeLauncher
          modules={bundle.modules}
          questions={bundle.questions}
          wrongSet={wrongSet}
          emptyWrongNotice={emptyWrongNotice}
          onDismissNotice={() => setEmptyWrongNotice(false)}
          onStartQuiz={(mode, moduleId) => startQuiz(mode, moduleId)}
        />
      )}

      {view === 'runner' && session && (
        <QuizRunner
          session={session}
          modules={bundle.modules}
          wrongSet={wrongSet}
          onSelectOption={handleSelectOption}
          onRemoveWrong={removeWrong}
          onNavigate={handleNavigate}
          onFinish={handleFinish}
          onQuit={handleQuit}
        />
      )}

      {view === 'result' && session && (
        <QuizResult
          title={session.title}
          total={resultStats.total}
          correct={resultStats.correct}
          items={session.items}
          answers={session.answers}
          submitted={session.submitted}
          modules={bundle.modules}
          wrongItems={resultStats.wrongItems}
          onRetryWrong={handleRetryWrong}
          onRestart={handleRestart}
          onBackToLauncher={handleQuit}
        />
      )}
    </section>
  );
}

export default PracticeTab;
