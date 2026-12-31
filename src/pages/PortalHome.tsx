import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Binary,
  BookOpen,
  Bug,
  Building2,
  Cable,
  ChevronDown,
  ClipboardCheck,
  Cpu,
  Database,
  FlaskConical,
  GraduationCap,
  Landmark,
  Layers,
  Network,
  Scale,
  ScrollText,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sigma,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import type { SubjectMeta } from '@/types/subject';
import { SUBJECT_REGISTRY } from '@/subjects/registry';
import { useAllSubjectsSummary } from '@/storage/progress';
import { useTheme } from '@/lib/theme';
import { DURATION_FAST, EASE_ENTER, SPRING_SNAPPY } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { Badge, Button, ProgressBar } from '@/components/ui';
import { BackupDialog, CommandPalette, ThemeToggle } from '@/components/shell';

/** 课程图标映射表（覆盖已上线、筹备中与后续新增学院课程常用图标） */
const SUBJECT_ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  ShieldAlert,
  Bug,
  Cpu,
  Network,
  Terminal,
  Server,
  Cable,
  Sigma,
  Binary,
  BookOpen,
  Landmark,
  GraduationCap,
  Scale,
  ScrollText,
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

/** 全部学院筛选哨兵值 */
const ALL_COLLEGES = '__ALL__';

/** 按开课学院分组后的课程目录项 */
interface CollegeGroup {
  college: string;
  subjects: SubjectMeta[];
  activeSubjects: SubjectMeta[];
  comingSoonSubjects: SubjectMeta[];
}

/**
 * 课程成绩构成展示卡（内嵌于已上线课程卡右栏，flex-1 撑满剩余高度与左栏严格等高）
 */
