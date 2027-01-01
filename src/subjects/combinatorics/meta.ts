import type { SubjectMeta } from '@/types/subject';

/**
 * 《组合数学》课程元信息
 * 学时、考核构成与参考教材均依据电子科技大学《组合数学》课件第 1 章第 2 页整理。
 */
export const COMBINATORICS_META: SubjectMeta = {
  id: 'combinatorics',
  code: 'UESTC-CM',
  name: '组合数学',
  shortName: '组合数学',
  college: '计算机科学与工程学院（网络空间安全学院）',
  term: '2025–2026 期末复习',
  description:
    '覆盖排列组合与二项式定理、鸽笼原理与 Ramsey 定理、容斥原理与棋子多项式、母函数与整数拆分、递归关系与 Stirling/Catalan 数，含半期测验与第 3–5 章作业精解。',
  status: 'active',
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
    modules: 5,
    knowledgePoints: 39,
    questions: 84,
    flashcards: 40,
    labs: 3,
  },
  grading: {
    summary: '平时 20% + 期中 10% + 期末 70%',
    items: [
      {
        label: '平时成绩',
        weight: '20%',
        note: '作业和课堂表现',
      },
      {
        label: '期中考试',
        weight: '10%',
        note: '半期闭卷测验，覆盖第 1–4 章核心内容',
      },
      {
        label: '期末考试',
        weight: '70%',
        note: '闭卷覆盖第 1–5 章全考纲',
      },
    ],
    note: '来源：电子科技大学《组合数学》课件第 1 章第 2 页（32 学时：王丽杰 24 学时、肖鸣宇 8 学时；教材：卢光辉、孙世新、杨国武《组合数学及其应用》，清华大学出版社，2014）。',
  },
  tags: ['排列与二项式', '鸽笼与Ramsey', '容斥与棋子多项式', '母函数与递推'],
};
