import { useCallback, useMemo, useState, type CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Cpu,
  Database,
  FlaskConical,
  Layers,
  Network,
  Search,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import type { SubjectMeta } from '@/types/subject';
import { SUBJECT_REGISTRY } from '@/subjects/registry';
import { useAllSubjectsSummary } from '@/storage/progress';
import { useTheme } from '@/lib/theme';
import { DURATION_FAST, EASE_ENTER } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { Badge, Button, ProgressBar } from '@/components/ui';
import { BackupDialog, CommandPalette, ThemeToggle } from '@/components/shell';

const SUBJECT_ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  Cpu,
  Network,
};

function getSubjectIcon(iconName: string): LucideIcon {
  return SUBJECT_ICON_MAP[iconName] ?? BookOpen;
}

function getSubjectCssVars(
  subject: SubjectMeta,
  resolvedTheme: 'light' | 'dark',
): CSSProperties {
  const isDark = resolvedTheme === 'dark';
  return {
    '--subject-accent': isDark ? subject.theme.accentDark : subject.theme.accentLight,
    '--subject-accent-soft': isDark
      ? subject.theme.accentSoftDark
      : subject.theme.accentSoftLight,
    '--subject-on-accent': isDark
      ? subject.theme.onAccentDark
      : subject.theme.onAccentLight,
  } as CSSProperties;
}

/** 建筑蓝图虚线网格背景（仅引用语义 Token，零硬编码 hex） */
const BLUEPRINT_BG_STYLE: CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(0deg, transparent, transparent 23px, var(--border-hairline) 23px, var(--border-hairline) 24px), ' +
    'repeating-linear-gradient(90deg, transparent, transparent 23px, var(--border-hairline) 23px, var(--border-hairline) 24px)',
};

/**
 * 多科目课程大厅首页（Swiss Modernism 2.0 12 列建筑网格）
 */
