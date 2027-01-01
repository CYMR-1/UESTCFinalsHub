import type {
  DetailedLecture,
  KnowledgePoint,
  LectureTable,
} from '@/types/subject';
import { MODULES } from './modules';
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
import {
  P4_DETAILED_LECTURES,
  P4_KNOWLEDGE_POINTS,
  P4_LECTURE_TABLES,
} from './knowledge-p4';

// 按教材章节模块顺序稳定归并：保留既有 kp01–kp87 编号与章内原序，新增 kp88–kp111 紧随所属章节末尾
const MODULE_ORDER = new Map(MODULES.map((mod, idx) => [mod.id, idx]));

/** 111 个核心高频考点（完整覆盖 2023 版统编教材导论至第十七章全部节/目 + 2024–2026 历年真题汇编专题） */
export const KNOWLEDGE_POINTS: KnowledgePoint[] = [
  ...P1_KNOWLEDGE_POINTS,
  ...P2_KNOWLEDGE_POINTS,
  ...P3_KNOWLEDGE_POINTS,
  ...P4_KNOWLEDGE_POINTS,
].sort(
  (a, b) =>
    (MODULE_ORDER.get(a.module) ?? Number.MAX_SAFE_INTEGER) -
    (MODULE_ORDER.get(b.module) ?? Number.MAX_SAFE_INTEGER),
);

/** 111 篇与知识点 100% 一一对应的深度精讲（含 UESTC 2024–2026 真题完整采分点与答题模板） */
export const DETAILED_LECTURES: Record<string, DetailedLecture> = {
  ...P1_DETAILED_LECTURES,
  ...P2_DETAILED_LECTURES,
  ...P3_DETAILED_LECTURES,
  ...P4_DETAILED_LECTURES,
};

/** 34 张核心理论、易混提法与历年真题规律精讲对照表 */
export const LECTURE_TABLES: Record<string, LectureTable[]> = {
  ...P1_LECTURE_TABLES,
  ...P2_LECTURE_TABLES,
  ...P3_LECTURE_TABLES,
  ...P4_LECTURE_TABLES,
};
