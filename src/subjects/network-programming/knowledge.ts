import type {
  DetailedLecture,
  KnowledgePoint,
  LectureTable,
} from '@/types/subject';
import {
  DETAILED_LECTURES_PART1,
  KNOWLEDGE_POINTS_PART1,
  LECTURE_TABLES_PART1,
} from './knowledge-part1';
import {
  DETAILED_LECTURES_PART2,
  KNOWLEDGE_POINTS_PART2,
  LECTURE_TABLES_PART2,
} from './knowledge-part2';

/** 46 个《网络编程》核心考点基础定义（覆盖第 1–9 讲全部内容） */
export const KNOWLEDGE_POINTS: KnowledgePoint[] = [
  ...KNOWLEDGE_POINTS_PART1,
  ...KNOWLEDGE_POINTS_PART2,
];

/** 46 篇知识点深度精讲内容（与 KNOWLEDGE_POINTS 一一对应） */
export const DETAILED_LECTURES: Record<string, DetailedLecture> = {
  ...DETAILED_LECTURES_PART1,
  ...DETAILED_LECTURES_PART2,
};

/** 19 张知识点深度对比与 API 速查表 */
export const LECTURE_TABLES: Record<string, LectureTable[]> = {
  ...LECTURE_TABLES_PART1,
  ...LECTURE_TABLES_PART2,
};
