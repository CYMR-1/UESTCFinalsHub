import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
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

  const refreshAll = useCallback(async () => {
    const loaded = await readAllSubjectProgress();
    setRecords(loaded);
    setIsReady(true);
  }, []);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  const updateRecord = useCallback(
    (
      subjectId: string,
      updater: (prev: SubjectProgressRecord) => SubjectProgressRecord,
    ) => {
      setRecords((prev) => {
        const current = prev[subjectId] ?? emptyRecord(subjectId);
        const next = {
          ...updater(current),
          subjectId,
          updatedAt: Date.now(),
        };
        void writeSubjectProgress(next);
        return {
          ...prev,
          [subjectId]: next,
        };
      });
    },
    [],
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
      updateRecord(subjectId, (prev) => ({
        ...prev,
        lastActiveKpId: kpId,
      }));
    },
    [updateRecord],
  );

  const resetSubject = useCallback(async (subjectId: string) => {
    setRecords((prev) => {
      const next = { ...prev };
      delete next[subjectId];
      return next;
    });
    await clearSubjectProgress(subjectId);
  }, []);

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
      resetProgress: () => ctx.resetSubject(subjectId),
    }),
    [ctx, record, masteredSet, wrongSet, subjectId],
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
