import type { ModuleItem } from '@/types/subject';

/** 含章节学习导读的模块条目（兼容 ModuleItem 结构） */
export interface NetworkProgrammingModuleItem extends ModuleItem {
  roadmap: string;
}

/** 各模块复习路线导读字典（对应 SubjectContentBundle.chapterRoadmap） */
export const CHAPTER_ROADMAP: Record<string, string> = {
  m1: '夯实网络协议基石：掌握 OSI/TCP-IP 分层封装、四类地址与端口三段划分、五元组标识、TCP/UDP 语义首部及三次握手/四次挥手。',
  m2: '吃透分布式与并发基础：理解通信会聚与 C/S 角色、服务器特权与五大安全问题、并行 vs 并发、变量共享规则及 fork/exec 与上下文切换代价。',
  m3: '打通 BSD Socket 编程接口：理解概念性协议接口与 Linux 六大基本 I/O、文件描述符表、sockaddr_in 结构、核心主调用原型及大小端网络字节序。',
  m4: '精通客户软件工程实现：掌握地址/域名/服务解析例程、connect 四项任务、TCP 流式循环读与 shutdown 半关闭、connectsock 封装及 DAYTIME/TIME/ECHO。',
  m5: '掌握服务器设计与循环实现：熟记 1/(KR) 溢出阈值与四种基本服务器算法、passivesock 封装、UDP TIME / TCP DAYTIME 结构及无状态缓存与死锁风险。',
  m6: '攻克三大并发服务器模型：深入 fork 多进程与 SIGCHLD 僵尸回收、pthread 多线程互斥与健壮性、select 位域四宏异步 I/O，横向对比 poll/epoll 与粘包心跳。',
  m7: '冲刺期末论述压轴高分：熟练推导 p < c 小时延陷阱，掌握预分配惊群互斥、UDP/NFS 与多核策略、延迟分配定时器、统一理论基础及动态收敛结合方案。',
};

/** 7 大核心复习模块（覆盖课程前言与第 1–9 讲全部考点） */
export const MODULES: NetworkProgrammingModuleItem[] = [
  {
    id: 'm1',
    name: '网络基础与传输协议',
    short: '一·网络与协议',
    chapter: '第1讲',
    color: 'cyan',
    roadmap: CHAPTER_ROADMAP.m1,
  },
  {
    id: 'm2',
    name: 'C/S 模型与并发基础',
    short: '二·C/S与并发',
    chapter: '第1–2讲',
    color: 'teal',
    roadmap: CHAPTER_ROADMAP.m2,
  },
  {
    id: 'm3',
    name: '协议接口与套接字 API',
    short: '三·Socket API',
    chapter: '第3–4讲',
    color: 'blue',
    roadmap: CHAPTER_ROADMAP.m3,
  },
  {
    id: 'm4',
    name: '客户软件与经典服务',
    short: '四·客户软件',
    chapter: '第5讲',
    color: 'indigo',
    roadmap: CHAPTER_ROADMAP.m4,
  },
  {
    id: 'm5',
    name: '服务器设计与循环实现',
    short: '五·循环服务器',
    chapter: '第6–7讲',
    color: 'emerald',
    roadmap: CHAPTER_ROADMAP.m5,
  },
  {
    id: 'm6',
    name: '并发服务器与多路复用',
    short: '六·并发与多路',
    chapter: '第8讲',
    color: 'amber',
    roadmap: CHAPTER_ROADMAP.m6,
  },
  {
    id: 'm7',
    name: '并发统一管理与论述',
    short: '七·并发管理',
    chapter: '第9讲',
    color: 'rose',
    roadmap: CHAPTER_ROADMAP.m7,
  },
];
