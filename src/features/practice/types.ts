import type { PracticeQuestion, SubjectContentBundle } from '@/types/subject';

/** 练习模式：all=全量顺序、random=随机 20 题冲刺、calc=计算专项、wrong=错题本、module=按专题、custom=错题重练 */
export type QuizMode = 'all' | 'random' | 'calc' | 'wrong' | 'module' | 'custom';

/** 外部（知识讲解、命令面板等）发起的直达刷题请求 */
export interface PracticeLaunchRequest {
  mode: 'all' | 'random' | 'calc' | 'wrong' | 'module';
  moduleId?: string;
  nonce: number;
}

/** PracticeTab 组件 Props（须与 shell-ui 的 workbenchTabs.ts 保持严格一致） */
export interface PracticeTabProps {
  subjectId: string;
  bundle: SubjectContentBundle;
  launchRequest?: PracticeLaunchRequest | null;
  onConsumeLaunchRequest?: () => void;
}

/** 当前进行中的刷题会话状态 */
export interface QuizSession {
  mode: QuizMode;
  moduleId?: string;
  title: string;
  items: PracticeQuestion[];
  /** 当前题目下标 */
  idx: number;
  /** 切题方向：1=向后（从右进），-1=向前（从左进） */
  direction: 1 | -1;
  /** 题目 ID → 用户所选选项下标 */
  answers: Record<string, number>;
  /** 题目 ID → 是否已提交判定 */
  submitted: Record<string, boolean>;
}
