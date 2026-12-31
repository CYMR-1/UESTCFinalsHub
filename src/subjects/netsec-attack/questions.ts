import type { PracticeQuestion } from '@/types/subject';
import { QUESTIONS_PART1 } from './questions-part1';
import { QUESTIONS_PART2 } from './questions-part2';

/** 全课程 72 道期末练习题聚合列表（54 道单选 + 18 道判断，每模块 8 题） */
export const QUESTIONS: PracticeQuestion[] = [
  ...QUESTIONS_PART1,
  ...QUESTIONS_PART2,
];