function SubjectGradingPanel({
  subject,
  className,
}: {
  subject: SubjectMeta;
  className?: string;
}) {
  const { grading } = subject;

  return (
    <div
      className={cn(
        'flex flex-1 flex-col justify-between rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-3.5',
        className,
      )}
    >
      {/* 上半部分：标题 + 成绩分项紧密排布 */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
            <Scale
              className="h-3.5 w-3.5 text-[var(--subject-accent)]"
              aria-hidden="true"
            />
            <span>成绩构成</span>
          </span>
          <span className="rounded-[var(--p-radius-sm)] bg-[var(--subject-accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--subject-accent)]">
            {grading.summary}
          </span>
        </div>

        <ul className="mt-2 space-y-2">
          {grading.items.map((item) => (
            <li
              key={`${subject.id}-${item.label}`}
              className="flex flex-col gap-0.5 text-xs sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
            >
              <div className="min-w-0">
                <span className="font-semibold text-[var(--ink-primary)]">
                  {item.label}
                </span>
                {item.note ? (
                  <span className="ml-1.5 text-[11px] text-[var(--ink-muted)]">
                    {item.note}
                  </span>
                ) : null}
              </div>
              <span className="mono shrink-0 self-start rounded-[var(--p-radius-sm)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-bold text-[var(--ink-primary)] tabular-nums sm:self-auto">
                {item.weight}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* 下半部分：来源与备注借弹性间距贴底，与左栏底部操作按钮基线齐平 */}
      {grading.note ? (
        <p className="mt-auto border-t border-dashed border-[var(--border-hairline)] pt-2.5 text-[11px] leading-relaxed text-[var(--ink-muted)]">
          {grading.note}
        </p>
      ) : null}
    </div>
  );
}

/**
 * 多科目课程大厅首页
 * - Swiss Modernism 2.0 宽屏建筑网格 + 按开课学院动态分组目录（支持学院下拉展开具体课程）
 * - 全部活跃课程卡与筹备中蓝图卡统一全宽 12 栏横向精排版，左右严格等高 + 强分组疏密节奏
 */
export function PortalHome() {
  const navigate = useNavigate();
  const { resolvedTheme } = useTheme();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const { summaries, isReady } = useAllSubjectsSummary();

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState<string>(ALL_COLLEGES);
  const [highlightedSubjectId, setHighlightedSubjectId] = useState<string | null>(
    null,
  );
  const highlightTimerRef = useRef<number | null>(null);
  const scrollRafRef = useRef<number | null>(null);

  const activeSubjects = useMemo(
    () => SUBJECT_REGISTRY.filter((s) => s.status === 'active'),
    [],
  );

  // 动态按 subject.college 分组，后续新增任意开课学院自动归类，无需硬编码列表
  const collegeGroups = useMemo<CollegeGroup[]>(() => {
    const map = new Map<string, SubjectMeta[]>();
    for (const subject of SUBJECT_REGISTRY) {
      const list = map.get(subject.college);
      if (list) {
        list.push(subject);
      } else {
        map.set(subject.college, [subject]);
      }
    }
    return Array.from(map.entries()).map(([college, subjects]) => ({
      college,
      subjects,
      activeSubjects: subjects.filter((s) => s.status === 'active'),
      comingSoonSubjects: subjects.filter((s) => s.status !== 'active'),
    }));
  }, []);

  // 开课学院目录默认仅展开首个学院分组
  const [expandedColleges, setExpandedColleges] = useState<Set<string>>(() => {
    const first = collegeGroups[0]?.college;
    return first ? new Set([first]) : new Set();
  });

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const visibleGroups = useMemo(
    () =>
      selectedCollege === ALL_COLLEGES
        ? collegeGroups
        : collegeGroups.filter((g) => g.college === selectedCollege),
    [collegeGroups, selectedCollege],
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
      collegeCount: collegeGroups.length,
      mastered,
      totalKps,
      wrong,
    };
  }, [activeSubjects, collegeGroups.length, summaries]);

  const handleOpenSubject = useCallback(
    (subjectId: string) => {
      navigate(`/subject/${subjectId}/learn`);
    },
    [navigate],
  );

  const handleSelectCollege = useCallback((college: string) => {
    setSelectedCollege(college);
    if (college !== ALL_COLLEGES) {
      setExpandedColleges((prev) => {
        if (prev.has(college)) return prev;
        const next = new Set(prev);
        next.add(college);
        return next;
      });
    }
  }, []);

  const toggleCollegeExpanded = useCallback((college: string) => {
    setExpandedColleges((prev) => {
      const next = new Set(prev);
      if (next.has(college)) next.delete(college);
      else next.add(college);
      return next;
    });
  }, []);

  // 点击学院目录中的具体课程：已上线直接进入精讲；筹备中平滑滚动并短暂高亮右侧卡片
  const handleDirectorySubjectClick = useCallback(
    (subject: SubjectMeta) => {
      if (subject.status === 'active') {
        navigate(`/subject/${subject.id}/learn`);
        return;
      }

      if (selectedCollege !== ALL_COLLEGES && selectedCollege !== subject.college) {
        setSelectedCollege(subject.college);
      }

      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }

      // 等待学院筛选/展开完成重渲染后再定位：使用逐帧重试替代固定 40ms 定时，避免 DOM 尚未挂载时丢失滚动
      let attempts = 0;
      const tryScroll = () => {
        const el = document.getElementById(`portal-subject-${subject.id}`);
        if (el) {
          scrollRafRef.current = null;
          el.scrollIntoView({
            behavior: shouldReduceMotion ? 'auto' : 'smooth',
            block: 'center',
          });
          setHighlightedSubjectId(subject.id);
          highlightTimerRef.current = window.setTimeout(() => {
            setHighlightedSubjectId(null);
          }, 1800);
          return;
        }
        if (attempts < 30) {
          attempts += 1;
          scrollRafRef.current = window.requestAnimationFrame(tryScroll);
        } else {
          scrollRafRef.current = null;
        }
      };
      scrollRafRef.current = window.requestAnimationFrame(tryScroll);
    },
    [navigate, selectedCollege, shouldReduceMotion],
  );

  /** 渲染学院目录展开后的具体课程子列表（桌面侧栏与移动端共用） */
  const renderCollegeCourseList = (group: CollegeGroup) => (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
      className="mt-1 space-y-0.5 border-l border-[var(--border-hairline)] pl-2.5 ml-3"
    >
      {group.subjects.map((subject) => {
        const SubjectIcon = getSubjectIcon(subject.icon);
        const isActive = subject.status === 'active';
        const summary = summaries[subject.id];
        const mastered = summary?.masteredCount ?? 0;
        const totalKps = subject.stats.knowledgePoints;
        const percent =
          totalKps > 0 ? Math.round((mastered / totalKps) * 100) : 0;

        return (
          <button
            key={`dir-${subject.id}`}
            type="button"
            onClick={() => handleDirectorySubjectClick(subject)}
            style={getSubjectCssVars(subject, resolvedTheme)}
            className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--p-radius-sm)] px-2 py-1.5 text-left text-xs transition-colors duration-[140ms] hover:bg-[var(--surface-subtle)]"
          >
            <span className="flex min-w-0 items-center gap-1.5">
              <SubjectIcon
                className="h-3.5 w-3.5 shrink-0 text-[var(--subject-accent)]"
                aria-hidden="true"
              />
              <span className="truncate font-medium text-[var(--ink-primary)]">
                {subject.shortName}
              </span>
            </span>
            {isActive ? (
              <span className="mono shrink-0 rounded bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[10.5px] font-semibold text-[var(--subject-accent)] tabular-nums">
                {isReady ? `${percent}%` : '–'}
              </span>
            ) : (
              <span className="shrink-0 rounded border border-dashed border-[var(--border-strong)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--ink-muted)]">
                筹备中
              </span>
            )}
          </button>
        );
      })}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      {/* 简洁建筑感吸顶顶栏（与主体共用宽屏容器比例） */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1640px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 xl:px-10">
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
              className="gap-2.5 text-[var(--ink-muted)] sm:min-w-[11.5rem] sm:justify-between"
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

      <main className="mx-auto max-w-[1640px] px-4 pb-16 pt-8 sm:px-6 sm:pt-10 lg:px-8 xl:px-10">
        {/* Swiss 刊头概览行 */}
        <section className="mb-8 grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
              MULTI-SUBJECT STUDY WORKSPACE · OFFLINE-FIRST
            </p>
            <h1 className="font-serif-title mt-2 text-balance text-3xl font-bold leading-tight text-[var(--ink-primary)] sm:text-4xl">
              电子科技大学期末复习工作台
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
              按开课学院系统归档课程复习包，统一整合深度精讲、交互演练台、题库强化与速记闪卡，并附各科成绩构成说明。学习进度按课程独立保存在本地，全程静音、离线可用。
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-5">
            <div className="rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-3 shadow-[var(--shadow-xs)]">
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
            <div className="rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-3 shadow-[var(--shadow-xs)]">
              <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                收录学院
              </p>
              <p className="mono mt-1 text-2xl font-bold text-[var(--accent-primary)] tabular-nums">
                {aggregate.collegeCount}
              </p>
            </div>
            <div className="rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-3 shadow-[var(--shadow-xs)]">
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
            <div className="rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-3 shadow-[var(--shadow-xs)]">
              <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                待攻克错题
              </p>
              <p className="mono mt-1 text-2xl font-bold text-[var(--status-warn)] tabular-nums">
                {isReady ? aggregate.wrong : '–'}
              </p>
            </div>
          </div>
        </section>

        {/* 中小屏开课学院目录与下拉筛选区（xl 以上由左侧粘性学院目录栏承载） */}
        <section aria-label="按开课学院筛选课程" className="mb-6 xl:hidden">
          <div className="overflow-hidden rounded-[var(--p-radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-[var(--shadow-xs)]">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-4 py-2.5">
              <h2 className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
                <Building2
                  className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>开课学院目录</span>
              </h2>
              <span className="mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                {collegeGroups.length} 院 · {SUBJECT_REGISTRY.length} 门课程
              </span>
            </div>

            <div className="space-y-1.5 p-2.5">
              <button
                type="button"
                aria-pressed={selectedCollege === ALL_COLLEGES}
                onClick={() => handleSelectCollege(ALL_COLLEGES)}
                className={cn(
                  'flex min-h-[38px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--p-radius-md)] border px-3 py-1.5 text-left text-xs font-semibold transition-colors duration-[140ms]',
                  selectedCollege === ALL_COLLEGES
                    ? 'border-[var(--accent-primary)]/40 bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'border-transparent text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]',
                )}
              >
                <span className="flex items-center gap-2">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>全部学院</span>
                </span>
                <span className="mono rounded bg-[var(--surface-card)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--ink-primary)] tabular-nums">
                  {SUBJECT_REGISTRY.length}
                </span>
              </button>

              {collegeGroups.map((group) => {
                const active = selectedCollege === group.college;
                const isExpanded = expandedColleges.has(group.college);
                return (
                  <div key={`mobile-dir-${group.college}`}>
                    <div
                      className={cn(
                        'flex items-stretch gap-1 rounded-[var(--p-radius-md)] border transition-colors duration-[140ms]',
                        active
                          ? 'border-[var(--accent-primary)]/40 bg-[var(--accent-soft)]'
                          : 'border-transparent hover:bg-[var(--surface-subtle)]',
                      )}
                    >
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSelectCollege(group.college)}
                        className={cn(
                          'flex min-h-[38px] min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs',
                          active
                            ? 'font-semibold text-[var(--accent-primary)]'
                            : 'font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]',
                        )}
                      >
                        <span className="min-w-0 flex-1 leading-snug text-pretty">
                          {group.college}
                        </span>
                        <span className="mono shrink-0 rounded bg-[var(--surface-card)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--ink-primary)] tabular-nums">
                          {group.subjects.length}
                        </span>
                      </button>

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-label={
                          isExpanded
                            ? `收起${group.college}课程列表`
                            : `展开${group.college}课程列表`
                        }
                        onClick={() => toggleCollegeExpanded(group.college)}
                        className="inline-flex min-h-[38px] min-w-[36px] shrink-0 cursor-pointer items-center justify-center rounded-r-[var(--p-radius-md)] text-[var(--ink-muted)] transition-colors duration-[140ms] hover:text-[var(--ink-primary)]"
                      >
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 transition-transform duration-150',
                            isExpanded && 'rotate-180',
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isExpanded ? renderCollegeCourseList(group) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 宽屏建筑布局：左侧粘性学院目录索引 + 右侧按学院分组课程区 */}
        <div className="grid grid-cols-1 items-start gap-7 xl:grid-cols-[296px_minmax(0,1fr)] 2xl:grid-cols-[316px_minmax(0,1fr)]">
          {/* 桌面宽屏左侧：开课学院目录索引栏（支持独立下拉展开具体课程） */}
          <aside
            aria-label="开课学院目录"
            className="sticky top-24 hidden space-y-4 xl:block"
          >
            <div className="overflow-hidden rounded-[var(--p-radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-[var(--shadow-xs)]">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-4 py-3">
                <span className="flex items-center gap-2 text-xs font-bold text-[var(--ink-primary)]">
                  <Building2
                    className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>开课学院目录</span>
                </span>
                <span className="mono text-[11px] font-semibold text-[var(--ink-muted)] tabular-nums">
                  {collegeGroups.length} 院
                </span>
              </div>

              <div role="tablist" aria-label="开课学院筛选" className="space-y-1 p-2.5">
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCollege === ALL_COLLEGES}
                  onClick={() => handleSelectCollege(ALL_COLLEGES)}
                  className={cn(
                    'relative isolate flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--p-radius-md)] px-3 py-2.5 text-left text-xs font-semibold transition-colors duration-[140ms]',
                    selectedCollege === ALL_COLLEGES
                      ? 'text-[var(--accent-primary)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]',
                  )}
                >
                  {selectedCollege === ALL_COLLEGES ? (
                    <motion.span
                      layoutId="portal-college-rail-indicator"
                      transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
                      className="pointer-events-none absolute inset-0 z-0 rounded-[var(--p-radius-md)] border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10 flex items-center gap-2">
                    <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>全部学院</span>
                  </span>
                  <span className="mono relative z-10 rounded bg-[var(--surface-card)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--ink-primary)] tabular-nums">
                    {SUBJECT_REGISTRY.length}
                  </span>
                </button>

                {collegeGroups.map((group) => {
                  const active = selectedCollege === group.college;
                  const isExpanded = expandedColleges.has(group.college);
                  return (
                    <div key={group.college}>
                      <div
                        className={cn(
                          'relative isolate flex items-stretch gap-0.5 rounded-[var(--p-radius-md)] transition-colors duration-[140ms]',
                          !active && 'hover:bg-[var(--surface-subtle)]',
                        )}
                      >
                        {active ? (
                          <motion.span
                            layoutId="portal-college-rail-indicator"
                            transition={
                              shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                            }
                            className="pointer-events-none absolute inset-0 z-0 rounded-[var(--p-radius-md)] border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)]"
                            aria-hidden="true"
                          />
                        ) : null}

                        {/* 左侧文字点击区：切换当前学院筛选 */}
                        <button
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => handleSelectCollege(group.college)}
                          className={cn(
                            'relative z-10 flex min-w-0 flex-1 cursor-pointer items-start justify-between gap-2 px-3 py-2.5 text-left text-xs transition-colors duration-[140ms]',
                            active
                              ? 'font-semibold text-[var(--accent-primary)]'
                              : 'font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]',
                          )}
                        >
                          <span className="min-w-0 flex-1 leading-snug">
                            <span className="block text-pretty">{group.college}</span>
                            <span className="mono mt-1 block text-[10.5px] font-normal text-[var(--ink-muted)] tabular-nums">
                              已上线 {group.activeSubjects.length} / {group.subjects.length} 门
                            </span>
                          </span>
                          <span className="mono mt-0.5 shrink-0 rounded bg-[var(--surface-card)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--ink-primary)] tabular-nums">
                            {group.subjects.length}
                          </span>
                        </button>

                        {/* 右侧独立下拉箭头：展开或收起该学院具体课程列表 */}
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-label={
                            isExpanded
                              ? `收起${group.college}课程列表`
                              : `展开${group.college}课程列表`
                          }
                          onClick={() => toggleCollegeExpanded(group.college)}
                          className="relative z-10 inline-flex w-8 shrink-0 cursor-pointer items-center justify-center rounded-r-[var(--p-radius-md)] text-[var(--ink-muted)] transition-colors duration-[140ms] hover:text-[var(--ink-primary)]"
                        >
                          <ChevronDown
                            className={cn(
                              'h-3.5 w-3.5 transition-transform duration-150',
                              isExpanded && 'rotate-180',
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {isExpanded ? renderCollegeCourseList(group) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[var(--p-radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--ink-primary)]">
                <Scale
                  className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>成绩构成与复习权重</span>
              </div>
              <p className="mt-1.5 text-[11.5px] text-[var(--ink-muted)]">
                展开学院目录可直达任意课程；每门课程卡片与工作台顶栏均展示开课学院与成绩构成细则。
              </p>
            </div>
          </aside>

          {/* 右侧主体：按开课学院分组的课程目录 */}
          <div className="min-w-0 space-y-10">
            {visibleGroups.map((group) => (
              <section
                key={group.college}
                aria-label={`${group.college}课程目录`}
                className="space-y-5"
              >
                {/* 学院分组标题条 */}
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-hairline)] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--p-radius-md)] bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-serif-title text-xl font-bold leading-snug text-[var(--ink-primary)] sm:text-2xl">
                        {group.college}
                      </h2>
                      <p className="mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                        共收录 {group.subjects.length} 门课程 · 已上线{' '}
                        {group.activeSubjects.length} 门
                        {group.comingSoonSubjects.length > 0
                          ? ` · 筹备中 ${group.comingSoonSubjects.length} 门`
                          : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {group.activeSubjects.length > 0 ? (
                      <Badge tone="ok" size="sm">
                        可复习 {group.activeSubjects.length} 门
                      </Badge>
                    ) : null}
                    {group.comingSoonSubjects.length > 0 ? (
                      <Badge tone="neutral" size="sm">
                        筹备中 {group.comingSoonSubjects.length} 门
                      </Badge>
                    ) : null}
                  </div>
                </div>

                {/* 已上线课程区：全宽 12 栏横向精排版，左右严格等高 + 强分组疏密节奏 */}
                {group.activeSubjects.length > 0 ? (
                  <div className="grid grid-cols-1 gap-5">
                    {group.activeSubjects.map((subject, idx) => {
                      const Icon = getSubjectIcon(subject.icon);
                      const summary = summaries[subject.id];
                      const mastered = summary?.masteredCount ?? 0;
                      const wrong = summary?.wrongCount ?? 0;
                      const totalKps = subject.stats.knowledgePoints;
                      const percent =
                        totalKps > 0 ? Math.round((mastered / totalKps) * 100) : 0;
                      const continuePath = summary?.lastActiveKpId
                        ? `/subject/${subject.id}/learn?kp=${encodeURIComponent(summary.lastActiveKpId)}`
                        : `/subject/${subject.id}/learn`;
                      const isHighlighted = highlightedSubjectId === subject.id;

                      return (
                        <motion.article
                          key={subject.id}
                          id={`portal-subject-${subject.id}`}
                          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: DURATION_FAST + 0.05,
                            delay: shouldReduceMotion ? 0 : idx * 0.04,
                            ease: EASE_ENTER,
                          }}
                          style={getSubjectCssVars(subject, resolvedTheme)}
                          className={cn(
                            'relative flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--p-radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-[var(--shadow-xs)] transition-[box-shadow,border-color] duration-200',
                            isHighlighted &&
                              'border-[var(--subject-accent)] ring-2 ring-[var(--subject-accent)] ring-offset-2 ring-offset-[var(--surface-canvas)]',
                          )}
                        >
                          {/* 顶部科目专属色条 */}
                          <div
                            aria-hidden="true"
                            className="h-1 w-full bg-[var(--subject-accent)]"
                          />

                          <div className="grid flex-1 grid-cols-1 gap-5 p-5 lg:grid-cols-12 lg:items-stretch lg:gap-6">
                            {/* 左栏：顶栏元信息 → 紧凑课程摘要组 → 明显呼吸间距 → 紧凑底部行动组 */}
                            <div className="flex flex-col lg:col-span-7">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--p-radius-md)] bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]">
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

                              {/* 课程摘要组：标题、简介、标签紧密贴合 */}
                              <div className="mt-3.5">
                                <h3 className="font-serif-title text-[22px] font-bold leading-snug text-[var(--ink-primary)]">
                                  {subject.name}
                                </h3>
                                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                                  {subject.description}
                                </p>

                                {subject.tags && subject.tags.length > 0 ? (
                                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                                    {subject.tags.map((tag) => (
                                      <Badge key={tag} tone="subject" size="sm">
                                        {tag}
                                      </Badge>
                                    ))}
                                  </div>
                                ) : null}
                              </div>

                              {/* 底部行动组：与摘要组拉开明显呼吸间距，统计格与按钮紧凑绑定并贴底对齐 */}
                              <div className="mt-auto pt-5">
                                <div
                                  className={cn(
                                    'grid gap-2',
                                    subject.stats.labs > 0
                                      ? 'grid-cols-3 sm:grid-cols-5'
                                      : 'grid-cols-2 sm:grid-cols-4',
                                  )}
                                >
                                  {[
                                    { label: '专题', value: subject.stats.modules },
                                    { label: '考点', value: subject.stats.knowledgePoints },
                                    { label: '题量', value: subject.stats.questions },
                                    { label: '闪卡', value: subject.stats.flashcards },
                                    ...(subject.stats.labs > 0
                                      ? [{ label: '演练台', value: subject.stats.labs }]
                                      : []),
                                  ].map((stat) => (
                                    <div
                                      key={stat.label}
                                      className="rounded-[var(--p-radius-sm)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-center"
                                    >
                                      <p className="mono text-[15px] font-bold text-[var(--ink-primary)] tabular-nums">
                                        {stat.value}
                                      </p>
                                      <p className="text-[11px] text-[var(--ink-muted)]">
                                        {stat.label}
                                      </p>
                                    </div>
                                  ))}
                                </div>

                                <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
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
                                    onClick={() =>
                                      navigate(`/subject/${subject.id}/practice`)
                                    }
                                  >
                                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                                    <span>专项练习</span>
                                  </Button>
                                  {subject.stats.labs > 0 ? (
                                    <Button
                                      variant="outline"
                                      size="md"
                                      onClick={() =>
                                        navigate(`/subject/${subject.id}/labs`)
                                      }
                                    >
                                      <FlaskConical className="h-4 w-4" aria-hidden="true" />
                                      <span>演练台</span>
                                    </Button>
                                  ) : null}
                                  <Button
                                    variant="outline"
                                    size="md"
                                    onClick={() =>
                                      navigate(`/subject/${subject.id}/flashcards`)
                                    }
                                    className={cn(
                                      subject.stats.labs > 0 && 'col-span-2 sm:col-span-1',
                                    )}
                                  >
                                    <Layers className="h-4 w-4" aria-hidden="true" />
                                    <span>速记闪卡</span>
                                  </Button>
                                </div>
                              </div>
                            </div>

                            {/* 右栏：进度卡贴顶 + 成绩构成面板 flex-1 撑满剩余高度与左栏严格等高 */}
                            <div className="flex flex-col gap-3 lg:col-span-5 lg:border-l lg:border-[var(--border-hairline)] lg:pl-6">
                              <div className="rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-3.5">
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
                                          navigate(
                                            `/subject/${subject.id}/practice?mode=wrong`,
                                          )
                                        }
                                        className="cursor-pointer text-xs font-semibold text-[var(--status-warn)] underline-offset-4 hover:underline"
                                      >
                                        待攻克错题{' '}
                                        <span className="mono tabular-nums">{wrong}</span>
                                      </button>
                                    ) : (
                                      <span className="text-xs text-[var(--ink-muted)]">
                                        待攻克错题{' '}
                                        <span className="mono tabular-nums">0</span>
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

                              <SubjectGradingPanel subject={subject} />
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                ) : null}

                {/* 筹备中课程区：与活跃课程一致的全宽 12 栏左右等高蓝图排布 */}
                {group.comingSoonSubjects.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4">
                    {group.comingSoonSubjects.map((subject, idx) => {
                      const Icon = getSubjectIcon(subject.icon);
                      const isHighlighted = highlightedSubjectId === subject.id;

                      return (
                        <motion.article
                          key={subject.id}
                          id={`portal-subject-${subject.id}`}
                          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: DURATION_FAST + 0.05,
                            delay: shouldReduceMotion ? 0 : idx * 0.04,
                            ease: EASE_ENTER,
                          }}
                          style={{
                            ...BLUEPRINT_BG_STYLE,
                            ...getSubjectCssVars(subject, resolvedTheme),
                          }}
                          className={cn(
                            'relative flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--p-radius-lg)] border border-dashed border-[var(--border-strong)] bg-[var(--surface-canvas)] p-4 transition-[box-shadow,border-color] duration-200 sm:p-5',
                            isHighlighted &&
                              'border-[var(--subject-accent)] ring-2 ring-[var(--subject-accent)] ring-offset-2 ring-offset-[var(--surface-canvas)]',
                          )}
                        >
                          <div className="grid flex-1 grid-cols-1 gap-5 rounded-[var(--p-radius-md)] bg-canvas/92 p-2 lg:grid-cols-12 lg:items-stretch lg:gap-6">
                            {/* 左栏：图标状态 → 紧凑课程摘要组 → 呼吸间距 → 底部占位元信息 */}
                            <div className="flex flex-col lg:col-span-7">
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]">
                                  <Icon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <Badge tone="neutral" size="sm">
                                  筹备中
                                </Badge>
                              </div>

                              <div className="mt-3.5">
                                <p className="mono text-[11px] font-semibold uppercase tracking-wider text-[var(--subject-accent)]">
                                  {subject.code}
                                </p>
                                <h3 className="font-serif-title mt-1 text-xl font-bold leading-snug text-[var(--ink-primary)]">
                                  {subject.name}
                                </h3>
                                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                                  {subject.description}
                                </p>

                                {subject.tags && subject.tags.length > 0 ? (
                                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                                    {subject.tags.map((tag) => (
                                      <Badge key={tag} tone="neutral" size="sm">
                                        {tag}
                                      </Badge>
                                    ))}
                                  </div>
                                ) : null}
                              </div>

                              <div className="mt-auto flex items-center justify-between gap-2 border-t border-dashed border-[var(--border-strong)] pt-3.5">
                                <span className="mono text-[11px] text-[var(--ink-muted)]">
                                  待接入课程包
                                </span>
                                <span className="mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                                  SLOT · {String(idx + 1).padStart(2, '0')}
                                </span>
                              </div>
                            </div>

                            {/* 右栏：成绩构成概览卡撑满高度，与左栏严格等高齐平 */}
                            <div className="flex flex-col lg:col-span-5 lg:border-l lg:border-dashed lg:border-[var(--border-strong)] lg:pl-6">
                              <div className="flex flex-1 flex-col justify-between rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-card)]/92 p-3.5">
                                <div>
                                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2 text-xs">
                                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-bold text-[var(--ink-primary)]">
                                      <Scale
                                        className="h-3.5 w-3.5 text-[var(--subject-accent)]"
                                        aria-hidden="true"
                                      />
                                      <span>成绩构成</span>
                                    </span>
                                    <span className="rounded-[var(--p-radius-sm)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                                      {subject.grading.summary}
                                    </span>
                                  </div>

                                  <ul className="mt-2 space-y-2">
                                    {subject.grading.items.map((item) => (
                                      <li
                                        key={`${subject.id}-${item.label}`}
                                        className="flex flex-col gap-0.5 text-xs sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
                                      >
                                        <div className="min-w-0">
                                          <span className="font-semibold text-[var(--ink-primary)]">
                                            {item.label}
                                          </span>
                                          {item.note ? (
                                            <span className="ml-1.5 text-[11px] text-[var(--ink-muted)]">
                                              {item.note}
                                            </span>
                                          ) : null}
                                        </div>
                                        <span className="mono shrink-0 self-start rounded-[var(--p-radius-sm)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)] sm:self-auto">
                                          {item.weight}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {subject.grading.note ? (
                                  <p className="mt-auto border-t border-dashed border-[var(--border-hairline)] pt-2.5 text-[11px] leading-relaxed text-[var(--ink-muted)]">
                                    {subject.grading.note}
                                  </p>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                ) : null}
              </section>
            ))}
          </div>
        </div>

        {/* 极简底部说明 */}
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--ink-muted)]">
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
