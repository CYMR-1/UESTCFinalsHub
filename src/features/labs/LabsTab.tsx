import { Suspense, useEffect, useMemo, useState, type ComponentType } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Calculator,
  FlaskConical,
  HardDrive,
  Image as ImageIcon,
  Lock,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import type { SubjectContentBundle } from '@/types/subject';
import type { SubjectLabDef, SubjectPluginBundle } from '@/types/plugins';
import { getSubjectPlugins, loadSubjectPlugins } from '@/plugins/registry';
import { cn } from '@/lib/cn';
import { escapeHtml, highlightInlineTokens } from '@/lib/math';
import { DURATION_FAST, EASE_ENTER, SPRING_SNAPPY } from '@/lib/motion';

/** 计算演练台 Tab 入参契约（与 workbenchTabs.ts 严格一致） */
export interface LabsTabProps {
  subjectId: string;
  bundle: SubjectContentBundle;
  initialLabId?: string | null;
}

type IconComponent = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

/** Lucide 图标名与内置演练台 ID 到组件的安全映射 */
const LAB_ICON_MAP: Record<string, IconComponent> = {
  'shield-alert': ShieldAlert,
  scale: Scale,
  'hard-drive': HardDrive,
  image: ImageIcon,
  lock: Lock,
  calculator: Calculator,
  'flask-conical': FlaskConical,
  dfd: ShieldAlert,
  ahp: Scale,
  ntfs: HardDrive,
  jpeg: ImageIcon,
  dp: Lock,
};

/** 从插件定义解析图标（兼容扩展字段 icon 与标准 ID 回退） */
function resolveLabIcon(lab: SubjectLabDef): IconComponent {
  const maybeIcon = (lab as SubjectLabDef & { icon?: unknown }).icon;
  if (typeof maybeIcon === 'string' && maybeIcon in LAB_ICON_MAP) {
    return LAB_ICON_MAP[maybeIcon];
  }
  return LAB_ICON_MAP[lab.id] ?? FlaskConical;
}

/** 演练台懒加载期间的 Swiss 骨架屏 */
function LabLoadingFallback() {
  return (
    <div
      className="rounded-[var(--p-radius-lg)] border border-hairline bg-card p-6 sm:p-8"
      role="status"
      aria-live="polite"
      aria-label="正在加载计算演练台"
    >
      <div className="space-y-4">
        <div className="h-5 w-48 rounded-md bg-subtle animate-pulse" />
        <div className="h-3.5 w-80 max-w-full rounded-md bg-subtle animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="h-44 rounded-[var(--p-radius-md)] bg-subtle animate-pulse" />
          <div className="h-44 rounded-[var(--p-radius-md)] bg-subtle animate-pulse" />
        </div>
      </div>
    </div>
  );
}

/**
 * 通用插件化计算演练台宿主组件
 * 根据 subjectId 从插件注册表读取 labs，并使用 layoutId 弹簧指示器与 Suspense 平滑切换。
 */
