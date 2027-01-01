import type { SubjectMeta } from '@/types/subject';

/**
 * 《网络与系统攻击技术》课程元信息
 * 成绩构成、学时、教材与考核题型均依据本地官方《课程简介.pdf》与《补充内容：书籍推荐.pdf》精确整理。
 */
export const NETSEC_ATTACK_META: SubjectMeta = {
  id: 'netsec-attack',
  code: 'UESTC-NSA',
  name: '网络与系统攻击技术',
  shortName: '网络与系统攻击',
  college: '计算机科学与工程学院（网络空间安全学院）',
  term: '2025–2026 期末复习',
  description:
    '覆盖漏洞生命周期与社工钓鱼、踩点扫描与嗅探、DoS/DDoS与反射放大、缓冲区溢出与ROP/DEP/ASLR、SQLi/XSS/CSRF、恶意代码与Rootkit、口令攻击与/etc/shadow、TCP/IP假消息与Kaminsky DNS、WPA2/KRACK无线与移动安全。',
  status: 'active',
  icon: 'Bug',
  theme: {
    accentLight: '#5B21B6',
    accentSoftLight: '#F3F0FF',
    onAccentLight: '#FFFFFF',
    accentDark: '#A78BFA',
    accentSoftDark: '#2E1065',
    onAccentDark: '#0B1120',
  },
  stats: {
    modules: 9,
    knowledgePoints: 57,
    questions: 90,
    flashcards: 48,
    labs: 0,
  },
  grading: {
    summary: '期末闭卷 60% + 平时作业 35% + AI 辅助学习记录 5%',
    items: [
      {
        label: '期末闭卷考试',
        weight: '60%',
        note: '考试 2 小时：选择题（30 或 40 分）、简答题（40 或 30 分）、分析题（30 分）',
      },
      {
        label: '平时作业',
        weight: '35%',
        note: '占总评 35 分，覆盖栈溢出分析、协议抓包、Web 与攻防实践作业',
      },
      {
        label: 'AI 辅助学习记录',
        weight: '5%',
        note: '占总评 5 分，考核利用 AI 工具辅助课程学习的记录与总结',
      },
    ],
    note: '据《课程简介.pdf》（32 学时）与《补充内容：书籍推荐.pdf》整理：课堂问答答对获额外加分，答错或不答不扣分；参考教材为《网络攻击与防护》（以课件为准）。',
  },
  tags: ['信息搜集/Nmap', 'DoS/DDoS', '缓冲区溢出/ROP', 'SQLi/XSS/CSRF', '协议栈/Kaminsky', 'WPA2/KRACK'],
};
