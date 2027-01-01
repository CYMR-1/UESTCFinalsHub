import type { FlashcardItem } from '@/types/subject';

/** 48 张高频考前记忆闪卡（覆盖第 1–9 章全部 57 考点，含新增漏洞生命周期/ROP/CSRF/shadow/Kaminsky/KRACK） */
export const FLASHCARDS: FlashcardItem[] = [
  // ==================== m1：概述与社工攻击 ====================
  {
    id: 'fc01',
    module: 'm1',
    q: '网络安全的本质是什么？信息安全包含哪五大属性？',
    a: '• 本质：有敌手模型下保护网络化信息系统；核心找“单向函数”实现攻难守易；归根结底是人与人的技术博弈。\n• 五大属性：CIA（机密性、完整性、可用性）+ 真实性（Authentication）+ 不可抵赖性/可审查性（Non-Repudiation）。',
    tip: '嗅探破机密性，DoS 破可用性，欺骗破真实性，篡改破完整性',
  },
  {
    id: 'fc02',
    module: 'm1',
    q: '黑客三帽分类、建议掌握的四类语言及四大历史安全事件？',
    a: '• 三帽：白帽（授权防守）、黑帽（恶意破坏谋利）、灰帽（合规边界）；注意 Hacker ≠ Cracker。\n• 四类语言：面向过程（C）、面向对象（C++/Java）、脚本（Python）、汇编（x86/ARM）。\n• 四大事件：1988 Morris 蠕虫（催生 CERT/FIRST）、2010 极光 APT（IE 0day）、2017 WannaCry/永恒之蓝（MS17-010）、2022 西工大遭 NSA/TAO 攻击（剃须刀/孤岛/酸狐狸）。',
    tip: 'MS17-010 位于 Windows SMB v1 内核态，引发缓冲区溢出',
  },
  {
    id: 'fc03',
    module: 'm1',
    q: '钓鱼邮件（Phishing Email）的三类欺骗方式？',
    a: '1. 骗取收件人直接回复账号与口令；\n2. 引导点击链接访问高仿伪装网站窃取身份认证信息；\n3. 诱骗运行附带恶意代码的文档/附件以获取主机访问权限。',
    tip: '防范双管齐下：安全意识演练 + 核验域名/SPF/DKIM + 多因素认证/硬件 U 盾',
  },
  {
    id: 'fc04',
    module: 'm1',
    q: '物理安全威胁的典型目标与“信号接地”破坏方式？',
    a: '• 物理目标：计算机主机、路由器、网络配线室、网络主干段、电源与冷却设备。\n• 信号接地手段：将网络电缆接地、引入电磁干扰信号、移除总线端接器阻断通信。',
    tip: '物理实体破坏同时也是第 3 章 DoS 的四大基本模式之一',
  },

  // ==================== m2：网络信息搜集与嗅探 ====================
  {
    id: 'fc05',
    module: 'm2',
    q: '信息搜集三阶段是什么？域名注册 3R 体系顺序如何？',
    a: '• 三阶段：踩点（Footprinting）→ 扫描（Scanning）→ 查点（Enumeration），由被动到主动、由外向内递进。\n• 3R 体系：注册人（Registrant）→ 注册商（Registrar）→ 注册局（Registry）。',
    tip: '踩点看公开情报（组织+个人两层），查点入侵性最强',
  },
  {
    id: 'fc06',
    module: 'm2',
    q: 'Traceroute 拓扑探测原理与穿墙命令？Google Hacking 常用语法？',
    a: '• Traceroute：发送 TTL 从 1 递增的探测包，沿途路由器减至 0 丢弃并返回 ICMP Time Exceeded 暴露路径；Linux 穿墙用 `traceroute -S -p53 <IP>`。\n• Google Hacking：`site:`、`filetype:`、`inurl:`、`allinurl:`、`intitle:`；管理联系人可用“HoneyMan”虚构名防社工。',
    tip: 'Linux traceroute 默认用 UDP，Windows tracert 默认用 ICMP',
  },
  {
    id: 'fc07',
    module: 'm2',
    q: 'Nmap 各端口扫描响应特征及 FIN/NULL/XMAS 的重大局限？',
    a: '• `-sT` 全连接：开放完成握手，易留日志；`-sS` 半开：开放收 SYN/ACK 后回 RST，需 root。\n• `-sF`/`-sN`/`-sX`：开放无响应，关闭回 RST；**重大局限：对 Windows/Cisco 不适用**（一律回 RST）！\n• `-sA` 测防火墙过滤（未过滤回 RST）；`-sU` UDP 关闭回 ICMP Port Unreachable；`-b` FTP 弹射扫描。',
    tip: '主机扫描四法：ICMP / TCP ACK / TCP SYN / UDP Ping',
  },
  {
    id: 'fc08',
    module: 'm2',
    q: 'OS/服务指纹识别代表工具？交换网如何实现网络嗅探？',
    a: '• 指纹工具：主动 OS `nmap -O`/`queso`、被动 OS `p0f`/`siphon`；主动服务 `nmap -sV`/`telnet`/`nc`、被动服务 `PADS`。\n• 交换网嗅探四法：SPAN 镜像口、MAC 地址洪泛、MAC 欺骗、ARP 欺骗。\n• Windows 禁空会话：`restrictanonymous = 2`。',
    tip: 'Wireshark 捕获过滤器用 BPF 语法（抓包前），显示过滤器抓包后筛选',
  },

  // ==================== m3：拒绝服务与DDoS攻击 ====================
  {
    id: 'fc09',
    module: 'm3',
    q: 'DoS 的四种基本模式与四种基本形式分别是什么？',
    a: '• 四种基本模式：① 资源耗尽型（带宽/磁盘/CPU内存如 `fork()` 炸弹）；② 配置修改型；③ 基于系统缺陷型（如触发账户锁定）；④ 物理实体破坏型。\n• 四种基本形式：① 服务过载；② 消息流（广播风暴）；③ 信号接地；④ “粘住”攻击（TCP 半连接）。',
    tip: '审题看清问“模式”还是“形式”，切勿混淆作答',
  },
  {
    id: 'fc10',
    module: 'm3',
    q: 'TCP SYN Flood 攻击机理与 SYN Cookie 防御核心思想？',
    a: '• 机理：伪造不存在源 IP 发海量 SYN，占满服务端半连接队列（WinNT 退避重发 5 次等待 $$3+6+12+24+48+96=189$$ 秒）。\n• SYN Cookie：无状态三次握手、**延迟分配资源**——收 SYN 不分配内存，算 Cookie 作 SYN/ACK 的 SEQ，仅收到合法 $$\\text{ACK}=\\text{Cookie}+1$$ 验算通过后才分配资源建连。',
    tip: 'Linux 开启：`sysctl -w net.ipv4.tcp_syncookies=1`',
  },
  {
    id: 'fc11',
    module: 'm3',
    q: '一眼区分五大经典 DoS：死 Ping、Teardrop、Land、Smurf、Fraggle？',
    a: '• 死 Ping：超 64KB 上限的畸形 ICMP 包致缓冲区出错。\n• Teardrop：偏移重叠的 IP 分片（如 0–36 与 24–27）致重组崩溃。\n• Land：源 IP = 目的 IP 的 SYN 包致自环空连接。\n• Smurf / Fraggle：伪造受害源 IP 向广播地址发 ICMP Echo（Smurf）或 UDP Echo（Fraggle）形成反射放大。',
    tip: '防 Smurf/Fraggle 关键是禁止路由器转发定向广播（`no ip directed-broadcast`）',
  },
  {
    id: 'fc12',
    module: 'm3',
    q: 'DDoS 三层体系结构的角色分工？僵尸网络（Botnet）三大发现法？',
    a: '• 三层结构：① 攻击者（发命令）→ ② 主控端 Master（中转下发指令，**不直接发攻击包**）→ ③ 代理端 Agent/傀儡机（实际向受害者发射洪水）。\n• Botnet 发现三法：IDS 特征提取、行为监测（快连信道/长在线发呆）、蜜罐捕获样本与 C&C 信道。',
    tip: 'TFN/TFN2K 检测：同源 IP+同源端口扫射不同目的端口且含 4 个空字节的 UDP 报文',
  },

  // ==================== m4：缓冲区溢出与安全编程 ====================
  {
    id: 'fc13',
    module: 'm4',
    q: '进程内存布局顺序（低→高）及 `int *p = new int[5];` 内存考点？',
    a: '• 低→高：代码段 → 已初始化数据段 → BSS → 堆（向高地址长）→ DLL → 栈（向低地址长）→ PEB/TEB（`0x7FFFFFFF` 下）→ 内核空间（`0x80000000` 上）。\n• `int *p = new int[5];` 同时使用了**栈空间**（指针 `p`）和**堆空间**（数组），释放必须用 **`delete[] p`**。',
    tip: '栈线程相关自动维护，堆进程相关手动释放',
  },
  {
    id: 'fc14',
    module: 'm4',
    q: '为何栈溢出首选 `ret` 劫持执行流？32 位栈帧返回地址偏移如何算？',
    a: '• 原因：正常代码段无硬编码攻击地址（排除 `jmp`/`call`），唯有 **`ret` 等价于 `POP EIP`**，从可写栈中弹出返回地址装入 EIP。\n• 栈帧（低→高）：`buf[0..N-1]` → 旧 `EBP`(4B) → 返回地址(4B) → 实参。\n• 偏移公式（无 Canary 对齐时）：$$\\text{Offset}_{\\text{RET}} = N + 4$$（如 `char buf[4]` 对应 `buf + 8`）。',
    tip: 'x86 为小端序“倒读”，`pop` 后 `ESP = 原 ESP + 4`',
  },
  {
    id: 'fc15',
    module: 'm4',
    q: 'Shellcode 为何不通用？格式化字符串 `%n` 与整型溢出三分类？',
    a: '• Shellcode 不通用四大原因：硬件平台、操作系统、内核/补丁版本、漏洞字符串限制（如禁 `\\0`）。\n• `%n`：将此前已输出字节总数写入对应指针指向的内存地址（实现任意写）。\n• 整型溢出三类：宽度溢出（`0x0079786c` 截断）、运算溢出（`short 0x8000*2 = 0`）、符号溢出。',
    tip: '所有溢出的共性：大向小无界拷贝 → 覆写关键控制数据 → 借后续流程夺权',
  },
  {
    id: 'fc16',
    module: 'm4',
    q: '六层缓冲区溢出防护技术与 STRIDE 威胁模型六个字母含义？',
    a: '• 六层防护：① 人（安全编码）② 编译器（Stack Canary）③ 语言（Java/C#）④ Runtime（Hook/重写）⑤ OS（PaX/Exec Shield/ASLR）⑥ 硬件（NX 页执行保护位）。\n• STRIDE：Spoofing 欺骗、Tampering 篡改、Repudiation 抵赖、Information Disclosure 泄密、DoS 拒绝服务、Elevation of Privilege 提权。',
    tip: 'Stack Canary 位于局部缓冲区与返回地址之间，在 `ret` 前校验',
  },

  // ==================== m5：Web应用安全攻防 ====================
  {
    id: 'fc17',
    module: 'm5',
    q: 'SQL 注入的五步实战流程及三大数据库特有系统表？',
    a: '• 五步流程：① 发现注入点（`\'`、`and 1=1/1=2`）→ ② 判断数据库类型 → ③ 二分法猜解口令（`len()` + `asc(mid())`）→ ④ 上传后门/拖库（`bcp`/SQLMap）→ ⑤ 扩展存储过程（`xp_cmdshell`）本地提权。\n• 系统表：ACCESS `msysobjects`、MS SQL Server `sysobjects`、MySQL `mysql`。',
    tip: '根治 SQL 注入的核心是参数化预编译（如 JDBC `PreparedStatement`）与最小权限',
  },
  {
    id: 'fc18',
    module: 'm5',
    q: 'XSS 与代码注入（SQLi）的异同点？三类 XSS 如何区分？',
    a: '• 同源异靶：漏洞根源相同（未净化非预期输入）；目标不同——代码注入攻击 Web 服务器，XSS 攻击访问该站点的其他浏览器用户。\n• 三类 XSS：存储型（写入数据库，论坛/留言板，波及最广）、反射型（随 URL 反射，需社工诱骗点击）、DOM-based（前端 JS 本地操控 DOM 触发）。',
    tip: 'XSS 蠕虫借助 AJAX（XMLHttpRequest）自动携带 Cookie 裂变发帖',
  },
  {
    id: 'fc19',
    module: 'm5',
    q: 'XSS 防御的双端核心措施分别是什么？',
    a: '• 服务端（“限制、拒绝、净化”）：严格输入验证 + **输出净化编码（`HTMLEncode()`）**，将 `<`、`>`、`"`、`\'` 转义为 HTML 实体 + 部署 CSP 策略。\n• 客户端/会话层：为敏感会话 Cookie 设置 **`HttpOnly`** 标志（禁止前端 `document.cookie` 脚本读取）、提高浏览器安全等级。',
    tip: '注意：HttpOnly 防窃取 Cookie，但根治 XSS 仍须服务端输出编码',
  },
  {
    id: 'fc20',
    module: 'm5',
    q: 'Web 钓鱼五大伪装技巧与身份认证安全性强度排序？',
    a: '• 五大技巧：IP 代替域名、形似域名（`1enovo.com`）、IDN 同形异义 URL（Punycode RFC 3492）、URL 编码混淆、篡改本地 `hosts` 文件。\n• 认证安全性排序：**硬件 U 盾 > 软件证书 > 纯口令**。',
    tip: '网页木马（Drive-by Download）需靠自动更新补丁 + 沙箱现代浏览器防御',
  },

  // ==================== m6：恶意代码与木马隐藏 ====================
  {
    id: 'fc21',
    module: 'm6',
    q: '病毒、蠕虫与特洛伊木马三大恶意代码如何快速辨析？',
    a: '• 病毒（Virus）：依赖宿主，通过前附着/插入/覆盖/后附着感染文件（CIH、Melissa、熊猫烧香）。\n• 蠕虫（Worm）：无需宿主，独立利用漏洞/邮件/P2P 主动扩散副本（Code Red、SQL Slammer、ILOVEYOU）。\n• 木马（Trojan）：一般**不主动繁殖**，伪装正常软件远控/窃密（冰河、灰鸽子、NetBull）。',
    tip: '间谍软件分“恶意间谍软件”（默认查杀）与“灰色软件”（默认关闭）',
  },
  {
    id: 'fc22',
    module: 'm6',
    q: '恶意代码五大强传播途径、自启动方式与五大隐性行为？',
    a: '• 强传播：邮件、网络共享（`ADMIN$`/`IPC$`）、P2P/网盘、系统漏洞（MS03-026/MS04-011）、移动磁盘。\n• 自启动：注册表（Run/文件关联 `HKCR\\exefile` /服务/Winlogon/AppInit/BHO）、配置文件（win.ini/system.ini）、批处理、启动文件夹。\n• 隐性行为：下载后门、信息收集、文件感染、网络攻击、自身隐藏。',
    tip: '加载形态分三类：独立进程/服务、注入白进程的 DLL/OCX、内核 .SYS 驱动',
  },
  {
    id: 'fc23',
    module: 'm6',
    q: '特洛伊木马的植入伪装手法与五大连接建立技术？',
    a: '• 植入伪装：冒充图片/游戏、程序捆绑、**白加黑**（合法程序载入恶意 DLL）、`system32` 高仿名（`Svch0st.exe`）、双进程保活（冰河）。\n• 五大连接：主动监听端口、**反弹端口型（全/半反弹穿透 NAT）**、合并端口复用、**ICMP 无端口隐蔽通信**、原始套接字嗅探唤醒。',
    tip: '反弹端口由受害机主动外连控制端，必须靠出站防火墙策略管控',
  },
  {
    id: 'fc24',
    module: 'm6',
    q: 'Rootkit 三层分类与 Hook 隐藏核心技术？',
    a: '• 三层：应用级（替 ps/ls/netstat）、内核级（Linux LKM / 非 LKM 改 `/dev/mem`）、硬件级（BIOS Bootkit）。\n• Hook 本质：调用链“中间人”，分 Inline-Hook（改函数代码）、表修改型（导入表/虚表/SSDT/IDT Hook）与异常处理/DR 断点。',
    tip: 'Linux 隐藏文件 Hook `sys_getdents64`，隐藏模块可用 `list_del` 摘链',
  },

  // ==================== m7：口令攻击与认证防护 ====================
  {
    id: 'fc25',
    module: 'm7',
    q: '身份认证的 4W 方式及 7 位口令空间量化对比？',
    a: '• 4W：What do you know（口令）、What do you have（智能卡/令牌）、Who you are（指纹/虹膜）、Where you are（地理位置/校内 IP）。\n• 空间对比：7 位纯数字仅 $$10^7$$；混合数字+大小写+32 种特殊符号（94 字符集）达 $$94^7 \\approx 6 \\times 10^{13}$$。',
    tip: '口令是网络安全的“头等大事、最后底线”，核心在于提高穷举时间代价',
  },
  {
    id: 'fc26',
    module: 'm7',
    q: '彩虹表攻击原理、适用前提、代表工具及克星？',
    a: '• 原理：通过 `H`/`R` 交替迭代预计算“明文-哈希”链（仅存链首/链尾），**以空间换时间**极速离线查表还原。\n• 适用前提：仅适用于**未加盐**的 LM/NTLM/MD5 等哈希；工具含 Ophcrack、RainbowCrack（`.rt`）、Free Rainbow Tables（`.rti`）。\n• 克星：**加盐（Salt）**（$$H(\\text{Password} \\parallel \\text{Salt})$$）令通用预计算表彻底失效。',
    tip: '字典生成常用 pydictor，离线加密包爆破常用 ARCHPR',
  },
  {
    id: 'fc27',
    module: 'm7',
    q: 'Windows LM 协议的四大缺陷 vs NTLM 的改进机制？',
    a: '• LM 缺陷：① 强制转大写；② 截断/补零至 14B；③ **硬拆两段 7B 独立 DES 加密 Magic（最大破解仅 7 字节）**；④ 挑战值明文传输。\n• NTLM 改进：口令转 Unicode 后经 **MD4 散列**（128 位），认证采用质询-应答，**口令散列全程不在网络传输**。',
    tip: 'NTLM 核验三元组为：用户名 + Challenge + Response（交域控查 SAM 比对）',
  },
  {
    id: 'fc28',
    module: 'm7',
    q: 'Windows SAM 存储位置、Mimikatz 提取原理及复杂性口令策略？',
    a: '• SAM 位置：`%SystemRoot%\\system32\\config\\SAM`、`repair\\SAM._`、注册表 `HKLM\\SAM`。\n• Mimikatz：借 `privilege::debug` 与 `sekurlsa::logonPasswords` 从 `lsass` 进程读取 WDigest 缓存明文（Win10+ 默认关闭，`UseLogonCredential=1` 开启）。\n• 复杂性要求：长度 ≥ 6、5 类字符至少含 3 类、不含用户名连续 ≥ 3 字符。',
    tip: '密码最短使用期限配合强制密码历史，防用户连改多次绕回旧密码',
  },

  // ==================== m8：假消息与协议栈攻击 ====================
  {
    id: 'fc29',
    module: 'm8',
    q: 'TCP/IP 四大攻击模式、MITM 本质及 Netwox 四大高频编号？',
    a: '• 四大模式：被动截获（嗅探）、篡改、中断（DoS）、伪造（Spoofing）。\n• MITM：Mallory 分别与 Alice/Bob 建独立会话并双向转发，集截获、篡改、伪造于一体。\n• Netwox 编号：`41` IP/ICMP 欺骗、`76` SYN Flood、`78` TCP RST 重置、`86` ICMP 路由重定向。',
    tip: '原始包构造库还有 Raw Socket、Libnet（C）、Scapy（Python）',
  },
  {
    id: 'fc30',
    module: 'm8',
    q: 'Off-Path IP 源地址欺骗盲攻击必须同时满足哪两大生效条件？',
    a: '1. **先对受信任主机 B 实施 DoS 使其失能**（防止 B 收到服务器 C 的意外 `SYN+ACK` 后回复 `RST` 中断伪造握手）；\n2. 能采样并成功**预测目标服务器 C 的初始序列号（ISN）**，从而盲发 `ACK = 猜测 ISN + 1`。',
    tip: '防范四法：随机化 ISN、弃用 IP 信任、IPsec/HTTPS、Ingress/Egress 过滤',
  },
  {
    id: 'fc31',
    module: 'm8',
    q: 'ARP 欺骗三种方式及与 ICMP 路由重定向的层级区别？',
    a: '• ARP 欺骗三法：① 抢答查询；② 主动投毒应答；③ 网关双向 ARP 欺骗（需开 IP 转发防断网实现 MITM）。\n• 层级区别：ARP 欺骗污染二层 **IP-MAC 缓存表**；ICMP 重定向污染三层**主机路由表**。',
    tip: '静态绑定 `arp -s IP MAC` + 禁用不可信 ICMP 重定向 + 上层加密',
  },
  {
    id: 'fc32',
    module: 'm8',
    q: 'TCP RST 攻击生效双条件、DNS 欺骗竞赛法则及 IPsec AH vs ESP？',
    a: '• TCP RST 条件：四元组匹配 + SEQ 落入接收窗口内（Off-Path 盲猜 $$2^{32}\\times 2^{16}=2^{48}$$ 几乎不可行；`SYN-RECEIVED` 收 RST 回 `LISTEN`，`ESTABLISHED` 直接 `CLOSE`）。\n• On-Path DNS 欺骗：抢在真应答前返回伪造 IP（竞赛法则），靠 DNSSEC 防御。\n• IPsec：**AH** 保完整/认证/抗重放（不加密），**ESP** 额外提供**机密性**；IPv6 取消了 ARP。',
    tip: '有状态防火墙维护 NEW / GOOD / BAD 状态代理三次握手抵御 SYN 泛洪',
  },

  // ==================== m9：无线网络与移动安全 ====================
  {
    id: 'fc33',
    module: 'm9',
    q: '802.11 基础架构要点与四大无线安全威胁？',
    a: '• 基础：MAC 层用 **CSMA/CA**；模式分 `Infrastructure` / `Ad hoc`；标识 **SSID**（网络名）与 **BSSID**（AP MAC）；接入四步为信道扫描 → 认证 → 关联 → DHCP。\n• 四大威胁：**窃听、注入、信道抢占/干扰、身份假冒**。',
    tip: '802.11=WLAN(WiFi)，802.15=WPAN(蓝牙/ZigBee)，802.16=WMAN(WiMax)',
  },
  {
    id: 'fc34',
    module: 'm9',
    q: 'WEP、WPA、WPA2、WPA3 加密机制差异？为何 MAC 过滤与隐藏 SSID 不够安全？',
    a: '• WEP：RC4 + 24 位明文 IV + CRC32；WPA：TKIP（RC4+Rekeying）；WPA2：**802.11i（AES/CCMP）**；WPA3：SAE 蜻蜓握手抗离线字典爆破。\n• 弱防护局限：MAC 帧头明文可抓包伪造绕过；隐藏 SSID 仅停发 Beacon，合法端重连仍暴露真实 SSID。',
    tip: '无线踩点 Linux 首选 Kismet（可发现隐藏 SSID 且网卡支持注入）',
  },
  {
    id: 'fc35',
    module: 'm9',
    q: 'WEP 破解报文演进数字及 Aircrack-ng / aireplay-ng 核心模式？',
    a: '• 破解突破口：24 位 IV 必重复 + SNAP 首字节恒为 `0xAA`；50% 概率所需包量：**FMS 600 万 IV → KoreK 70 万 IV → PTW 约 4 万完整报文**（另改进 FMS 2.42 万）。\n• `aireplay-ng` 六模式：`-0` Deauth、`-1` FakeAuth、`-2` 交互、`-3` ARP 重放放大、`-4` ChopChop、`-5` Fragment。',
    tip: 'WPA-PSK 彩虹表：`genpmk` + `cowpatty` 可提速 60–300 倍',
  },
  {
    id: 'fc36',
    module: 'm9',
    q: '移动终端与 IoT 三大标志恶意代码案例及检测框架？',
    a: '• 三大案例：**xHelper**（Android NDK + Dirty COW CVE-2016-5195 提权保活）、**XcodeGhost**（iOS 供应链/水坑攻击）、**Mirai**（扫描默认弱口令的 IoT 僵尸网络）；另有 O 泡果奶。\n• 检测框架：高低交互移动蜜罐现场收集 → 动静结合分析与特征码/行为模型提取 → 终端多模式匹配 + API Hooking 行为监测。',
    tip: '移动终端（MT）指智能手机/PDA（不含笔记本），算力与电储能受限',
  },

  // ==================== 深度扩充新增高频闪卡（fc37–fc48） ====================
  {
    id: 'fc37',
    module: 'm1',
    q: '安全漏洞 0day 与 1day 区别？《刑法》285/286/287 条核心红线？',
    a: '• 0day：补丁发布前的未知/封闭持有期；1day：补丁公布后打击未修复主机的攻击期（如 WannaCry）。\n• 刑法 285 条：非法侵入/获取数据/非法控制/提供专门侵入工具（“大小姐”案首用第 3 款）；286 条：破坏计算机信息系统罪；287 条：借计算机实施传统犯罪。',
    tip: '地下黑产四类：真实资产盗窃、虚拟资产盗窃、资源服务滥用、黑帽工具培训',
  },
  {
    id: 'fc38',
    module: 'm2',
    q: '混杂模式嗅探如何检测？抓包底层驱动 Unix vs Windows 是什么？',
    a: '• 底层驱动：Unix/Linux 为 **BPF + libpcap**，Windows 为 **NPF + WinPcap/Npcap**。\n• 检测三法：① 发送“正确 IP + 畸形 MAC”ICMP 观察混杂误回包；② 伪造 IP 流量诱发 DNS 反查；③ 高负载下测 ICMP RTT 延迟飙升。',
    tip: '大规模骨干网流量遥测首选路由器侧 NetFlow，避免 pcap 爆磁盘',
  },
  {
    id: 'fc39',
    module: 'm3',
    q: '反射放大倍数公式是什么？DNS / NTP / Memcached 谁放大倍数最大？',
    a: '• 公式：$$B = \\text{Size}_{\\text{response}} / \\text{Size}_{\\text{request}}$$。\n• 典型量级：SSDP ~30×，DNS `ANY` ~28–54×，CLDAP ~56–70×，NTP `monlist` ~556×，**Memcached（UDP 11211）极端可达 10,000–51,000×**！',
    tip: '防御核心：禁用反射指令/关闭 UDP + 路由器部署 BCP 38 源地址过滤',
  },
  {
    id: 'fc40',
    module: 'm4',
    q: '什么是堆 UAF（Use-After-Free）？如何防御？',
    a: '• 成因：堆内存块 `free()` 释放后原指针**未置 `NULL`**（成悬空指针）；攻击者重新 `malloc` 同尺寸对象覆盖该内存区，原悬空指针再次解引用或调用函数指针时劫持执行流。\n• 防御：释放后立即置 `NULL`、智能指针/所有权管理、启用现代安全语言与堆隔离机制。',
    tip: '区别传统堆溢出（写越界冲坏元数据），UAF 利用的是“悬空指针重用”',
  },
  {
    id: 'fc41',
    module: 'm4',
    q: 'DEP/NX 开启后如何用 ROP 绕过？ASLR 又如何制约 ROP？',
    a: '• ROP（面向返回编程）：**不注入新代码**，而是在栈上串联程序/libc 自身可执行段中以 `ret` 结尾的短指令片段（**Gadget**），借连续 `ret` 执行任意逻辑（绕过 DEP/NX）。\n• ASLR 随机化栈/堆/库加载基址令硬编码 Gadget 地址失效，攻击者须先靠信息泄露（如 `%p`）反推基址。',
    tip: 'GCC 生产安全选项：`-fstack-protector-strong -fPIE -pie -Wl,-z,relro,-z,now`',
  },
  {
    id: 'fc42',
    module: 'm5',
    q: 'CSRF 攻击原理是什么？与 XSS 本质区别及防御三件套？',
    a: '• 原理：借浏览器向目标域名发请求时**自动携带 Cookie** 的特性，诱导已登录用户从恶意页面代发敏感请求。\n• 区别：XSS 是“站点信任浏览器（注入执行脚本）”，CSRF 是“浏览器信任站点（自动带票据代发）”。\n• 防御三件套：**随机 Anti-CSRF Token + `SameSite=Lax/Strict` + 校验 `Origin`/`Referer`**。',
    tip: 'SQLi 用 JDBC `PreparedStatement` 预编译隔离代码与数据',
  },
  {
    id: 'fc43',
    module: 'm5',
    q: '文件上传、路径遍历与 OS 命令注入各自的核心修复手段？',
    a: '• 文件上传：扩展名白名单 + 魔术字节内容校验 + 随机重命名 + 无执行权限独立目录存储。\n• 路径遍历（`../`）：`basename()` 剥离目录 + `resolve()` 规范化边界校验。\n• 命令注入（`; id`）：优先原生 API，必须调进程时禁 `shell=True` 用参数列表传参。',
    tip: '五类 SQLi：联合 / 布尔盲注 / 时间盲注 / 报错 / 堆叠注入',
  },
  {
    id: 'fc44',
    module: 'm6',
    q: '杀软 DCS 损害清除服务含哪两组件？灰鸽子排查四维度？',
    a: '• DCS 两组件：**DCE（损害清除引擎）**与 **DCT（损害清除模板）**；因 Windows 锁已加载进程/DLL 常导致运行态病毒删不掉，需进**安全模式**处理。\n• 四维排查：进程（PCHunter/Process Explorer）、启动项（Autoruns/Winlogon/服务）、文件（`sfc /scannow`、`hosts`、`SHOWALL`）、网络（`netstat -ano` 查反弹端口）。',
    tip: '`Winlogon` 默认合法值：`Shell = Explorer.exe`，`Userinit = ...\\userinit.exe,`',
  },
  {
    id: 'fc45',
    module: 'm7',
    q: 'Linux `/etc/shadow` 有几个字段？哈希前缀 `$1$`/`$2a$`/`$5$`/`$6$` 含义？',
    a: '• 共 **9 个冒号分隔字段**（用户名、哈希、上次改密、最短/最长/警告/宽限/失效/保留）。\n• 算法前缀：`$1$`=MD5、`$2a$`/`$2b$`=bcrypt（Blowfish）、`$5$`=SHA-256、**`$6$`=SHA-512**、`$y$`=yescrypt。',
    tip: '现代口令应存加盐慢哈希（Argon2id/bcrypt/PBKDF2），禁用裸 MD5/SHA-256',
  },
  {
    id: 'fc46',
    module: 'm8',
    q: 'Kaminsky DNS 缓存投毒为何能突破 TTL 缓存并高效命中？概率公式？',
    a: '• 两大突破：① 高频请求**不存在的随机子域名**绕过缓存 TTL 强制递归外查；② 伪造响应在 Authority/Glue 段偷渡主域恶意 `NS` 记录，一次命中即控整域。\n• 生日近似概率：$$P \\approx 1 - e^{-k^2/(2N)}$$，纯 16 位 TXID（$$N=65{,}536$$）约 **302 次**即达 50% 命中。',
    tip: '防御组合：16 位随机源端口（扩至 $$2^{32}$$）+ TXID 随机 + DNSSEC 签名',
  },
  {
    id: 'fc47',
    module: 'm8',
    q: '什么是 SSL Strip 剥离攻击？HSTS 响应头如何从源头防御？',
    a: '• SSL Strip：MITM 截获首跳明文 HTTP，对外保持 HTTPS 连真站，对内将响应中所有 `https://` 重写为明文 `http://` 窃密。\n• 防御：下发 `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`（**HSTS**），强制浏览器在缓存期内直接发起 HTTPS 拒绝降级。',
    tip: 'TCP 会话劫持须同步掌握四元组与当前 SEQ/ACK 并防 ACK 风暴',
  },
  {
    id: 'fc48',
    module: 'm9',
    q: 'KRACK 攻击原理是什么？蓝牙（802.15.1）四大威胁怎么区分？',
    a: '• KRACK（2017）：免密码拦截四次握手 Msg 4 ACK，迫使 AP 重发 Msg 3，诱导漏洞客户端**重装 TK 并将 AES-CCMP Nonce 归零**，导致密钥流重用解密/篡改；靠终端固件补丁或升级 WPA3 修复。\n• 蓝牙四威胁：**Bluejacking**（骚扰消息）、**Bluesnarfing**（窃通讯录/短信）、**Bluebugging**（接管 AT 指令远控）、**BlueBorne**（免配对远程接管）。',
    tip: 'Evil Twin：伪造同名强信号热点配合 Deauth 踢下线受害者钓鱼窃密',
  },
];