export function LabsTab({ subjectId, bundle, initialLabId }: LabsTabProps) {
  const reducedMotion = useReducedMotion();
  const [pluginBundle, setPluginBundle] = useState<SubjectPluginBundle | null>(() =>
    getSubjectPlugins(subjectId),
  );
  const [isLoadingPlugins, setIsLoadingPlugins] = useState<boolean>(
    () => getSubjectPlugins(subjectId) === null,
  );

  // 科目切换或未预加载插件时按需异步拉取，避免独立挂载出现空白
  useEffect(() => {
    const cached = getSubjectPlugins(subjectId);
    if (cached) {
      setPluginBundle(cached);
      setIsLoadingPlugins(false);
      return;
    }

    let cancelled = false;
    setPluginBundle(null);
    setIsLoadingPlugins(true);

    loadSubjectPlugins(subjectId)
      .then((loaded) => {
        if (!cancelled) {
          setPluginBundle(loaded);
          setIsLoadingPlugins(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPluginBundle(null);
          setIsLoadingPlugins(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [subjectId]);

  const labs = pluginBundle?.labs ?? [];

  const [activeLabId, setActiveLabId] = useState<string>(() => {
    if (initialLabId && labs.some((l) => l.id === initialLabId)) {
      return initialLabId;
    }
    return labs[0]?.id ?? '';
  });

  // 响应外部 initialLabId（如首页快捷入口或 ⌘K 搜索直达）及插件列表异步到达
  useEffect(() => {
    if (labs.length === 0) {
      setActiveLabId('');
      return;
    }
    if (initialLabId && labs.some((l) => l.id === initialLabId)) {
      setActiveLabId(initialLabId);
      return;
    }
    setActiveLabId((prev) =>
      labs.some((l) => l.id === prev) ? prev : labs[0].id,
    );
  }, [initialLabId, labs]);

  const activeLab = useMemo(
    () => labs.find((l) => l.id === activeLabId) ?? labs[0] ?? null,
    [labs, activeLabId],
  );

  const activeModule = useMemo(() => {
    if (!activeLab?.moduleId) return null;
    return bundle.modules.find((m) => m.id === activeLab.moduleId) ?? null;
  }, [activeLab, bundle.modules]);

  // 渲染演练台副标题中的 KaTeX 公式（如 $$N = w_m \cdot m + ...$$）
  const activeSubtitleHtml = useMemo(() => {
    if (!activeLab?.subtitle) return '';
    return highlightInlineTokens(escapeHtml(activeLab.subtitle));
  }, [activeLab?.subtitle]);

  if (isLoadingPlugins) {
    return <LabLoadingFallback />;
  }

  if (labs.length === 0 || !activeLab) {
    return (
      <div className="rounded-[var(--p-radius-lg)] border border-dashed border-strong bg-card px-6 py-14 text-center">
        <div
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-[var(--p-radius-md)] border border-hairline bg-subtle text-ink-muted"
          aria-hidden="true"
        >
          <FlaskConical className="h-5 w-5" />
        </div>
        <h2 className="mt-4 font-serif-title text-lg font-semibold text-ink">
          当前课程暂无计算演练台
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          该科目尚未注册专属交互实验插件。你可以在知识精讲与题库模块中继续复习，或后续通过课程插件注册表接入。
        </p>
      </div>
    );
  }

  const ActiveComponent = activeLab.component;

  return (
    <section aria-label="计算演练台" className="space-y-4">
      {/* 演练台选择器：Swiss 简洁轨道 + layoutId 弹簧活动指示器 */}
      <div className="rounded-[var(--p-radius-lg)] border border-hairline bg-card p-2 shadow-[var(--shadow-xs)]">
        <div
          role="tablist"
          aria-label="选择交互计算演练台"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {labs.map((lab, index) => {
            const isActive = lab.id === activeLab.id;
            const Icon = resolveLabIcon(lab);
            return (
              <button
                key={lab.id}
                type="button"
                role="tab"
                id={`lab-tab-${lab.id}`}
                aria-selected={isActive}
                aria-controls={`lab-panel-${lab.id}`}
                onClick={() => setActiveLabId(lab.id)}
                className={cn(
                  'relative flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-[var(--p-radius-md)] px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 active:scale-[0.98]',
                  isActive
                    ? 'text-[var(--subject-on-accent)]'
                    : 'text-ink-secondary hover:bg-subtle hover:text-ink',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={`labs-active-pill-${subjectId}`}
                    transition={reducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[var(--p-radius-md)] bg-[var(--subject-accent)] shadow-[var(--shadow-xs)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden={true} />
                  <span className="mono text-[11px] opacity-80">{index + 1}.</span>
                  <span>{lab.title}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 当前演练台元数据导览条 */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-2">
          {activeModule && (
            <span className="inline-flex items-center gap-1.5 rounded-[var(--p-radius-sm)] border border-hairline bg-card px-2 py-0.5 font-medium text-ink-secondary">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--subject-accent)' }}
                aria-hidden="true"
              />
              {activeModule.chapter} · {activeModule.short}
            </span>
          )}
          <span
            className="text-ink-muted [&_.math-block]:my-0 [&_.math-block]:inline-block [&_.math-block]:border-0 [&_.math-block]:bg-transparent [&_.math-block]:p-0 [&_.math-inline]:mx-0.5"
            dangerouslySetInnerHTML={{ __html: activeSubtitleHtml }}
          />
        </div>
        {activeLab.kpIds && activeLab.kpIds.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-ink-muted">关联考点：</span>
            {activeLab.kpIds.map((kpId) => (
              <span
                key={kpId}
                className="mono rounded-[var(--p-radius-sm)] border border-hairline bg-subtle px-1.5 py-0.5 text-[11px] text-ink-secondary"
              >
                {kpId}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 演练台主体：Suspense + AnimatePresence 平滑切换（仅动画 opacity 与 transform） */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${subjectId}-${activeLab.id}`}
          id={`lab-panel-${activeLab.id}`}
          role="tabpanel"
          aria-labelledby={`lab-tab-${activeLab.id}`}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{
            duration: reducedMotion ? 0.1 : DURATION_FAST + 0.04,
            ease: EASE_ENTER,
          }}
        >
          <Suspense fallback={<LabLoadingFallback />}>
            <ActiveComponent />
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

export default LabsTab;
