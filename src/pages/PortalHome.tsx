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
  ArrowUpRight,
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

/** 中文拼音首字母排序比较器（静默 A→Z 排序，不额外加字母角标或字母分组线） */
const ZH_PINYIN_COLLATOR = new Intl.Collator('zh-Hans-CN-u-co-pinyin', {
  sensitivity: 'base',
  numeric: true,
});

/** 按开课学院分组后的课程目录项 */
interface CollegeGroup {
  college: string;
  /** 严格同序：已上线课程按拼音 A→Z 在前，筹备中课程按拼音 A→Z 在后 */
  subjects: SubjectMeta[];
  activeSubjects: SubjectMeta[];
  comingSoonSubjects: SubjectMeta[];
}

/** 解析成绩占比百分比（如 "60%"、"35.5%"），非数值返回 null */
function parseGradingWeight(weight: string): number | null {
  const m = weight.trim().match(/^(\d+(?:\.\d+)?)\s*%$/);
  if (!m) return null;
  const val = Number(m[1]);
  return Number.isFinite(val) && val > 0 ? val : null;
}

/** 按权重降序分配语义段色（最高占比使用科目主色，次级使用语义色阶，零硬编码 hex） */
function getGradingSegmentColor(rank: number): string {
  if (rank === 0) return 'var(--subject-accent)';
  if (rank === 1) {
    return 'color-mix(in srgb, var(--subject-accent) 44%, var(--border-strong))';
  }
  if (rank === 2) return 'var(--status-amber)';
  if (rank === 3) return 'var(--status-ok)';
  return 'var(--status-violet)';
}

interface GradingRow {
  item: SubjectMeta['grading']['items'][number];
  percent: number | null;
  numberText: string;
  isPrimary: boolean;
  color: string;
}

/** 构建降序排列、带语义色与总和校验的成绩占比视图模型 */
function buildGradingModel(items: SubjectMeta['grading']['items']) {
  const indexed = items.map((item, origIdx) => {
    const percent = parseGradingWeight(item.weight);
    const numberText =
      percent !== null ? item.weight.trim().replace(/\s*%$/, '') : item.weight;
    return { item, origIdx, percent, numberText };
  });

  indexed.sort((a, b) => {
    if (a.percent === null && b.percent === null) return a.origIdx - b.origIdx;
    if (a.percent === null) return 1;
    if (b.percent === null) return -1;
    if (b.percent !== a.percent) return b.percent - a.percent;
    return a.origIdx - b.origIdx;
  });

  let numericRank = 0;
  let totalPercent = 0;
  const rows: GradingRow[] = indexed.map((entry) => {
    if (entry.percent === null) {
      return {
        item: entry.item,
        percent: null,
        numberText: entry.numberText,
        isPrimary: false,
        color: 'var(--border-strong)',
      };
    }
    const rank = numericRank;
    numericRank += 1;
    totalPercent += entry.percent;
    return {
      item: entry.item,
      percent: entry.percent,
      numberText: entry.numberText,
      isPrimary: rank === 0,
      color: getGradingSegmentColor(rank),
    };
  });

  const hasNumeric = numericRank > 0;
  const sumValid = hasNumeric && Math.abs(totalPercent - 100) <= 0.5;
  const remainingPercent =
    hasNumeric && totalPercent < 99.5 ? Math.max(0, 100 - totalPercent) : 0;

  return {
    rows,
    hasNumeric,
    totalPercent,
    sumValid,
    remainingPercent,
  };
}

/**
 * 课程成绩构成排版块（等比例分段条 + 放大占比数字，直接铺展于右栏，零嵌套外框）
 */
