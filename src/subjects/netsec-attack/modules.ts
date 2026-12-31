import type { ModuleItem } from '@/types/subject';

/** 含章节学习导读的模块条目（兼容 ModuleItem 契约） */
export interface NetsecAttackModuleItem extends ModuleItem {
  roadmap: string;
}

/** 9 大核心模块复习路线导读字典（对应 SubjectContentBundle.chapterRoadmap） */
export const CHAPTER_ROADMAP: Record<string, string> = {
  m1: '夯实网络安全“攻难守易”本质与五大安全属性（CIA+真实性+不可抵赖性），掌握黑客分类、物理威胁及社会工程学钓鱼防范。',
  m2: '贯通“踩点→扫描→查点”信息搜集三阶段，熟记 Nmap 主机/端口扫描响应矩阵、OS/服务指纹识别、网络嗅探劫持与 Wireshark 过滤器。',
  m3: '理清 DoS 四种基本模式与形式，吃透 SYN Flood/死 Ping/Teardrop/Land/Smurf/Fraggle 攻防机理，以及 DDoS 三层架构与僵尸网络。',
  m4: '重点攻克 x86 寄存器与函数调用栈帧、ret 控制流与偏移计算、堆/整型/格式化字符串溢出代码分析，及六层溢出防护与 STRIDE 模型。',
  m5: '掌握 B/S 与 MVC 攻击面，吃透 SQL 注入五步流程与防御、三类 XSS 载荷与蠕虫机制，以及 IDN 同形异义钓鱼与网页挂马防护。',
  m6: '辨析病毒/蠕虫/木马/间谍软件/Rootkit 特征与传播路径，掌握自启动入口、木马植入与反弹/ICMP 连接、三层 Rootkit 与 Hook 隐藏。',
  m7: '理解 4W 身份认证与口令搜索空间，对比主动/被动破解与彩虹表原理，剖析 Windows LM/NTLM/SAM/Mimikatz 机制及口令安全策略。',
  m8: '聚焦 TCP/IP 协议栈缺陷与 MITM 中间人攻击，精通 IP 源欺骗（On-Path/Off-Path）、ARP 欺骗、ICMP 重定向、TCP RST、DNS 欺骗与分层防护。',
  m9: '掌握 802.11 架构与四大安全威胁，对比开放/WEP/WPA/WPA2 安全性与 Aircrack-ng 破解流程，了解移动终端及 IoT 恶意代码检测框架。',
};

/** 9 大核心复习模块（与第 1–9 章课件严格一一对应） */
export const MODULES: NetsecAttackModuleItem[] = [
  {
    id: 'm1',
    name: '概述与社工攻击',
    short: '一·概述社工',
    chapter: '第1章',
    color: 'rose',
    roadmap: CHAPTER_ROADMAP.m1,
  },
  {
    id: 'm2',
    name: '网络信息搜集与嗅探',
    short: '二·信息搜集',
    chapter: '第2章',
    color: 'amber',
    roadmap: CHAPTER_ROADMAP.m2,
  },
  {
    id: 'm3',
    name: '拒绝服务与DDoS攻击',
    short: '三·DoS与DDoS',
    chapter: '第3章',
    color: 'orange',
    roadmap: CHAPTER_ROADMAP.m3,
  },
  {
    id: 'm4',
    name: '缓冲区溢出与安全编程',
    short: '四·缓冲区溢出',
    chapter: '第4章',
    color: 'red',
    roadmap: CHAPTER_ROADMAP.m4,
  },
  {
    id: 'm5',
    name: 'Web应用安全攻防',
    short: '五·Web攻防',
    chapter: '第5章',
    color: 'violet',
    roadmap: CHAPTER_ROADMAP.m5,
  },
  {
    id: 'm6',
    name: '恶意代码与木马隐藏',
    short: '六·恶意代码',
    chapter: '第6章',
    color: 'indigo',
    roadmap: CHAPTER_ROADMAP.m6,
  },
  {
    id: 'm7',
    name: '口令攻击与认证防护',
    short: '七·口令攻击',
    chapter: '第7章',
    color: 'cyan',
    roadmap: CHAPTER_ROADMAP.m7,
  },
  {
    id: 'm8',
    name: '假消息与协议栈攻击',
    short: '八·假消息攻击',
    chapter: '第8章',
    color: 'blue',
    roadmap: CHAPTER_ROADMAP.m8,
  },
  {
    id: 'm9',
    name: '无线网络与移动安全',
    short: '九·无线移动',
    chapter: '第9章',
    color: 'emerald',
    roadmap: CHAPTER_ROADMAP.m9,
  },
];
