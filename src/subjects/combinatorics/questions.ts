import type { PracticeQuestion } from '@/types/subject';
import { QUESTIONS_PART1 } from './questions-part1';
import { QUESTIONS_PART2 } from './questions-part2';

/**
 * 《组合数学》期末模拟练习题全集（共 84 题）
 * 按授课五章顺序汇总：m1(17) + m2(16) + m3(17) + m4(17) + m5(17)。
 */
export const QUESTIONS: PracticeQuestion[] = [
  ...QUESTIONS_PART1,
  ...QUESTIONS_PART2,
];
