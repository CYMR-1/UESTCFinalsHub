import type { SubjectMeta } from '@/types/subject';

/**
 * 《网络编程》（计算机通信与网络编程）课程元信息
 * 成绩构成与课程结构依据电子科技大学《网络编程》2026 版课程前言与第一至九讲课件整理。
 */
export const NETWORK_PROGRAMMING_META: SubjectMeta = {
  id: 'network-programming',
  code: 'UESTC-NP',
  name: '网络编程',
  shortName: '网络编程',
  college: '计算机科学与工程学院（网络空间安全学院）',
  term: '2025–2026 期末复习',
  description:
    '覆盖前言与第 1–9 讲完整课件：TCP/IP 协议栈与三次握手四次挥手、C/S 并发基础、BSD Socket API 与完整 Comer 库源码、循环/多进程/多线程/select/poll/epoll 服务器、TCP 分帧库、inetd 超级服务器及预分配与延迟分配统一管理。',
  status: 'active',
  icon: 'Terminal',
  theme: {
    accentLight: '#0F766E',
    accentSoftLight: '#F0FDFA',
    onAccentLight: '#FFFFFF',
    accentDark: '#2DD4BF',
    accentSoftDark: '#134E4A',
    onAccentDark: '#0B1120',
  },
  stats: {
    modules: 7,
    knowledgePoints: 50,
    questions: 86,
    flashcards: 45,
    labs: 0,
  },
  grading: {
    summary: '平时 10% + 实验 40% + 期末闭卷 50%',
    items: [
      {
        label: '期末考试（闭卷）',
        weight: '50%',
        note: '填空 20 分 + 判断 20 分 + 简答 40 分 + 论述 20 分（满分 100 分）',
      },
      {
        label: '上机实验',
        weight: '40%',
        note: '上机 16 学时，基于 Linux / WSL2 的 C 语言 Socket 客户与服务器编程实践',
      },
      {
        label: '平时成绩',
        weight: '10%',
        note: '课堂讲授 32 学时（总计 48 学时），含课堂参与与平时作业',
      },
    ],
    note: '参考教材：Douglas E. Comer《用 TCP/IP 进行网际互联》第三卷：客户-服务器编程与应用（Linux 版）；成绩占比依据课程前言（v.2026）。',
  },
  tags: ['Socket API', 'TCP/UDP', '并发服务器', 'I/O多路复用', '预分配与延迟分配'],
};
