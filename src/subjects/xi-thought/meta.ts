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
    '深度融合 2023 版统编教材（导论至第十七章全覆盖）、电子科大 2024–2026 历年期末真题（5 套简答/材料分析原题 + 客观题回忆）、飞书 2026 修订笔记与新大纲冲刺要点。',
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
    modules: 11,
    knowledgePoints: 87,
    questions: 136,
    flashcards: 58,
    labs: 0,
  },
  grading: {
    summary: '平时成绩 50% + 期末闭卷笔试 50%',
    items: [
      {
        label: '期末闭卷笔试',
        weight: '50%',
        note: '单选 30×1 分 + 多选 5×2 分 + 判断 10×1 分 + 简答 5×5 分 + 材料分析 1×25 分（满分 100 分，120 分钟，常于 09:30–11:30 举行）',
      },
      {
        label: '平时与实践成绩',
        weight: '50%',
        note: '涵盖课堂考勤、线上学习与章节练习、平时作业及社会实践环节（具体细则以任课教师当学期通知为准）',
      },
    ],
    note: '据电子科大 2024–2026 期末真题回忆与飞书《习思想 2026-6-15 修订》确认：考查范围为 2023 版统编教材整本书，导论至第十二章为主客观题共同重点，第十三至十七章每章均覆盖客观题；备考须结合新大纲同步掌握“新质生产力”等前沿考点。',
  },
  tags: ['十个明确', '中国式现代化', '高质量发展', '历年真题'],
};
