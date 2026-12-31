import type { SubjectContentBundle } from '@/types/subject';
import { NETWORK_PROGRAMMING_META } from './meta';
import { CHAPTER_ROADMAP, MODULES } from './modules';
import { DETAILED_LECTURES, KNOWLEDGE_POINTS, LECTURE_TABLES } from './knowledge';
import { ANIMATED_FLOW_SVGS, KP_DIAGRAMS, SVG_NODE_DETAILS } from './diagrams';
import { QUESTIONS } from './questions';
import { FLASHCARDS } from './flashcards';

/** 《网络编程》完整课程内容包 */
export const networkProgrammingBundle: SubjectContentBundle = {
  subjectId: NETWORK_PROGRAMMING_META.id,
  modules: MODULES,
  chapterRoadmap: CHAPTER_ROADMAP,
  knowledgePoints: KNOWLEDGE_POINTS,
  detailedLectures: DETAILED_LECTURES,
  lectureTables: LECTURE_TABLES,
  hexAnnotations: {},
  flowDiagrams: ANIMATED_FLOW_SVGS,
  kpDiagrams: KP_DIAGRAMS,
  svgNodeDetails: SVG_NODE_DETAILS,
  questions: QUESTIONS,
  flashcards: FLASHCARDS,
};

export {
  NETWORK_PROGRAMMING_META,
  MODULES,
  CHAPTER_ROADMAP,
  KNOWLEDGE_POINTS,
  DETAILED_LECTURES,
  LECTURE_TABLES,
  ANIMATED_FLOW_SVGS,
  KP_DIAGRAMS,
  SVG_NODE_DETAILS,
  QUESTIONS,
  FLASHCARDS,
};
export type { NetworkProgrammingModuleItem } from './modules';
