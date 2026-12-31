import { createElement, lazy, Suspense, type ComponentType } from 'react';
import type { SubjectContentBundle } from '@/types/subject';

/** 题库演练启动请求 */
export interface PracticeLaunchRequest {
  mode: 'all' | 'random' | 'calc' | 'wrong' | 'module';
  moduleId?: string;
  nonce: number;
}

/** 知识精讲 Tab 组件契约 */
export interface LearnTabProps {
  subjectId: string;
  bundle: SubjectContentBundle;
  targetKpId?: string | null;
  onConsumeTargetKp?: () => void;
  onStartModulePractice: (moduleId: string) => void;
}

/** 题库演练 Tab 组件契约 */
export interface PracticeTabProps {
  subjectId: string;
  bundle: SubjectContentBundle;
  launchRequest?: PracticeLaunchRequest | null;
  onConsumeLaunchRequest?: () => void;
}

/** 计算演练台 Tab 组件契约 */
export interface LabsTabProps {
  subjectId: string;
  bundle: SubjectContentBundle;
  initialLabId?: string | null;
}

/** 速记闪卡 Tab 组件契约 */
export interface FlashcardsTabProps {
  subjectId: string;
  bundle: SubjectContentBundle;
}

// 按 Tab 维度代码分割懒加载，避免门户首页首屏加载 GSAP 与各功能大模块
const LazyLearnTab = lazy(() =>
  import('@/features/learn/LearnTab').then((m) => ({ default: m.LearnTab })),
);
const LazyPracticeTab = lazy(() =>
  import('@/features/practice/PracticeTab').then((m) => ({
    default: m.PracticeTab,
  })),
);
const LazyLabsTab = lazy(() =>
  import('@/features/labs/LabsTab').then((m) => ({ default: m.LabsTab })),
);
const LazyFlashcardsTab = lazy(() =>
  import('@/features/flashcards/FlashcardsTab').then((m) => ({
    default: m.FlashcardsTab,
  })),
);

function TabSuspenseFallback({ label }: { label: string }) {
  return createElement(
    'section',
    {
      role: 'status',
      'aria-live': 'polite',
      'aria-label': `正在加载${label}`,
      className:
        'space-y-4 rounded-[var(--p-radius-lg)] border border-hairline bg-card p-6 sm:p-8',
    },
    createElement('div', {
      className: 'h-4 w-28 animate-pulse rounded bg-subtle',
    }),
    createElement('div', {
      className: 'h-7 w-2/3 animate-pulse rounded bg-subtle',
    }),
    createElement(
      'div',
      { className: 'grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3' },
      createElement('div', { className: 'h-20 animate-pulse rounded-lg bg-subtle' }),
      createElement('div', { className: 'h-20 animate-pulse rounded-lg bg-subtle' }),
      createElement('div', { className: 'h-20 animate-pulse rounded-lg bg-subtle' }),
    ),
  );
}

/** 知识精讲 Tab 真实实现入口 */
export const LearnTabSlot: ComponentType<LearnTabProps> = (props) =>
  createElement(
    Suspense,
    { fallback: createElement(TabSuspenseFallback, { label: '知识精讲' }) },
    createElement(LazyLearnTab, props),
  );

/** 题库演练 Tab 真实实现入口 */
export const PracticeTabSlot: ComponentType<PracticeTabProps> = (props) =>
  createElement(
    Suspense,
    { fallback: createElement(TabSuspenseFallback, { label: '题库演练' }) },
    createElement(LazyPracticeTab, props),
  );

/** 计算演练台 Tab 真实实现入口 */
export const LabsTabSlot: ComponentType<LabsTabProps> = (props) =>
  createElement(
    Suspense,
    { fallback: createElement(TabSuspenseFallback, { label: '计算演练台' }) },
    createElement(LazyLabsTab, props),
  );

/** 速记闪卡 Tab 真实实现入口 */
export const FlashcardsTabSlot: ComponentType<FlashcardsTabProps> = (props) =>
  createElement(
    Suspense,
    { fallback: createElement(TabSuspenseFallback, { label: '速记闪卡' }) },
    createElement(LazyFlashcardsTab, props),
  );
