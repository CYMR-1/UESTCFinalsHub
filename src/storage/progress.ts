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
  requestPersistentStorage,
  writeSubjectProgress,
} from '@/storage/db';
import {
  broadcastProgressSync,
  mergeProgressRecord,
  subscribeProgressSync,
  type ProgressSyncEvent,
} from '@/storage/sync';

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
 * 全局学习进度 Provider（乐观更新 + IndexedDB 持久化 + 多标签页同步）
 */
export function ProgressProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<Record<string, SubjectProgressRecord>>(
    {},
  );
  const [isReady, setIsReady] = useState(false);

  // 以 ref 同步最新快照，保证事件处理中连续更新与异步加载合并都能拿到最新值
  const recordsRef = useRef<Record<string, SubjectProgressRecord>>({});
  const readyRef = useRef(false);
  // 仅记录启动期或写入失败后尚未落盘的本地脏科目，避免空闲刷新误把外部删除/取消勾选合并回来
  const dirtySubjectIdsRef = useRef<Set<string>>(new Set());
  // 串行化写入队列，避免并发 IndexedDB 写入乱序覆盖
  const writeQueueRef = useRef<Promise<void>>(Promise.resolve());

  const enqueueWrite = useCallback(
    (subjectId: string, record: SubjectProgressRecord) => {
      writeQueueRef.current = writeQueueRef.current
        .then(async () => {
          await writeSubjectProgress(record);
          // 首次成功写入学习进度时按需请求持久化存储（幂等、无 UI）
          void requestPersistentStorage();
          broadcastProgressSync({
            type: 'subject-updated',
            subjectId,
            updatedAt: record.updatedAt,
          });
        })
        .catch(() => {
          // 写入失败时保留脏标记，等待后续刷新或更新重试
          dirtySubjectIdsRef.current.add(subjectId);
          if (import.meta.env?.DEV) {
            console.warn('[progress] 写入学习进度失败', subjectId);
          }
        });
    },
    [],
  );

  /**
   * 重新从持久化层同步学习进度。
   * - 空闲无未落盘本地脏变更时：直接用最新持久化快照替换内存；
   * - 存在未落盘本地脏变更时：通过 mergeProgressRecord 按科目 updatedAt 与集合并集融合并回写；
   * - 收到跨标签页 backup-imported 时传入 ignoreDirtyScope，强制以备份落盘结果替换对应范围。
   *
   * 未来若扩展云同步或跨端删除，应将并集合并演进为字段级时间戳、删除墓碑或操作日志。
   */
  const refreshFromStorage = useCallback(
    async (ignoreDirtyScope?: 'all' | string) => {
      // 等待已排队的进度写入完成后再读取，避免刷新读到旧快照
      const queueAtStart = writeQueueRef.current;
      await queueAtStart;
      const loaded = await readAllSubjectProgress();

      // 读取期间若本标签页又有新的乐观写入入队，跳过用旧快照覆盖（强制备份刷新除外）
      if (
        readyRef.current &&
        writeQueueRef.current !== queueAtStart &&
        !ignoreDirtyScope
      ) {
        return;
      }

      const dirty = dirtySubjectIdsRef.current;
      if (ignoreDirtyScope === 'all') {
        dirty.clear();
      } else if (ignoreDirtyScope) {
        dirty.delete(ignoreDirtyScope);
      }

      // 无未落盘本地脏变更时，直接以最新持久化快照替换内存状态
      if (dirty.size === 0) {
        recordsRef.current = loaded;
        setRecords(loaded);
        readyRef.current = true;
        setIsReady(true);
        return;
      }

      const merged: Record<string, SubjectProgressRecord> = { ...loaded };
      const pendingIds = Array.from(dirty);
      dirty.clear();

      const pendingWrites: SubjectProgressRecord[] = [];
      for (const subjectId of pendingIds) {
        const local = recordsRef.current[subjectId];
        if (!local) {
          delete merged[subjectId];
          continue;
        }
        const combined = mergeProgressRecord(local, loaded[subjectId]);
        if (combined) {
          merged[subjectId] = combined;
          pendingWrites.push(combined);
        }
      }

      recordsRef.current = merged;
      setRecords(merged);
      readyRef.current = true;
      setIsReady(true);

      for (const record of pendingWrites) {
        enqueueWrite(record.subjectId, record);
      }
    },
    [enqueueWrite],
  );

  const refreshAll = useCallback(
    () => refreshFromStorage(),
    [refreshFromStorage],
  );

  useEffect(() => {
    void refreshFromStorage();

    const unsubscribeSync = subscribeProgressSync((event: ProgressSyncEvent) => {
      if (event.type === 'subject-reset') {
        // 另一标签页执行了科目重置：直接移除对应内存与脏标记，严禁合并回旧数据
        dirtySubjectIdsRef.current.delete(event.subjectId);
        if (event.subjectId in recordsRef.current) {
          const nextRecords = { ...recordsRef.current };
          delete nextRecords[event.subjectId];
          recordsRef.current = nextRecords;
          setRecords(nextRecords);
        }
        return;
      }
      if (event.type === 'backup-imported') {
        void refreshFromStorage(event.scope);
        return;
      }
      void refreshFromStorage();
    });

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void refreshFromStorage();
      }
    };

    const hasDocument =
      typeof document !== 'undefined' &&
      typeof document.addEventListener === 'function' &&
      typeof document.removeEventListener === 'function';

    if (hasDocument) {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    return () => {
      unsubscribeSync();
      if (hasDocument) {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
    };
  }, [refreshFromStorage]);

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
        if (readyRef.current) {
          dirtySubjectIdsRef.current.delete(subjectId);
        }
        broadcastProgressSync({
          type: 'subject-reset',
          subjectId,
          updatedAt: Date.now(),
        });
      } catch (err) {
        // 清理失败时重新拉取真实持久化状态并向上抛出错误
        await refreshFromStorage();
        throw err;
      }
    },
    [refreshFromStorage],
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
