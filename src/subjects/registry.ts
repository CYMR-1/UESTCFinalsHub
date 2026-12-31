import type { SubjectMeta } from '@/types/subject';
import { DATA_SECURITY_META } from './data-security/meta';
import { NETSEC_ATTACK_META } from './netsec-attack/meta';
import { NETWORK_PROGRAMMING_META } from './network-programming/meta';
import { XI_THOUGHT_META } from './xi-thought/meta';

/** 《组合数学》筹备中课程占位元信息 */
const COMBINATORICS_META: SubjectMeta = {
  id: 'combinatorics',
  code: 'UESTC-CM',
  name: '组合数学',
  shortName: '组合数学',
  college: '计算机科学与工程学院（网络空间安全学院）',
  term: '筹备中',
  description:
    '计划涵盖鸽巢原理、排列组合与母函数、递推关系、容斥原理及 Pólya 计数定理等核心推导与高频期末题型。',
  status: 'coming-soon',
  icon: 'Sigma',
  theme: {
    accentLight: '#9A3412',
    accentSoftLight: '#FFF7ED',
    onAccentLight: '#FFFFFF',
    accentDark: '#FDBA74',
    accentSoftDark: '#431407',
    onAccentDark: '#0B1120',
  },
  stats: {
    modules: 0,
    knowledgePoints: 0,
    questions: 0,
    flashcards: 0,
    labs: 0,
  },
  grading: {
    summary: '筹备中 · 待按教学大纲补全',
    items: [
      {
        label: '期末考试',
        weight: '待核实',
        note: '计分占比与题型结构待课程上线时同步',
      },
      {
        label: '平时作业与考勤',
        weight: '待核实',
        note: '平时成绩细则待课程上线时同步',
      },
    ],
    note: '课程筹备中，最终成绩构成以教务系统教学大纲为准。',
  },
  tags: ['母函数', '递推关系', '容斥原理', 'Pólya计数'],
};

/**
 * 全站课程注册清单
 * 直接引用各科目轻量的 `meta.ts` 单源导出（防漂移且不影响内容包动态分包），
 * 新增活跃课程时同步在 `src/subjects/loader.ts` 注册动态加载器。
 */
export const SUBJECT_REGISTRY: readonly SubjectMeta[] = [
  DATA_SECURITY_META,
  NETSEC_ATTACK_META,
  NETWORK_PROGRAMMING_META,
  COMBINATORICS_META,
  XI_THOUGHT_META,
] as const;

/** 按课程 ID 获取元数据 */
export function getSubjectMeta(subjectId: string): SubjectMeta | undefined {
  return SUBJECT_REGISTRY.find((s) => s.id === subjectId);
}

/** 仅获取已上线的活跃课程 */
export function getActiveSubjects(): SubjectMeta[] {
  return SUBJECT_REGISTRY.filter((s) => s.status === 'active');
}
