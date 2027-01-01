import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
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
import { LearnFilters, type LearnSummaryMode } from './LearnFilters';
import { DesktopTocRail, MobileTocDrawer } from './TocRail';
import { KnowledgeSheet, type KpSubTabKey } from './KnowledgeSheet';
import { ChapterSummaryView } from './ChapterSummaryView';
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
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [query, setQuery] = useState('');
  const [selectedLevels, setSelectedLevels] = useState<Set<KnowledgeLevel>>(
    () => new Set(),
  );
  const [selectedModules, setSelectedModules] = useState<Set<string>>(
    () => new Set(),
  );
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [summaryMode, setSummaryMode] = useState<LearnSummaryMode>('chapter');
  // 初始化时优先命中 URL 深链接 targetKpId，避免首帧闪过默认第一章再切章
  const [activeKpId, setActiveKpId] = useState<string | null>(() => {
    if (targetKpId && bundle.knowledgePoints.some((k) => k.id === targetKpId)) {
      return targetKpId;
    }
    return bundle.knowledgePoints[0]?.id ?? null;
  });
  const [activeModuleId, setActiveModuleId] = useState<string | null>(() => {
    if (targetKpId) {
      const target = bundle.knowledgePoints.find((k) => k.id === targetKpId);
      if (target) return target.module;
    }
    return bundle.modules[0]?.id ?? null;
  });
  const [direction, setDirection] = useState(1);
  const [chapterDirection, setChapterDirection] = useState(1);
  const [kpSubTab, setKpSubTab] = useState<KpSubTabKey>('core');
  const [kpShowAll, setKpShowAll] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [lightboxKpId, setLightboxKpId] = useState<string | null>(null);
  const [chapterTargetKp, setChapterTargetKp] = useState<{
    kpId: string;
    nonce: number;
  } | null>(null);
  // 章节目录展开列表中的高亮考点（与一次性定位请求分离，避免请求消费后高亮丢失）
  const [chapterHighlightKpId, setChapterHighlightKpId] = useState<string | null>(
    null,
  );
  const [hexVariants, setHexVariants] = useState<Record<string, string>>({});
  const [pluginBundle, setPluginBundle] = useState<SubjectPluginBundle | null>(
    () => getSubjectPlugins(subjectId),
  );

  const readingColRef = useRef<HTMLDivElement>(null);
  const chapterKpNonceRef = useRef(0);
  const summaryModeRef = useRef<LearnSummaryMode>(summaryMode);
  summaryModeRef.current = summaryMode;
  const navigateToKpRef = useRef<(nextId: string, clearBlockingFilters?: boolean) => void>(
    () => {},
  );
  const consumedTargetKpRef = useRef<string | null>(null);

  // 统一的阅读列滚动：遵循系统“减少动态效果”偏好
  const scrollReadingCol = useCallback(() => {
    readingColRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [shouldReduceMotion]);

  const prevSubjectIdRef = useRef(subjectId);

  // 仅在真正切换课程时重置局部状态（避免首次挂载覆盖深链 targetKpId 初始化）
  useEffect(() => {
    if (prevSubjectIdRef.current === subjectId) return;
    prevSubjectIdRef.current = subjectId;

    setQuery('');
    setSelectedLevels(new Set());
    setSelectedModules(new Set());
    setOnlyUnmastered(false);
    setSummaryMode('chapter');
    setActiveKpId(bundle.knowledgePoints[0]?.id ?? null);
    setActiveModuleId(bundle.modules[0]?.id ?? null);
    setDirection(1);
    setChapterDirection(1);
    setKpSubTab('core');
    setKpShowAll(false);
    setMobileTocOpen(false);
    setLightboxKpId(null);
    setChapterTargetKp(null);
    setChapterHighlightKpId(null);
    setHexVariants({});
  }, [subjectId, bundle]);

  // 按需加载当前课程专属插件包（kp16/kp19/kp20 沙盒）
  useEffect(() => {
    const cached = getSubjectPlugins(subjectId);
    setPluginBundle(cached);
    if (!cached && hasSubjectPlugins(subjectId)) {
      let cancelled = false;
      void loadSubjectPlugins(subjectId)
        .then((loaded) => {
          if (!cancelled) setPluginBundle(loaded);
        })
        .catch((err: unknown) => {
          if (!cancelled) setPluginBundle(null);
          if (import.meta.env.DEV) {
            console.warn('[learn] 加载课程插件包失败', subjectId, err);
          }
        });
      return () => {
        cancelled = true;
      };
    }
    return undefined;
  }, [subjectId]);

  const searchIndex = useMemo(() => buildKpSearchIndex(bundle), [bundle]);

  // 统计当前科目各考核要求全量真实考点数量（用于动态隐藏 0 考点项与附带计数）
  const levelCounts = useMemo(() => {
    const counts = new Map<KnowledgeLevel, number>();
    for (const kp of bundle.knowledgePoints) {
      counts.set(kp.level, (counts.get(kp.level) ?? 0) + 1);
    }
    return counts;
  }, [bundle.knowledgePoints]);

  // 切换课程或数据变化时，自动清理新科目中不存在的已选考核要求
  useEffect(() => {
    setSelectedLevels((prev) => {
      if (prev.size === 0) return prev;
      let changed = false;
      const next = new Set<KnowledgeLevel>();
      for (const lvl of prev) {
        if ((levelCounts.get(lvl) ?? 0) > 0) {
          next.add(lvl);
        } else {
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [levelCounts]);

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

  const visibleModules = useMemo(
    () =>
      bundle.modules.filter((mod) =>
        filteredItems.some((kp) => kp.module === mod.id),
      ),
    [bundle.modules, filteredItems],
  );

  const curModIdx = useMemo(() => {
    if (visibleModules.length === 0) return -1;
    const found = visibleModules.findIndex((mod) => mod.id === activeModuleId);
    return found >= 0 ? found : 0;
  }, [visibleModules, activeModuleId]);

  const activeChapterMod = curModIdx >= 0 ? visibleModules[curModIdx] : null;
  const prevMod = curModIdx > 0 ? visibleModules[curModIdx - 1] : null;
  const nextMod =
    curModIdx >= 0 && curModIdx < visibleModules.length - 1
      ? visibleModules[curModIdx + 1]
      : null;

  // 若筛选结果变动导致原 activeKpId 或 activeModuleId 不在列表内，自动回落到首项
  useEffect(() => {
    if (filteredItems.length === 0) return;
    if (!activeKpId || !filteredItems.some((item) => item.id === activeKpId)) {
      setActiveKpId(filteredItems[0].id);
    }
  }, [filteredItems, activeKpId]);

  useEffect(() => {
    if (visibleModules.length === 0) return;
    if (
      !activeModuleId ||
      !visibleModules.some((mod) => mod.id === activeModuleId)
    ) {
      setActiveModuleId(visibleModules[0].id);
    }
  }, [visibleModules, activeModuleId]);

  const kpOrderMap = useMemo(() => {
    const map = new Map<string, number>();
    bundle.knowledgePoints.forEach((kp, idx) => map.set(kp.id, idx));
    return map;
  }, [bundle.knowledgePoints]);

  const moduleOrderMap = useMemo(() => {
    const map = new Map<string, number>();
    bundle.modules.forEach((mod, idx) => map.set(mod.id, idx));
    return map;
  }, [bundle.modules]);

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
      setActiveModuleId(target.module);
      setKpSubTab('core');
      setKpShowAll(false);
      setLastActiveKp(nextId);

      window.requestAnimationFrame(scrollReadingCol);
    },
    [
      bundle.knowledgePoints,
      activeKpId,
      kpOrderMap,
      masteredSet,
      setLastActiveKp,
      scrollReadingCol,
    ],
  );
  navigateToKpRef.current = navigateToKp;

  const navigateToModule = useCallback(
    (nextModId: string) => {
      const prevOrder = activeModuleId
        ? (moduleOrderMap.get(activeModuleId) ?? 0)
        : 0;
      const nextOrder = moduleOrderMap.get(nextModId) ?? 0;
      setChapterDirection(nextOrder >= prevOrder ? 1 : -1);
      setActiveModuleId(nextModId);
      setChapterTargetKp(null);
      setChapterHighlightKpId(null);

      // 同步记录当前浏览章节的首个考点，确保首页「继续学习」保持最新进度
      const firstKp = bundle.knowledgePoints.find((kp) => kp.module === nextModId);
      if (firstKp) {
        setActiveKpId(firstKp.id);
        setLastActiveKp(firstKp.id);
      }

      window.requestAnimationFrame(scrollReadingCol);
    },
    [
      activeModuleId,
      moduleOrderMap,
      bundle.knowledgePoints,
      setLastActiveKp,
      scrollReadingCol,
    ],
  );

  // 章节目录中点击具体考点：保持在「按章节总结」模式，自动切章并平滑滚动定位到对应精要卡
  const handleSelectChapterKp = useCallback(
    (moduleId: string, kpId: string) => {
      if (moduleId !== activeModuleId) {
        const prevOrder = activeModuleId
          ? (moduleOrderMap.get(activeModuleId) ?? 0)
          : 0;
        const nextOrder = moduleOrderMap.get(moduleId) ?? 0;
        setChapterDirection(nextOrder >= prevOrder ? 1 : -1);
        setActiveModuleId(moduleId);
      }
      chapterKpNonceRef.current += 1;
      setChapterHighlightKpId(kpId);
      setChapterTargetKp({ kpId, nonce: chapterKpNonceRef.current });
      setActiveKpId(kpId);
      setLastActiveKp(kpId);
    },
    [activeModuleId, moduleOrderMap, setLastActiveKp],
  );

  const handleConsumeChapterTargetKp = useCallback(() => {
    setChapterTargetKp(null);
  }, []);

  const handleSummaryModeChange = useCallback(
    (nextMode: LearnSummaryMode) => {
      setSummaryMode(nextMode);
      if (nextMode === 'chapter') {
        // 切至章节模式时清空专题多选，避免隐藏多选行后残留筛选遮蔽左侧章节
        setSelectedModules(new Set());
        if (activeKp) {
          setActiveModuleId(activeKp.module);
        }
        return;
      }

      // 切至单考点精讲时优先对齐章节内最近高亮考点，否则回落到当前章节首个命中考点
      if (activeChapterMod) {
        const highlighted = chapterHighlightKpId
          ? filteredItems.find(
              (kp) =>
                kp.id === chapterHighlightKpId &&
                kp.module === activeChapterMod.id,
            )
          : undefined;
        if (highlighted) {
          setActiveKpId(highlighted.id);
        } else if (!activeKp || activeKp.module !== activeChapterMod.id) {
          const firstInChapter = filteredItems.find(
            (kp) => kp.module === activeChapterMod.id,
          );
          if (firstInChapter) {
            setActiveKpId(firstInChapter.id);
          }
        }
      }
    },
    [activeKp, activeChapterMod, chapterHighlightKpId, filteredItems],
  );

  const handleEnterKpFromChapter = useCallback(
    (kpId: string) => {
      setSummaryMode('kp');
      navigateToKp(kpId);
    },
    [navigateToKp],
  );

  // 响应来自 ⌘K 搜索或首页「继续复习」的 targetKpId 直跳指令（默认留在章节总结模式定位高亮）
  useEffect(() => {
    if (!targetKpId) {
      consumedTargetKpRef.current = null;
      return;
    }
    // 同一目标只消费一次，避免记录变化或 StrictMode 导致重复跳转与重复写库
    if (consumedTargetKpRef.current === targetKpId) return;
    consumedTargetKpRef.current = targetKpId;
    const target = bundle.knowledgePoints.find((k) => k.id === targetKpId);
    if (target) {
      if (summaryModeRef.current === 'chapter') {
        setSelectedModules((prev) =>
          prev.size > 0 && !prev.has(target.module) ? new Set() : prev,
        );
        setSelectedLevels((prev) =>
          prev.size > 0 && !prev.has(target.level) ? new Set() : prev,
        );
        setOnlyUnmastered((prev) =>
          prev && masteredSet.has(targetKpId) ? false : prev,
        );
        setQuery('');
        setActiveKpId(targetKpId);
        setActiveModuleId(target.module);
        setLastActiveKp(targetKpId);
        chapterKpNonceRef.current += 1;
        setChapterHighlightKpId(targetKpId);
        setChapterTargetKp({
          kpId: targetKpId,
          nonce: chapterKpNonceRef.current,
        });
      } else {
        navigateToKpRef.current(targetKpId, true);
      }
    }
    onConsumeTargetKp?.();
  }, [
    targetKpId,
    bundle.knowledgePoints,
    masteredSet,
    setLastActiveKp,
    onConsumeTargetKp,
  ]);

  const stepPage = useCallback(
    (delta: number) => {
      if (filteredItems.length === 0) return;
      const baseIdx = curIdx >= 0 ? curIdx : 0;
      const nextIdx = baseIdx + delta;
      if (nextIdx < 0 || nextIdx >= filteredItems.length) return;
      const next = filteredItems[nextIdx];
      setDirection(delta >= 0 ? 1 : -1);
      setActiveKpId(next.id);
      setActiveModuleId(next.module);
      setKpSubTab('core');
      setKpShowAll(false);
      setLastActiveKp(next.id);
      scrollReadingCol();
    },
    [filteredItems, curIdx, setLastActiveKp, scrollReadingCol],
  );

  const stepChapter = useCallback(
    (delta: number) => {
      if (visibleModules.length === 0) return;
      const baseIdx = curModIdx >= 0 ? curModIdx : 0;
      const nextIdx = baseIdx + delta;
      if (nextIdx < 0 || nextIdx >= visibleModules.length) return;
      const next = visibleModules[nextIdx];
      setChapterDirection(delta >= 0 ? 1 : -1);
      setActiveModuleId(next.id);
      setChapterTargetKp(null);
      setChapterHighlightKpId(null);
      scrollReadingCol();
    },
    [visibleModules, curModIdx, scrollReadingCol],
  );

  // 键盘左右方向键翻页（按知识点模式切考点，按章节模式切章节；输入框、交互控件或弹窗打开时禁用）
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (lightboxKpId !== null) return;
      if (isEditableElement(e.target)) return;
      if (
        e.target instanceof HTMLElement &&
        e.target.closest(
          'button, a, [role="button"], [role="tab"], [role="tablist"], [role="menuitem"], [contenteditable="true"]',
        )
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;

      e.preventDefault();
      const delta = e.key === 'ArrowLeft' ? -1 : 1;
      if (summaryMode === 'chapter') {
        stepChapter(delta);
      } else {
        stepPage(delta);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxKpId, summaryMode, stepChapter, stepPage]);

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

  const activeChapterItems = useMemo(() => {
    if (!activeChapterMod) return [];
    return filteredItems.filter((kp) => kp.module === activeChapterMod.id);
  }, [activeChapterMod, filteredItems]);

  const allActiveChapterItems = useMemo(() => {
    if (!activeChapterMod) return [];
    return bundle.knowledgePoints.filter(
      (kp) => kp.module === activeChapterMod.id,
    );
  }, [activeChapterMod, bundle.knowledgePoints]);

  const lightboxDiagram = lightboxKpId
    ? (bundle.kpDiagrams[lightboxKpId] ?? null)
    : null;

  return (
    <section className="space-y-8" aria-label="知识讲解工作台">
      <LearnFilters
        subjectId={subjectId}
        summaryMode={summaryMode}
        totalKnowledgeCount={bundle.knowledgePoints.length}
        totalDiagramCount={totalDiagramCount}
        masteredCount={masteredSet.size}
        wrongCount={wrongSet.size}
        modules={bundle.modules}
        baseFilteredWithoutModule={baseFilteredWithoutModule}
        levelCounts={levelCounts}
        query={query}
        onQueryChange={setQuery}
        selectedLevels={selectedLevels}
        onToggleLevel={handleToggleLevel}
        selectedModules={selectedModules}
        onToggleModule={handleToggleModule}
        onlyUnmastered={onlyUnmastered}
        onToggleUnmastered={() => setOnlyUnmastered((v) => !v)}
      />

      {/* 移动端可折叠目录（顶部自带模式切换，按模式自动切换考点目录 / 章节目录） */}
      <MobileTocDrawer
        subjectId={subjectId}
        mode={summaryMode}
        onModeChange={handleSummaryModeChange}
        modules={bundle.modules}
        allKnowledgePoints={bundle.knowledgePoints}
        filteredKnowledgePoints={filteredItems}
        masteredSet={masteredSet}
        activeKpId={activeKp?.id ?? null}
        activeModuleId={activeChapterMod?.id ?? null}
        activeChapterKpId={chapterHighlightKpId}
        isFiltered={isFiltered}
        onSelectKp={(id) => navigateToKp(id)}
        onSelectModule={navigateToModule}
        onSelectChapterKp={handleSelectChapterKp}
        mobileOpen={mobileTocOpen}
        onMobileOpenChange={setMobileTocOpen}
      />

      {/* 非对称双栏阅读工作台（宽屏舒展比例：加宽左侧目录并充分释放右侧精讲/章节总结区） */}
      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[288px_minmax(0,1fr)] xl:grid-cols-[316px_minmax(0,1fr)] xl:gap-9 2xl:grid-cols-[340px_minmax(0,1fr)]">
        <DesktopTocRail
          subjectId={subjectId}
          mode={summaryMode}
          onModeChange={handleSummaryModeChange}
          modules={bundle.modules}
          allKnowledgePoints={bundle.knowledgePoints}
          filteredKnowledgePoints={filteredItems}
          masteredSet={masteredSet}
          activeKpId={activeKp?.id ?? null}
          activeModuleId={activeChapterMod?.id ?? null}
          activeChapterKpId={chapterHighlightKpId}
          isFiltered={isFiltered}
          onSelectKp={(id) => navigateToKp(id)}
          onSelectModule={navigateToModule}
          onSelectChapterKp={handleSelectChapterKp}
        />

        <div ref={readingColRef} className="min-w-0 scroll-mt-20 space-y-5">
          {summaryMode === 'chapter' ? (
            activeChapterMod ? (
              <ChapterSummaryView
                bundle={bundle}
                mod={activeChapterMod}
                chapterIndex={curModIdx}
                totalChapters={visibleModules.length}
                direction={chapterDirection}
                prevMod={prevMod}
                nextMod={nextMod}
                items={activeChapterItems}
                allChapterItems={allActiveChapterItems}
                kpOrderMap={kpOrderMap}
                masteredSet={masteredSet}
                isFiltered={isFiltered}
                targetKpRequest={chapterTargetKp}
                onConsumeTargetKp={handleConsumeChapterTargetKp}
                onNavigateModule={navigateToModule}
                onToggleMastered={toggleMastered}
                onEnterKp={handleEnterKpFromChapter}
                onStartModulePractice={onStartModulePractice}
                onOpenDiagramZoom={(kpId) => setLightboxKpId(kpId)}
              />
            ) : (
              <div className="space-y-2 rounded-xl border border-hairline bg-card p-10 text-center">
                <div className="text-sm font-semibold text-ink">
                  当前筛选条件下没有匹配的章节或考点
                </div>
                <p className="text-xs text-ink-secondary">
                  请清除搜索关键词、取消“只看未掌握”或切换专题筛选。
                </p>
              </div>
            )
          ) : (
            <>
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
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-hairline bg-transparent px-3 py-1.5 font-medium text-ink transition-colors hover:border-subject hover:bg-card hover:text-subject disabled:pointer-events-none disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>上一考点</span>
                  </button>
                  <button
                    type="button"
                    disabled={!nextKp}
                    onClick={() => stepPage(1)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-hairline bg-transparent px-3 py-1.5 font-medium text-ink transition-colors hover:border-subject hover:bg-card hover:text-subject disabled:pointer-events-none disabled:opacity-40"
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
                  onOpenDiagramZoom={() => setLightboxKpId(activeKp.id)}
                />
              ) : (
                <div className="space-y-2 rounded-xl border border-hairline bg-card p-10 text-center">
                  <div className="text-sm font-semibold text-ink">
                    当前筛选条件下没有匹配的考点
                  </div>
                  <p className="text-xs text-ink-secondary">
                    请清除搜索关键词、取消“只看未掌握”或切换专题筛选。
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* 全屏 SVG 图示缩放查看器 */}
      {lightboxKpId ? (
        <DiagramLightbox
          open={lightboxKpId !== null}
          onOpenChange={(open) => {
            if (!open) setLightboxKpId(null);
          }}
          kpId={lightboxKpId}
          diagram={lightboxDiagram}
          bundle={bundle}
          onNodeMatch={(label) => {
            if (lightboxKpId !== 'kp29') return;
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
