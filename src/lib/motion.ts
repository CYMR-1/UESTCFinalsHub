import type { Transition } from 'motion/react';

/**
 * 全局共享动效常量（仅驱动 transform / opacity 等 GPU 合成属性）
 * 统一从 motion/react 导入类型，严禁混用 framer-motion。
 */

/** 利落弹簧：用于按钮反馈、指示器切换（layoutId）与分段 Tab */
export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

/** 柔和弹簧：用于抽屉、弹窗、面板展开 */
export const SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 280,
  damping: 28,
  mass: 0.9,
};

/** 卡片弹簧：用于闪卡与知识点详情卡浮现 */
export const SPRING_CARD: Transition = {
  type: 'spring',
  stiffness: 320,
  damping: 30,
  mass: 0.85,
};

/** 入场缓动曲线（Enter） */
export const EASE_ENTER: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** 位移缓动曲线（Move） */
export const EASE_MOVE: [number, number, number, number] = [0.25, 1, 0.5, 1];

/** 高频交互短时长（秒） */
export const DURATION_FAST = 0.14;

/** 常规切换基准时长（秒） */
export const DURATION_BASE = 0.22;
