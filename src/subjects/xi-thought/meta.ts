import type { SubjectMeta } from '@/types/subject';

/**
 * 《习近平新时代中国特色社会主义思想概论》课程元信息
 * 成绩构成、题型分布与考查范围依据电子科技大学 2024–2026 历年期末回忆、飞书《习思想 2026-6-15 修订》与 2023 版统编教材核实整理。
 */
export const XI_THOUGHT_META: SubjectMeta = {
  id: 'xi-thought',
  code: 'UESTC-XI',
  name: '习近平新时代中国特色社会主义思想概论',
  shortName: '习思想概论',
  college: '马克思主义学院',
  term: '2025–2026 期末复习',
  description:
    '系统梳理导论至第十七章核心理论：十个明确与“两个结合”、中国式现代化、党的全面领导与人民中心、全面深化改革开放、高质量发展与新质生产力、全过程人民民主、全面依法治国、文化民生生态、总体国家安全观、中国特色大国外交与全面从严治党，并附 2024–2026 历年期末真题解析。',
  status: 'active',
  icon: 'BookOpen',
  theme: {
    accentLight: '#9B1C1C',
    accentSoftLight: '#FEF2F2',
    onAccentLight: '#FFFFFF',
    accentDark: '#F87171',
    accentSoftDark: '#450A0A',
    onAccentDark: '#0B1120',
  },
  stats: {
    modules: 19,
    knowledgePoints: 111,
    questions: 160,
    flashcards: 76,
    labs: 0,
  },
  grading: {
    summary: '期末 50% + 平时 35% + 实践 15%',
    items: [
      {
        label: '期末闭卷笔试',
        weight: '50%',
        note: '单选 30 + 多选 10 + 判断 10 + 简答 25 + 材料 25（满分 100 分，120 分钟）',
      },
      {
        label: '平时成绩',
        weight: '35%',
        note: '考勤、课堂互动与课堂表现',
      },
      {
        label: '实践成绩',
        weight: '15%',
        note: '课程社会实践调研、报告或展示考核',
      },
    ],
    note: '大三课堂授课至第十二章（导论至第十二章为主客观共同重点），期末闭卷客观题覆盖 2023 版统编教材全书十七章；备考须结合新大纲同步掌握“新质生产力”等前沿考点，平时细则以任课教师当学期通知为准。',
  },
  tags: ['十个明确', '中国式现代化', '高质量发展', '历年真题'],
};
