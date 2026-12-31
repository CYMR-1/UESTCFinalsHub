import type { KeyboardEvent } from 'react';

/** ARIA tabs 键盘导航参数 */
interface TabListKeyboardOptions<T extends string> {
  /** 页签键列表（按视觉顺序排列） */
  keys: readonly T[];
  /** 当前激活的页签键 */
  current: T;
  /** 选中目标页签回调 */
  onSelect: (next: T) => void;
}

/**
 * 通用 ARIA tabs 键盘导航辅助：
 * 支持 ArrowLeft / ArrowRight / Home / End 切换页签，并将焦点移动到目标页签按钮。
 * 按钮需提供 data-tab-key 属性以便定位。
 */
export function handleTabListKeyDown<T extends string>(
  event: KeyboardEvent<HTMLElement>,
  { keys, current, onSelect }: TabListKeyboardOptions<T>,
): void {
  const { key } = event;
  if (
    key !== 'ArrowLeft' &&
    key !== 'ArrowRight' &&
    key !== 'Home' &&
    key !== 'End'
  ) {
    return;
  }
  if (keys.length === 0) return;

  event.preventDefault();
  const idx = Math.max(0, keys.indexOf(current));
  let nextIdx = idx;
  if (key === 'ArrowLeft') {
    nextIdx = (idx - 1 + keys.length) % keys.length;
  } else if (key === 'ArrowRight') {
    nextIdx = (idx + 1) % keys.length;
  } else if (key === 'Home') {
    nextIdx = 0;
  } else {
    nextIdx = keys.length - 1;
  }

  const nextKey = keys[nextIdx];
  if (!nextKey) return;
  onSelect(nextKey);
  const tablist = event.currentTarget.closest('[role="tablist"]');
  const target = tablist?.querySelector<HTMLElement>(
    `[data-tab-key="${CSS.escape(nextKey)}"]`,
  );
  target?.focus();
}
