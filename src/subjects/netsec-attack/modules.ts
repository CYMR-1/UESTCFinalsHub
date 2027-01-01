import type { ModuleItem } from '@/types/subject';

/** 含章节学习导读的模块条目（兼容 ModuleItem 契约） */
export interface NetsecAttackModuleItem extends ModuleItem {
  roadmap: string;
}

/** 9 大核心模块复习路线导读字典（对应 SubjectContentBundle.chapterRoadmap） */
export const CHAPTER_ROADMAP: Record<string, string> = {
  m1: '夯实网络安全“攻难守易”本质与五大安全属性，掌握黑客三帽与态度、漏洞生命周期（0day/1day）、“极光/黛蛇/WannaCry/西工大”案例、地下黑产、《刑法》285–287 条及社工钓鱼防范。',
  m2: '贯通“踩点→扫描→查点”三阶段，精通 Whois/dig/Traceroute/Google Hacking、Nmap 全套扫描选项响应矩阵、OS/服务指纹识别、混杂模式检测、tcpdump/Wireshark BPF 过滤器与 NetFlow。',
  m3: '理清 DoS 四模式四形式，吃透 SYN Flood/死 Ping/Teardrop/Land/Smurf/Fraggle、NTP/DNS/Memcached 反射放大倍数计算、iptables/SYN Cookie 配置，以及 DDoS 三层架构与僵尸网络检测。',
  m4: '重点攻克 x86 寄存器与栈帧反汇编、ret 劫持与精确偏移、堆/UAF/整型/格式化字符串完整代码，以及 NOP Sled、ROP、Stack Canary、DEP/NX、ASLR 与 STRIDE 模型。',
  m5: '掌握 B/S 与 MVC 攻击面，吃透 SQL 注入五步与五类 Payload 及 JDBC 预编译防御、三类 XSS 与蠕虫 PoC、CSRF/文件上传/路径遍历/命令注入及 IDN 钓鱼与网页木马防护。',
  m6: '辨析病毒/蠕虫/木马/间谍软件/Rootkit 特征与传播路径，掌握自启动注册表全项、Mini 木马/反弹/ICMP 通信、远程线程注入与 `sys_getdents64` Hook、DCS 查杀机制与灰鸽子应急排查。',
  m7: '理解 4W 认证与口令搜索空间，精通彩虹表链、Linux `/etc/shadow` 九字段、Windows LM vs NTLM/SAM/Mimikatz/Pass-the-Hash，以及加盐慢哈希对比代码与本地安全策略。',
  m8: '聚焦 TCP/IP 分层缺陷与 MITM，精通 IP 源欺骗（On-Path/Off-Path）、ARP 欺骗、ICMP 重定向（netwox 86）、TCP RST 与会话劫持、Kaminsky DNS 缓存投毒概率推导、SSL 剥离与 IPsec/DNSSEC。',
  m9: '掌握 802.11 架构与四大威胁、WEP RC4 IV/SNAP 0xAA 弱点与 Aircrack-ng/cowpatty 实战、WPA2 四次握手与 KRACK 重装攻击、Evil Twin/蓝牙威胁，以及 Android/iOS/IoT 恶意代码与蜜罐框架。',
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
