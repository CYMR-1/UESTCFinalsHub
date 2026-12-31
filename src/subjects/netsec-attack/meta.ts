import type { SubjectMeta } from '@/types/subject';

/**
 * 《网络与系统攻击技术》课程元信息
 * 成绩构成、学时与教材信息均依据本地官方《课程简介.pdf》精确整理。
 */
export const NETSEC_ATTACK_META: SubjectMeta = {
  id: 'netsec-attack',
  code: 'UESTC-NSA',
  name: '网络与系统攻击技术',
  shortName: '网络与系统攻击',
  college: '计算机科学与工程学院（网络空间安全学院）',
  term: '2025–2026 期末复习',
  description:
    '覆盖网络安全本质与社工钓鱼、踩点扫描与嗅探、DoS/DDoS、缓冲区溢出、SQL注入与XSS、恶意代码与木马隐藏、口令攻击、TCP/IP假消息攻击及无线与移动安全。',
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
    knowledgePoints: 50,
    questions: 72,
    flashcards: 36,
    labs: 0,
  },
  grading: {
    summary: '期末闭卷 60% + 平时作业 35% + AI 辅助学习记录 5%',
    items: [
      {
        label: '期末闭卷考试',
        weight: '60%',
        note: '占总评 60 分，闭卷考核第 1–9 章核心攻防原理、协议分析与防御设计',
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
    note: '据《课程简介.pdf》（32 学时）整理：课堂问答答对获额外加分，答错或不答不扣分；参考教材为《网络攻击与防护》（以课件为准）。',
  },
  tags: ['信息搜集/Nmap', 'DoS/DDoS', '缓冲区溢出', 'SQLi/XSS', '协议栈欺骗', '无线安全'],
};
