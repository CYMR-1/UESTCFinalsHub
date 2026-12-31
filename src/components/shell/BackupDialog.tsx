import { useCallback, useEffect, useRef, useState, type ChangeEvent } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  Download,
  FileBraces,
  TriangleExclamationPoint,
  Upload,
} from 'lucide-react';
import { exportBackup, importBackup, type ImportBackupResult } from '@/storage/backup';
import { useAllSubjectsSummary } from '@/storage/progress';
import { SPRING_SNAPPY } from '@/lib/motion';
import { handleTabListKeyDown } from '@/lib/tabKeyboard';
import { cn } from '@/lib/cn';
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Textarea,
} from '@/components/ui';
import { useToast } from '@/components/shell/Toast';

type BackupTab = 'export' | 'import';
type ExportScope = 'current' | 'all';
type ImportMode = 'merge' | 'replace';

const BACKUP_TAB_KEYS = ['export', 'import'] as const;

export interface BackupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** 当前所在课程 ID（传入时支持仅导出当前课程） */
  currentSubjectId?: string;
  /** 当前所在课程简称 */
  currentSubjectName?: string;
}

function formatDateTag(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

function downloadJsonFile(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * 学习进度备份与恢复弹窗
 * 支持全量 / 单科 JSON 导出（下载或复制）与文件/文本导入（merge 合并 / replace 覆盖）。
 */
export function BackupDialog({
  open,
  onOpenChange,
  currentSubjectId,
  currentSubjectName,
}: BackupDialogProps) {
  const { summaries, refreshAll } = useAllSubjectsSummary();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<BackupTab>('export');
  const [exportScope, setExportScope] = useState<ExportScope>(
    currentSubjectId ? 'current' : 'all',
  );
  const [importMode, setImportMode] = useState<ImportMode>('merge');
  const [importText, setImportText] = useState('');
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [importResult, setImportResult] = useState<ImportBackupResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  // 切换科目或重新打开弹窗时重置默认范围与历史状态
  useEffect(() => {
    if (!open) return;
    setExportScope(currentSubjectId ? 'current' : 'all');
    setImportError(null);
    setImportResult(null);
    setCopied(false);
    // 重新打开时清空上次粘贴/选择的导入内容，避免残留旧文本误导入
    setImportText('');
    setSelectedFileName(null);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, [open, currentSubjectId]);

  // 卸载时清理“已复制”状态复位定时器
  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const effectiveScope: ExportScope = currentSubjectId ? exportScope : 'all';

  const summaryList = Object.values(summaries);
  const targetStats =
    effectiveScope === 'current' && currentSubjectId
      ? {
          subjects: 1,
          mastered: summaries[currentSubjectId]?.masteredCount ?? 0,
          wrong: summaries[currentSubjectId]?.wrongCount ?? 0,
        }
      : {
          subjects: summaryList.length,
          mastered: summaryList.reduce((acc, s) => acc + s.masteredCount, 0),
          wrong: summaryList.reduce((acc, s) => acc + s.wrongCount, 0),
        };

  const handleDownload = useCallback(async () => {
    setBusy(true);
    try {
      const scopeId =
        effectiveScope === 'current' && currentSubjectId ? currentSubjectId : undefined;
      const json = await exportBackup(scopeId);
      const filename = `uestc-finals-hub-backup-${scopeId ?? 'all'}-${formatDateTag(new Date())}.json`;
      downloadJsonFile(json, filename);
      toast({
        tone: 'ok',
        title: '备份文件已导出',
        description: `已下载 ${filename}`,
      });
    } catch (err) {
      toast({
        tone: 'error',
        title: '导出失败',
        description: err instanceof Error ? err.message : '生成备份 JSON 时出现异常',
      });
    } finally {
      setBusy(false);
    }
  }, [currentSubjectId, effectiveScope, toast]);

  const handleCopy = useCallback(async () => {
    setBusy(true);
    try {
      const scopeId =
        effectiveScope === 'current' && currentSubjectId ? currentSubjectId : undefined;
      const json = await exportBackup(scopeId);
      if (!navigator.clipboard?.writeText) {
        throw new Error('当前浏览器不支持剪贴板写入，请改用下载文件');
      }
      await navigator.clipboard.writeText(json);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch (err) {
      toast({
        tone: 'warn',
        title: '复制未成功',
        description: err instanceof Error ? err.message : '请直接点击“下载 JSON 文件”',
      });
    } finally {
      setBusy(false);
    }
  }, [currentSubjectId, effectiveScope, toast]);

  const handleFileChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
      setImportError(null);
      setImportResult(null);
      try {
        const text = await file.text();
        setImportText(text);
        setSelectedFileName(file.name);
      } catch {
        setImportError('读取所选文件失败，请确认文件权限或直接粘贴 JSON 文本。');
      } finally {
        event.target.value = '';
      }
    },
    [],
  );

  const handleImportSubmit = useCallback(async () => {
    const trimmed = importText.trim();
    if (!trimmed) {
      setImportError('请先选择 JSON 备份文件或粘贴备份内容。');
      return;
    }

    setBusy(true);
    setImportError(null);
    setImportResult(null);
    try {
      const result = await importBackup(trimmed, importMode);
      await refreshAll();
      setImportResult(result);
      toast({
        tone: 'ok',
        title: '学习进度已导入',
        description: `${result.mode === 'merge' ? '合并' : '覆盖'}完成：共 ${result.importedSubjects.length} 门课程，${result.totalMastered} 个已掌握考点。`,
      });
    } catch (err) {
      setImportError(
        err instanceof Error ? err.message : '导入失败，请检查 JSON 内容与结构。',
      );
    } finally {
      setBusy(false);
    }
  }, [importMode, importText, refreshAll, toast]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>数据备份与恢复</DialogTitle>
          <DialogDescription>
            所有复习进度均保存在浏览器本地（IndexedDB）。可随时导出 JSON 备份，跨设备迁移或防止清理缓存丢失。
          </DialogDescription>
        </DialogHeader>

        {/* 分段切换：导出 / 导入（layoutId 弹簧共享指示器） */}
        <div
          role="tablist"
          aria-label="备份操作类型"
          className="flex border-b border-[var(--border-hairline)] px-6"
        >
          {(
            [
              { id: 'export', label: '导出备份', icon: Download },
              { id: 'import', label: '导入恢复', icon: Upload },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                id={`backup-tab-${item.id}`}
                aria-selected={active}
                aria-controls={`backup-panel-${item.id}`}
                tabIndex={active ? 0 : -1}
                data-tab-key={item.id}
                onKeyDown={(e) =>
                  handleTabListKeyDown(e, {
                    keys: BACKUP_TAB_KEYS,
                    current: item.id,
                    onSelect: (next) => {
                      setActiveTab(next);
                      setImportError(null);
                    },
                  })
                }
                onClick={() => {
                  setActiveTab(item.id);
                  setImportError(null);
                }}
                className={cn(
                  'relative flex min-h-[44px] cursor-pointer items-center gap-2 px-4 text-sm font-medium transition-colors duration-[140ms]',
                  active
                    ? 'text-[var(--subject-accent)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]',
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
                {active ? (
                  <motion.span
                    layoutId="backup-dialog-tab-indicator"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--subject-accent)]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div
          id={`backup-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`backup-tab-${activeTab}`}
          className="min-h-0 flex-1 overflow-y-auto px-6 py-5"
        >
          {activeTab === 'export' ? (
            <div className="space-y-5">
              {currentSubjectId ? (
                <fieldset className="space-y-2.5">
                  <legend className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    选择导出范围
                  </legend>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setExportScope('current')}
                      aria-pressed={effectiveScope === 'current'}
                      className={cn(
                        'flex min-h-[44px] cursor-pointer flex-col items-start rounded-[var(--p-radius-md)] border p-3.5 text-left transition-[border-color,background-color] duration-[140ms]',
                        effectiveScope === 'current'
                          ? 'border-[var(--subject-accent)] bg-[var(--subject-accent-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)]',
                      )}
                    >
                      <span className="text-sm font-semibold text-[var(--ink-primary)]">
                        仅当前科目
                      </span>
                      <span className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        {currentSubjectName ?? currentSubjectId}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setExportScope('all')}
                      aria-pressed={effectiveScope === 'all'}
                      className={cn(
                        'flex min-h-[44px] cursor-pointer flex-col items-start rounded-[var(--p-radius-md)] border p-3.5 text-left transition-[border-color,background-color] duration-[140ms]',
                        effectiveScope === 'all'
                          ? 'border-[var(--subject-accent)] bg-[var(--subject-accent-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)]',
                      )}
                    >
                      <span className="text-sm font-semibold text-[var(--ink-primary)]">
                        全站全部科目
                      </span>
                      <span className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        含各科进度与应用设置
                      </span>
                    </button>
                  </div>
                </fieldset>
              ) : null}

              <div className="grid grid-cols-3 gap-2.5 rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4">
                <div>
                  <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                    覆盖课程
                  </p>
                  <p className="mono mt-1 text-xl font-bold text-[var(--ink-primary)] tabular-nums">
                    {targetStats.subjects}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                    已掌握考点
                  </p>
                  <p className="mono mt-1 text-xl font-bold text-[var(--status-ok)] tabular-nums">
                    {targetStats.mastered}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                    待攻克错题
                  </p>
                  <p className="mono mt-1 text-xl font-bold text-[var(--status-warn)] tabular-nums">
                    {targetStats.wrong}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="primary"
                  disabled={busy}
                  onClick={() => void handleDownload()}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>下载 JSON 文件</span>
                </Button>
                <Button
                  variant="outline"
                  disabled={busy}
                  onClick={() => void handleCopy()}
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[var(--status-ok)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{copied ? '已复制到剪贴板' : '复制 JSON'}</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <fieldset className="space-y-2">
                <legend className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  导入策略
                </legend>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    aria-pressed={importMode === 'merge'}
                    onClick={() => setImportMode('merge')}
                    className={cn(
                      'flex min-h-[44px] cursor-pointer flex-col items-start rounded-[var(--p-radius-md)] border p-3 text-left transition-[border-color,background-color] duration-[140ms]',
                      importMode === 'merge'
                        ? 'border-[var(--subject-accent)] bg-[var(--subject-accent-soft)]'
                        : 'border-[var(--border-hairline)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)]',
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[var(--ink-primary)]">
                        合并保留（merge）
                      </span>
                      <Badge tone="ok" size="sm">
                        推荐
                      </Badge>
                    </div>
                    <span className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      取已掌握与错题集合并集
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={importMode === 'replace'}
                    onClick={() => setImportMode('replace')}
                    className={cn(
                      'flex min-h-[44px] cursor-pointer flex-col items-start rounded-[var(--p-radius-md)] border p-3 text-left transition-[border-color,background-color] duration-[140ms]',
                      importMode === 'replace'
                        ? 'border-[var(--status-warn)] bg-[var(--status-warn-soft)]'
                        : 'border-[var(--border-hairline)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)]',
                    )}
                  >
                    <span className="text-sm font-semibold text-[var(--ink-primary)]">
                      覆盖写入（replace）
                    </span>
                    <span className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      先清空备份对应范围再写入
                    </span>
                  </button>
                </div>
                {importMode === 'replace' ? (
                  <p className="flex items-start gap-2 rounded-[var(--p-radius-sm)] border border-[var(--status-warn)] bg-[var(--status-warn-soft)] px-3 py-2 text-xs text-[var(--status-warn)]">
                    <TriangleExclamationPoint
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>覆盖模式将移除本地对应范围的原有记录，建议提前导出一份当前备份。</span>
                  </p>
                ) : null}
              </fieldset>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="backup-json-textarea"
                    className="text-xs font-semibold text-[var(--ink-secondary)]"
                  >
                    上传文件或直接粘贴 JSON 备份内容
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json,application/json"
                      className="hidden"
                      onChange={(e) => void handleFileChange(e)}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <FileBraces className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>选择 .json 文件</span>
                    </Button>
                  </div>
                </div>
                {selectedFileName ? (
                  <p className="mono text-xs text-[var(--ink-muted)]">
                    已载入文件：{selectedFileName}
                  </p>
                ) : null}
                <Textarea
                  id="backup-json-textarea"
                  value={importText}
                  invalid={Boolean(importError)}
                  onChange={(e) => {
                    setImportText(e.target.value);
                    if (importError) setImportError(null);
                  }}
                  placeholder='{"schemaVersion": 1, "app": "UESTCFinalsHub", "scope": "all", "progress": { ... }}'
                  className="mono min-h-[140px] text-xs"
                />
              </div>

              {importError ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-[var(--p-radius-md)] border border-[var(--status-warn)] bg-[var(--status-warn-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--status-warn)]"
                >
                  <TriangleExclamationPoint
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{importError}</span>
                </div>
              ) : null}

              {importResult ? (
                <div
                  role="status"
                  className="rounded-[var(--p-radius-md)] border border-[var(--status-ok)] bg-[var(--status-ok-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--status-ok)]"
                >
                  导入成功（{importResult.mode === 'merge' ? '合并' : '覆盖'}）：已更新{' '}
                  <strong className="mono">{importResult.importedSubjects.length}</strong> 门课程，累计已掌握{' '}
                  <strong className="mono">{importResult.totalMastered}</strong> 个考点、错题{' '}
                  <strong className="mono">{importResult.totalWrong}</strong> 道。
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* 仅在导入页签展示提交操作栏（关闭操作统一使用弹窗右上角 × 或 Esc） */}
        {activeTab === 'import' ? (
          <DialogFooter>
            <Button
              variant={importMode === 'replace' ? 'danger' : 'primary'}
              disabled={busy}
              onClick={() => void handleImportSubmit()}
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>{busy ? '校验导入中…' : '执行导入'}</span>
            </Button>
          </DialogFooter>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
