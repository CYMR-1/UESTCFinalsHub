import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { SubjectProgressRecord } from '@/types/storage';
import {
  clearSubjectProgress,
  readAllSubjectProgress,
  writeSubjectProgress,
} from '@/storage/db';

interface ProgressContextValue {
  records: Record<string, SubjectProgressRecord>;
  isReady: boolean;
  getRecord: (subjectId: string) => SubjectProgressRecord;
  toggleMastered: (subjectId: string, kpId: string) => void;
  setMastered: (subjectId: string, kpId: string, mastered: boolean) => void;
  addWrong: (subjectId: string, questionId: string) => void;
  removeWrong: (subjectId: string, questionId: string) => void;
  setLastActiveKp: (subjectId: string, kpId: string | null) => void;
  resetSubject: (subjectId: string) => Promise<void>;
  refreshAll: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function emptyRecord(subjectId: string): SubjectProgressRecord {
  return {
    subjectId,
    masteredIds: [],
    wrongIds: [],
    lastActiveKpId: null,
    updatedAt: 0,
  };
}

/**
 * 全局学习进度 Provider（乐观更新 + IndexedDB 持久化 + 跨组件同步）
 */
export function ProgressProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<Record<string, SubjectProgressRecord>>(
    {},
  );
  const [isReady, setIsReady] = useState(false);

  // 以 ref 同步最新快照，保证事件处理中连续更新与异步加载合并都能拿到最新值
  const recordsRef = useRef<Record<string, SubjectProgressRecord>>({});
  const readyRef = useRef(false);
  // 记录启动加载完成前被乐观修改的科目，加载完成后合并而不是被旧快照覆盖
  const dirtySubjectIdsRef = useRef<Set<string>>(new Set());
  // 串行化写入队列，避免并发 IndexedDB 写入乱序覆盖
  const writeQueueRef = useRef<Promise<void>>(Promise.resolve());

  const enqueueWrite = useCallback(
    (subjectId: string, record: SubjectProgressRecord) => {
      writeQueueRef.current = writeQueueRef.current
        .then(() => writeSubjectProgress(record))
        .catch(() => {
          // 写入失败时保留脏标记，等待后续刷新或更新重试
          dirtySubjectIdsRef.current.add(subjectId);
          if (import.meta.env.DEV) {
            console.warn('[progress] 写入学习进度失败', subjectId);
          }
        });
    },
    [],
  );

  const refreshAll = useCallback(async () => {
    // 等待已排队的进度写入完成后再读取，避免刷新读到旧快照
    await writeQueueRef.current;
    const loaded = await readAllSubjectProgress();
    const merged: Record<string, SubjectProgressRecord> = { ...loaded };
    const dirty = dirtySubjectIdsRef.current;

    // 合并启动加载期间产生的本地乐观变更（集合取并集，避免已勾选内容被旧快照覆盖）
    for (const subjectId of dirty) {
      const local = recordsRef.current[subjectId];
      const remote = loaded[subjectId];
      if (!local) {
        delete merged[subjectId];
        continue;
      }
      if (!remote) {
        merged[subjectId] = local;
        continue;
      }
      merged[subjectId] = {
        subjectId,
        masteredIds: Array.from(
          new Set([...remote.masteredIds, ...local.masteredIds]),
        ),
        wrongIds: Array.from(new Set([...remote.wrongIds, ...local.wrongIds])),
        lastActiveKpId: local.lastActiveKpId ?? remote.lastActiveKpId,
        updatedAt: Math.max(local.updatedAt, remote.updatedAt),
      };
    }

    recordsRef.current = merged;
    setRecords(merged);
    readyRef.current = true;
    setIsReady(true);

    // 将启动期被合并的脏记录按序写回主存储
    if (dirty.size > 0) {
      const pending = Array.from(dirty)
        .map((subjectId) => merged[subjectId])
        .filter((record): record is SubjectProgressRecord => Boolean(record));
      dirty.clear();
      for (const record of pending) {
        enqueueWrite(record.subjectId, record);
      }
    }
  }, [enqueueWrite]);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  const updateRecord = useCallback(
    (
      subjectId: string,
      updater: (prev: SubjectProgressRecord) => SubjectProgressRecord,
    ) => {
      const current = recordsRef.current[subjectId] ?? emptyRecord(subjectId);
      const updated = updater(current);
      // 状态未变化（如重复标记同一考点/重复加入同一错题）时直接跳过，避免无意义写库
      if (updated === current) return;

      const next: SubjectProgressRecord = {
        ...updated,
        subjectId,
        updatedAt: Date.now(),
      };
      const nextRecords = {
        ...recordsRef.current,
        [subjectId]: next,
      };
      recordsRef.current = nextRecords;
      setRecords(nextRecords);

      if (readyRef.current) {
        enqueueWrite(subjectId, next);
      } else {
        dirtySubjectIdsRef.current.add(subjectId);
      }
    },
    [enqueueWrite],
  );

  const getRecord = useCallback(
    (subjectId: string) => records[subjectId] ?? emptyRecord(subjectId),
    [records],
  );

  const setMastered = useCallback(
    (subjectId: string, kpId: string, mastered: boolean) => {
      updateRecord(subjectId, (prev) => {
        const nextSet = new Set(prev.masteredIds);
        if (mastered) {
          nextSet.add(kpId);
        } else {
          nextSet.delete(kpId);
        }
        return { ...prev, masteredIds: Array.from(nextSet) };
      });
    },
    [updateRecord],
  );

