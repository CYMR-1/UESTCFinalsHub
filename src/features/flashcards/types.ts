import type { FlashcardItem, SubjectContentBundle } from '@/types/subject';

/** FlashcardsTab 组件 Props（须与 shell-ui 的 workbenchTabs.ts 保持严格一致） */
export interface FlashcardsTabProps {
  subjectId: string;
  bundle: SubjectContentBundle;
}

/** 归一化后的闪卡条目（补充稳定唯一键 uid） */
export interface DeckCard extends FlashcardItem {
  uid: string;
}
