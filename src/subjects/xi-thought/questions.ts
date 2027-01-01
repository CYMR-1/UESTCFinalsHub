import type { PracticeQuestion } from '@/types/subject';
import { P1_QUESTIONS } from './questions-p1';
import { P2_QUESTIONS } from './questions-p2';
import { P3_QUESTIONS } from './questions-p3';

/**
 * 160 道《习近平新时代中国特色社会主义思想概论》期末精选与历年真题客观题库
 * 全部 isCalc: false，覆盖导论至第十七章全部节/目及 2024–2026 历年真题客观题回忆。
 */
export const QUESTIONS: PracticeQuestion[] = [
  ...P1_QUESTIONS,
  ...P2_QUESTIONS,
  ...P3_QUESTIONS,
];
