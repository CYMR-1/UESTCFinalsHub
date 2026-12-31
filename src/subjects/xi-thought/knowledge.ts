import type {
  DetailedLecture,
  KnowledgePoint,
  LectureTable,
} from '@/types/subject';
import {
  P1_DETAILED_LECTURES,
  P1_KNOWLEDGE_POINTS,
  P1_LECTURE_TABLES,
} from './knowledge-p1';
import {
  P2_DETAILED_LECTURES,
  P2_KNOWLEDGE_POINTS,
  P2_LECTURE_TABLES,
} from './knowledge-p2';
import {
  P3_DETAILED_LECTURES,
  P3_KNOWLEDGE_POINTS,
  P3_LECTURE_TABLES,
} from './knowledge-p3';

/** 87 个核心高频考点（完整覆盖导论至第十七章全书 + 2024–2026 历年真题汇编专题） */
export const KNOWLEDGE_POINTS: KnowledgePoint[] = [
  ...P1_KNOWLEDGE_POINTS,
  ...P2_KNOWLEDGE_POINTS,
  ...P3_KNOWLEDGE_POINTS,
];

/** 87 篇与知识点 100% 一一对应的深度精讲（含 UESTC 2024–2026 真题完整采分点与答题模板） */
export const DETAILED_LECTURES: Record<string, DetailedLecture> = {
  ...P1_DETAILED_LECTURES,
  ...P2_DETAILED_LECTURES,
  ...P3_DETAILED_LECTURES,
};

/** 26 张核心理论、易混提法与历年真题规律精讲对照表 */
export const LECTURE_TABLES: Record<string, LectureTable[]> = {
  ...P1_LECTURE_TABLES,
  ...P2_LECTURE_TABLES,
  ...P3_LECTURE_TABLES,
};
