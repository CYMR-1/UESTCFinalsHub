import type { DetailedLecture, KnowledgePoint } from '@/types/subject';
import {
  DETAILED_LECTURES_PART1,
  KNOWLEDGE_POINTS_PART1,
} from './knowledge-ch1-4';
import {
  DETAILED_LECTURES_PART2,
  KNOWLEDGE_POINTS_PART2,
} from './knowledge-ch5-9';
import { LECTURE_TABLES } from './knowledge-tables';

/** 全课程 50 个核心考点聚合列表（覆盖第 1–9 章） */
export const KNOWLEDGE_POINTS: KnowledgePoint[] = [
  ...KNOWLEDGE_POINTS_PART1,
  ...KNOWLEDGE_POINTS_PART2,
];

/** 全课程 50 个考点 100% 对应的深度精讲字典 */
export const DETAILED_LECTURES: Record<string, DetailedLecture> = {
  ...DETAILED_LECTURES_PART1,
  ...DETAILED_LECTURES_PART2,
};

export { LECTURE_TABLES };