  const toggleMastered = useCallback(
    (subjectId: string, kpId: string) => {
      updateRecord(subjectId, (prev) => {
        const nextSet = new Set(prev.masteredIds);
        if (nextSet.has(kpId)) {
          nextSet.delete(kpId);
        } else {
          nextSet.add(kpId);
        }
        return { ...prev, masteredIds: Array.from(nextSet) };
      });
    },
    [updateRecord],
  );

  const addWrong = useCallback(
    (subjectId: string, questionId: string) => {
      updateRecord(subjectId, (prev) => {
        if (prev.wrongIds.includes(questionId)) return prev;
        return { ...prev, wrongIds: [...prev.wrongIds, questionId] };
      });
    },
    [updateRecord],
  );

  const removeWrong = useCallback(
    (subjectId: string, questionId: string) => {
      updateRecord(subjectId, (prev) => ({
        ...prev,
        wrongIds: prev.wrongIds.filter((id) => id !== questionId),
      }));
    },
    [updateRecord],
  );

  const setLastActiveKp = useCallback(
    (subjectId: string, kpId: string | null) => {
      updateRecord(subjectId, (prev) => {
        if (prev.lastActiveKpId === kpId) return prev;
        return {
          ...prev,
          lastActiveKpId: kpId,
        };
      });
    },
    [updateRecord],
  );

  const resetSubject = useCallback(
    async (subjectId: string) => {
      const nextRecords = { ...recordsRef.current };
      delete nextRecords[subjectId];
      recordsRef.current = nextRecords;
      setRecords(nextRecords);
      if (!readyRef.current) {
        // 启动期重置：标记为脏，防止异步加载把被清空的记录重新读回
        dirtySubjectIdsRef.current.add(subjectId);
      }

      // 清理操作同样进入串行队列，确保不会早于更早的进度写入落库
      const clearPromise = writeQueueRef.current.then(() =>
        clearSubjectProgress(subjectId),
      );
      writeQueueRef.current = clearPromise.catch(() => {
        dirtySubjectIdsRef.current.add(subjectId);
      });
      try {
        await clearPromise;
      } catch (err) {
        // 清理失败时重新拉取真实持久化状态并向上抛出错误
        await refreshAll();
        throw err;
      }
    },
    [refreshAll],
  );

  const value = useMemo<ProgressContextValue>(
    () => ({
      records,
      isReady,
      getRecord,
      toggleMastered,
      setMastered,
      addWrong,
      removeWrong,
      setLastActiveKp,
      resetSubject,
      refreshAll,
    }),
    [
      records,
      isReady,
      getRecord,
      toggleMastered,
      setMastered,
      addWrong,
      removeWrong,
      setLastActiveKp,
      resetSubject,
      refreshAll,
    ],
  );

  return createElement(ProgressContext.Provider, { value }, children);
}

function useProgressContext(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useSubjectProgress 必须在 ProgressProvider 内使用');
  }
  return ctx;
}

/** 读取并操作指定课程的学习进度 */
export function useSubjectProgress(subjectId: string) {
  const ctx = useProgressContext();
  const record = ctx.getRecord(subjectId);

  const masteredSet = useMemo(
    () => new Set(record.masteredIds),
    [record.masteredIds],
  );
  const wrongSet = useMemo(() => new Set(record.wrongIds), [record.wrongIds]);
  // 暴露稳定的重置回调，避免调用方因整份进度对象变化而重复创建副作用依赖
  const stableResetSubject = ctx.resetSubject;
  const resetProgress = useCallback(
    () => stableResetSubject(subjectId),
    [stableResetSubject, subjectId],
  );

  return useMemo(
    () => ({
      subjectId,
      isReady: ctx.isReady,
      masteredIds: record.masteredIds,
      wrongIds: record.wrongIds,
      masteredSet,
      wrongSet,
      lastActiveKpId: record.lastActiveKpId,
      updatedAt: record.updatedAt,
      toggleMastered: (kpId: string) => ctx.toggleMastered(subjectId, kpId),
      setMastered: (kpId: string, mastered: boolean) =>
        ctx.setMastered(subjectId, kpId, mastered),
      addWrong: (questionId: string) => ctx.addWrong(subjectId, questionId),
      removeWrong: (questionId: string) =>
        ctx.removeWrong(subjectId, questionId),
      setLastActiveKp: (kpId: string | null) =>
        ctx.setLastActiveKp(subjectId, kpId),
      resetProgress,
    }),
    [ctx, record, masteredSet, wrongSet, resetProgress, subjectId],
  );
}

/** 单门课程进度摘要 */
export interface SubjectProgressSummary {
  subjectId: string;
  masteredCount: number;
  wrongCount: number;
  lastActiveKpId: string | null;
  updatedAt: number;
}

/** 汇总所有课程的进度指标（供首页课程工作台展示） */
export function useAllSubjectsSummary(): {
  isReady: boolean;
  summaries: Record<string, SubjectProgressSummary>;
  refreshAll: () => Promise<void>;
} {
  const { records, isReady, refreshAll } = useProgressContext();

  const summaries = useMemo(() => {
    const out: Record<string, SubjectProgressSummary> = {};
    for (const [subjectId, rec] of Object.entries(records)) {
      out[subjectId] = {
        subjectId,
        masteredCount: rec.masteredIds.length,
        wrongCount: rec.wrongIds.length,
        lastActiveKpId: rec.lastActiveKpId,
        updatedAt: rec.updatedAt,
      };
    }
    return out;
  }, [records]);

  return { isReady, summaries, refreshAll };
}