export function PortalHome() {
  const navigate = useNavigate();
  const { resolvedTheme } = useTheme();
  const { summaries, isReady } = useAllSubjectsSummary();

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);

  const activeSubjects = useMemo(
    () => SUBJECT_REGISTRY.filter((s) => s.status === 'active'),
    [],
  );

  const aggregate = useMemo(() => {
    let mastered = 0;
    let totalKps = 0;
    let wrong = 0;
    for (const subject of activeSubjects) {
      totalKps += subject.stats.knowledgePoints;
      const summary = summaries[subject.id];
      if (summary) {
        mastered += summary.masteredCount;
        wrong += summary.wrongCount;
      }
    }
    return {
      activeCount: activeSubjects.length,
      mastered,
      totalKps,
      wrong,
    };
  }, [activeSubjects, summaries]);

  const handleOpenSubject = useCallback(
    (subjectId: string) => {
      navigate(`/subject/${subjectId}/learn`);
    },
    [navigate],
  );

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      {/* 简洁建筑感吸顶顶栏 */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex min-h-[44px] cursor-pointer items-center gap-3 text-left"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--p-radius-md)] bg-[var(--accent-primary)] text-[var(--ink-on-accent)]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
              >
                <rect x="4" y="4" width="7" height="7" />
                <rect x="13" y="4" width="7" height="7" />
                <rect x="4" y="13" width="7" height="7" />
                <path d="M13 16.5H20M16.5 13V20" />
              </svg>
            </span>
            <span className="min-w-0">
              <span className="mono block truncate text-sm font-bold tracking-tight text-[var(--ink-primary)]">
                UESTCFinalsHub
              </span>
              <span className="hidden truncate text-[11px] text-[var(--ink-muted)] sm:block">
                电子科技大学期末复习工作台
              </span>
            </span>
          </button>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPaletteOpen(true)}
              aria-label="打开全局搜索命令面板"
              className="gap-2.5 text-[var(--ink-muted)] sm:min-w-[11rem] sm:justify-between"
            >
              <span className="inline-flex items-center gap-1.5">
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">检索课程与操作</span>
              </span>
              <kbd className="mono hidden rounded-[var(--p-radius-sm)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--ink-muted)] sm:inline-block">
                ⌘K
              </kbd>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setBackupOpen(true)}
              aria-label="打开数据备份与恢复"
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">备份</span>
            </Button>

            <ThemeToggle compact />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        {/* Swiss 刊头概览行 */}
        <section className="mb-8 grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
              MULTI-SUBJECT STUDY WORKSPACE · OFFLINE-FIRST
            </p>
            <h1 className="font-serif-title mt-2.5 text-balance text-3xl font-bold leading-tight text-[var(--ink-primary)] sm:text-4xl">
              电子科技大学期末复习工作台
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              统一整合深度精讲、逐字节交互演练、题库强化与速记闪卡。学习进度按课程命名空间保存在本地，全程静音、离线可用。
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:col-span-5">
            <div className="rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-3">
              <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                已上线课程
              </p>
              <p className="mono mt-1 text-2xl font-bold text-[var(--ink-primary)] tabular-nums">
                {aggregate.activeCount}
                <span className="ml-1 text-xs font-medium text-[var(--ink-muted)]">
                  / {SUBJECT_REGISTRY.length}
                </span>
              </p>
            </div>
            <div className="rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-3">
              <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                累计已掌握
              </p>
              <p className="mono mt-1 text-2xl font-bold text-[var(--status-ok)] tabular-nums">
                {isReady ? aggregate.mastered : '–'}
                <span className="ml-1 text-xs font-medium text-[var(--ink-muted)]">
                  / {aggregate.totalKps}
                </span>
              </p>
            </div>
            <div className="rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-3">
              <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                待攻克错题
              </p>
              <p className="mono mt-1 text-2xl font-bold text-[var(--status-warn)] tabular-nums">
                {isReady ? aggregate.wrong : '–'}
              </p>
            </div>
          </div>
        </section>

        {/* 12 列 Swiss Grid 科目卡片矩阵 */}
        <section aria-label="课程工作台列表" className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {SUBJECT_REGISTRY.map((subject, idx) => {
            const Icon = getSubjectIcon(subject.icon);
            const summary = summaries[subject.id];
            const isActive = subject.status === 'active';

            if (isActive) {
              const mastered = summary?.masteredCount ?? 0;
              const wrong = summary?.wrongCount ?? 0;
              const totalKps = subject.stats.knowledgePoints;
              const percent = totalKps > 0 ? Math.round((mastered / totalKps) * 100) : 0;
              const continuePath = summary?.lastActiveKpId
                ? `/subject/${subject.id}/learn?kp=${encodeURIComponent(summary.lastActiveKpId)}`
                : `/subject/${subject.id}/learn`;

              return (
                <motion.article
                  key={subject.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: DURATION_FAST + 0.06,
                    delay: idx * 0.04,
                    ease: EASE_ENTER,
                  }}
                  style={getSubjectCssVars(subject, resolvedTheme)}
                  className="relative flex flex-col overflow-hidden rounded-[var(--p-radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-[var(--shadow-xs)] md:col-span-12 lg:col-span-6"
                >
                  {/* 顶部科目专属色条 */}
                  <div
                    aria-hidden="true"
                    className="h-1 w-full bg-[var(--subject-accent)]"
                  />

                  <div className="flex flex-1 flex-col p-6">
                    {/* 眉题与状态 */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--p-radius-md)] bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="mono block text-xs font-semibold text-[var(--subject-accent)]">
                            {subject.code}
                          </span>
                          <span className="block text-xs text-[var(--ink-muted)]">
                            {subject.term}
                          </span>
                        </div>
                      </div>
                      <Badge tone="ok" size="sm">
                        已上线
                      </Badge>
                    </div>

                    {/* 课程标题与简介 */}
                    <h2 className="font-serif-title mt-5 text-2xl font-bold leading-snug text-[var(--ink-primary)]">
                      {subject.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {subject.description}
                    </p>

                    {subject.tags && subject.tags.length > 0 ? (
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {subject.tags.map((tag) => (
                          <Badge key={tag} tone="subject" size="sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    ) : null}

                    {/* 实时 IndexedDB 掌握度 */}
                    <div className="mt-6 rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4">
                      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--ink-secondary)]">
                          已掌握{' '}
                          <strong className="mono text-sm text-[var(--ink-primary)] tabular-nums">
                            {isReady ? mastered : '–'}
                          </strong>{' '}
                          <span className="mono text-[var(--ink-muted)] tabular-nums">
                            / {totalKps}
                          </span>
                        </span>
                        <div className="flex items-center gap-3">
                          {wrong > 0 ? (
                            <button
                              type="button"
                              onClick={() =>
                                navigate(`/subject/${subject.id}/practice?mode=wrong`)
                              }
                              className="cursor-pointer text-xs font-semibold text-[var(--status-warn)] underline-offset-4 hover:underline"
                            >
                              待攻克错题 <span className="mono tabular-nums">{wrong}</span>
                            </button>
                          ) : (
                            <span className="text-xs text-[var(--ink-muted)]">
                              待攻克错题 <span className="mono tabular-nums">0</span>
                            </span>
                          )}
                          <span className="mono text-xs font-bold text-[var(--subject-accent)] tabular-nums">
                            {isReady ? `${percent}%` : '–'}
                          </span>
                        </div>
                      </div>
                      <ProgressBar
                        value={isReady ? mastered : 0}
                        max={totalKps}
                        label={`${subject.shortName}掌握度`}
                        size="sm"
                        tone="subject"
                      />
                    </div>

                    {/* 课程规模统计 */}
                    <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
                      {[
                        { label: '专题', value: subject.stats.modules },
                        { label: '考点', value: subject.stats.knowledgePoints },
                        { label: '题量', value: subject.stats.questions },
                        { label: '闪卡', value: subject.stats.flashcards },
                        { label: '演练台', value: subject.stats.labs },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-[var(--p-radius-sm)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2.5 py-2 text-center"
                        >
                          <p className="mono text-base font-bold text-[var(--ink-primary)] tabular-nums">
                            {stat.value}
                          </p>
                          <p className="text-[11px] text-[var(--ink-muted)]">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* 快捷跳转操作区 */}
                    <div className="mt-auto grid grid-cols-2 gap-2.5 pt-6 sm:flex sm:flex-wrap">
                      <Button
                        variant="primary"
                        size="md"
                        onClick={() => navigate(continuePath)}
                        className="col-span-2 sm:flex-1"
                      >
                        <span>
                          {summary?.lastActiveKpId ? '继续学习' : '进入精讲'}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Button
                        variant="outline"
                        size="md"
                        onClick={() => navigate(`/subject/${subject.id}/practice`)}
                      >
                        <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                        <span>专项练习</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="md"
                        onClick={() => navigate(`/subject/${subject.id}/labs`)}
                      >
                        <FlaskConical className="h-4 w-4" aria-hidden="true" />
                        <span>演练台</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="md"
                        onClick={() => navigate(`/subject/${subject.id}/flashcards`)}
                        className="col-span-2 sm:col-span-1"
                      >
                        <Layers className="h-4 w-4" aria-hidden="true" />
                        <span>速记闪卡</span>
                      </Button>
                    </div>
                  </div>
                </motion.article>
              );
            }

            /* 筹备中课程：建筑蓝图虚线网格风占位卡 */
            return (
              <motion.article
                key={subject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: DURATION_FAST + 0.06,
                  delay: idx * 0.04,
                  ease: EASE_ENTER,
                }}
                style={BLUEPRINT_BG_STYLE}
                className={cn(
                  'relative flex flex-col justify-between overflow-hidden rounded-[var(--p-radius-lg)] ' +
                    'border border-dashed border-[var(--border-strong)] bg-[var(--surface-canvas)] p-6 ' +
                    'md:col-span-6 lg:col-span-3',
                )}
              >
                <div className="rounded-[var(--p-radius-md)] bg-canvas/92 p-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--p-radius-md)] border border-dashed border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--ink-muted)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <Badge tone="neutral" size="sm">
                      筹备中
                    </Badge>
                  </div>

                  <p className="mono mt-5 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    {subject.code}
                  </p>
                  <h2 className="font-serif-title mt-1.5 text-xl font-bold text-[var(--ink-primary)]">
                    {subject.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {subject.description}
                  </p>

                  {subject.tags && subject.tags.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {subject.tags.map((tag) => (
                        <Badge key={tag} tone="neutral" size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="mt-8 flex items-center justify-between gap-2 border-t border-dashed border-[var(--border-strong)] pt-4">
                  <span className="mono text-[11px] text-[var(--ink-muted)]">
                    待接入课程包
                  </span>
                  <span className="mono text-[11px] text-[var(--ink-muted)]">
                    SLOT · 0{idx}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </section>

        {/* 极简底部说明 */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--ink-muted)]">
          <p>
            本地持久化：IndexedDB（<span className="mono">uestc_finals_hub_db</span>）按课程隔离 · 支持 JSON 导入导出备份
          </p>
          <p className="mono">SWISS GRID · ZERO AUDIO · OFFLINE PWA</p>
        </footer>
      </main>

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        onNavigateHome={() => navigate('/')}
        onSelectSubject={handleOpenSubject}
        onOpenBackup={() => setBackupOpen(true)}
      />

      <BackupDialog open={backupOpen} onOpenChange={setBackupOpen} />
    </div>
  );
}

export default PortalHome;
