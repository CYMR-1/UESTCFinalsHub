import type { PracticeQuestion } from '@/types/subject';
import { P1_QUESTIONS } from './questions-p1';
import { P2_QUESTIONS } from './questions-p2';

/**
 * 136 道《习近平新时代中国特色社会主义思想概论》期末精选与历年真题客观题库
 * 题型构成：103 道单项选择题（single）+ 33 道高频易错判断题（tf），全部 isCalc: false。
 */
export const QUESTIONS: PracticeQuestion[] = [...P1_QUESTIONS, ...P2_QUESTIONS];
