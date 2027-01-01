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
import {
  DETAILED_LECTURES_EXTRA,
  KNOWLEDGE_POINTS_EXTRA,
  LECTURE_TABLES_EXTRA,
} from './knowledge-extra';

/** 50 个《网络编程》核心考点基础定义（覆盖前言与第 1–9 讲及现代工程扩展） */
export const KNOWLEDGE_POINTS: KnowledgePoint[] = [
  ...KNOWLEDGE_POINTS_PART1,
  ...KNOWLEDGE_POINTS_PART2,
  ...KNOWLEDGE_POINTS_EXTRA,
];

/** 50 篇知识点深度精讲内容（与 KNOWLEDGE_POINTS 一一对应，含完整 C / Linux Socket 源码） */
export const DETAILED_LECTURES: Record<string, DetailedLecture> = {
  ...DETAILED_LECTURES_PART1,
  ...DETAILED_LECTURES_PART2,
  ...DETAILED_LECTURES_EXTRA,
};

/** 26 张知识点深度对比与 API 速查表 */
export const LECTURE_TABLES: Record<string, LectureTable[]> = {
  ...LECTURE_TABLES_PART1,
  ...LECTURE_TABLES_PART2,
  ...LECTURE_TABLES_EXTRA,
};