function SubjectGradingSection({
  subject,
  isBlueprint = false,
  className,
}: {
  subject: SubjectMeta;
  isBlueprint?: boolean;
  className?: string;
}) {
  const { grading } = subject;
  const model = useMemo(() => buildGradingModel(grading.items), [grading.items]);
  const barAriaLabel = model.hasNumeric
    ? model.rows
        .filter((r) => r.percent !== null)
        .map((r) => `${r.item.label} ${r.item.weight}`)
        .join('，')
    : '成绩占比待核实';

  return (
    <div className={cn('flex flex-1 flex-col', className)}>
      {/* 标题栏（仅在未核实或部分合计非 100% 时显示状态标签） */}
      <div className="flex items-center justify-between gap-2 pb-2.5">
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[var(--ink-primary)]">
          <Scale
            className="h-3.5 w-3.5 text-[var(--subject-accent)]"
            aria-hidden="true"
          />
          <span>成绩构成</span>
        </span>
        {!model.hasNumeric ? (
          <span className="rounded-[var(--p-radius-sm)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-muted)]">
            待核实
          </span>
        ) : !model.sumValid ? (
          <span className="mono rounded-[var(--p-radius-sm)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)] tabular-nums">
            合计 {Math.round(model.totalPercent)}%
          </span>
        ) : null}
      </div>

      {/* 按百分比等比例分段条（静态 flex-grow，严禁动画 width） */}
      {model.hasNumeric ? (
        <div
          role="img"
          aria-label={barAriaLabel}
          className="mb-3.5 flex h-2.5 w-full gap-[2px] overflow-hidden rounded-full bg-[var(--surface-subtle)]"
        >
          {model.rows.map((row) =>
            row.percent !== null ? (
              <span
                key={`seg-${subject.id}-${row.item.label}`}
                title={`${row.item.label} ${row.item.weight}`}
                style={{
                  flexGrow: row.percent,
                  flexBasis: 0,
                  backgroundColor: row.color,
                }}
                className="h-full first:rounded-l-full last:rounded-r-full"
              />
            ) : null,
          )}
          {model.remainingPercent > 0 ? (
            <span
              aria-hidden="true"
              style={{ flexGrow: model.remainingPercent, flexBasis: 0 }}
              className="h-full rounded-r-full border border-dashed border-[var(--border-strong)] bg-transparent"
            />
          ) : null}
        </div>
      ) : (
        <div
          role="img"
          aria-label={barAriaLabel}
          className="mb-3.5 flex h-2.5 w-full items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)]/55"
        />
      )}

      {/* 分项占比列表：放大醒目的百分比数字 + 精炼标签 + 轻灰小字备注 */}
      <ul
        className={cn(
          'divide-y border-t',
          isBlueprint
            ? 'divide-[var(--border-strong)]/60 border-dashed border-[var(--border-strong)]'
            : 'divide-[var(--border-hairline)] border-[var(--border-hairline)]',
        )}
      >
        {model.rows.map((row) => (
          <li
            key={`${subject.id}-${row.item.label}`}
            className="flex items-start justify-between gap-4 py-3"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: row.color }}
                  className={cn(
                    'h-2 w-2 shrink-0 rounded-[2px]',
                    row.percent === null &&
                      'border border-dashed border-[var(--border-strong)] bg-transparent',
                  )}
                />
                <span
                  className={cn(
                    'truncate text-[13px] leading-snug',
                    row.isPrimary
                      ? 'font-bold text-[var(--ink-primary)]'
                      : 'font-semibold text-[var(--ink-secondary)]',
                  )}
                >
                  {row.item.label}
                </span>
              </div>
              {row.item.note ? (
                <p className="mt-1 pl-4 text-[11px] leading-snug text-[var(--ink-muted)]">
                  {row.item.note}
                </p>
              ) : null}
            </div>

            {row.percent !== null ? (
              <div
                className={cn(
                  'mono shrink-0 self-center text-right leading-none tabular-nums',
                  row.isPrimary
                    ? 'text-[var(--subject-accent)]'
                    : 'text-[var(--ink-primary)]',
                )}
              >
                <span className="text-2xl font-bold sm:text-[26px]">
                  {row.numberText}
                </span>
                <span
                  className={cn(
                    'ml-0.5 text-xs font-semibold',
                    row.isPrimary ? 'opacity-85' : 'text-[var(--ink-muted)]',
                  )}
                >
                  %
                </span>
              </div>
            ) : (
              <span className="mono shrink-0 self-center text-xs font-semibold text-[var(--ink-muted)]">
                {row.item.weight}
              </span>
            )}
          </li>
        ))}
      </ul>

      {/* 来源与备注贴底对齐，与左栏底部行动组保持水平基线平衡 */}
      {grading.note ? (
        <p
          className={cn(
            'mt-auto border-t border-dashed pt-3 text-[11px] leading-relaxed text-[var(--ink-muted)]',
            isBlueprint
              ? 'border-[var(--border-strong)]'
              : 'border-[var(--border-hairline)]',
          )}
        >
          {grading.note}
        </p>
      ) : null}
    </div>
  );
}

