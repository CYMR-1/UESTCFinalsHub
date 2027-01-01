import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Layers, RotateCcw, Shuffle } from 'lucide-react';
import type { ModuleItem } from '@/types/subject';
import { cn } from '@/lib/cn';
import { SPRING_SNAPPY } from '@/lib/motion';
import { handleTabListKeyDown } from '@/lib/tabKeyboard';
import { FlashcardDeck } from './FlashcardDeck';
import type { DeckCard, FlashcardsTabProps } from './types';

export type { FlashcardsTabProps } from './types';

/** 判断是否应忽略全局快捷键（输入框、页签列表导航或弹窗打开时） */
function shouldIgnoreKeyEvent(target: EventTarget | null): boolean {
  if (document.querySelector('[role="dialog"]')) return true;
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  if (target.isContentEditable) return true;
  // 页签列表内的方向键交由页签自身导航，不被全局切卡快捷键抢占
  return Boolean(target.closest('[role="tablist"], [role="tab"]'));
}

/** 生成打乱后的卡片顺序（长度 ≥ 2 时确保与原顺序不同） */
function shuffleCards(cards: DeckCard[]): DeckCard[] {
  const arr = [...cards];
  if (arr.length <= 1) return arr;
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const unchanged = arr.every((c, idx) => c.uid === cards[idx].uid);
  if (unchanged) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

/**
 * 3D 物理弹簧闪卡主入口（FlashcardsTab）
 * 提供专题筛选条（layoutId 弹簧指示器）、洗牌/恢复顺序、进度计数与键盘快捷键。
 */
export function FlashcardsTab({ subjectId, bundle }: FlashcardsTabProps) {
  const prefersReducedMotion = !!useReducedMotion();
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);

  // 为每张闪卡分配稳定唯一键（兼容未提供 id 的基线闪卡）
  const allCards = useMemo<DeckCard[]>(
    () =>
      bundle.flashcards.map((fc, i) => ({
        ...fc,
        uid: fc.id ?? `${subjectId}-${fc.module}-${i}`,
      })),
    [bundle.flashcards, subjectId],
  );

  const moduleMap = useMemo(() => {
    const map = new Map<string, ModuleItem>();
    for (const m of bundle.modules) {
      map.set(m.id, m);
    }
    return map;
  }, [bundle.modules]);

  // 统计各专题闪卡数
  const moduleCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of allCards) {
      counts.set(c.module, (counts.get(c.module) ?? 0) + 1);
    }
    return counts;
  }, [allCards]);

  // 切换课程时重置筛选与洗牌状态
  useEffect(() => {
    setSelectedModule('all');
    setIsShuffled(false);
    setShuffledOrder(null);
    setIdx(0);
    setFlipped(false);
    setDirection(1);
  }, [subjectId]);

  const baseFiltered = useMemo(
    () =>
      selectedModule === 'all'
        ? allCards
        : allCards.filter((c) => c.module === selectedModule),
    [allCards, selectedModule],
  );

  // 应用洗牌顺序或保持原顺序
  const deck = useMemo(() => {
    if (!isShuffled || !shuffledOrder) return baseFiltered;
    const map = new Map<string, DeckCard>();
    for (const c of baseFiltered) {
      map.set(c.uid, c);
    }
    const ordered: DeckCard[] = [];
    for (const uid of shuffledOrder) {
      const card = map.get(uid);
      if (card) ordered.push(card);
    }
    // 兜底：若有未收录的新卡则补至末尾
    if (ordered.length !== baseFiltered.length) {
      const seen = new Set(ordered.map((c) => c.uid));
      for (const c of baseFiltered) {
        if (!seen.has(c.uid)) ordered.push(c);
      }
    }
    return ordered;
  }, [baseFiltered, isShuffled, shuffledOrder]);

  const safeIdx = deck.length > 0 ? Math.min(idx, deck.length - 1) : 0;
  const activeCard = deck[safeIdx];
  const progressRatio = deck.length > 0 ? (safeIdx + 1) / deck.length : 0;

  const handleSelectModule = useCallback((modId: string) => {
    setSelectedModule(modId);
    setIsShuffled(false);
    setShuffledOrder(null);
    setIdx(0);
    setFlipped(false);
    setDirection(1);
  }, []);

  const handleToggleShuffle = useCallback(() => {
    if (baseFiltered.length <= 1) return;
    if (isShuffled) {
      setIsShuffled(false);
      setShuffledOrder(null);
    } else {
      const next = shuffleCards(baseFiltered);
      setShuffledOrder(next.map((c) => c.uid));
      setIsShuffled(true);
    }
    setIdx(0);
    setFlipped(false);
    setDirection(1);
  }, [baseFiltered, isShuffled]);

  const handleToggleFlip = useCallback(() => {
    setFlipped((prev) => !prev);
  }, []);

  const handleStep = useCallback(
    (delta: -1 | 1) => {
      if (deck.length <= 1) return;
      setDirection(delta);
      setFlipped(false);
      setIdx((prev) => (prev + delta + deck.length) % deck.length);
    },
    [deck.length],
  );

  // 键盘快捷键：Space / Enter 翻转，ArrowLeft / ArrowRight 切卡
  useEffect(() => {
    if (!activeCard) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (shouldIgnoreKeyEvent(e.target)) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStep(-1);
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleStep(1);
        return;
      }

      if (e.key === ' ' || e.key === 'Enter') {
        // 焦点位于按钮、卡片 role="button" 或链接时，交由元素自身处理器执行，防止双重翻转
        if (
          e.target instanceof HTMLElement &&
          (e.target.closest('button') ||
            e.target.closest('[role="button"]') ||
            e.target.closest('a'))
        ) {
          return;
        }
        e.preventDefault();
        handleToggleFlip();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCard, handleStep, handleToggleFlip]);

  // 专题超过 10 个时改为自动换行并展示紧凑章号，避免横向滚动隐藏后排章节
  const useCompactModuleTabs = bundle.modules.length > 10;

  const filterOptions = useMemo(
    () => [
      { id: 'all', label: '全部', title: '全部专题', count: allCards.length },
      ...bundle.modules.map((m) => ({
        id: m.id,
        label: useCompactModuleTabs ? m.chapter : m.short,
        title: m.short,
        count: moduleCounts.get(m.id) ?? 0,
      })),
    ],
    [allCards.length, bundle.modules, moduleCounts, useCompactModuleTabs],
  );
  const filterOptionKeys = useMemo(
    () => filterOptions.map((opt) => opt.id),
    [filterOptions],
  );

  return (
    <section aria-label="记忆闪卡" className="space-y-5">
      {/* 顶部专题筛选与洗牌控制栏 */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline bg-card p-3.5 shadow-[var(--shadow-xs)] sm:p-4">
        <div
          role="tablist"
          aria-label="按专题筛选闪卡"
          className={cn(
            'flex min-w-0 flex-1 items-center gap-1.5',
            useCompactModuleTabs
              ? 'flex-wrap'
              : 'overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          )}
        >
          {filterOptions.map((opt) => {
            const active = selectedModule === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                title={opt.title}
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                data-tab-key={opt.id}
                onKeyDown={(e) =>
                  handleTabListKeyDown(e, {
                    keys: filterOptionKeys,
                    current: opt.id,
                    onSelect: handleSelectModule,
                  })
                }
                onClick={() => handleSelectModule(opt.id)}
                className={cn(
                  'relative inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap',
                  'transition-colors duration-150',
                  active
                    ? 'text-[var(--subject-on-accent)]'
                    : 'bg-subtle text-ink-secondary hover:text-ink',
                )}
              >
                {active && (
                  <motion.span
                    layoutId={`fc-module-pill-${subjectId}`}
                    transition={prefersReducedMotion ? { duration: 0.1 } : SPRING_SNAPPY}
                    className="pointer-events-none absolute inset-0 rounded-xl bg-subject"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
                <span
                  className={cn(
                    'tabular-nums relative z-10 text-[11px]',
                    active ? 'opacity-90' : 'text-ink-muted',
                  )}
                >
                  ({opt.count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            disabled={baseFiltered.length <= 1}
            aria-pressed={isShuffled}
            onClick={handleToggleShuffle}
            className={cn(
              'inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold',
              'transition-[border-color,background-color,color] duration-150',
              'disabled:cursor-not-allowed disabled:opacity-45',
              isShuffled
                ? 'border-subject bg-subject-soft text-subject'
                : 'border-hairline bg-card text-ink-secondary hover:border-strong hover:text-ink',
            )}
          >
            {isShuffled ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>恢复顺序</span>
              </>
            ) : (
              <>
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>洗牌</span>
              </>
            )}
          </button>

          <span
            aria-live="polite"
            className="tabular-nums min-w-[56px] text-right text-xs font-semibold text-ink-secondary"
          >
            {deck.length > 0 ? `${safeIdx + 1} / ${deck.length}` : '0 / 0'}
          </span>
        </div>
      </div>

      {/* 空状态 */}
      {!activeCard ? (
        <div className="mx-auto flex max-w-2xl flex-col items-center justify-center rounded-3xl border border-dashed border-hairline bg-card px-6 py-16 text-center">
          <Layers className="mb-3 h-8 w-8 text-ink-muted" aria-hidden="true" />
          <p className="text-sm font-medium text-ink">当前专题暂无闪卡</p>
        </div>
      ) : (
        <>
          {/* 3D 弹簧闪卡舞台 */}
          <FlashcardDeck
            card={activeCard}
            moduleInfo={moduleMap.get(activeCard.module)}
            total={deck.length}
            flipped={flipped}
            direction={direction}
            onToggleFlip={handleToggleFlip}
            onStep={handleStep}
          />

          {/* 细进度条（scaleX 弹簧指示当前卡位） */}
          <div className="mx-auto max-w-2xl px-1">
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-subtle"
              role="progressbar"
              aria-label="闪卡浏览进度"
              aria-valuemin={0}
              aria-valuemax={deck.length}
              aria-valuenow={safeIdx + 1}
            >
              <motion.div
                className="h-full w-full rounded-full bg-subject"
                style={{ transformOrigin: 'left center' }}
                initial={false}
                animate={{ scaleX: progressRatio }}
                transition={prefersReducedMotion ? { duration: 0.1 } : SPRING_SNAPPY}
              />
            </div>
          </div>

          {/* 底部控制按钮 */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              disabled={deck.length <= 1}
              onClick={() => handleStep(-1)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-hairline bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>上一张</span>
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
              onClick={handleToggleFlip}
              className="inline-flex min-h-[44px] min-w-[116px] cursor-pointer items-center justify-center rounded-xl bg-subject px-5 py-2 text-sm font-semibold text-[var(--subject-on-accent)] shadow-[var(--shadow-xs)] transition-opacity hover:opacity-90"
            >
              {flipped ? '翻回正面' : '翻转卡片'}
            </motion.button>

            <button
              type="button"
              disabled={deck.length <= 1}
              onClick={() => handleStep(1)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-hairline bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>下一张</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* 精简快捷键提示 */}
          <p className="text-center text-xs text-ink-muted">
            <kbd className="mono rounded border border-hairline bg-subtle px-1.5 py-0.5 text-[11px] text-ink-secondary">
              Space
            </kbd>{' '}
            翻转 ·{' '}
            <kbd className="mono rounded border border-hairline bg-subtle px-1.5 py-0.5 text-[11px] text-ink-secondary">
              ← / →
            </kbd>{' '}
            切卡
            {!prefersReducedMotion && deck.length > 1 ? ' · 拖拽切卡' : ''}
          </p>
        </>
      )}
    </section>
  );
}

export default FlashcardsTab;
