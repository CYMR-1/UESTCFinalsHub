import type {
  DetailedLecture,
  KnowledgePoint,
  LectureTable,
} from '@/types/subject';
import {
  DETAILED_LECTURES_CH1_2,
  KNOWLEDGE_POINTS_CH1_2,
  LECTURE_TABLES_CH1_2,
} from './knowledge-ch1-2';
import {
  DETAILED_LECTURES_CH3_4,
  KNOWLEDGE_POINTS_CH3_4,
  LECTURE_TABLES_CH3_4,
} from './knowledge-ch3-4';
import {
  DETAILED_LECTURES_CH5,
  KNOWLEDGE_POINTS_CH5,
  LECTURE_TABLES_CH5,
} from './knowledge-ch5';

/** 39 个《组合数学》核心知识点汇总（m1–m2: 15, m3–m4: 14, m5: 10） */
export const KNOWLEDGE_POINTS: KnowledgePoint[] = [
  ...KNOWLEDGE_POINTS_CH1_2,
  ...KNOWLEDGE_POINTS_CH3_4,
  ...KNOWLEDGE_POINTS_CH5,
];

/** 39 篇知识点深度精讲内容（含半期测验与第 3–5 章作业全解） */
export const DETAILED_LECTURES: Record<string, DetailedLecture> = {
  ...DETAILED_LECTURES_CH1_2,
  ...DETAILED_LECTURES_CH3_4,
  ...DETAILED_LECTURES_CH5,
};

/** 知识点深度对照与速查表格汇总 */
export const LECTURE_TABLES: Record<string, LectureTable[]> = {
  ...LECTURE_TABLES_CH1_2,
  ...LECTURE_TABLES_CH3_4,
  ...LECTURE_TABLES_CH5,
};
