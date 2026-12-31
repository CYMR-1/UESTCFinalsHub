import type { SubjectContentBundle } from '@/types/subject';
import { DATA_SECURITY_META } from './meta';
import { CHAPTER_ROADMAP, MODULES } from './modules';
import { DETAILED_LECTURES, KNOWLEDGE_POINTS, LECTURE_TABLES } from './knowledge';
import { HEX_ANNOTATIONS } from './hex';
import { ANIMATED_FLOW_SVGS, KP_DIAGRAMS, SVG_NODE_DETAILS } from './diagrams';
import { QUESTIONS } from './questions';
import { FLASHCARDS } from './flashcards';

/** 《数据安全导论》完整课程内容包 */
export const dataSecurityBundle: SubjectContentBundle = {
  subjectId: DATA_SECURITY_META.id,
  modules: MODULES,
  chapterRoadmap: CHAPTER_ROADMAP,
  knowledgePoints: KNOWLEDGE_POINTS,
  detailedLectures: DETAILED_LECTURES,
  lectureTables: LECTURE_TABLES,
  hexAnnotations: HEX_ANNOTATIONS,
  flowDiagrams: ANIMATED_FLOW_SVGS,
  kpDiagrams: KP_DIAGRAMS,
  svgNodeDetails: SVG_NODE_DETAILS,
  questions: QUESTIONS,
  flashcards: FLASHCARDS,
};

export {
  DATA_SECURITY_META,
  MODULES,
  CHAPTER_ROADMAP,
  KNOWLEDGE_POINTS,
  DETAILED_LECTURES,
  LECTURE_TABLES,
  HEX_ANNOTATIONS,
  ANIMATED_FLOW_SVGS,
  KP_DIAGRAMS,
  SVG_NODE_DETAILS,
  QUESTIONS,
  FLASHCARDS,
};
export type { DataSecurityModuleItem } from './modules';
