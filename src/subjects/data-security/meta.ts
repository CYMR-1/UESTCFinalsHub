import type { SubjectMeta } from '@/types/subject';

/**
 * 《数据安全导论》课程元信息（与 src/subjects/registry.ts 中的注册项严格一致）
 * 由 scripts/extract-datasec.mjs 确定性生成。
 */
export const DATA_SECURITY_META: SubjectMeta = {
  id: 'data-security',
  code: 'UESTC-DS',
  name: '数据安全导论',
  shortName: '数据安全',
  term: '2025–2026 期末复习',
  description:
    '覆盖数据治理与 DFD 攻击面、分类分级与 AHP 量化、NTFS/WinHex 结构剖析、分区与文件恢复、JPEG 雕刻及差分隐私。',
  status: 'active',
  icon: 'ShieldCheck',
  theme: {
    accentLight: '#1E3A5F',
    accentSoftLight: '#EBF1F6',
    onAccentLight: '#FFFFFF',
    accentDark: '#60A5FA',
    accentSoftDark: '#172554',
    onAccentDark: '#0B1120',
  },
  stats: {
    modules: 6,
    knowledgePoints: 48,
    questions: 80,
    flashcards: 20,
    labs: 5,
  },
  tags: ['治理与DFD', 'NTFS/WinHex', 'JPEG雕刻', '差分隐私'],
};
