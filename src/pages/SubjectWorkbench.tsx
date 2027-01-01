import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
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
  Info,
  Landmark,
  Layers,
  Network,
  RotateCcw,
  Scale,
  ScrollText,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sigma,
  Terminal,
  TriangleExclamationPoint,
  type LucideIcon,
} from 'lucide-react';
import type { SubjectContentBundle } from '@/types/subject';
import type { SubjectPluginBundle } from '@/types/plugins';
import { SUBJECT_REGISTRY, getSubjectMeta } from '@/subjects/registry';
import { loadSubjectBundle } from '@/subjects/loader';
import { loadSubjectPlugins } from '@/plugins/registry';
import { useSubjectProgress } from '@/storage/progress';
import { useTheme } from '@/lib/theme';
import { DURATION_FAST, EASE_ENTER, SPRING_SNAPPY } from '@/lib/motion';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  ProgressBar,
  SimpleTooltip,
} from '@/components/ui';
import {
  BackupDialog,
  CommandPalette,
  ThemeToggle,
  useToast,
} from '@/components/shell';
import {
  FlashcardsTabSlot,
  LabsTabSlot,
  LearnTabSlot,
  PracticeTabSlot,
  type PracticeLaunchRequest,
} from '@/pages/workbenchTabs';

type WorkbenchTab = 'learn' | 'practice' | 'labs' | 'flashcards';

const VALID_TABS: readonly WorkbenchTab[] = [
  'learn',
  'practice',
  'labs',
  'flashcards',
];

/** 课程图标映射表（与 PortalHome 保持一致，便于新课程图标无缝渲染） */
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

const TAB_ITEMS: { id: WorkbenchTab; label: string; shortLabel: string; icon: LucideIcon }[] = [
  { id: 'learn', label: '知识精讲', shortLabel: '精讲', icon: BookOpen },
  { id: 'practice', label: '题库演练', shortLabel: '题库', icon: ClipboardCheck },
  { id: 'labs', label: '计算演练台', shortLabel: '演练', icon: FlaskConical },
  { id: 'flashcards', label: '速记闪卡', shortLabel: '闪卡', icon: Layers },
];

function parseTab(raw?: string): WorkbenchTab {
  if (raw && (VALID_TABS as readonly string[]).includes(raw)) {
    return raw as WorkbenchTab;
  }
  return 'learn';
}

function parsePracticeMode(
  raw: string | null,
): PracticeLaunchRequest['mode'] | null {
  if (
    raw === 'all' ||
    raw === 'random' ||
    raw === 'calc' ||
    raw === 'wrong' ||
    raw === 'module'
  ) {
    return raw;
  }
  return null;
}

/** 解析成绩占比百分比（如 "60%"、"35.5%"），非数值返回 null */
function parseGradingWeight(weight: string): number | null {
  const m = weight.trim().match(/^(\d+(?:\.\d+)?)\s*%$/);
  if (!m) return null;
  const val = Number(m[1]);
  return Number.isFinite(val) && val > 0 ? val : null;
}

/** 按权重降序分配语义段色（零硬编码 hex，兼容亮暗双模式） */
function getGradingSegmentColor(rank: number): string {
  if (rank === 0) return 'var(--subject-accent)';
  if (rank === 1) {
    return 'color-mix(in srgb, var(--subject-accent) 44%, var(--border-strong))';
  }
  if (rank === 2) return 'var(--status-amber)';
  if (rank === 3) return 'var(--status-ok)';
  return 'var(--status-violet)';
}

