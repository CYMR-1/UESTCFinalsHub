import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { KnowledgeLevel } from '@/types/subject';
import type { SubjectPluginBundle } from '@/types/plugins';
import {
  getSubjectPlugins,
  hasSubjectPlugins,
  loadSubjectPlugins,
} from '@/plugins/registry';
import { useSubjectProgress } from '@/storage/progress';
import {
  buildKpSearchIndex,
  filterKnowledgePoints,
  filterKnowledgeWithoutModule,
  getModuleById,
  isEditableElement,
  KP29_JPEG_SEGMENT_MAP,
  type LearnTabProps,
} from './helpers';
import { LearnFilters } from './LearnFilters';
import { DesktopTocRail, MobileTocDrawer } from './TocRail';
import { KnowledgeSheet, type KpSubTabKey } from './KnowledgeSheet';
import { DiagramLightbox } from './DiagramLightbox';
import './learn.css';

export type { LearnTabProps } from './helpers';

/**
 * Wave 1 知识讲解与 SVG/WinHex 核心体验入口组件
 */
export function LearnTab({
  subjectId,
  bundle,
  targetKpId,
  onConsumeTargetKp,
  onStartModulePractice,
}: LearnTabProps) {
  const {
    masteredSet,
    wrongSet,
    toggleMastered,
    setLastActiveKp,
  } = useSubjectProgress(subjectId);

  const [query, setQuery] = useState('');
  const [selectedLevels, setSelectedLevels] = useState<Set<KnowledgeLevel>>(
    () => new Set(),
  );
  const [selectedModules, setSelectedModules] = useState<Set<string>>(
    () => new Set(),
  );
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [activeKpId, setActiveKpId] = useState<string | null>(
    () => bundle.knowledgePoints[0]?.id ?? null,
  );
  const [direction, setDirection] = useState(1);
  const [kpSubTab, setKpSubTab] = useState<KpSubTabKey>('core');
  const [kpShowAll, setKpShowAll] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [hexVariants, setHexVariants] = useState<Record<string, string>>({});
  const [pluginBundle, setPluginBundle] = useState<SubjectPluginBundle | null>(
    () => getSubjectPlugins(subjectId),
  );

  const readingColRef = useRef<HTMLDivElement>(null);

  // 课程切换时重置局部状态并按需加载对应课程插件包（kp16/kp19/kp20 沙盒）
  useEffect(() => {
    setQuery('');
    setSelectedLevels(new Set());
    setSelectedModules(new Set());
    setOnlyUnmastered(false);
    setActiveKpId(bundle.knowledgePoints[0]?.id ?? null);
    setDirection(1);
    setKpSubTab('core');
    setKpShowAll(false);
    setMobileTocOpen(false);
    setLightboxOpen(false);
    setHexVariants({});

    const cached = getSubjectPlugins(subjectId);
    setPluginBundle(cached);
    if (!cached && hasSubjectPlugins(subjectId)) {
      let cancelled = false;
      void loadSubjectPlugins(subjectId).then((loaded) => {
        if (!cancelled) setPluginBundle(loaded);
      });
      return () => {
        cancelled = true;
      };
    }
    return undefined;
  }, [subjectId, bundle]);

  const searchIndex = useMemo(() => buildKpSearchIndex(bundle), [bundle]);

  const totalDiagramCount = useMemo(() => {
    const keys = new Set([
      ...Object.keys(bundle.kpDiagrams),
      ...Object.keys(bundle.flowDiagrams),
    ]);
    return keys.size;
  }, [bundle.kpDiagrams, bundle.flowDiagrams]);

  const baseFilteredWithoutModule = useMemo(
    () =>
      filterKnowledgeWithoutModule(
        bundle.knowledgePoints,
        searchIndex,
        masteredSet,
        { query, levels: selectedLevels, onlyUnmastered },
      ),
    [bundle.knowledgePoints, searchIndex, masteredSet, query, selectedLevels, onlyUnmastered],
  );

  const filteredItems = useMemo(
    () =>
      filterKnowledgePoints(bundle.knowledgePoints, searchIndex, masteredSet, {
        query,
        levels: selectedLevels,
        modules: selectedModules,
        onlyUnmastered,
      }),
    [
      bundle.knowledgePoints,
      searchIndex,
      masteredSet,
      query,
      selectedLevels,
      selectedModules,
      onlyUnmastered,
    ],
  );

  const isFiltered =
    selectedModules.size > 0 ||
    selectedLevels.size > 0 ||
    onlyUnmastered ||
    query.trim() !== '';

  const curIdx = useMemo(() => {
    if (filteredItems.length === 0) return -1;
    const found = filteredItems.findIndex((item) => item.id === activeKpId);
    return found >= 0 ? found : 0;
  }, [filteredItems, activeKpId]);

  const activeKp = curIdx >= 0 ? filteredItems[curIdx] : null;
  const prevKp = curIdx > 0 ? filteredItems[curIdx - 1] : null;
  const nextKp =
    curIdx >= 0 && curIdx < filteredItems.length - 1
      ? filteredItems[curIdx + 1]
      : null;

  // 若筛选结果变动导致原 activeKpId 不在列表内，自动回落到首项
  useEffect(() => {
    if (filteredItems.length === 0) return;
    if (!activeKpId || !filteredItems.some((item) => item.id === activeKpId)) {
      setActiveKpId(filteredItems[0].id);
    }
  }, [filteredItems, activeKpId]);

  const kpOrderMap = useMemo(() => {
    const map = new Map<string, number>();
    bundle.knowledgePoints.forEach((kp, idx) => map.set(kp.id, idx));
    return map;
  }, [bundle.knowledgePoints]);

  const navigateToKp = useCallback(
    (nextId: string, clearBlockingFilters = false) => {
      const target = bundle.knowledgePoints.find((k) => k.id === nextId);
      if (!target) return;

      if (clearBlockingFilters) {
        setSelectedModules((prev) =>
          prev.size > 0 && !prev.has(target.module) ? new Set() : prev,
        );
        setSelectedLevels((prev) =>
          prev.size > 0 && !prev.has(target.level) ? new Set() : prev,
        );
        setOnlyUnmastered((prev) =>
          prev && masteredSet.has(nextId) ? false : prev,
        );
        setQuery('');
      }

      const prevOrder = activeKpId ? (kpOrderMap.get(activeKpId) ?? 0) : 0;
      const nextOrder = kpOrderMap.get(nextId) ?? 0;
      setDirection(nextOrder >= prevOrder ? 1 : -1);
      setActiveKpId(nextId);
      setKpSubTab('core');
      setLastActiveKp(nextId);

      window.requestAnimationFrame(() => {
        readingColRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    },
    [bundle.knowledgePoints, activeKpId, kpOrderMap, masteredSet, setLastActiveKp],
  );

  // 响应来自 ⌘K 搜索或首页「继续复习」的 targetKpId 直跳指令
  useEffect(() => {
    if (!targetKpId) return;
    const exists = bundle.knowledgePoints.some((k) => k.id === targetKpId);
    if (exists) {
      navigateToKp(targetKpId, true);
    }
    onConsumeTargetKp?.();
  }, [targetKpId, bundle.knowledgePoints, navigateToKp, onConsumeTargetKp]);

  const stepPage = useCallback(
    (delta: number) => {
      if (filteredItems.length === 0) return;
      const baseIdx = curIdx >= 0 ? curIdx : 0;
      const nextIdx = baseIdx + delta;
      if (nextIdx < 0 || nextIdx >= filteredItems.length) return;
      const next = filteredItems[nextIdx];
      setDirection(delta >= 0 ? 1 : -1);
      setActiveKpId(next.id);
      setKpSubTab('core');
      setLastActiveKp(next.id);
      readingColRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    },
    [filteredItems, curIdx, setLastActiveKp],
  );

  // 键盘左右方向键翻页（焦点在表单输入或任何弹窗打开时禁用）
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (lightboxOpen) return;
      if (isEditableElement(e.target)) return;
      if (document.querySelector('[role="dialog"]')) return;

      e.preventDefault();
      stepPage(e.key === 'ArrowLeft' ? -1 : 1);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, stepPage]);

  const handleToggleLevel = useCallback((lvl: KnowledgeLevel | 'all') => {
    setSelectedLevels((prev) => {
      if (lvl === 'all') return new Set();
      const next = new Set(prev);
      if (next.has(lvl)) next.delete(lvl);
      else next.add(lvl);
      return next;
    });
  }, []);

  const handleToggleModule = useCallback((modId: string | 'all') => {
    setSelectedModules((prev) => {
      if (modId === 'all') return new Set();
      const next = new Set(prev);
      if (next.has(modId)) next.delete(modId);
      else next.add(modId);
      return next;
    });
  }, []);

  const handleHexVariantChange = useCallback((kpId: string, nextKey: string) => {
    setHexVariants((prev) =>
      prev[kpId] === nextKey ? prev : { ...prev, [kpId]: nextKey },
    );
  }, []);

  const activeModule = activeKp
    ? getModuleById(bundle.modules, activeKp.module)
    : undefined;

  const { modDoneCount, modTotalCount } = useMemo(() => {
    if (!activeModule) return { modDoneCount: 0, modTotalCount: 0 };
    const modPts = bundle.knowledgePoints.filter(
      (kp) => kp.module === activeModule.id,
    );
    return {
      modDoneCount: modPts.filter((kp) => masteredSet.has(kp.id)).length,
      modTotalCount: modPts.length,
    };
  }, [activeModule, bundle.knowledgePoints, masteredSet]);

  const activeDemo = useMemo(() => {
    if (!activeKp || !pluginBundle) return null;
    return pluginBundle.kpDemos.find((d) => d.kpId === activeKp.id) ?? null;
  }, [activeKp, pluginBundle]);

  const activeDiagram = activeKp ? bundle.kpDiagrams[activeKp.id] ?? null : null;

  return (
    <section className="space-y-6" aria-label="知识讲解工作台">
      <LearnFilters
        totalKnowledgeCount={bundle.knowledgePoints.length}
        totalDiagramCount={totalDiagramCount}
        masteredCount={masteredSet.size}
        wrongCount={wrongSet.size}
        modules={bundle.modules}
        baseFilteredWithoutModule={baseFilteredWithoutModule}
        query={query}
        onQueryChange={setQuery}
        selectedLevels={selectedLevels}
        onToggleLevel={handleToggleLevel}
        selectedModules={selectedModules}
        onToggleModule={handleToggleModule}
        onlyUnmastered={onlyUnmastered}
        onToggleUnmastered={() => setOnlyUnmastered((v) => !v)}
      />

      {/* 移动端可折叠目录 */}
      <MobileTocDrawer
        subjectId={subjectId}
        modules={bundle.modules}
        allKnowledgePoints={bundle.knowledgePoints}
        filteredKnowledgePoints={filteredItems}
        masteredSet={masteredSet}
        activeKpId={activeKp?.id ?? null}
        isFiltered={isFiltered}
        onSelectKp={(id) => navigateToKp(id)}
        mobileOpen={mobileTocOpen}
        onMobileOpenChange={setMobileTocOpen}
      />

      {/* 非对称双栏阅读工作台 */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[290px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]">
        <DesktopTocRail
          subjectId={subjectId}
          modules={bundle.modules}
          allKnowledgePoints={bundle.knowledgePoints}
          filteredKnowledgePoints={filteredItems}
          masteredSet={masteredSet}
          activeKpId={activeKp?.id ?? null}
          isFiltered={isFiltered}
          onSelectKp={(id) => navigateToKp(id)}
        />

        <div ref={readingColRef} className="min-w-0 scroll-mt-20 space-y-4">
          {/* 顶部页码与翻页控制栏 */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-0.5 text-xs text-ink-secondary">
            <span className="mono font-semibold text-ink tabular-nums">
              {activeKp && activeModule
                ? `第 ${curIdx + 1} / ${filteredItems.length} 页 · ${activeModule.chapter} ${activeModule.name}`
                : '第 0 / 0 页'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!prevKp}
                onClick={() => stepPage(-1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-hairline bg-card px-3 py-1.5 font-medium text-ink transition-colors hover:border-subject hover:text-subject disabled:pointer-events-none disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>上一考点</span>
              </button>
              <button
                type="button"
                disabled={!nextKp}
                onClick={() => stepPage(1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-hairline bg-card px-3 py-1.5 font-medium text-ink transition-colors hover:border-subject hover:text-subject disabled:pointer-events-none disabled:opacity-40"
              >
                <span>下一考点</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {activeKp && activeModule ? (
            <KnowledgeSheet
              subjectId={subjectId}
              bundle={bundle}
              kp={activeKp}
              seqNum={(kpOrderMap.get(activeKp.id) ?? 0) + 1}
              mod={activeModule}
              modDoneCount={modDoneCount}
              modTotalCount={modTotalCount}
              mastered={masteredSet.has(activeKp.id)}
              direction={direction}
              subTab={kpSubTab}
              onSubTabChange={setKpSubTab}
              showAll={kpShowAll}
              onToggleShowAll={() => setKpShowAll((v) => !v)}
              kpDemo={activeDemo}
              hexVariantKey={hexVariants[activeKp.id]}
              onHexVariantChange={handleHexVariantChange}
              onToggleMastered={toggleMastered}
              onStartModulePractice={onStartModulePractice}
              onOpenDiagramZoom={() => setLightboxOpen(true)}
              prevKp={prevKp}
              nextKp={nextKp}
              onNavigateKp={(id) => navigateToKp(id)}
            />
          ) : (
            <div className="space-y-2 rounded-lg border border-hairline bg-card p-10 text-center">
              <div className="text-sm font-semibold text-ink">
                当前筛选条件下没有匹配的考点
              </div>
              <p className="text-xs text-ink-secondary">
                请清除搜索关键词、取消“只看未掌握”或切换专题筛选。
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 全屏 SVG 图示缩放查看器 */}
      {activeKp ? (
        <DiagramLightbox
          open={lightboxOpen}
          onOpenChange={setLightboxOpen}
          kpId={activeKp.id}
          diagram={activeDiagram}
          bundle={bundle}
          onNodeMatch={(label) => {
            if (activeKp.id !== 'kp29') return;
            const upper = label.toUpperCase();
            for (const [kw, vKey] of KP29_JPEG_SEGMENT_MAP) {
              if (upper.includes(kw)) {
                handleHexVariantChange('kp29', vKey);
                break;
              }
            }
          }}
        />
      ) : null}
    </section>
  );
}

export default LearnTab;
