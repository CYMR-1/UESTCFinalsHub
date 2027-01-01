import type { PracticeQuestion } from '@/types/subject';
import { QUESTIONS_PART1 } from './questions-part1';
import { QUESTIONS_PART2 } from './questions-part2';
import { QUESTIONS_EXTRA } from './questions-extra';

/** 全课程 90 道期末练习题聚合列表（每模块 10 题，含基础辨析、计算与现代攻防实战） */
export const QUESTIONS: PracticeQuestion[] = [
  ...QUESTIONS_PART1,
  ...QUESTIONS_PART2,
  ...QUESTIONS_EXTRA,
];