/** 构建成绩占比降序分段视图模型 */
function buildGradingModel(
  items: { label: string; weight: string; note?: string }[],
) {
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
  const rows = indexed.map((entry) => {
    if (entry.percent === null) {
      return {
        item: entry.item,
        percent: null as number | null,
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
      percent: entry.percent as number | null,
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

/** 中文拼音首字母排序比较器（与 PortalHome 保持严格一致） */
const ZH_PINYIN_COLLATOR = new Intl.Collator('zh-Hans-CN-u-co-pinyin', {
  sensitivity: 'base',
  numeric: true,
});

/** 与首页 PortalHome 严格同序：按开课学院拼音 A→Z，院内已上线在前、筹备中在后，各自按拼音 A→Z */
const ORDERED_SUBJECTS = (() => {
  const map = new Map<string, (typeof SUBJECT_REGISTRY)[number][]>();
  for (const subject of SUBJECT_REGISTRY) {
    const list = map.get(subject.college);
    if (list) list.push(subject);
    else map.set(subject.college, [subject]);
  }
  return Array.from(map.entries())
    .sort(([collegeA], [collegeB]) =>
      ZH_PINYIN_COLLATOR.compare(collegeA, collegeB),
    )
    .flatMap(([, subjects]) => {
      const active = subjects
        .filter((s) => s.status === 'active')
        .sort((a, b) => ZH_PINYIN_COLLATOR.compare(a.name, b.name));
      const comingSoon = subjects
        .filter((s) => s.status !== 'active')
        .sort((a, b) => ZH_PINYIN_COLLATOR.compare(a.name, b.name));
      return [...active, ...comingSoon];
    });
})();

/** 乾淨的 Swiss 骨架屏（仅使用语义背景与 opacity 脉动） */
function WorkbenchSkeleton() {
  return (
    <div
      role="status"
      aria-label="正在加载课程内容"
      className="space-y-5"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="h-36 animate-pulse rounded-[var(--p-radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-card)] lg:col-span-8" />
        <div className="h-36 animate-pulse rounded-[var(--p-radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-card)] lg:col-span-4" />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <div
            key={n}
            className="h-44 animate-pulse rounded-[var(--p-radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5"
          >
            <div className="h-4 w-20 rounded bg-[var(--surface-subtle)]" />
            <div className="mt-4 h-5 w-3/4 rounded bg-[var(--surface-subtle)]" />
            <div className="mt-3 h-3 w-full rounded bg-[var(--surface-subtle)]" />
            <div className="mt-2 h-3 w-5/6 rounded bg-[var(--surface-subtle)]" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 课程复习工作台页面
 * 负责动态加载课程内容包与插件、注入科目主题变量、驱动 4-Tab 路由切换与全局工具栏。
 */
export function SubjectWorkbench() {
  const { subjectId = '', tab: tabParam } = useParams<{
    subjectId: string;
    tab?: string;
  }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { resolvedTheme } = useTheme();
  const { toast } = useToast();

  const meta = getSubjectMeta(subjectId);
  const activeTab = parseTab(tabParam);
  const progress = useSubjectProgress(subjectId);

  // 无演练台插件的科目自动隐藏“计算演练台”页签
  const hasLabs = (meta?.stats.labs ?? 0) > 0;
  const visibleTabs = useMemo(
    () => (hasLabs ? TAB_ITEMS : TAB_ITEMS.filter((item) => item.id !== 'labs')),
    [hasLabs],
  );

  const [bundle, setBundle] = useState<SubjectContentBundle | null>(null);
  const [plugins, setPlugins] = useState<SubjectPluginBundle | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [courseInfoOpen, setCourseInfoOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetting, setResetting] = useState(false);

  const [targetKpId, setTargetKpId] = useState<string | null>(null);
  const [initialLabId, setInitialLabId] = useState<string | null>(null);
  const [launchRequest, setLaunchRequest] = useState<PracticeLaunchRequest | null>(
    null,
  );
  const nonceRef = useRef(0);

  // 动态按需加载课程内容包与专属插件包
  useEffect(() => {
    let cancelled = false;
    setBundle(null);
    setPlugins(null);
    setLoadError(null);

    if (!meta || meta.status !== 'active') {
      setLoading(false);
      return;
    }

    setLoading(true);
    void Promise.allSettled([
      loadSubjectBundle(subjectId),
      loadSubjectPlugins(subjectId),
    ]).then(([bundleResult, pluginResult]) => {
      if (cancelled) return;

      if (bundleResult.status === 'fulfilled') {
        setBundle(bundleResult.value);
        if (!bundleResult.value) {
          setLoadError('当前课程内容包加载器尚未注册，请等待后续模块集成。');
        }
      } else {
        setLoadError(
          bundleResult.reason instanceof Error
            ? bundleResult.reason.message
            : '加载课程内容包时发生未知错误。',
        );
      }

      if (pluginResult.status === 'fulfilled') {
        setPlugins(pluginResult.value);
      }

      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [meta, subjectId]);

  // 清除一次性 URL 参数的通用方法
  const clearQueryKeys = useCallback(
    (keys: string[]) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          let changed = false;
          for (const key of keys) {
            if (next.has(key)) {
              next.delete(key);
              changed = true;
            }
          }
          return changed ? next : prev;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  // 解析 URL 深链接参数（?kp= / ?mode=&module= / ?lab=）
  useEffect(() => {
    const kp = searchParams.get('kp');
    const mode = parsePracticeMode(searchParams.get('mode'));
    const moduleId = searchParams.get('module') ?? undefined;
    const lab = searchParams.get('lab');

    if (kp) {
      setTargetKpId(kp);
    }
    if (mode) {
      nonceRef.current += 1;
      setLaunchRequest({
        mode,
        moduleId,
        nonce: nonceRef.current,
      });
    }
    if (lab) {
      setInitialLabId(lab);
      // ?lab= 属于一次性深链接参数，消费后从地址栏移除，避免刷新或返回时重复定位
      clearQueryKeys(['lab']);
    }
  }, [searchParams, clearQueryKeys]);

  // 离开演练台页签后清除残留的初始实验定位，避免下次返回时重复定位旧实验
  useEffect(() => {
    if (activeTab !== 'labs' && initialLabId !== null) {
      setInitialLabId(null);
    }
  }, [activeTab, initialLabId]);

  const handleConsumeTargetKp = useCallback(() => {
    setTargetKpId(null);
    clearQueryKeys(['kp']);
  }, [clearQueryKeys]);

  const handleConsumeLaunchRequest = useCallback(() => {
    setLaunchRequest(null);
    clearQueryKeys(['mode', 'module']);
  }, [clearQueryKeys]);

  const switchTab = useCallback(
    (nextTab: WorkbenchTab, query?: string) => {
      navigate(`/subject/${subjectId}/${nextTab}${query ? `?${query}` : ''}`);
    },
    [navigate, subjectId],
  );

  const handleStartModulePractice = useCallback(
    (moduleId: string) => {
      nonceRef.current += 1;
      setLaunchRequest({
        mode: 'module',
        moduleId,
        nonce: nonceRef.current,
      });
      switchTab('practice', `mode=module&module=${encodeURIComponent(moduleId)}`);
    },
    [switchTab],
  );

  const handleOpenWrongQuestions = useCallback(() => {
    nonceRef.current += 1;
    setLaunchRequest({ mode: 'wrong', nonce: nonceRef.current });
    switchTab('practice', 'mode=wrong');
  }, [switchTab]);

  const handleSelectKp = useCallback(
    (kpId: string) => {
      setTargetKpId(kpId);
      switchTab('learn', `kp=${encodeURIComponent(kpId)}`);
    },
    [switchTab],
  );

  const handleSelectModule = useCallback(
    (moduleId: string) => {
      const firstKp = bundle?.knowledgePoints.find((kp) => kp.module === moduleId);
      if (firstKp) {
        setTargetKpId(firstKp.id);
        switchTab('learn', `kp=${encodeURIComponent(firstKp.id)}`);
      } else {
        handleStartModulePractice(moduleId);
      }
    },
    [bundle, handleStartModulePractice, switchTab],
  );

  const handleSelectLab = useCallback(
    (labId: string) => {
      setInitialLabId(labId);
      switchTab('labs', `lab=${encodeURIComponent(labId)}`);
    },
    [switchTab],
  );

  const resetProgress = progress.resetProgress;
  const handleConfirmReset = useCallback(async () => {
    setResetting(true);
    try {
      await resetProgress();
      setResetOpen(false);
      toast({
        tone: 'ok',
        title: '已重置本科目进度',
        description: `${meta?.name ?? subjectId} 的已掌握与错题记录已清空。`,
      });
    } catch (err) {
      toast({
        tone: 'error',
        title: '重置失败',
        description: err instanceof Error ? err.message : '清空本地进度时发生异常',
      });
    } finally {
      setResetting(false);
    }
  }, [meta?.name, resetProgress, subjectId, toast]);

  // 注入当前科目专属主题 CSS 变量
  const subjectVars = useMemo<CSSProperties>(() => {
    if (!meta) return {};
    const isDark = resolvedTheme === 'dark';
    return {
      '--subject-accent': isDark ? meta.theme.accentDark : meta.theme.accentLight,
      '--subject-accent-soft': isDark
        ? meta.theme.accentSoftDark
        : meta.theme.accentSoftLight,
      '--subject-on-accent': isDark
        ? meta.theme.onAccentDark
        : meta.theme.onAccentLight,
    } as CSSProperties;
  }, [meta, resolvedTheme]);

  // 同步科目主题变量到根元素，确保 Dialog / Dropdown 等 Portal 弹层也能继承当前科目主题
  useEffect(() => {
    if (!meta) return;
    const root = document.documentElement;
    const vars = [
      '--subject-accent',
      '--subject-accent-soft',
      '--subject-on-accent',
    ] as const;
    const previous = new Map<string, string>();
    const varRecord = subjectVars as Record<string, string | number | undefined>;
    for (const key of vars) {
      previous.set(key, root.style.getPropertyValue(key));
      const value = varRecord[key];
      if (typeof value === 'string' && value) {
        root.style.setProperty(key, value);
      }
    }
    return () => {
      for (const key of vars) {
        const prev = previous.get(key) ?? '';
        if (prev) root.style.setProperty(key, prev);
        else root.style.removeProperty(key);
      }
    };
  }, [meta, subjectVars]);

  const totalKps = bundle?.knowledgePoints.length || meta?.stats.knowledgePoints || 0;
  const masteredCount = progress.masteredIds.length;
  const wrongCount = progress.wrongIds.length;
  const percent = totalKps > 0 ? Math.round((masteredCount / totalKps) * 100) : 0;
  const gradingModel = useMemo(
    () => buildGradingModel(meta?.grading.items ?? []),
    [meta?.grading.items],
  );
  const gradingAriaLabel = gradingModel.hasNumeric
    ? gradingModel.rows
        .filter((r) => r.percent !== null)
        .map((r) => `${r.item.label} ${r.item.weight}`)
        .join('，')
    : '成绩占比待核实';

  // 科目不存在或处于筹备中：友好引导返回大厅
  if (!meta || meta.status !== 'active') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--surface-canvas)] px-4 py-16 text-[var(--ink-primary)]">
        <div className="w-full max-w-md rounded-[var(--p-radius-xl)] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-8 text-center shadow-[var(--shadow-sm)]">
          <Badge tone={meta ? 'neutral' : 'warn'} size="sm">
            {meta ? '筹备中' : '未找到课程'}
          </Badge>
          <h1 className="font-serif-title mt-4 text-2xl font-bold">
            {meta ? meta.name : '课程工作台不存在'}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {meta
              ? '该课程暂未发布内容包。'
              : `未找到标识为 “${subjectId}” 的课程。`}
          </p>
          <Button
            variant="primary"
            className="mt-6"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>返回课程大厅</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={subjectVars}
      className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)]"
    >
      {/* Sticky 顶部建筑感报头（宽屏舒展容器，与课程内容区对齐） */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-card/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1640px] items-center justify-between gap-2 px-2.5 sm:h-16 sm:px-6 lg:px-8 xl:px-10">
          {/* 左侧：返回大厅 + 科目切换（移动端弹性占宽，避免长简称挤掉下拉箭头） */}
          <div className="flex min-w-0 flex-1 items-center gap-1 sm:flex-initial sm:gap-2.5">
            <SimpleTooltip content="返回课程大厅">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/')}
                aria-label="返回课程大厅"
                className="shrink-0 px-1.5 sm:px-2.5"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">大厅</span>
              </Button>
            </SimpleTooltip>

            <span
              aria-hidden="true"
              className="h-5 w-px shrink-0 bg-[var(--border-hairline)]"
            />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="切换课程"
                  className="flex min-h-[40px] min-w-0 max-w-full flex-1 cursor-pointer items-center gap-1.5 overflow-hidden rounded-[var(--p-radius-md)] px-1.5 py-1 pr-1 text-left transition-colors duration-[140ms] hover:bg-[var(--surface-subtle)] max-sm:min-h-[44px] sm:flex-initial sm:max-w-[14rem] sm:px-2"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold leading-tight text-[var(--ink-primary)]">
                      {meta.shortName}
                    </span>
                    <span className="mono hidden text-[10px] font-semibold leading-tight text-[var(--subject-accent)] sm:block">
                      {meta.code}
                    </span>
                  </span>
                  <ChevronDown
                    className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-60">
                <DropdownMenuLabel>切换复习课程</DropdownMenuLabel>
                {ORDERED_SUBJECTS.map((subject) => {
                  const active = subject.status === 'active';
                  const isCurrent = subject.id === meta.id;
                  const SubjectIcon = getSubjectIcon(subject.icon);
                  return (
                    <DropdownMenuItem
                      key={subject.id}
                      disabled={!active}
                      onSelect={() => {
                        if (active && !isCurrent) {
                          const targetTab: WorkbenchTab =
                            subject.stats.labs === 0 && activeTab === 'labs'
                              ? 'learn'
                              : activeTab;
                          navigate(`/subject/${subject.id}/${targetTab}`);
                        }
                      }}
                      className="justify-between gap-2"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <SubjectIcon
                          className={cn(
                            'h-4 w-4 shrink-0',
                            isCurrent ? 'text-[var(--subject-accent)]' : 'text-[var(--ink-muted)]',
                          )}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 truncate">
                          <span className={cn('block truncate', isCurrent && 'font-bold text-[var(--subject-accent)]')}>
                            {subject.name}
                          </span>
                          <span className="block truncate text-[10px] text-[var(--ink-muted)]">
                            <span className="mono">{subject.code}</span> · {subject.college}
                          </span>
                        </span>
                      </span>
                      {isCurrent ? (
                        <Badge tone="subject" size="sm">
                          当前
                        </Badge>
                      ) : active ? null : (
                        <Badge tone="neutral" size="sm">
                          筹备中
                        </Badge>
                      )}
                    </DropdownMenuItem>
                  );
                })}
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => navigate('/')}>
                  <ArrowLeft className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                  <span>返回全部课程大厅</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* 中部：桌面端导航栏（layoutId 弹簧共享指示器，无演练台科目隐藏 labs 页签） */}
          <nav
            aria-label="课程工作台视图切换"
            className="hidden h-full items-center gap-1 md:flex"
          >
            {visibleTabs.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => switchTab(item.id)}
                  className={cn(
                    'relative flex h-full cursor-pointer items-center gap-1.5 whitespace-nowrap px-3.5 text-sm font-medium transition-colors duration-[140ms] lg:px-4',
                    isActive
                      ? 'text-[var(--subject-accent)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]',
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.id === 'practice' && wrongCount > 0 ? (
                    <span className="mono ml-0.5 rounded-full bg-[var(--status-warn-soft)] px-1.5 py-0 text-[10px] font-bold text-[var(--status-warn)] tabular-nums">
                      {wrongCount}
                    </span>
                  ) : null}
                  {isActive ? (
                    <motion.span
                      layoutId="workbench-tab-indicator"
                      transition={SPRING_SNAPPY}
                      className="pointer-events-none absolute inset-x-2 bottom-0 h-[2.5px] rounded-t-full bg-[var(--subject-accent)]"
                    />
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* 右侧：进度读数 + 课程信息/成绩构成（移动端由正文顶部速览卡提供，释放顶栏呼吸空间）+ 搜索 + 备份 + 重置 + 主题 */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <span
              className="mono hidden items-center gap-1.5 rounded-[var(--p-radius-sm)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-secondary)] tabular-nums xl:inline-flex"
              title={`已掌握 ${masteredCount} / ${totalKps} 个考点`}
            >
              <span>{masteredCount}/{totalKps}</span>
              <span className="text-[var(--subject-accent)]">{percent}%</span>
            </span>

            <SimpleTooltip content="开课学院与成绩构成详情">
              <Button
                variant="outline"
                size="sm"
                aria-label="查看课程信息与成绩构成"
                onClick={() => setCourseInfoOpen(true)}
                className="hidden px-2.5 sm:inline-flex"
              >
                <Scale className="h-4 w-4 text-[var(--subject-accent)]" aria-hidden="true" />
                <span className="hidden lg:inline">成绩构成</span>
              </Button>
            </SimpleTooltip>

            <SimpleTooltip content="全局搜索 (⌘K)">
              <Button
                variant="outline"
                size="icon"
                aria-label="打开全局搜索命令面板"
                onClick={() => setPaletteOpen(true)}
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </Button>
            </SimpleTooltip>

            <SimpleTooltip content="备份与恢复进度">
              <Button
                variant="outline"
                size="icon"
                aria-label="打开数据备份与恢复"
                onClick={() => setBackupOpen(true)}
              >
                <Database className="h-4 w-4" aria-hidden="true" />
              </Button>
            </SimpleTooltip>

            <SimpleTooltip content="重置本科目进度">
              <Button
                variant="ghost"
                size="icon"
                aria-label="重置当前科目学习进度"
                onClick={() => setResetOpen(true)}
                className="text-[var(--ink-muted)] hover:text-[var(--status-warn)]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </Button>
            </SimpleTooltip>

            <ThemeToggle compact />
          </div>
        </div>

        {/* 贴合报头底边的弹簧 scaleX 掌握进度条 */}
        <ProgressBar
          value={masteredCount}
          max={totalKps || 1}
          label={`${meta.shortName}学习进度`}
          size="xs"
          tone="subject"
          flush
        />
      </header>

      {/* 主体区域（宽屏舒展主容器） */}
      <main className="mx-auto max-w-[1640px] px-4 pb-24 pt-6 sm:px-6 md:pb-14 lg:px-8 xl:px-10">
        {/* 当前课程开课学院与成绩占比速览条（桌面合并为紧凑单排，移动端细则锚定首行右侧不折行） */}
        <section
          aria-label="课程开课学院与成绩构成"
          className="mb-4 border-b border-[var(--border-hairline)] pb-3"
        >
          <div className="flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between xl:gap-4">
            {/* 左侧：学院归属 + 竖分隔线 + 占比条与放大百分比（xl+ 同排；<xl 自动分行且细则置首行右上） */}
            <div className="flex min-w-0 flex-1 flex-col gap-2 xl:flex-row xl:items-center xl:gap-4">
              <div className="flex min-w-0 items-center justify-between gap-3 text-xs xl:shrink-0">
                <div className="flex min-w-0 items-center gap-1.5 text-[var(--ink-secondary)]">
                  <Building2
                    className="h-3.5 w-3.5 shrink-0 text-[var(--subject-accent)]"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 truncate leading-snug">
                    {meta.college}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setCourseInfoOpen(true)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-[var(--p-radius-sm)] px-2 py-1 text-[11.5px] font-semibold text-[var(--subject-accent)] transition-colors duration-[140ms] hover:bg-[var(--subject-accent-soft)] xl:hidden"
                >
                  <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>细则</span>
                </button>
              </div>

              <span
                aria-hidden="true"
                className="hidden h-4 w-px shrink-0 bg-[var(--border-hairline)] xl:block"
              />

              <div className="flex min-w-0 flex-1 flex-col gap-2 lg:flex-row lg:items-center lg:gap-4">
                <div className="flex items-center gap-2 lg:w-36 lg:shrink-0 xl:w-40">
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[var(--ink-primary)]">
                    <Scale
                      className="h-3.5 w-3.5 text-[var(--subject-accent)]"
                      aria-hidden="true"
                    />
                    <span>占比</span>
                  </span>

                  {gradingModel.hasNumeric ? (
                    <div
                      role="img"
                      aria-label={gradingAriaLabel}
                      className="flex h-2.5 min-w-0 flex-1 gap-[2px] overflow-hidden rounded-full bg-[var(--surface-subtle)]"
                    >
                      {gradingModel.rows.map((row) =>
                        row.percent !== null ? (
                          <span
                            key={`wb-seg-${meta.id}-${row.item.label}`}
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
                      {gradingModel.remainingPercent > 0 ? (
                        <span
                          aria-hidden="true"
                          style={{
                            flexGrow: gradingModel.remainingPercent,
                            flexBasis: 0,
                          }}
                          className="h-full rounded-r-full border border-dashed border-[var(--border-strong)] bg-transparent"
                        />
                      ) : null}
                    </div>
                  ) : (
                    <div
                      role="img"
                      aria-label={gradingAriaLabel}
                      className="h-2.5 min-w-0 flex-1 rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)]/55"
                    />
                  )}
                </div>

                <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1.5 xl:flex-nowrap">
                  {gradingModel.rows.map((row) => (
                    <div
                      key={`${meta.id}-bar-${row.item.label}`}
                      className="inline-flex min-w-0 items-baseline gap-1.5 whitespace-nowrap"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: row.color }}
                        className={cn(
                          'mb-[2px] h-2 w-2 shrink-0 self-center rounded-[2px]',
                          row.percent === null &&
                            'border border-dashed border-[var(--border-strong)] bg-transparent',
                        )}
                      />
                      <span
                        className={cn(
                          'truncate text-xs',
                          row.isPrimary
                            ? 'font-semibold text-[var(--ink-primary)]'
                            : 'text-[var(--ink-secondary)]',
                        )}
                      >
                        {row.item.label}
                      </span>
                      {row.percent !== null ? (
                        <span
                          className={cn(
                            'mono shrink-0 whitespace-nowrap leading-none tabular-nums',
                            row.isPrimary
                              ? 'text-[var(--subject-accent)]'
                              : 'text-[var(--ink-primary)]',
                          )}
                        >
                          <span className="text-[17px] font-bold sm:text-[19px]">
                            {row.numberText}
                          </span>
                          <span
                            className={cn(
                              'ml-0.5 text-[11px] font-semibold',
                              row.isPrimary ? 'opacity-85' : 'text-[var(--ink-muted)]',
                            )}
                          >
                            %
                          </span>
                        </span>
                      ) : (
                        <span className="mono shrink-0 whitespace-nowrap text-xs font-semibold text-[var(--ink-muted)]">
                          {row.item.weight}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCourseInfoOpen(true)}
              className="hidden shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-[var(--p-radius-sm)] px-2 py-1 text-[11.5px] font-semibold text-[var(--subject-accent)] transition-colors duration-[140ms] hover:bg-[var(--subject-accent-soft)] xl:inline-flex"
            >
              <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>细则</span>
            </button>
          </div>
        </section>

        {loading ? (
          <WorkbenchSkeleton />
        ) : loadError || !bundle ? (
          <section className="mx-auto max-w-xl rounded-[var(--p-radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-8 text-center">
            <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--status-amber-soft)] text-[var(--status-amber)]">
              <TriangleExclamationPoint className="h-5 w-5" aria-hidden="true" />
            </span>
            <h1 className="font-serif-title mt-4 text-xl font-bold text-[var(--ink-primary)]">
              暂时无法加载《{meta.name}》内容包
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {loadError ?? '课程内容包返回为空，请检查内容注册表配置。'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <Button variant="primary" onClick={() => navigate('/')}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>返回课程大厅</span>
              </Button>
              <Button variant="outline" onClick={() => setBackupOpen(true)}>
                <Database className="h-4 w-4" aria-hidden="true" />
                <span>备份已有进度</span>
              </Button>
            </div>
          </section>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${subjectId}-${activeTab}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
            >
              {activeTab === 'learn' ? (
                <LearnTabSlot
                  subjectId={subjectId}
                  bundle={bundle}
                  targetKpId={targetKpId}
                  onConsumeTargetKp={handleConsumeTargetKp}
                  onStartModulePractice={handleStartModulePractice}
                />
              ) : activeTab === 'practice' ? (
                <PracticeTabSlot
                  subjectId={subjectId}
                  bundle={bundle}
                  launchRequest={launchRequest}
                  onConsumeLaunchRequest={handleConsumeLaunchRequest}
                />
              ) : activeTab === 'labs' ? (
                hasLabs ? (
                  <LabsTabSlot
                    subjectId={subjectId}
                    bundle={bundle}
                    initialLabId={initialLabId}
                  />
                ) : (
                  <section
                    aria-label="计算演练台暂未配置"
                    className="mx-auto max-w-xl rounded-[var(--p-radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-8 text-center shadow-[var(--shadow-xs)]"
                  >
                    <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]">
                      <FlaskConical className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="font-serif-title mt-4 text-xl font-bold text-[var(--ink-primary)]">
                      暂无独立演练台
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      本科目内容已整合至知识精讲与题库。
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                      <Button variant="primary" onClick={() => switchTab('learn')}>
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        <span>前往知识精讲</span>
                      </Button>
                      <Button variant="outline" onClick={() => switchTab('practice')}>
                        <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                        <span>进入题库演练</span>
                      </Button>
                    </div>
                  </section>
                )
              ) : (
                <FlashcardsTabSlot subjectId={subjectId} bundle={bundle} />
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* 移动端底部固定导航栏（≥44px 触摸目标 + safe-area 留白，按可见页签数等分列宽） */}
      <nav
        aria-label="移动端视图导航"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-hairline)] bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <div
          className={cn(
            'grid',
            visibleTabs.length === 3 ? 'grid-cols-3' : 'grid-cols-4',
          )}
        >
          {visibleTabs.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => switchTab(item.id)}
                className={cn(
                  'relative flex min-h-[54px] cursor-pointer flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors duration-[140ms]',
                  isActive
                    ? 'text-[var(--subject-accent)]'
                    : 'text-[var(--ink-muted)]',
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="workbench-mobile-tab-indicator"
                    transition={SPRING_SNAPPY}
                    className="pointer-events-none absolute inset-x-4 top-0 h-[2.5px] rounded-b-full bg-[var(--subject-accent)]"
                  />
                ) : null}
                <span className="relative">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  {item.id === 'practice' && wrongCount > 0 ? (
                    <span className="mono absolute -right-2.5 -top-1.5 rounded-full bg-[var(--status-warn)] px-1 text-[9px] font-bold leading-3.5 text-[var(--ink-on-accent)] tabular-nums">
                      {wrongCount > 99 ? '99+' : wrongCount}
                    </span>
                  ) : null}
                </span>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 全局命令面板 */}
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        bundle={bundle}
        currentSubjectId={subjectId}
        labs={hasLabs ? plugins?.labs : undefined}
        onNavigateHome={() => navigate('/')}
        onSelectSubject={(id) => {
          const targetMeta = getSubjectMeta(id);
          const targetTab: WorkbenchTab =
            targetMeta && targetMeta.stats.labs === 0 && activeTab === 'labs'
              ? 'learn'
              : activeTab;
          navigate(`/subject/${id}/${targetTab}`);
        }}
        onSelectKp={handleSelectKp}
        onSelectModule={handleSelectModule}
        onSelectLab={hasLabs ? handleSelectLab : undefined}
        onOpenWrongQuestions={handleOpenWrongQuestions}
        onOpenBackup={() => setBackupOpen(true)}
      />

      {/* 数据备份与恢复弹窗 */}
      <BackupDialog
        open={backupOpen}
        onOpenChange={setBackupOpen}
        currentSubjectId={subjectId}
        currentSubjectName={meta.name}
      />

      {/* 课程信息与成绩构成详情弹窗 */}
      <Dialog open={courseInfoOpen} onOpenChange={setCourseInfoOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{meta.name} · 课程信息与成绩构成</DialogTitle>
            <DialogDescription>
              <span className="mono font-semibold text-[var(--subject-accent)]">
                {meta.code}
              </span>{' '}
              · {meta.term}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 px-6 py-5">
            <div className="rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-3.5 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--ink-primary)]">
                <Building2
                  className="h-3.5 w-3.5 text-[var(--subject-accent)]"
                  aria-hidden="true"
                />
                <span>开课学院</span>
              </div>
              <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                {meta.college}
              </p>
              <p className="mt-1.5 leading-relaxed text-[var(--ink-secondary)]">
                {meta.description}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
                  <Scale
                    className="h-3.5 w-3.5 text-[var(--subject-accent)]"
                    aria-hidden="true"
                  />
                  <span>成绩构成分项</span>
                </span>
                {!gradingModel.hasNumeric ? (
                  <Badge tone="neutral" size="sm">
                    待核实
                  </Badge>
                ) : !gradingModel.sumValid ? (
                  <Badge tone="subject" size="sm">
                    合计 {Math.round(gradingModel.totalPercent)}%
                  </Badge>
                ) : null}
              </div>

              {/* 等比例分段条 */}
              {gradingModel.hasNumeric ? (
                <div
                  role="img"
                  aria-label={gradingAriaLabel}
                  className="flex h-3 w-full gap-[2px] overflow-hidden rounded-full bg-[var(--surface-subtle)]"
                >
                  {gradingModel.rows.map((row) =>
                    row.percent !== null ? (
                      <span
                        key={`dlg-seg-${meta.id}-${row.item.label}`}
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
                  {gradingModel.remainingPercent > 0 ? (
                    <span
                      aria-hidden="true"
                      style={{
                        flexGrow: gradingModel.remainingPercent,
                        flexBasis: 0,
                      }}
                      className="h-full rounded-r-full border border-dashed border-[var(--border-strong)] bg-transparent"
                    />
                  ) : null}
                </div>
              ) : (
                <div
                  role="img"
                  aria-label={gradingAriaLabel}
                  className="h-3 w-full rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)]/55"
                />
              )}

              <div className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-card)]">
                {gradingModel.rows.map((row) => (
                  <div
                    key={`${meta.id}-dialog-${row.item.label}`}
                    className="flex items-start justify-between gap-4 px-4 py-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: row.color }}
                          className={cn(
                            'h-2.5 w-2.5 shrink-0 rounded-[2px]',
                            row.percent === null &&
                              'border border-dashed border-[var(--border-strong)] bg-transparent',
                          )}
                        />
                        <p
                          className={cn(
                            'text-sm leading-snug',
                            row.isPrimary
                              ? 'font-bold text-[var(--ink-primary)]'
                              : 'font-semibold text-[var(--ink-secondary)]',
                          )}
                        >
                          {row.item.label}
                        </p>
                      </div>
                      {row.item.note ? (
                        <p className="mt-1 pl-[18px] text-[11.5px] leading-relaxed text-[var(--ink-muted)]">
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
                        <span className="text-2xl font-bold sm:text-[28px]">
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
                  </div>
                ))}
              </div>

              {meta.grading.note ? (
                <p className="text-[11.5px] leading-relaxed text-[var(--ink-muted)]">
                  {meta.grading.note}
                </p>
              ) : null}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 重置当前科目进度确认弹窗 */}
      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>重置《{meta.shortName}》学习进度</DialogTitle>
            <DialogDescription>
              清空本科目已掌握考点与错题记录，不可撤销。
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 px-6 py-5">
            <div className="grid grid-cols-2 gap-3 rounded-[var(--p-radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4">
              <div>
                <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                  将清空已掌握
                </p>
                <p className="mono mt-1 text-xl font-bold text-[var(--ink-primary)] tabular-nums">
                  {masteredCount}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                  将清空错题
                </p>
                <p className="mono mt-1 text-xl font-bold text-[var(--status-warn)] tabular-nums">
                  {wrongCount}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
              可先导出 JSON 备份。
            </p>
          </div>
          <DialogFooter className="justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setResetOpen(false);
                setBackupOpen(true);
              }}
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>先去备份</span>
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => setResetOpen(false)}>
                取消
              </Button>
              <Button
                variant="danger"
                disabled={resetting}
                onClick={() => void handleConfirmReset()}
              >
                {resetting ? '正在重置…' : '确认重置'}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default SubjectWorkbench;
