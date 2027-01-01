import type { DetailedLecture, KnowledgePoint } from '@/types/subject';
import {
  DETAILED_LECTURES_PART1,
  KNOWLEDGE_POINTS_PART1,
} from './knowledge-ch1-4';
import {
  DETAILED_LECTURES_PART2,
  KNOWLEDGE_POINTS_PART2,
} from './knowledge-ch5-9';
import {
  DETAILED_LECTURES_EXTRA,
  KNOWLEDGE_POINTS_EXTRA,
} from './knowledge-extra';
import { LECTURE_TABLES } from './knowledge-tables';

/** 全课程 57 个核心考点聚合列表（覆盖第 1–9 章，保留 kp01–kp50 稳定 ID 并补齐 kp51–kp57） */
export const KNOWLEDGE_POINTS: KnowledgePoint[] = [
  ...KNOWLEDGE_POINTS_PART1,
  ...KNOWLEDGE_POINTS_PART2,
  ...KNOWLEDGE_POINTS_EXTRA,
];

/** 全课程 57 个考点 100% 对应的深度精讲字典 */
export const DETAILED_LECTURES: Record<string, DetailedLecture> = {
  ...DETAILED_LECTURES_PART1,
  ...DETAILED_LECTURES_PART2,
  ...DETAILED_LECTURES_EXTRA,
};

export { LECTURE_TABLES };