/**
 * 多科目课程大厅首页
 * - 刊物级 Swiss Modernism 2.0 建筑网格：无框全局数据条 + 轻量化开放学院目录 + 去“卡中套卡”左右等高课程大卡
 * - 学院与课程按中文拼音首字母静默 A→Z 排序；桌面端目录支持「单击定位 · 双击进入」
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

  // 动态按 subject.college 分组，并按拼音首字母 A→Z 静默排序（已上线在前，筹备中在后）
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

    return Array.from(map.entries())
      .sort(([collegeA], [collegeB]) =>
        ZH_PINYIN_COLLATOR.compare(collegeA, collegeB),
      )
      .map(([college, subjects]) => {
        const activeSubjects = subjects
          .filter((s) => s.status === 'active')
          .sort((a, b) => ZH_PINYIN_COLLATOR.compare(a.name, b.name));
        const comingSoonSubjects = subjects
          .filter((s) => s.status !== 'active')
          .sort((a, b) => ZH_PINYIN_COLLATOR.compare(a.name, b.name));

        return {
          college,
          subjects: [...activeSubjects, ...comingSoonSubjects],
          activeSubjects,
          comingSoonSubjects,
        };
      });
  }, []);

  const activeSubjects = useMemo(
    () => collegeGroups.flatMap((group) => group.activeSubjects),
    [collegeGroups],
  );

  // 开课学院目录默认仅展开排序后的首个学院分组
  const [expandedColleges, setExpandedColleges] = useState<Set<string>>(() => {
    const first = collegeGroups[0]?.college;
    return first ? new Set([first]) : new Set();
  });

  /** 清理定位滚动帧与卡片高亮定时器 */
  const clearHighlightAndScroll = useCallback(() => {
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = null;
    }
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
  }, []);

  useEffect(() => clearHighlightAndScroll, [clearHighlightAndScroll]);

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

  /**
   * 零延迟平滑滚动定位并短暂高亮右侧课程卡片
   * 若当前学院筛选隐藏了目标课程，自动切换至对应学院视图确保可见。
   */
  const scrollToSubjectCard = useCallback(
    (subject: SubjectMeta, delayOneFrame = false) => {
      if (selectedCollege !== ALL_COLLEGES && selectedCollege !== subject.college) {
        setSelectedCollege(subject.college);
        setExpandedColleges((prev) => {
          if (prev.has(subject.college)) return prev;
          const next = new Set(prev);
          next.add(subject.college);
          return next;
        });
      }

      clearHighlightAndScroll();

      // 逐帧确认 DOM 挂载并完成筛选/折叠重排后执行滚动，避免定位偏移
      let attempts = 0;
      let skippedFirstFrame = !delayOneFrame;
      const tryScroll = () => {
        if (!skippedFirstFrame) {
          skippedFirstFrame = true;
          scrollRafRef.current = window.requestAnimationFrame(tryScroll);
          return;
        }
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
            highlightTimerRef.current = null;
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
    [clearHighlightAndScroll, selectedCollege, shouldReduceMotion],
  );

  // 桌面端单击：零延迟定位高亮，绝不直接跳页
  const handleDesktopCourseClick = useCallback(
    (subject: SubjectMeta) => {
      scrollToSubjectCard(subject);
    },
    [scrollToSubjectCard],
  );

  // 桌面端双击：已上线课程清理定时器并直达精讲；筹备中课程仅定位高亮
  const handleDesktopCourseDoubleClick = useCallback(
    (subject: SubjectMeta) => {
      if (subject.status === 'active') {
        clearHighlightAndScroll();
        setHighlightedSubjectId(null);
        navigate(`/subject/${subject.id}/learn`);
        return;
      }
      scrollToSubjectCard(subject);
    },
    [clearHighlightAndScroll, navigate, scrollToSubjectCard],
  );

  // 移动端单击：自动收起下拉列表并定位高亮右侧课程卡，用户从卡片按钮进入
  const handleMobileCourseClick = useCallback(
    (subject: SubjectMeta) => {
      setExpandedColleges((prev) => {
        if (!prev.has(subject.college)) return prev;
        const next = new Set(prev);
        next.delete(subject.college);
        return next;
      });
      scrollToSubjectCard(subject, true);
    },
    [scrollToSubjectCard],
  );

  /** 渲染学院目录展开后的具体课程子列表（桌面侧栏支持单击定位 · 双击进入，移动端单击收起定位） */
  const renderCollegeCourseList = (
    group: CollegeGroup,
    mode: 'desktop' | 'mobile',
  ) => {
    const isDesktop = mode === 'desktop';

    return (
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
        className="ml-3 mt-1 space-y-0.5 border-l border-[var(--border-hairline)] pl-2.5"
      >
        {group.subjects.map((subject) => {
          const SubjectIcon = getSubjectIcon(subject.icon);
          const isActive = subject.status === 'active';
          const isCurrentHighlight = highlightedSubjectId === subject.id;
          const summary = summaries[subject.id];
          const mastered = summary?.masteredCount ?? 0;
          const totalKps = subject.stats.knowledgePoints;
          const percent =
            totalKps > 0 ? Math.round((mastered / totalKps) * 100) : 0;

          return (
            <button
              key={`${mode}-dir-${subject.id}`}
              type="button"
              onClick={() =>
                isDesktop
                  ? handleDesktopCourseClick(subject)
                  : handleMobileCourseClick(subject)
              }
              onDoubleClick={
                isDesktop
                  ? () => handleDesktopCourseDoubleClick(subject)
                  : undefined
              }
              title={
                isDesktop
                  ? isActive
                    ? '单击定位 · 双击进入'
                    : '单击定位'
                  : '单击定位'
              }
              style={getSubjectCssVars(subject, resolvedTheme)}
              className={cn(
                'group flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--p-radius-sm)] px-2 py-1.5 text-left text-xs transition-colors duration-[140ms]',
                isCurrentHighlight
                  ? 'bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]',
              )}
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
                <span className="flex shrink-0 items-center gap-1">
                  {isDesktop ? (
                    <ArrowUpRight
                      className="h-3 w-3 text-[var(--subject-accent)] opacity-0 transition-opacity duration-[140ms] group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="mono text-[10.5px] font-semibold text-[var(--subject-accent)] tabular-nums">
                    {isReady ? `${percent}%` : '–'}
                  </span>
                </span>
              ) : (
                <span className="shrink-0 text-[10px] font-medium text-[var(--ink-muted)]">
                  筹备中
                </span>
              )}
            </button>
          );
        })}
      </motion.div>
    );
  };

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

      <main className="mx-auto max-w-[1640px] px-4 pb-20 pt-10 sm:px-6 sm:pt-12 lg:px-8 xl:px-10">
        {/* Swiss 刊头概览行：右侧 4 项全局 KPI 为无边框大字号数据条（细竖线分隔） */}
        <section className="mb-12 flex flex-col gap-8 border-b border-[var(--border-hairline)] pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-8 xl:gap-12">
          <div className="min-w-0 max-w-2xl flex-1">
            <p className="mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              STUDY WORKSPACE
            </p>
            <h1 className="font-serif-title mt-2.5 text-balance text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[40px] xl:text-[44px]">
              电子科技大学期末复习工作台
            </h1>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-[var(--ink-secondary)] sm:text-[15.5px]">
              按学院归档，集成精讲、演练、题库与闪卡。
            </p>
          </div>

          <dl className="grid shrink-0 grid-cols-2 gap-y-6 sm:grid-cols-4 sm:gap-y-0 lg:pb-1">
            <div className="pr-4 xl:pr-6">
              <dt className="text-[11px] font-medium tracking-wide text-[var(--ink-muted)]">
                已上线课程
              </dt>
              <dd className="mono mt-2 whitespace-nowrap text-[28px] font-bold leading-none tracking-tight text-[var(--ink-primary)] tabular-nums sm:text-[30px] xl:text-[34px]">
                {aggregate.activeCount}
                <span className="ml-1 text-xs font-medium text-[var(--ink-muted)]">
                  / {SUBJECT_REGISTRY.length}
                </span>
              </dd>
            </div>

            <div className="border-l border-[var(--border-hairline)] pl-4 pr-4 sm:px-4 xl:px-6">
              <dt className="text-[11px] font-medium tracking-wide text-[var(--ink-muted)]">
                收录学院
              </dt>
              <dd className="mono mt-2 whitespace-nowrap text-[28px] font-bold leading-none tracking-tight text-[var(--accent-primary)] tabular-nums sm:text-[30px] xl:text-[34px]">
                {aggregate.collegeCount}
              </dd>
            </div>

            <div className="pr-4 sm:border-l sm:border-[var(--border-hairline)] sm:px-4 xl:px-6">
              <dt className="text-[11px] font-medium tracking-wide text-[var(--ink-muted)]">
                累计已掌握
              </dt>
              <dd className="mono mt-2 whitespace-nowrap text-[28px] font-bold leading-none tracking-tight text-[var(--status-ok)] tabular-nums sm:text-[30px] xl:text-[34px]">
                {isReady ? aggregate.mastered : '–'}
                <span className="ml-1 text-xs font-medium text-[var(--ink-muted)]">
                  / {aggregate.totalKps}
                </span>
              </dd>
            </div>

            <div className="border-l border-[var(--border-hairline)] pl-4 sm:pl-4 xl:pl-6">
              <dt className="text-[11px] font-medium tracking-wide text-[var(--ink-muted)]">
                待攻克错题
              </dt>
              <dd className="mono mt-2 whitespace-nowrap text-[28px] font-bold leading-none tracking-tight text-[var(--status-warn)] tabular-nums sm:text-[30px] xl:text-[34px]">
                {isReady ? aggregate.wrong : '–'}
              </dd>
            </div>
          </dl>
        </section>

        {/* 中小屏开课学院目录与下拉筛选区（轻量化开放式细横线排版，xl 以上由左侧粘性栏承载） */}
        <section
          aria-label="按开课学院筛选课程"
          className="mb-10 border-b border-[var(--border-hairline)] pb-6 xl:hidden"
        >
          <div className="flex items-center justify-between gap-2 pb-3">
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

          <div className="space-y-1">
            <button
              type="button"
              aria-pressed={selectedCollege === ALL_COLLEGES}
              onClick={() => handleSelectCollege(ALL_COLLEGES)}
              className={cn(
                'flex min-h-[38px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--p-radius-sm)] px-3 py-1.5 text-left text-xs transition-colors duration-[140ms]',
                selectedCollege === ALL_COLLEGES
                  ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent-primary)]'
                  : 'font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]',
              )}
            >
              <span className="flex items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>全部学院</span>
              </span>
              <span className="mono text-[11px] font-semibold tabular-nums">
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
                      'flex items-stretch gap-1 rounded-[var(--p-radius-sm)] transition-colors duration-[140ms]',
                      active
                        ? 'bg-[var(--accent-soft)]'
                        : 'hover:bg-[var(--surface-subtle)]',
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
                      <span className="min-w-0 flex-1 text-pretty leading-snug">
                        {group.college}
                      </span>
                      <span className="mono shrink-0 text-[11px] font-semibold tabular-nums">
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
                      className="inline-flex min-h-[38px] min-w-[36px] shrink-0 cursor-pointer items-center justify-center rounded-r-[var(--p-radius-sm)] text-[var(--ink-muted)] transition-colors duration-[140ms] hover:text-[var(--ink-primary)]"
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

                  {isExpanded ? renderCollegeCourseList(group, 'mobile') : null}
                </div>
              );
            })}
          </div>
        </section>

        {/* 宽屏建筑布局：左侧轻量化开放式学院目录 + 右侧按学院分组课程主区 */}
        <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-[276px_minmax(0,1fr)] xl:gap-10 2xl:grid-cols-[296px_minmax(0,1fr)] 2xl:gap-12">
          {/* 桌面宽屏左侧：轻量化开课学院目录（无外框白卡与底部多余说明卡，避免与主区抢戏） */}
          <aside aria-label="开课学院目录" className="sticky top-24 hidden xl:block">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
              <span className="flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--ink-primary)]">
                <Building2
                  className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>开课学院目录</span>
              </span>
              <span className="mono text-[11px] font-medium text-[var(--ink-muted)] tabular-nums">
                {collegeGroups.length} 院 · {SUBJECT_REGISTRY.length} 门
              </span>
            </div>

            <nav aria-label="开课学院筛选" className="mt-3 space-y-1">
              <button
                type="button"
                aria-pressed={selectedCollege === ALL_COLLEGES}
                onClick={() => handleSelectCollege(ALL_COLLEGES)}
                className={cn(
                  'relative isolate flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--p-radius-sm)] px-3 py-2 text-left text-xs transition-colors duration-[140ms]',
                  selectedCollege === ALL_COLLEGES
                    ? 'font-semibold text-[var(--accent-primary)]'
                    : 'font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]',
                )}
              >
                {selectedCollege === ALL_COLLEGES ? (
                  <motion.span
                    layoutId="portal-college-rail-indicator"
                    transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
                    className="pointer-events-none absolute inset-0 z-0 rounded-[var(--p-radius-sm)] bg-[var(--accent-soft)]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10 flex items-center gap-2">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>全部学院</span>
                </span>
                <span className="mono relative z-10 text-[11px] font-semibold tabular-nums">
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
                        'relative isolate flex items-stretch gap-0.5 rounded-[var(--p-radius-sm)] transition-colors duration-[140ms]',
                        !active && 'hover:bg-[var(--surface-subtle)]',
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="portal-college-rail-indicator"
                          transition={
                            shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                          }
                          className="pointer-events-none absolute inset-0 z-0 rounded-[var(--p-radius-sm)] bg-[var(--accent-soft)]"
                          aria-hidden="true"
                        />
                      ) : null}

                      {/* 左侧文字点击区：切换当前学院筛选 */}
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSelectCollege(group.college)}
                        className={cn(
                          'relative z-10 flex min-w-0 flex-1 cursor-pointer items-start justify-between gap-2 px-3 py-2 text-left text-xs transition-colors duration-[140ms]',
                          active
                            ? 'font-semibold text-[var(--accent-primary)]'
                            : 'font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]',
                        )}
                      >
                        <span className="min-w-0 flex-1 leading-snug">
                          <span className="block text-pretty">{group.college}</span>
                          <span className="mono mt-0.5 block text-[10.5px] font-normal text-[var(--ink-muted)] tabular-nums">
                            已上线 {group.activeSubjects.length} / {group.subjects.length}
                          </span>
                        </span>
                        <span className="mono mt-0.5 shrink-0 text-[11px] font-semibold tabular-nums">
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
                        className="relative z-10 inline-flex w-7 shrink-0 cursor-pointer items-center justify-center rounded-r-[var(--p-radius-sm)] text-[var(--ink-muted)] transition-colors duration-[140ms] hover:text-[var(--ink-primary)]"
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

                    {isExpanded ? renderCollegeCourseList(group, 'desktop') : null}
                  </div>
                );
              })}
            </nav>
          </aside>

          {/* 右侧主体：按开课学院分组的课程目录（大区块间 space-y-14） */}
          <div className="min-w-0 space-y-14">
            {visibleGroups.map((group) => (
              <section
                key={group.college}
                aria-label={`${group.college}课程目录`}
                className="space-y-6"
              >
                {/* 学院分组标题条 */}
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                  <div className="min-w-0">
                    <h2 className="font-serif-title text-2xl font-bold leading-snug tracking-[-0.015em] text-[var(--ink-primary)] sm:text-[26px]">
                      {group.college}
                    </h2>
                    <p className="mono mt-1 text-[11.5px] text-[var(--ink-muted)] tabular-nums">
                      {group.subjects.length} 门课程 · 已上线{' '}
                      {group.activeSubjects.length}
                      {group.comingSoonSubjects.length > 0
                        ? ` · 筹备中 ${group.comingSoonSubjects.length}`
                        : ''}
                    </p>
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

                {/* 课程卡列表：已上线按拼音 A→Z 在前，筹备中按拼音 A→Z 在后 */}
                <div className="grid grid-cols-1 gap-6">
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
                    const statItems = [
                      { label: '专题', value: subject.stats.modules },
                      { label: '考点', value: subject.stats.knowledgePoints },
                      { label: '题量', value: subject.stats.questions },
                      { label: '闪卡', value: subject.stats.flashcards },
                      ...(subject.stats.labs > 0
                        ? [{ label: '演练台', value: subject.stats.labs }]
                        : []),
                    ];

                    return (
                      <motion.article
                        key={subject.id}
                        id={`portal-subject-${subject.id}`}
                        initial={
                          shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: DURATION_FAST + 0.05,
                          delay: shouldReduceMotion ? 0 : idx * 0.04,
                          ease: EASE_ENTER,
                        }}
                        style={getSubjectCssVars(subject, resolvedTheme)}
                        className="relative flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--p-radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-[var(--shadow-xs)]"
                      >
                        {/* 定位高亮指示环：仅动画 opacity，零布局抖动与裁切 */}
                        <div
                          aria-hidden="true"
                          className={cn(
                            'pointer-events-none absolute inset-0 z-10 rounded-[var(--p-radius-lg)] ring-2 ring-inset ring-[var(--subject-accent)] transition-opacity duration-200',
                            isHighlighted ? 'opacity-100' : 'opacity-0',
                          )}
                        />

                        {/* 顶部科目专属色条 */}
                        <div
                          aria-hidden="true"
                          className="h-1 w-full bg-[var(--subject-accent)]"
                        />

                        {/* 外层不加 padding，使左右竖分隔线严格贯通顶部色条至底部边框 */}
                        <div className="grid flex-1 grid-cols-1 lg:grid-cols-12 lg:items-stretch">
                          {/* 左栏：顶栏元信息 → 紧凑摘要组 → 明显组间留白 → 横排指标行与行动组 */}
                          <div className="flex flex-col p-6 lg:col-span-7 lg:p-7">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--p-radius-md)] bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]">
                                  <Icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div>
                                  <span className="mono block text-xs font-semibold text-[var(--subject-accent)]">
                                    {subject.code}
                                  </span>
                                  <span className="block text-[11.5px] text-[var(--ink-muted)]">
                                    {subject.term}
                                  </span>
                                </div>
                              </div>
                              <Badge tone="ok" size="sm">
                                已上线
                              </Badge>
                            </div>

                            {/* 组内紧凑：标题紧贴简介，标签紧随简介 */}
                            <div className="mt-5">
                              <h3 className="font-serif-title text-[24px] font-bold leading-snug tracking-[-0.015em] text-[var(--ink-primary)] sm:text-[26px]">
                                {subject.name}
                              </h3>
                              <p className="mt-1.5 text-[14px] leading-[1.68] text-[var(--ink-secondary)]">
                                {subject.description}
                              </p>

                              {subject.tags && subject.tags.length > 0 ? (
                                <div className="mt-3 flex flex-wrap gap-1.5">
                                  {subject.tags.map((tag) => (
                                    <Badge key={tag} tone="subject" size="sm">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              ) : null}
                            </div>

                            {/* 底部行动组：与摘要组拉开明显阶梯间距（pt-8），无嵌套灰色小指标盒 */}
                            <div className="mt-auto pt-8">
                              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t border-[var(--border-hairline)] pt-4">
                                {statItems.map((stat, statIdx) => (
                                  <div
                                    key={stat.label}
                                    className={cn(
                                      'inline-flex items-baseline gap-1.5',
                                      statIdx > 0 &&
                                        'border-l border-[var(--border-hairline)] pl-4',
                                    )}
                                  >
                                    <span className="mono text-[16px] font-bold leading-none text-[var(--ink-primary)] tabular-nums">
                                      {stat.value}
                                    </span>
                                    <span className="text-[11.5px] font-medium text-[var(--ink-muted)]">
                                      {stat.label}
                                    </span>
                                  </div>
                                ))}
                              </div>

                              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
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

                          {/* 右栏：贯通上下边缘的细竖分隔线，进度与成绩构成直接铺展（零套盒） */}
                          <div className="flex flex-col border-t border-[var(--border-hairline)] p-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-7">
                            {/* 复习进度区 */}
                            <div className="pb-5">
                              <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
                                <span className="text-xs font-medium text-[var(--ink-secondary)]">
                                  已掌握{' '}
                                  <strong className="mono ml-0.5 text-[18px] font-bold leading-none text-[var(--ink-primary)] tabular-nums">
                                    {isReady ? mastered : '–'}
                                  </strong>
                                  <span className="mono ml-1 text-xs text-[var(--ink-muted)] tabular-nums">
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

                            {/* 成绩构成区：以顶部细横线分隔，贴底对齐 */}
                            <SubjectGradingSection
                              subject={subject}
                              className="border-t border-[var(--border-hairline)] pt-5"
                            />
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}

                  {/* 筹备中课程蓝图卡：与活跃课程一致的全宽 12 栏、贯通上下边缘的虚线竖分隔线 */}
                  {group.comingSoonSubjects.map((subject, idx) => {
                    const Icon = getSubjectIcon(subject.icon);
                    const isHighlighted = highlightedSubjectId === subject.id;

                    return (
                      <motion.article
                        key={subject.id}
                        id={`portal-subject-${subject.id}`}
                        initial={
                          shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
                        }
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
                        className="relative flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--p-radius-lg)] border border-dashed border-[var(--border-strong)] bg-[var(--surface-canvas)]"
                      >
                        {/* 定位高亮指示环：仅动画 opacity */}
                        <div
                          aria-hidden="true"
                          className={cn(
                            'pointer-events-none absolute inset-0 z-10 rounded-[var(--p-radius-lg)] ring-2 ring-inset ring-[var(--subject-accent)] transition-opacity duration-200',
                            isHighlighted ? 'opacity-100' : 'opacity-0',
                          )}
                        />

                        {/* 柔遮背景层保证蓝图网格之上文字高对比度，且无额外嵌套白卡 */}
                        <div className="grid flex-1 grid-cols-1 bg-canvas/88 lg:grid-cols-12 lg:items-stretch">
                          {/* 左栏：图标状态 → 摘要组 → 呼吸间距 → 底部占位元信息 */}
                          <div className="flex flex-col p-6 lg:col-span-7 lg:p-7">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]">
                                <Icon className="h-4 w-4" aria-hidden="true" />
                              </span>
                              <Badge tone="neutral" size="sm">
                                筹备中
                              </Badge>
                            </div>

                            <div className="mt-5">
                              <p className="mono text-[11px] font-semibold uppercase tracking-wider text-[var(--subject-accent)]">
                                {subject.code}
                              </p>
                              <h3 className="font-serif-title mt-1 text-[22px] font-bold leading-snug tracking-[-0.015em] text-[var(--ink-primary)] sm:text-[24px]">
                                {subject.name}
                              </h3>
                              <p className="mt-1.5 text-[14px] leading-[1.68] text-[var(--ink-secondary)]">
                                {subject.description}
                              </p>

                              {subject.tags && subject.tags.length > 0 ? (
                                <div className="mt-3 flex flex-wrap gap-1.5">
                                  {subject.tags.map((tag) => (
                                    <Badge key={tag} tone="neutral" size="sm">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              ) : null}
                            </div>

                            <div className="mt-auto pt-8">
                              <div className="flex items-center justify-between gap-2 border-t border-dashed border-[var(--border-strong)] pt-4">
                                <span className="mono text-[11px] text-[var(--ink-muted)]">
                                  待接入课程包
                                </span>
                                <span className="mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                                  SLOT · {String(idx + 1).padStart(2, '0')}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* 右栏：贯通上下边缘的虚线竖分隔线，成绩构成直接铺展 */}
                          <div className="flex flex-col border-t border-dashed border-[var(--border-strong)] p-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-7">
                            <SubjectGradingSection subject={subject} isBlueprint />
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* 极简底部行 */}
        <footer className="mt-16 border-t border-[var(--border-hairline)] pt-5 text-xs text-[var(--ink-muted)]">
          <p className="mono">UESTCFinalsHub · 进度仅存本地</p>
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
