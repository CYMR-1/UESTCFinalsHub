import type { SubjectMeta } from '@/types/subject';

/**
 * 全站课程注册清单
 * 新增课程时在此登记元数据，并同步在 `src/subjects/loader.ts` 注册动态加载器。
 */
export const SUBJECT_REGISTRY: readonly SubjectMeta[] = [
  {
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
  },
  {
    id: 'operating-systems',
    code: 'UESTC-OS',
    name: '操作系统原理',
    shortName: '操作系统',
    term: '筹备中',
    description:
      '计划涵盖进程调度、同步互斥与死锁、内存分页置换、文件系统与 I/O 子系统核心交互实验与期末题库。',
    status: 'coming-soon',
    icon: 'Cpu',
    theme: {
      accentLight: '#047857',
      accentSoftLight: '#ECFDF5',
      onAccentLight: '#FFFFFF',
      accentDark: '#34D399',
      accentSoftDark: '#064E3B',
      onAccentDark: '#0B1120',
    },
    stats: {
      modules: 0,
      knowledgePoints: 0,
      questions: 0,
      flashcards: 0,
      labs: 0,
    },
    tags: ['进程调度', '死锁检测', '虚拟内存'],
  },
  {
    id: 'computer-networks',
    code: 'UESTC-CN',
    name: '计算机网络',
    shortName: '计算机网络',
    term: '筹备中',
    description:
      '计划涵盖五层协议栈、CIDR 子网划分、TCP 拥塞控制状态机、路由算法与常见协议抓包解析。',
    status: 'coming-soon',
    icon: 'Network',
    theme: {
      accentLight: '#5B21B6',
      accentSoftLight: '#F3F0FF',
      onAccentLight: '#FFFFFF',
      accentDark: '#A78BFA',
      accentSoftDark: '#2E1065',
      onAccentDark: '#0B1120',
    },
    stats: {
      modules: 0,
      knowledgePoints: 0,
      questions: 0,
      flashcards: 0,
      labs: 0,
    },
    tags: ['CIDR计算', 'TCP状态机', '路由协议'],
  },
] as const;

/** 按课程 ID 获取元数据 */
export function getSubjectMeta(subjectId: string): SubjectMeta | undefined {
  return SUBJECT_REGISTRY.find((s) => s.id === subjectId);
}

/** 仅获取已上线的活跃课程 */
export function getActiveSubjects(): SubjectMeta[] {
  return SUBJECT_REGISTRY.filter((s) => s.status === 'active');
}
