import type { DetailedLecture, KnowledgePoint } from '@/types/subject';

/** 第 1–4 章（m1–m4）核心考点列表（kp01–kp23，保留稳定 ID 并全面补齐课件细节） */
export const KNOWLEDGE_POINTS_PART1: KnowledgePoint[] = [
  // ==================== 第1章：概述与社工攻击 (m1) ====================
  {
    id: 'kp01',
    module: 'm1',
    level: '理解',
    title: '网络安全的本质、攻防框架与信息安全五大属性',
    summary:
      '网络安全是在有敌手模型下保护网络化信息系统，核心是寻找“单向函数”实现攻难守易，归根结底是人与人之间的技术博弈；基本安全目标包含 CIA 三大基本属性与两项扩展属性。',
    details: [
      '网络安全本质：有敌手参与的动态对抗；单向函数使防御方低成本校验而攻击方高成本攻破（攻难守易），最终是人与人的思维与技术博弈。',
      '信息安全五大属性：CIA（机密性 Confidentiality、完整性 Integrity、可用性 Availability）+ 真实性（Authentication）+ 不可抵赖性/可审查性（Non-Repudiation / Accountability）。',
      '课程攻防技术三维框架（第一章 p91）：技术基础涵盖软件安全漏洞（系统攻防）、网络协议安全缺陷（网络协议攻防）、人的心理弱点与物理设计缺陷（物理与社会工程学），向上支撑 Web 攻防、无线与移动终端攻防、互联网欺诈等热点领域。',
    ],
    examTip:
      '辨析高频：网络嗅探破坏机密性；DoS/DDoS 破坏可用性；篡改与假消息主要破坏完整性与真实性；数字签名同时兼顾完整性、真实性与不可抵赖性。',
  },
  {
    id: 'kp02',
    module: 'm1',
    level: '熟记',
    title: '黑客文化分类、ESR 态度、核心技能语言与重大安全事件',
    summary:
      '区分黑客（Hacker）与骇客（Cracker），掌握白帽/黑帽/灰帽三类角色、四类编程语言、黑客史里程碑与四大典型安全事件（Morris/极光/WannaCry/西工大）。',
    details: [
      '黑客（Hacker）与骇客（Cracker）：原意“用斧头做家具的能工巧匠”，1961 年 MIT TMRC 实验室获赠 DEC PDP-1 开启黑客文化；Jargon File 强调“编程”与“兴趣”；ESR《如何成为一名黑客》强调五大态度（世界充满迷人问题、一个问题不该解决两次、重复即罪恶、尊重合法合规自由、态度与能力缺一不可）。',
      '三帽与四类语言：白帽（授权防守）、黑帽（恶意破坏）、灰帽（合规边界）；必备四类语言为面向过程（C）、面向对象（C++/Java）、脚本语言（Python）、汇编语言（x86/ARM）。',
      '四大标志事件与攻击链：① 1988 **Morris 蠕虫**（催生 CERT/FIRST）；② 2010 **“极光”APT**（欺骗邮件→IE 0day 网页木马→加密 C&C→Man-in-the-Mailbox→窃取知识产权）；③ 2017 **WannaCry/永恒之蓝（MS17-010）**（2013.6 武器研发/被窃→2017.3.14 微软发补丁→4.14 泄露→4.16 预警→5.12 全球爆发）；④ 2022 **西工大遭 NSA/TAO 攻击**（“剃须刀”自动打日韩跳板，“孤岛”手动打边界，“酸狐狸”配“二次约会”打内网浏览器）。',
      '补充：“黛蛇”蠕虫五步机理——攻击 MSDTC/WINS/uPnP/MSSQL 注入 Shellcode → 连 C&C 取 FTP 地址 → 下载黛蛇 → 激活 → 继续扩散；国内成电 1964–1966 试制 441-B 晶体管计算机凝聚“441-B 精神”。',
    ],
    examTip:
      '简答与选择常考：1988 Morris 蠕虫催生 CERT/FIRST；MS17-010 对应 WannaCry；西工大 TAO 三大武器“剃须刀/孤岛/酸狐狸”各自用途！',
  },
  {
    id: 'kp03',
    module: 'm1',
    level: '理解',
    title: '物理安全威胁类型与实体设施破坏防护',
    summary:
      '物理攻击直接作用于计算与网络基础设施硬件载体，绕过逻辑防火墙与加密机制造成直接中断或信息泄露，是安全防线最易被忽视的底层环节。',
    details: [
      '定义与经典场景：绕开物理安全防护进入设施场所或设备资源内获取/破坏受保护信息（如《碟中谍》/《越狱》桥段、便贴纸窥视口令、1978 年最大计算机诈骗案）。',
      '核心攻击目标：计算机主机、路由器与交换机、网络配线室、网络主干光缆/电缆段、UPS 电源与机房冷却空调设备。',
      '典型物理破坏手段：强行断电或破坏散热导致宕机、将网络电缆接地、向传输介质引入电磁干扰信号、拔除以太网总线端接器造成信号反射中断。',
      '防护要点：门禁与视频监控、关键配线间与机柜上锁、双路冗余电源与精密空调、电磁屏蔽、涉密介质严格管控与线路物理巡检。',
    ],
    examTip:
      '物理实体破坏同时也是第三章 DoS 四大基本模式之一，注意“电缆接地、引入干扰信号、移除端接器”属于“信号接地”形式。',
  },
  {
    id: 'kp04',
    module: 'm1',
    level: '应用',
    title: '社会工程学手段、钓鱼邮件三类欺骗方式与综合防范',
    summary:
      '社会工程学以“人”为薄弱环节，利用信任、好奇、贪婪或紧迫心理诱使受害者主动交出凭据或执行恶意代码；钓鱼邮件是最典型的落地形态。',
    details: [
      '钓鱼邮件三类欺骗方式：① 骗取收件人直接回复账号与口令；② 引导点击链接访问高度伪装网站窃取身份验证信息；③ 诱骗下载并运行附带恶意代码的文档/附件获取主机访问权限。',
      '课件九大社会工程学技巧：不引人关注的职业伪装、攻击新员工、伪装权威身份、正面强攻、构造陷阱施以援手、制造陷阱骗取同情与帮助、奉承改善对方自我感觉、施以小恩小惠、垃圾搜寻（翻找碎纸/废料），并常结合多种技术手段（如 Kevin Mitnick 与 Frank Abagnale）。',
      '典型演习与事件：2022.9.7 中科大“中秋送月饼”钓鱼演习（面向 3 万学生+6000 教工，1 小时内访问达 8000 人次，甚至有学生反手对钓鱼站发动 DoS）、2022.6 西北工业大学定向鱼叉钓鱼邮件事件。',
      '综合防范六条准则：不在不可靠网站暴露个人信息、不轻信陌生人、不把终端随意交人（维修前清隐私）、建立规范门禁/分级访问/垃圾处理规程、开展全员安全意识培训与定期演练、启用多因素认证（MFA）与硬件 U 盾。',
    ],
    examTip:
      '主观题分析社工攻击时，务必同时覆盖“技术防护（邮件网关/SPF/DKIM/MFA/补丁）”与“管理意识（核验真实域名/定期演练/碎纸垃圾管控）”两个维度。',
  },

  // ==================== 第2章：网络信息搜集与嗅探 (m2) ====================
  {
    id: 'kp05',
    module: 'm2',
    level: '理解',
    title: '信息搜集三阶段与网络踩点（Footprinting）的目的与对象',
    summary:
      '网络信息搜集遵循“踩点（Footprinting）→ 扫描（Scanning）→ 查点（Enumeration）”由外向内、由被动到主动递进的三阶段流程。',
    details: [
      '三阶段递进关系：踩点（非入侵式公开情报收集，绘制目标轮廓）→ 扫描（主动探测存活主机、开放端口、OS 与服务版本）→ 查点（深入连接具体服务，枚举账号、共享与配置细节）。',
      '踩点的目的：有计划、有步骤地了解目标网络环境和信息安全状况，形成完整的“目标剖析图”，为后续漏洞利用寻找薄弱环节。',
      '踩点对象分为两层：组织层面（域名、IP 地址块、公网服务、网络拓扑、电话号段、邮箱列表、安全体系架构）与个人层面（身份信息、联系方式、职业经历及社交网络暴露隐私）。',
    ],
    examTip:
      '区分踩点与查点：踩点偏向公开渠道（Whois/DNS/搜索），隐蔽不触碰主机内部；查点更具针对性与入侵性，直接提取用户名与共享目录。',
  },
  {
    id: 'kp06',
    module: 'm2',
    level: '应用',
    title: 'DNS 递归/迭代解析、3R 注册体系与 Whois 基础设施查询',
    summary:
      '域名系统（DNS）与互联网注册管理数据库（Whois）是踩点阶段获取目标域名归属、IP 网段、权威服务器与运维联系人的核心公开数据源。',
    details: [
      'DNS 解析模式：主机到本地 DNS 服务器通常采用“递归查询”（一次请求返回最终结果）；本地 DNS 向根域/顶级域/权威服务器通常采用“迭代查询”（逐级返回下一跳指引）。',
      '域名 3R 注册体系：注册人（Registrant，域名实际拥有者）→ 注册商（Registrar，受理注册服务的商业机构）→ 注册局（Registry，管理顶级域根数据库，如 VeriSign、CNNIC）。',
      'Whois 与 DNS 查询工具：通过 ARIN（北美）、APNIC（亚太）、RIPE（欧洲）、CNNIC（中国 `.cn`）数据库执行 `whois` 获取注册人与 IP 块分配；通过 `nslookup`、`dig` 查询 A/AAAA/MX/NS/TXT 记录及检测 DNS 区域传送（AXFR）配置泄露。',
    ],
    examTip:
      '易混淆：3R 顺序是 Registrant（注册人）→ Registrar（注册商）→ Registry（注册局）；APNIC 负责亚太地区 IP 分配，CNNIC 负责中国 .cn 域名。',
  },
  {
    id: 'kp07',
    module: 'm2',
    level: '应用',
    title: '网络拓扑发现（Traceroute/TTL）、IP 定位与 Google Hacking',
    summary:
      '通过构造递增 TTL 报文描绘逻辑路由拓扑，结合 IP 地理库实现物理位置映射，并利用搜索引擎高级语法（Google Hacking）挖掘目标暴露的敏感文件与后台入口。',
    details: [
      'Traceroute 原理：发送 TTL 从 1 依次递增的探测包（Linux 默认 UDP 高端口，Windows `tracert` 默认 ICMP Echo），每跳路由器将 TTL 减 1 归零后丢弃报文并返回 `ICMP Time Exceeded`，从而逐跳暴露路径。',
      '穿透与防御：防火墙过滤默认端口时，Linux 可用 `traceroute -S -p53 <IP>` 借 DNS 端口穿透；防御可限制 ICMP/UDP 响应、部署 Snort 告警或使用 RotoRouter 混淆路径。',
      'IP2Location 与 Google Hacking：借助 WHOIS、GeoIP、纯真 IP 库及 Google Map/Earth 定位物理位置；使用 GHDB 与语法 `site:`、`filetype:`、`inurl:`、`allinurl:`、`intitle:`、`cache:` 检索敏感泄露；管理联系人可用“HoneyMan”虚构名防范社工。',
    ],
    examTip:
      '牢记 Traceroute 依赖的是 IP 头部 TTL 逐跳减 1 触发的 ICMP Time Exceeded 超时差错报文，且 Windows `tracert` 与 Linux `traceroute` 默认探测协议不同。',
  },
  {
    id: 'kp08',
    module: 'm2',
    level: '辨析',
    title: '主机扫描（Ping 扫射）原理与四种常见探测方式',
    summary:
      '主机扫描（Ping 扫描 / Ping 扫射）旨在批量识别目标网段内的活跃主机，面对防火墙拦截 ICMP 时可灵活切换 TCP/UDP 探测机制。',
    details: [
      'ICMP Ping：发送 ICMP Echo Request，活跃主机回复 Echo Reply；最直接但易被边界防火墙屏蔽。',
      'TCP ACK Ping：发送不经握手的 TCP ACK 包，存活主机依据协议栈规范直接回复 RST，可绕过仅拦截 SYN/ICMP 的无状态过滤规则。',
      'TCP SYN Ping：发送 SYN 包模拟握手，端口开放回 SYN/ACK（扫描器随后回 RST 断开），端口关闭回 RST，无论哪种响应均证实主机存活。',
      'UDP Ping：向目标冷门关闭端口发送 UDP 包，存活主机返回 `ICMP Port Unreachable`；常用工具包括 `nmap -sn`（旧版 `-sP`）、`fping`、`hping2`、`SuperScan`。',
    ],
    examTip:
      '重点辨析：TCP ACK Ping 和 SYN Ping 收到 RST 说明主机在线；UDP Ping 收到 ICMP Port Unreachable 才说明主机在线且该端口关闭。',
  },
  {
    id: 'kp09',
    module: 'm2',
    level: '辨析',
    title: '端口扫描原理、Nmap 分类对照与 FTP 弹射扫描',
    summary:
      '端口扫描向目标 TCP/UDP 端口发送特制探测报文，依据 RFC 协议栈响应差异判断端口开放/关闭/被过滤状态，是发现攻击入口的关键步骤。',
    details: [
      'TCP Connect（`-sT`）：调用系统 `connect()` 完成完整三次握手，无需 root 权限但极易在应用层留下连接日志。',
      'TCP SYN 半开扫描（`-sS`）：收到 SYN/ACK 即判定开放并主动发送 RST 中止连接，隐蔽性较好但需 root 构造原始包。',
      '隐蔽标志位扫描：FIN（`-sF`）、NULL（`-sN`，标志全 0）、XMAS（`-sX`，FIN/URG/PSH 置 1）遵循 RFC 793：开放端口静默丢弃无响应，关闭端口回 RST；但对不严格遵循该条款的 Windows/Cisco 系统均回 RST 而不适用！',
      'ACK 扫描（`-sA`）用于探测防火墙规则（未过滤回 RST，被过滤无响应或回 ICMP 差错）；UDP 扫描（`-sU`）关闭时回 `ICMP Port Unreachable` 且受限速影响较慢；FTP 弹射扫描（`-b`）利用代理 FTP 的 `PORT` 命令隐藏扫描源。',
    ],
    examTip:
      '必考陷阱：FIN/NULL/XMAS 扫描对 Windows 和 Cisco 设备不适用！防护需关闭多余端口并部署 Snort（portscan 插件）、`scanlogd`、`PortSentry`。',
  },
  {
    id: 'kp10',
    module: 'm2',
    level: '辨析',
    title: '操作系统与应用服务指纹识别（主动/被动）及漏洞扫描',
    summary:
      '指纹识别通过协议栈实现细微差异或服务欢迎旗标精确推断目标 OS 与软件版本，随后结合 CVE 漏洞库实施自动化漏洞扫描。',
    details: [
      'OS 主动指纹识别（`nmap -O`、`queso`、`Xprobe`）：发送畸形或特定组合探测包，比对 TCP/IP 协议栈差异（FIN 响应、BOGUS 标志、ISN 初始序列号采样、DF 不分片位、初始窗口大小、ICMP 抑制速率等）。',
      'OS 被动指纹识别（`p0f`、`siphon`）：静默监听目标正常外发流量，提取 TTL、Window Size、DF、TOS、SYN 包长及 TCP 选项顺序进行匹配，完全不发探测包、隐蔽性最高。',
      '应用服务指纹识别：主动方式以旗标抓取（Banner Grabbing）与协议探测为主（`nmap -sV`、`telnet`、`nc`）；被动方式用 `PADS` 匹配服务通信特征。',
      '漏洞扫描：依托 CVE、NVD、MS 微软公告编号、SecurityFocus BID 等漏洞库，使用 Nessus（C/S 架构 + NASL 插件语言）、OpenVAS、Xscan、绿盟极光、启明星辰天镜自动化排查并先于攻击者打补丁。',
    ],
    examTip:
      '熟记工具与方式对应：`nmap -O` 主动 OS、`p0f` 被动 OS、`nmap -sV` 主动服务、`PADS` 被动服务、Nessus 采用 NASL 插件脚本。',
  },
  {
    id: 'kp11',
    module: 'm2',
    level: '应用',
    title: '网络查点（Enumeration）实战命令、Windows 加固与嗅探概述',
    summary:
      '网络查点直接深入目标服务获取账号、共享清单与域控信息；Windows 默认 SMB/NetBIOS 共享是高危查点目标，必须落实注册表加固，同时结合交换网安全防范明文嗅探。',
    details: [
      '常见查点手段：旗标抓取（`telnet`/`nc`）、FTP（TCP 21 匿名登录）、SMTP（`VRFY`/`EXPN` 枚举邮箱）、Windows 查点（`net view /domain`、`nltest /dclist`、`nbtstat -A`、`nbtscan`）。',
      'Windows 查点防护：关闭不必要的 SMB/NetBIOS 服务；关闭默认共享（`AutoShareServer`/`AutoShareWks = 0`）；禁止 SMB 匿名空会话（`restrictanonymous = 2`）。',
      '网络嗅探概述：共享式 Hub 天然广播可见，交换式 Switch 需借 SPAN 镜像、MAC 洪泛、MAC/ARP 欺骗嗅探；底层机制、混杂模式检测与 Wireshark/tcpdump 过滤器详解见 `kp52`。',
    ],
    examTip:
      '牢记 Windows 禁空会话注册表值 `restrictanonymous = 2`，以及 SMTP 枚举账号两条指令 `VRFY` / `EXPN`！',
  },

  // ==================== 第3章：拒绝服务与DDoS攻击 (m3) ====================
  {
    id: 'kp12',
    module: 'm3',
    level: '理解',
    title: 'DoS 拒绝服务概念、基本原理、四种模式与四种形式',
    summary:
      '拒绝服务（DoS）通过利用协议、系统或应用漏洞耗尽目标关键资源，使系统无法向合法用户提供正常服务，直接破坏信息安全三要素中的可用性。',
    details: [
      '核心原理：攻击者发送大量伪造源地址请求，服务器回复后因永远收不到回传确认而持续占用缓冲区与连接槽，直至超时重传期满，反复投递最终耗尽资源。',
      '四种基本模式：① 资源耗尽型（消耗带宽、磁盘空间、CPU/内存，如 UNIX `fork()` 炸弹）；② 配置修改型（篡改路由表、Windows 注册表或 `/etc` 系统配置）；③ 基于系统缺陷型（如故意反复输错口令触发账户锁定策略阻断合法用户）；④ 物理实体破坏型（破坏服务器、路由器、电源与冷却系统）。',
      '四种基本形式：① 服务过载（海量请求压垮守护进程）；② 消息流（如“广播风暴”拖垮处理能力）；③ 信号接地（物理手段将电缆接地、引入干扰或移除端接器）；④ “粘住”攻击（利用 TCP 半连接长期占坑耗尽资源）。',
    ],
    examTip:
      '注意区分“四种基本模式”（资源耗尽、配置修改、基于系统缺陷、物理实体破坏）和“四种基本形式”（服务过载、消息流、信号接地、粘住攻击），切勿混答。',
  },
  {
    id: 'kp13',
    module: 'm3',
    level: '分析',
    title: 'TCP SYN Flood 攻击原理、超时重传耗尽机制与 SYN Cookie 防御',
    summary:
      'SYN Flood 利用 TCP 三次握手协议栈在收到首个 SYN 即分配半连接资源的设计弱点，伪造源 IP 发送海量 SYN 迅速填满半连接队列。',
    details: [
      '攻击机理：攻击者伪造不存在或不可达的源 IP 发送大量 TCP SYN；服务器为每条请求分配半连接资源并回发 SYN/ACK，进入等待 ACK 状态；因伪造源永不回复 ACK，服务器按指数退避持续重发并死占队列。',
      '典型超时计算（课件原例）：早期 Windows NT 3.5/4.0 默认重发 5 次 SYN-ACK，等待间隔依次为 3、6、12、24、48、96 秒，单条半连接占坑长达 $$3+6+12+24+48+96=189\\text{ 秒}$$！',
      '四大特点：针对 TCP/IP 薄弱环节、极少攻击流量即可产生显著瘫痪效果、伪造源地址难以定位溯源、服务端无法从单个 SYN 包区分请求是否合法。',
      '核心防御：SYN Cookie 实现“无状态三次握手、延迟分配资源”——收到 SYN 时不分配缓冲区，而是基于连接四元组、MSS、时间戳与密钥计算 Cookie 作为 SYN/ACK 的初始序列号；仅当客户端返回有效 $$\\text{ACK} = \\text{Cookie} + 1$$ 并核验通过后，才真正建立连接并分配内存资源；辅以防火墙限流与 `sysctl`/`iptables` 配置。',
    ],
    formula: '$$T_{\\text{wait}} = 3 + 6 + 12 + 24 + 48 + 96 = 189\\text{ s} \\quad ; \\quad \\text{ACK}_{\\text{verify}} = \\text{Cookie} + 1$$',
    examTip:
      'SYN Cookie 的核心思想是“延迟分配资源 + 无状态校验”，不是直接拦截 SYN 包！注意 WinNT 189 秒退避计算题。',
  },
  {
    id: 'kp14',
    module: 'm3',
    level: '辨析',
    title: '协议畸形类 DoS：死 Ping、泪滴（Teardrop）与 Land 攻击',
    summary:
      '早期操作系统 TCP/IP 协议栈在校验包长、分片偏移与源目的地址时缺乏边界检查，导致单个或少量特制畸形报文即可令目标内核崩溃。',
    details: [
      '死 Ping（Ping of Death）：IP/ICMP 协议规定数据包总长度上限为 64 KB（65535 字节）；攻击者分片构造重组后声称超过 64 KB 的超大 ICMP 包，致使早期协议栈缓冲区分配错误并崩溃宕机。防御：升级协议栈（Win98/NT SP3 及现代 Linux/macOS 已修复）+ 防火墙阻断异常/ICMP 包。',
      '泪滴攻击（Teardrop）：利用早期系统信任 IP 分片首部偏移字段的缺陷，伪造偏移重叠的 IP 分片（如第一片 0–36 字节、第二片 24–27 字节），重组计算负长度导致系统蓝屏死机。防御：打系统补丁 + 防火墙先重组分片再转发。',
      'Land 攻击：构造特殊 TCP SYN 包，将其源 IP 与目的 IP（及端口）均设为受害服务器自身地址；目标向自己发 SYN-ACK 并回发 ACK 创建自环空连接，导致早期 UNIX 崩溃或 Windows NT 极度卡顿（持续约 5 分钟）。防御：防火墙丢弃源地址等于目的地址的异常包 + 系统补丁。',
    ],
    examTip:
      '三大畸形包一眼区分：超 64KB = 死 Ping；IP 分片偏移重叠 = Teardrop 泪滴；源 IP = 目的 IP 的 SYN = Land 攻击。',
  },
  {
    id: 'kp15',
    module: 'm3',
    level: '计算',
    title: '反射放大类 DoS（Smurf/Fraggle/DNS/NTP/Memcached）与炸弹攻击',
    summary:
      '反射放大类 DoS 结合 IP 源地址欺骗与广播/无连接 UDP 协议放大效应，将极小的请求放大数十至数万倍淹没受害者；炸弹攻击则直接向应用层灌入垃圾信息。',
    details: [
      'Smurf 攻击：伪造受害者 IP 作为源地址，向支持定向广播的路由器广播地址发送 ICMP Echo 请求；局域网内全部主机同时向受害者回发 ICMP Echo 应答，形成显著流量放大。防御：Cisco `no ip directed-broadcast`、边界过滤 ICMP。',
      'Fraggle 攻击：原理与 Smurf 高度相似，改用 **UDP Echo**（端口 7/19）替代 ICMP，同样借广播反射放大流量。防御：防火墙过滤 UDP Echo 应答并关闭定向广播。',
      '现代 UDP 反射放大倍数计算：定义带宽放大倍数 $$B = \\frac{\\text{响应包总字节数}}{\\text{请求包字节数}}$$。典型协议：DNS `ANY`（约 28–54×）、NTP `monlist`（约 556×）、SSDP（约 30×）、CLDAP（约 56–70×）、Memcached `stats`（极端可达 10,000–51,000×）。',
      '炸弹攻击（邮件炸弹、聊天室炸弹）：短时间向目标邮箱或服务集中投递海量垃圾/重复消息致负载过高或磁盘写满。防御：限流并自动删除同源过量重复消息。',
    ],
    formula: '$$B = \\frac{\\text{Size}_{\\text{response}}}{\\text{Size}_{\\text{request}}}$$',
    examTip:
      '高频辨析：Smurf 用 ICMP Echo，Fraggle 用 UDP Echo，二者都必须配合“伪造受害者源 IP + 定向广播地址”；现代反射放大必须叠加 BCP 38 出站源地址验证（Egress Filtering）。',
  },
  {
    id: 'kp16',
    module: 'm3',
    level: '分析',
    title: '分布式拒绝服务（DDoS）三层体系结构、僵尸网络与防御趋势',
    summary:
      'DDoS 通过操控海量分布式傀儡机协作向大型目标倾泻流量，具有极强带宽压制能力，现代 DDoS 普遍依托僵尸网络（Botnet）与反射放大协议演进。',
    details: [
      'DDoS 目的与特点：分布协作、规模迅猛、主要瞄准商业网站、搜索引擎与政府等大型站点，常见动机包括黑产敲诈勒索（2021《弈剑行》）与地缘对抗（2019 腾讯截获 194 Gbps CDN TCP 反射 SYN/ACK、2025–2026 DeepSeek 遭 NTP/SSDP/CLDAP 反射攻击）。',
      'DDoS 三层体系结构：① 攻击者（Attacker，总控台）；② 主控端（Master，中转下发指令，**不直接向受害者发送攻击包**）；③ 代理端（Agent / 傀儡机，实际发射洪水流量）。',
      '僵尸网络（Botnet）：由 Bot 恶意程序、Zombie（肉鸡）与 C&C Server（早期基于 IRC）组成；具备 DDoS、信息窃取、上传/下载、代理/SMTP、升级与卸载 Bot 等八大功能；发现手段含 IDS 特征提取、行为监测与蜜罐捕获。',
      'TFN/TFN2K UDP Flood IDS 检测特征：每包载荷含 4 个空字符、来自**相同源 IP + 相同源端口却随机扫射目标不同目的端口**的 UDP 报文序列，以及同源同目的大量 `ICMP Port Unreachable` 报文。趋势：重放追踪升级、攻击智能化、手段多样化。',
    ],
    examTip:
      '常考细节：DDoS 三层结构中，主控端（Master）只下发控制指令、不直接发攻击流量，实际攻击包由代理端（Agent）发出！',
  },

  // ==================== 第4章：缓冲区溢出与安全编程 (m4) ====================
  {
    id: 'kp17',
    module: 'm4',
    level: '理解',
    title: '缓冲区溢出概念、三大危害与进程虚拟内存分布（堆/栈/PEB/TEB）',
    summary:
      '缓冲区是保存用户输入或临时数据的内存区域（栈、堆、数据段）；当写入超出容量时覆盖相邻内存，轻则崩溃、重则劫持执行流夺取系统控制权。',
    details: [
      '定义与三大危害：向缓冲区写入超长数据覆盖相邻内存，如果覆盖数据被当作代码或跳转目标即可执行任意代码；三大危害为① 应用程序异常、② 系统不稳定甚至崩溃、③ 程序跳转到恶意代码导致控制权被窃（如 MS17-010 永恒之蓝）。',
      '32 位进程虚拟内存布局（低 → 高）：代码段（Text）→ 已初始化数据段 → 未初始化数据段（BSS）→ 堆（Heap，向高地址增长）→ 共享库/系统 DLL → 栈（Stack，向低地址增长）→ PEB/TEB（位于 `0x7FFFFFFF` 以下用户空间）→ 内核空间（`0x80000000` 以上）。',
      'PEB 与 TEB：PEB（进程环境块，每进程一个，Win 2000 固定在 `0x7FFDF000`）；TEB（线程环境块，每线程一个，从 `0x7FFDE000` 起每 4KB 向下扩展）。',
      '堆与栈区别及经典考题：栈线程相关、由编译器自动维护，速度更快；堆进程相关、手动 `malloc/free` 或 `new/delete` 维护。对于 `void f() { int *p = new int[5]; }`，指针变量 `p` 在**栈空间**，动态数组在**堆空间**，**同时使用了栈和堆**，释放必须用 `delete[] p`！',
    ],
    examTip:
      '课件原题必背：`int *p = new int[5];` 同时使用了栈空间（指针 p）和堆空间（数组），释放用 `delete[] p`；堆向高地址长，栈向低地址长！',
  },
  {
    id: 'kp18',
    module: 'm4',
    level: '应用',
    title: 'x86 寄存器（ESP/EBP/EIP）、小端字节序与执行流控制（ret）',
    summary:
      '理解 32 位 x86 关键寄存器作用、小端序存储规律以及 `ret` 指令等价于 `POP EIP` 的本质，是分析栈溢出劫持执行流的钥匙。',
    details: [
      '32 位核心寄存器（4 字节）：`ESP`（栈顶指针，执行 `pop` 后 `ESP = 原 ESP + 4`）、`EBP`（当前函数栈帧基址指针）、`EIP`（指令指针寄存器，始终指向下一条待执行指令地址），以及通用寄存器 `EAX/EBX/ECX/EDX/ESI/EDI`。',
      '小端字节序（Little-Endian）：低位字节存放在内存低地址、高位字节存放在高地址（俗称“倒读”），如 32 位整数 `0x12345678` 在内存中由低到高依次存放 `78 56 34 12`。',
      '执行流控制指令对比：`jmp`（跳转）、`call`（压入返回地址并跳转）、`ret`（函数返回，等价于 `POP EIP`，从当前栈顶弹出 4 字节装入 `EIP`）。',
      '为何栈溢出首选 `ret`：正常程序中不存在硬编码的攻击代码地址（无法直接改写只读代码段指令为 `jmp`），而返回地址存放在可写的栈内存中，借函数末尾 `ret` 自动将其弹入 `EIP` 是最核心的控制流劫持途径。',
    ],
    examTip:
      '记住两句铁律：① `ret` 等价于 `POP EIP`；② x86 32 位下每次 `pop` 使 `ESP` 增加 4 字节，小端序为“低位在低地址、高位在高地址”。',
  },
  {
    id: 'kp19',
    module: 'm4',
    level: '计算',
    title: '函数调用栈帧布局、x86 反汇编剖析与精确偏移计算',
    summary:
      '由于局部变量位于栈帧低地址而保存的 EBP 与返回地址位于高地址，缺乏边界检查的拷贝函数向高地址线性写入时，会按顺序冲毁 EBP 与返回地址。',
    details: [
      '函数调用与返回过程：调用方从右至左压实参 → `call` 压入返回地址并跳转 → 被调函数入口 `PUSH EBP; MOV EBP, ESP` 并 `SUB ESP, N` 开辟局部变量空间 → 返回前 `MOV ESP, EBP; POP EBP`（等价 `leave`）与 `RET` 弹出返回地址至 `EIP`。',
      '栈帧内存排布（由低地址向高地址）：`buf[0] ... buf[n-1]`（局部数组）→ 保存的旧 `EBP`（4 字节）→ **返回地址**（4 字节）→ 函数实参（如 `src`）。',
      '覆盖方向与偏移公式：栈向低地址增长，但数组元素与 `strcpy` 拷贝方向均是**由低地址向高地址**！在 32 位无填充/无 Canary 环境下，`buf + N` 为保存的旧 EBP，**`buf + N + 4` 恰好为返回地址**。',
      '课件特例计算：当 `char buf[4]` 时，`buf+0` 为数组本身，`buf+4` 为保存的 `EBP`，**`buf+8`** 即为返回地址精确偏移！',
    ],
    formula: '$$\\text{Offset}_{\\text{RET}} = \\text{sizeof}(\\text{buf}) + 4\\text{ (Saved EBP, 32-bit x86)}$$',
    examTip:
      '计算题高频：一定先确认缓冲区字节大小 N（如 4、16 或对齐长度），再加上 4 字节旧 EBP，即为覆盖返回地址的起始偏移！',
  },
  {
    id: 'kp20',
    module: 'm4',
    level: '分析',
    title: '栈溢出实战代码剖析、VS 调试配置与 Shellcode 不通用原因',
    summary:
      '通过课件经典 `func1/exploit` 实例理解如何构造负载精准覆盖返回地址，并掌握实战中恶意载荷 Shellcode 的核心功能与平台局限性。',
    details: [
      '经典栈溢出代码逻辑：`func1(char *src)` 中 `char buf[4]; strcpy(buf, src);` 无边界检查；`main` 构造 `char gbuf[13] = "111111111111";` 并通过 `*((void **)(gbuf + 8)) = exploit;` 将 `exploit` 函数地址写入偏移 8–11 字节，调用 `func1(gbuf)` 返回时即跳转执行 `exploit()`。',
      '实验环境开关：在 Visual Studio 中复现教学栈溢出示例时，必须关闭 **SDL 检查** 与 **SecurityCookie（/GS 栈金丝雀）** 检查，否则编译器拦截溢出并终止进程。',
      'Shellcode 定义与功能：溢出后在内存中实际执行的原生机器码；基本功能含添加管理员/root 用户、开启远程 Shell、下载执行木马/Rootkit；高级功能含抗 NIDS 检测与穿透防火墙。',
      'Shellcode 为何不通用（四大原因）：① 硬件指令集平台不同（x86/ARM/PowerPC/Alpha）；② 操作系统不同（Windows/Linux/Unix 系统调用机制差异）；③ 内核与补丁版本不同（系统 DLL 函数基址变化）；④ 不同漏洞对输入字符限制不同（如 `strcpy` 遇到 `0x00` 空字节会提前截断）。',
    ],
    examTip:
      '简答题高频：问“Shellcode 为什么不能跨机器通用？”务必答全四点：硬件平台、操作系统、内核/补丁版本、漏洞字符串限制（如禁含空字节 `\\0`）。',
  },
  {
    id: 'kp21',
    module: 'm4',
    level: '计算',
    title: '堆溢出、UAF 悬空指针、整型溢出三分类与常见危险 C 函数',
    summary:
      '除栈溢出外，堆管理结构破坏、Use-After-Free（释放后重用）与整数定长存储回绕同样极具威胁；整型溢出往往诱发极小 `malloc` 分配进而引发严重的堆/栈溢出。',
    details: [
      '堆溢出与 UAF（Use-After-Free）：堆上超长拷贝覆盖相邻堆块的**堆管理结构**（空闲链表指针），在后续 `free()` 或合并时触发任意写；**UAF** 指内存块被 `free()` 后指针未置 `NULL`，若攻击者随后申请同尺寸对象覆盖原内存（堆占位），原悬空指针再次解引用或调用虚函数表时即被劫持执行。',
      '整型溢出三大分类：① **宽度溢出**（大范围整数赋给窄类型被截断，如 `int a = 0x0079786c` 赋给 `short c` 得 `0x786c`、赋给 `char d` 得 `0x6c`，小端内存 `6c 78 79 00` 按字符串读出 `"lxy"`）；② **运算溢出**（算术结果超最大值回绕取模，如 `short size = 0x8000` 时 `malloc(size * 2)` 变为 `malloc(0)`，`int a = 0x7FFFFFFF; a + 1` 变为 `-2147483648`）；③ **符号溢出**（有符号负数绕过长度检查后传给无符号 $$\\texttt{size\\_t}$$ 参数变极大正数）。',
      '常见 C 语言危险函数与安全替代：`gets`→`fgets`、`strcpy`/`wcscpy`→`strncpy`/`strlcpy`、`strcat`/`wcscat`→`strncat`、`sprintf`/`printf`→`snprintf`/固定格式串、`scanf("%s")`→限定宽度 `%15s`、`memcpy`→先严格校验无符号边界。',
    ],
    formula: '$$\\text{16-bit: } \\texttt{0x8000} \\times 2 = \\texttt{0x10000} \\equiv \\texttt{0x0000} \\pmod{2^{16}}$$',
    examTip:
      '课件原例常考：`int a = 0x0079786c;` 小端存储为 `6c 78 79 00`（ASCII 对应 `l`、`x`、`y`、`\\0`）；`short size = 0x8000` 乘 2 溢出归零！',
  },
  {
    id: 'kp22',
    module: 'm4',
    level: '分析',
    title: '格式化字符串漏洞（%n 写入与栈窥探）及其他溢出共性',
    summary:
      '当用户输入被直接作为 `printf` 等格式化函数的 format 参数时，攻击者可借占位符越界读取栈内存，或利用 `%n` 向任意目标地址写入字节数实现控制流劫持。',
    details: [
      '格式化函数族与占位符：`printf`、`fprintf`、`sprintf`、`snprintf`、`vprintf` 等；常用占位符含 `%s`（字符串）、`%p`（指针）、`%x`（十六进制）以及极度危险的 **`%n`**（将此前已打印的字符总数写入对应指针参数指向的内存地址；新版 MSVC 需 `_set_printf_count_output(1)` 才允许 `%n`）。',
      '两类典型利用：① **越界读栈**——如 `printf("%s, %p, %p\\n", str);` 占位符多于实参，`printf` 继续向高地址读取栈数据造成信息泄露（可绕过 Canary/ASLR）；② **任意内存写**——如 `printf("%.20x%n", buffer, &bytesFormatted);` 将已输出的 20 写入 `bytesFormatted`。',
      '其他溢出类型：Data Section（数据段）溢出、PEB/TEB 结构溢出、文件流溢出（伪造堆上 `FILE` 结构体并覆写其虚函数/函数指针）。',
      '全部缓冲区溢出的三大共性：① 大对象向小对象复制数据且缺乏边界检查；② 溢出覆盖关键控制数据（返回地址、堆管理结构、异常处理链或函数指针）；③ 借助程序后续正常执行流程劫持控制权。',
    ],
    examTip:
      '牢记 `%n` 是格式化字符串中唯一执行“内存写入”的占位符！正确写法应始终使用固定格式串 `printf("%s", userInput)` 而非 `printf(userInput)`。',
  },
  {
    id: 'kp23',
    module: 'm4',
    level: '分析',
    title: '六层缓冲区溢出防护技术（Canary/NX/PaX）与 STRIDE 安全编程',
    summary:
      '抵御缓冲区溢出需要从开发者、语言、编译器、运行时、操作系统到硬件构建六层纵深防线，并在设计阶段引入 STRIDE 威胁建模。',
    details: [
      '六层溢出防护体系：① **人（代码作者）**——安全编程规范、代码审查与源码级静态纠错工具；② **编译器**——数组边界检查与 **Stack Canary（栈金丝雀）**（函数入口在 `buf` 与返回地址之间放入随机 Canary 值，`ret` 前重算校验，若被覆盖篡改则直接抛异常终止）；③ **编程语言**——从非类型安全的 C/C++ 迁移至具备自动边界检查的 Java/C# 等类型安全语言。',
      '后三层防护：④ **Runtime（运行时）**——二进制地址重写、Hook 截获并校验危险函数调用；⑤ **操作系统**——强制堆栈与数据段不可执行的内核补丁（如 PaX、Exec Shield、Solar Designer 补丁、kNoX、OpenBSD 安全特性）及 ASLR；⑥ **硬件层**——CPU 页表新增不可执行控制位 **NX 位**（解决早期 x86 4GB 平坦模式“可读即可执行”缺陷，Windows XP SP2 与 Linux 2.6 开始支持）。',
      '安全编程原则与 STRIDE 威胁模型：核心原则含最小权限、纵深防御、假设外部输入不可信、安全默认值、做好失效计划。STRIDE 六大威胁：**S**poofing（欺骗标识）、**T**ampering（篡改数据）、**R**epudiation（拒绝履约/抵赖）、**I**nformation Disclosure（信息泄露）、**D**enial of Service（拒绝服务）、**E**levation of Privilege（特权提升）。',
    ],
    examTip:
      '重点记忆 Stack Canary 的安放位置（局部缓冲区与保存的 EBP/返回地址之间）和检验时机（`ret` 返回之前）；熟背 STRIDE 六个字母的中英文含义及缓解手段！',
  },
];

/** 第 1–4 章（kp01–kp23）知识点深度精讲（全面补全课件真实代码、命令与攻防演练） */
export const DETAILED_LECTURES_PART1: Record<string, DetailedLecture> = {
  kp01: {
    sections: [
      [
        '1. 网络安全的对抗本质：有敌手模型与“单向函数”',
        '与普通软件工程追求功能正确性不同，网络安全始终工作在**有主动敌手（Adversary）参与**的环境下。技术上的核心目标是构造一系列类似“单向函数”的非对称机制（如高强度哈希、非对称加密、严格权限边界），使合法方的验证与防御成本极低，而攻击者的逆向或突破成本极高，即实现**攻难守易**。同时，任何防御机制终究由人设计、配置与运维，攻击亦由人策划，因此网络安全归根结底是**人与人之间的技术与思维博弈**。',
      ],
      [
        '2. 信息安全五大属性辨析（CIA + 2）',
        '传统信息安全三大基石是 **CIA**：① **机密性（Confidentiality）**保证信息不被未授权主体窃取或窥视；② **完整性（Integrity）**保证信息在存储与传输中未被未授权篡改、插删或伪造；③ **可用性（Availability）**保证授权用户在需要时能够及时、可靠地访问服务与数据。在网络攻防语境下（见第八章协议栈攻防），还需补充两项扩展属性：④ **真实性（Authentication）**确认通信实体与数据来源的真实身份；⑤ **不可抵赖性 / 可审查性（Non-Repudiation / Accountability）**确保已实施的通信或操作事后可审计追责，行为方无法否认。',
      ],
      [
        '3. 课程知识全景三维框架',
        '课件第一章（p91）给出了整门课程的攻防金字塔结构：\n```text\n[热点领域]   Web 攻防        无线与移动终端攻防        互联网欺诈\n                ↑                   ↑                      ↑\n[主要内容]   系统攻防          网络协议攻防       物理攻击与社会工程学\n                ↑                   ↑                      ↑\n[技术基础] 软件安全漏洞        网络协议安全缺陷      人的心理弱点 / 物理缺陷\n```\n后续第 2–9 章均围绕这三大根源展开：第 2、3、8 章聚焦网络协议安全缺陷，第 4、5、6、9 章聚焦软件与系统安全漏洞，第 1、5、7 章贯穿人的心理弱点与认证博弈。',
      ],
    ],
    example:
      '【高频辨析场景】在网络协议栈中：网络嗅探（Sniffing）直接破坏**机密性**；TCP SYN Flood 与 Smurf 破坏**可用性**；ARP 欺骗与 IP 源欺骗主要破坏**真实性**；数据包中间人篡改同时破坏**完整性**与**真实性**。',
  },
  kp02: {
    sections: [
      [
        '1. 黑客文化、三帽分类与 ESR 黑客态度',
        '严格语境下，**黑客（Hacker）**代表富有探索精神、热衷钻研系统底层原理的技术极客（“黑客搞建设”）；而专门从事非法入侵、盗窃与破坏的攻击者应称为**骇客（Cracker）**（“骇客搞破坏”）。按动机与合规边界可分为：**白帽（Whitehat）**遵循授权从事漏洞挖掘与防守；**黑帽（Blackhat）**出于经济或政治目的实施恶意攻击；**灰帽（Grayhat）**游走于合规边界。1961 年 MIT TMRC 实验室获赠 DEC PDP-1 开启黑客文化；1969 年 Ken Thompson 与 Dennis Ritchie 在贝尔实验室创立 Unix 与 C 语言（1983 年图灵奖）；国内 1964–1966 年成电教师参与并在西南率先试制成功 441-B 全晶体管通用数字计算机，铸就“441-B 精神”。\n\nESR 五部曲《如何成为一名黑客》总结了五条黑客应有态度：\n1. 世界充满了待解决的迷人问题（享受钻研乐趣）；\n2. 一个问题不应该被解决两次（乐于开源共享成果）；\n3. 重复就是罪恶（善于自动化枯燥任务）；\n4. 尊重合法合规前提下的自由（合法合规是底线）；\n5. 态度和能力缺一不可。',
      ],
      [
        '2. 四大标志性安全事件全过程复盘',
        '课程建议掌握四类语言：**C**（面向过程）、**C++/Java**（面向对象）、**Python**（脚本）、**x86/ARM 汇编**，并通过四大真实事件串联全书：\n- **1988 Morris 蠕虫**：Robert T. Morris 编写，首个瘫痪互联网的蠕虫，直接催生了 CERT/FIRST 应急响应组织。\n- **2010 “极光”APT 攻击**：① 发送带恶意 URL 的欺骗邮件诱骗点击 → ② 浏览器触发 IE 0day 极光漏洞植入木马 → ③ 加密伪装回连 C&C → ④ 借信任关系实施 Man-in-the-Mailbox 扩散 → ⑤ 窃取知识产权。\n- **2017 WannaCry（永恒之蓝 MS17-010）**：2013.6 NSA 开发并被 Shadow Brokers 窃取 → **2017.3.14** 微软发布 MS17-010 补丁 → **2017.4.14** 武器公开泄露 → **2017.4.16** CNCERT 预警 → **2017.5.12** 爆发波及 150 国 30 万台设备、损失 80 亿美元。\n- **2022 西北工业大学遭 NSA/TAO 攻击**：窃密超 140 GB，动用三款武器——**“剃须刀”**（自动探测 RPC 打 X86/SPARC Solaris，控制日韩跳板）、**“孤岛”**（手动配置打西工大边界 Solaris）、**“酸狐狸”**（部署哥伦比亚，结合“二次约会”MITM 打 IE/FireFox/Safari/Android 浏览器渗透内网）。',
      ],
    ],
    example:
      '【“黛蛇”蠕虫五步机理对照】① 攻击 MSDTC/WINS/uPnP/MSSQL 服务漏洞注入 Shellcode → ② 连接控制指令服务器获取 FTP 下载位置与指令 → ③ 下载黛蛇蠕虫本体 → ④ 激活运行 → ⑤ 扫描内网继续扩散。本题同时映射了第 4 章溢出与第 6 章蠕虫自动传播。',
  },
  kp03: {
    sections: [
      [
        '1. 物理安全威胁的定义与攻击面',
        '信息系统无论在逻辑层部署多么严密的加密与访问控制，最终都运行在物理硬件与基础设施之上。**物理攻击**指通过各种技术手段绕开物理安全防护体系，进入受保护的设施场所或设备资源内，直接获取或破坏受保护信息。攻击目标涵盖：核心服务器主机、路由器与交换机、网络配线室（IDF/MDF）、园区/城域主干光缆段、供电系统（市电/UPS/柴油发电机）以及机房精密冷却空调设备。',
      ],
      [
        '2. 常见物理破坏形式与防护思路',
        '除直接窃取硬件、翻阅便贴纸口令、强行断电或破坏散热外，网络链路层还面临典型“信号接地”类破坏：将通信电缆直接接地短路、向传输线缆耦合强电磁干扰信号、或恶意拔除早期总线型以太网的端接器以引发信号反射，导致整段局域网通信彻底瘫痪。防护必须落实“物理隔离 + 环境监控 + 冗余容灾”三位一体：核心机房与配线间分级门禁与审计录像、双路独立供电与 N+1 散热冗余、强弱电分离与电磁屏蔽布线、严格落实介质销毁制度。',
      ],
    ],
    example:
      '【考点联动】某攻击者潜入配线间拔除主干光纤、移除总线端接器或给交换机断电，这属于第三章 DoS 四种基本模式中的“物理实体破坏型”与四种形式中的“信号接地”，直接破坏系统可用性。',
  },
  kp04: {
    sections: [
      [
        '1. 社会工程学心理机制、九大技巧与钓鱼邮件三类形态',
        '社会工程学绕过坚固的技术防线，专攻安全链条中最脆弱的一环——人。课件归纳了九类常见社工技巧：不引人关注的职业伪装、专攻缺乏经验的新员工、伪装权威身份、正面强攻施压、构造陷阱后主动施以援手、制造陷阱骗取同情与帮助、奉承改善对方自我感觉、施以小恩小惠（如 U 盘/福利），以及垃圾搜寻（翻找废弃打印件与便签）。\n\n其中最具代表性的**钓鱼邮件（Phishing Email）**包含三类欺骗方式：① 诱骗收件人直接回复邮件告知账号与口令；② 诱导点击正文链接访问高仿钓鱼登录页窃取凭据；③ 诱骗下载并打开含宏病毒、脚本或漏洞利用代码的恶意附件获取主机访问权限。',
      ],
      [
        '2. 真实案例复盘与六条纵深防范准则',
        '2022.9.7 中科大“中秋送月饼”钓鱼演习向全校 3 万学生与 6000 教工群发模拟邮件，1 小时内访问量即达 8000 人次（期间甚至有学生识别后提交假信息或对钓鱼站发动 DoS）；2022.6 西工大亦遭境外定向鱼叉钓鱼邮件渗透。防范社工须做到技术与管理并重：\n- **个人层面**：① 不在不可靠网站暴露个人信息与照片；② 不轻信未建立信任关系的陌生人；③ 不随意将电脑/手机交他人使用（维修前必清隐私）；④ 核验发件人真实域名并手动输入官方网址。\n- **组织与技术层面**：⑤ 建立门禁、分级访问控制及规范的碎纸/垃圾回收制度，常态化开展安全培训与红蓝钓鱼演练；⑥ 部署邮件网关反钓鱼过滤，强制核心系统启用**多因素认证（MFA）/ 硬件 U 盾**，禁用未知办公文档宏脚本。',
      ],
    ],
    example:
      '【钓鱼邮件头鉴伪示例】观察如下伪造邮件头，虽然显示名称伪装为“信息中心”，但 `Return-Path` 与真实发件域名明显不属于官方域：\n```http\nFrom: "UESTC信息中心" <service@uestc-notice.xyz>\nReply-To: collect@evil-drop.net\nSubject: [紧急] 教务系统密码今日过期，请立即重设\nAuthentication-Results: spf=fail; dkim=none\n```\n结合 `spf=fail`、`dkim=none`、紧迫语气与外部相似域名，即可果断判定为第二类钓鱼邮件。',
  },
  kp05: {
    sections: [
      [
        '1. 信息搜集三阶段逻辑演进',
        '规范的网络渗透与攻防评估均始于系统化的信息搜集，分为三个递进阶段：① **踩点（Footprinting）**——以非侵入或极低接触方式搜集公开情报，勾勒目标整体轮廓；② **扫描（Scanning）**——向目标网段发送探测包，识别存活主机、开放端口、服务类型、操作系统版本与已知漏洞；③ **查点（Enumeration）**——与开放服务建立有效会话，深入枚举用户账号、共享资源、组策略及精确版本配置。',
      ],
      [
        '2. 网络踩点的核心目标与双层对象',
        '踩点的根本目的是有计划、有步骤地了解目标网络环境和安全态势，生成完整的**目标剖析图**并定位薄弱环节。其搜集对象划分为两大维度：① **组织层面**——主域名及子域名、网络地址块（CIDR）、公网 IP 及对外开放服务、内外网拓扑结构、单位电话号段、员工邮箱命名规则与列表、防火墙/IDS 等安全体系架构；② **个人层面**——核心管理人员的真实身份信息、联系方式、教育与职业履历以及在社交媒体/论坛无意暴露的隐私信息（可直接用于社工与定制口令字典）。',
      ],
    ],
    example:
      '【阶段判别演练】\n1. 用 `whois uestc.edu.cn` 查域名注册人和 IP 段 → **踩点（被动公开情报）**；\n2. 用 `nmap -sS -O 192.168.1.0/24` 探存活、端口与 OS → **扫描（主动探测暴露面）**；\n3. 用 `nbtstat -A 192.168.1.10` 或 SMTP `VRFY admin` 枚举共享与账号 → **查点（强针对性交互）**。',
  },
  kp06: {
    sections: [
      [
        '1. DNS 递归与迭代查询机制及 3R 注册体系',
        'DNS 将域名映射为 IP 地址。客户端主机向本地 DNS 递归解析器发出的是**递归查询**（要求本地 DNS 负责到底并直接给出最终结果）；本地 DNS 未命中缓存时，依次向根域名服务器、顶级域（TLD）服务器、权威域名服务器发起**迭代查询**（每级服务器仅返回下一跳指引）。互联网域名管理采用标准 **3R 体系**：**Registrant（注册人）→ Registrar（注册商）→ Registry（注册局）**。地区 IP 分配机构包括 ARIN（北美）、APNIC（亚太）、RIPE（欧洲），中国 `.cn` 域名由 CNNIC 管理。',
      ],
      [
        '2. `whois` / `nslookup` / `dig` 实战命令与区域传送风险',
        '踩点阶段常用 DNS 与 Whois 查询命令如下：\n```bash\n# 1. Whois 查询域名归属、注册商与权威 DNS 服务器\nwhois example.edu.cn\n\n# 2. dig 查询 A（IPv4）、MX（邮件）、NS（权威名称服务器）、TXT（SPF/验证）记录\ndig example.edu.cn A +short\ndig example.edu.cn MX\ndig example.edu.cn NS\ndig example.edu.cn TXT\n\n# 3. 测试 DNS 区域传送漏洞（AXFR）——若未限制来源 IP 将一次性泄露全部子域名！\ndig @ns1.example.edu.cn example.edu.cn AXFR\n\n# 4. nslookup 交互式指定 DNS 服务器查询\nnslookup -type=ns example.edu.cn 8.8.8.8\n```',
      ],
    ],
    example:
      '【防护建议】权威 DNS 应在配置文件（如 BIND `allow-transfer`）中严格限制仅允许合法辅 DNS 的 IP 执行 AXFR 区域传送；同时在 Whois 注册信息中启用隐私保护或虚拟联系人，降低社工攻击风险。',
  },
  kp07: {
    sections: [
      [
        '1. Traceroute 拓扑探测原理与穿透防火墙命令',
        'IP 首部中的 **TTL（生存时间）**每经过一台三层路由器减 1，当 TTL 减至 0 时路由器丢弃该包并向源主机返回 **`ICMP Time Exceeded`** 超时差错报文。`traceroute`（Linux 默认 UDP 高端口）与 `tracert`（Windows 默认 ICMP Echo）通过发送 TTL = 1, 2, 3, ... 递增报文描绘逻辑网络拓扑。\n```bash\n# Linux 默认 UDP 路由追踪（-n 禁用 DNS 反解加速）\ntraceroute -n example.edu.cn\n\n# 当边界防火墙拦截默认 UDP/ICMP 时，借常用放行的 TCP/DNS 53 端口穿透\ntraceroute -S -p53 203.0.113.10\n\n# 使用 TCP SYN 模式追踪 443 端口（需 root）\nsudo traceroute -T -p 443 example.edu.cn\n\n# Windows 命令行 ICMP 追踪（-d 不解析主机名）\ntracert -d example.edu.cn\n```',
      ],
      [
        '2. IP 地理位置映射与 Google Hacking 高级语法实战',
        '**IP2Location** 交叉比对 WHOIS 注册地、GeoIP、纯真 IP 库与 Google Map/Earth 实现物理定位。**Google Hacking** 利用 GHDB 与高级搜索语法挖掘公网误暴露资产：\n```text\nsite:example.edu.cn filetype:pdf                 # 检索指定高校站下所有 PDF 文档\nsite:example.edu.cn filetype:xls "学号" OR "工资"  # 排查误传公网的敏感表格\ninurl:admin/login.php site:example.edu.cn         # 定位后台登录入口\nallinurl:id= news.php                             # 筛选潜在 SQL 注入参数页面\nintitle:"index of /" "parent directory"           # 发现开启了目录浏览的 Web 目录\n```\n防御上应定期自查数字足迹、关闭目录浏览、严控敏感文件公网可见性，并在公开管理联系人中使用 **“HoneyMan”虚构姓名** 以识别诱捕社工试探。',
      ],
    ],
    example:
      '【防火墙对抗】若某服务器部署了禁止 UDP 高端口和入站 ICMP Echo 的防火墙，常规 `tracert` 在末尾连续打印 `* * *` 请求超时；切换为 `traceroute -T -p 80` 或 `traceroute -S -p53` 借助业务放行端口即可恢复路径探测。',
  },
  kp08: {
    sections: [
      [
        '1. 主机扫描（Ping 扫射）目的与四大探测方式机理',
        '面对踩点获取的 CIDR 网段（如 `/24`），须先执行**主机扫描（Ping Sweep）**筛出在线主机。四大探测技术对照：① **ICMP Ping**（Echo Request → Echo Reply，易被防火墙屏蔽）；② **TCP ACK Ping**（无连接发 ACK → 在线回 **RST**，绕过仅拦 SYN 的过滤）；③ **TCP SYN Ping**（发 SYN → 开放回 SYN/ACK 再发 RST、关闭回 RST，收到任一回复即存活）；④ **UDP Ping**（向冷门高端口发 UDP → 在线回 **`ICMP Port Unreachable`**）。',
      ],
      [
        '2. 主机发现实战命令（`nmap -sn` / `fping` / `hping2`）',
        '```bash\n# 1. Nmap 仅主机发现（禁用端口扫描，默认 -sn 替代旧版 -sP）\nnmap -sn 192.168.1.0/24\n\n# 2. 跳过 ICMP Ping，改用 TCP SYN Ping (80,443) + TCP ACK Ping (22) 穿墙\nnmap -sn -PS80,443 -PA22 192.168.1.0/24\n\n# 3. 使用 UDP Ping 向 40125 冷门端口探测存活主机（回 ICMP Port Unreachable 即存活）\nnmap -sn -PU40125 192.168.1.0/24\n\n# 4. fping 并发快速扫射整个 C 类网段（-a 仅输出存活 IP，-g 生成地址段）\nfping -a -g 192.168.1.0/24 2>/dev/null\n```',
      ],
    ],
    example:
      '【易错辨析】使用 UDP Ping 探测网段时，若某主机返回 `ICMP Port Unreachable` 报文，说明该主机**处于在线活跃状态**（仅被测 UDP 端口关闭），而非主机宕机！',
  },
  kp09: {
    sections: [
      [
        '1. Nmap 全套端口扫描机制与 FTP 弹射扫描',
        '根据探测报文与 RFC 793 响应差异，端口扫描分为七大经典模式：① **`-sT` 全连接**：完整三次握手，免 root 但易留应用层日志；② **`-sS` SYN 半开**：开放收 SYN/ACK 即回 RST，隐蔽且快但需 root；③ **`-sF` FIN / `-sN` NULL（全 0）/ `-sX` XMAS（FIN+URG+PSH）**：遵循 RFC 793，Linux/Unix 开放静默丢弃、关闭回 RST，但**对 Windows/Cisco 不适用**（开闭均回 RST）；④ **`-sA` ACK 扫描**：测防火墙规则（未过滤回 RST）；⑤ **`-sU` UDP 扫描**：关闭回 `ICMP Port Unreachable`（受限速影响较慢）；⑥ **`-b` FTP 弹射扫描**：滥用 FTP `PORT` 命令借第三方 FTP 代理探测隐藏真实源 IP。',
      ],
      [
        '2. Nmap 实战命令、典型输出解读与 Snort 防范',
        '```bash\n# 全连接 (-sT，无需 root) / SYN 半开 (-sS，默认需 root)\nnmap -sT -p 21,22,80,443,3306 192.168.1.10\nsudo nmap -sS -p 1-1024 -T4 192.168.1.10\n\n# 隐蔽标志位扫描（仅对遵循 RFC 793 的 Linux/Unix 准确）\nsudo nmap -sF -p 22,80 192.168.1.10\nsudo nmap -sN -p 22,80 192.168.1.10\nsudo nmap -sX -p 22,80 192.168.1.10\n\n# 防火墙过滤探测 (-sA) 与 UDP 常见端口扫描 (-sU)\nsudo nmap -sA -p 80,443,8080 192.168.1.10\nsudo nmap -sU -p 53,67,123,161 192.168.1.10\n```\n典型 Nmap 扫描输出分析（关注 `STATE` 列 `open` / `closed` / `filtered` / `open|filtered`）：\n```text\nPORT     STATE         SERVICE\n22/tcp   open          ssh\n80/tcp   open          http\n443/tcp  filtered      https      # 防火墙静默丢弃或回 ICMP 管理员禁止\n161/udp  open|filtered snmp       # UDP 开放或被防火墙丢弃均可能无响应\n```\n防御上关闭多余端口，启用防火墙，并部署 **Snort（portscan 插件）、`scanlogd`、`PortSentry`** 实时检测阻断（如 Snort 配置 `preprocessor sfportscan: proto { all } scan_type { all } sense_level { medium }`）。',
      ],
    ],
    example:
      '【典型考题】对一台运行 Windows Server 的目标主机执行 `nmap -sF`（FIN 扫描），为什么无法准确区分开放与关闭端口？答：Windows 未遵循 RFC 793 对非法 FIN 包静默丢弃的规定，无论端口开放还是关闭都会回复 RST。',
  },
  kp10: {
    sections: [
      [
        '1. 主动 vs 被动 OS 指纹识别与服务旗标抓取（Banner Grabbing）',
        '不同操作系统在 TCP/IP 协议栈实现细节上存在特征指纹：**主动 OS 指纹（`nmap -O`、`queso`、`Xprobe`）**发送特制/畸形包比对 FIN 响应、BOGUS 标志、ISN 采样规律、DF 不分片位、初始窗口大小与 ICMP 限速；**被动 OS 指纹（`p0f`、`siphon`）**静默监听正常流量中的 TTL、Window Size、DF、TOS、SYN 包长和 TCP 选项顺序（零发包、最隐蔽）。服务版本识别同理：主动使用 `nmap -sV`、`telnet`/`nc` 抓取 Banner，被动使用 `PADS`。',
      ],
      [
        '2. 指纹探测命令与漏洞扫描实战',
        '```bash\n# 1. 主动操作系统指纹 (-O) 与应用服务版本探测 (-sV)\nsudo nmap -O -sV --version-intensity 7 192.168.1.10\n\n# 2. p0f 被动监听网卡判断对端 OS（不向目标发任何包）\nsudo p0f -i eth0\n\n# 3. netcat 手工 Banner Grabbing（HTTP HEAD 探测服务器软件与版本）\nnc -nv 192.168.1.10 80\nHEAD / HTTP/1.0\n\n# 典型响应泄露精确版本信息：Server: Apache/2.4.49 (Unix) -> 关联 CVE-2021-41773\n```\n结合 **CVE、NVD、MSxx-xxx、SecurityFocus BID** 漏洞库，使用 **Nessus（C/S 架构 + NASL 插件脚本）**、OpenVAS、Xscan、绿盟极光或启明星辰天镜开展自动化漏扫，并坚持“先于攻击者自查并打补丁”。',
      ],
    ],
    example:
      '【参数辨析】在 Nmap 中，`-O` 用于主动操作系统指纹识别，`-sV` 用于主动应用服务版本探测，`-sn` 用于仅主机发现（禁用端口扫描），`-A` 为综合激进扫描（含 OS/版本/脚本/路由追踪）。',
  },
  kp11: {
    sections: [
      [
        '1. 网络查点实战命令（FTP/SMTP/Windows SMB/NetBIOS）',
        '查点是信息搜集中入侵性与针对性最强的阶段，直接枚举账号名、共享资源、域控列表与服务配置：\n```bash\n# 1. Windows NetBIOS / 域信息查点\nnet view /domain                     # 列出当前域与工作组\nnltest /dclist:CORP                  # 获取域控制器清单\nnbtstat -A 192.168.1.10              # 通过 IP 反查 NetBIOS 名称表（<20> 文件共享、<00> 主机名）\nnbtscan 192.168.1.0/24               # 批量扫描网段 NetBIOS 名称与 MAC\n\n# 2. SMTP 邮件服务器用户枚举（VRFY 验证账号 / EXPN 展开邮件列表）\nnc -nv 192.168.1.25 25\nVRFY root\nEXPN admins\n\n# 3. FTP 21 端口匿名登录测试\nftp 192.168.1.20   # 用户名 anonymous，密码任意邮箱\n```',
      ],
      [
        '2. Windows 查点加固与交换网嗅探引入',
        'Windows 抵御查点的三项核心注册表与服务加固：\n```text\n1. 关闭不必要服务与 SMB 默认共享（C$ / D$ / ADMIN$）：\n   HKLM\\SYSTEM\\CurrentControlSet\\Services\\LanmanServer\\Parameters\n     AutoShareServer = 0   (服务器版)\n     AutoShareWks    = 0   (工作站版)\n\n2. 禁止建立 SMB 匿名空会话（Null Session）：\n   HKLM\\SYSTEM\\CurrentControlSet\\Control\\Lsa\n     restrictanonymous = 2   (2 = 无显式匿名权限则彻底拒绝访问)\n```\n此外，若目标网段仍混用明文协议（Telnet/FTP/HTTP），攻击者在查点外还会在交换网利用 SPAN、MAC 洪泛、MAC/ARP 欺骗开展网络嗅探（完整抓包架构、混杂检测与 Wireshark 过滤器见 **`kp52`**）。',
      ],
    ],
    example:
      '【安全加固判断】在 Windows 中把 `restrictanonymous` 从默认值 `0` 修改为 `2` 后，未认证的外部主机无法再通过 `net use \\\\IP\\ipc$ "" /u:""` 建立匿名空会话枚举用户名与共享清单。',
  },
  kp12: {
    sections: [
      [
        '1. DoS 四种基本模式与 `fork()` 炸弹代码剖析',
        '**拒绝服务攻击（DoS）**利用协议、系统或应用漏洞耗尽有限资源以阻断合法访问。四种基本模式为：① **资源耗尽型**（带宽、磁盘、CPU/内存）；② **配置修改型**（改路由、注册表、`/etc` 配置）；③ **基于系统缺陷型**（如利用账户锁定策略锁死管理员）；④ **物理实体破坏型**（损毁服务器/路由/电源/空调）。\n\n经典的资源耗尽型本地进程炸弹（**仅限原理教学，严禁在生产或宿主机运行！**）：\n```c\n/* UNIX 经典两行 C fork() 进程炸弹：每轮循环进程数翻倍 (2^n) 耗尽 PID 与内存 */\n#include <unistd.h>\nint main(void) {\n    while (1) {\n        fork();\n    }\n    return 0;\n}\n```\n```bash\n# 等价 Bash fork 炸弹与 Linux ulimit 防护\n# 炸弹形式（递归后台派生）： :(){ :|:& };:\n# 防护措施：在 /etc/security/limits.conf 限制单用户最大进程数 nproc\necho "* hard nproc 512" | sudo tee -a /etc/security/limits.conf\n```',
      ],
      [
        '2. DoS 的四种基本表现形式',
        '从现象层归纳，DoS 体现为四种基本形式：① **服务过载**（海量请求压垮守护进程且触发重发加剧拥塞）；② **消息流**（如广播风暴塞满链路与 CPU）；③ **信号接地**（物理将电缆接地、注入干扰或拔端接器）；④ **“粘住”攻击**（利用 TCP 半连接死占队列不放）。',
      ],
    ],
    example:
      '【典型辨析】攻击者明知某系统设置了“连续输错 5 次口令锁定账号 30 分钟”策略，便不断提交错误口令令合法管理员无法登录。这属于 DoS 四种基本模式中的**“基于系统缺陷型”**。',
  },
  kp13: {
    sections: [
      [
        '1. TCP SYN Flood 攻击机理、189 秒退避计算与 `netwox 76` 演示',
        '正常 TCP 三次握手在收到首个 `SYN` 后即分配 TCB 内存、置状态为 `SYN-RECEIVED` 并回发 `SYN/ACK`。**SYN Flood** 伪造不存在源 IP 海量发 `SYN`，使服务端等不到最终 `ACK` 而不断指数退避重传。课件原例：早期 Windows NT 3.5/4.0 默认重发 5 次 `SYN-ACK`，等待时长依次为 3、6、12、24、48、96 秒，单条半连接占坑高达 $$3+6+12+24+48+96=189\\text{ 秒}$$！\n```bash\n# 第八章课件实验演示：向目标 80 端口发送海量伪造源 SYN 报文\nnetwox 76 -i "172.*.*.188" -p 80\n# 此时正常主机连接目标将报错：Unable to connect to remote host: Connection timed out\n```',
      ],
      [
        '2. SYN Cookie 无状态防御原理与 Linux 内核 / `iptables` 配置',
        'SYN Cookie 核心思想为**“无状态三次握手、延迟分配资源”**：收 `SYN` 时零内存分配，按四元组、MSS、时间戳与本地密钥哈希算得 Cookie 作为 `SYN/ACK` 的 `SEQ`；仅当收到合法客户端返回的 $$\\text{ACK} = \\text{Cookie} + 1$$ 并验算通过后才分配 TCB 建连！\n```bash\n# 1. Linux 内核开启 SYN Cookie 并调优半连接队列与重传次数\nsudo sysctl -w net.ipv4.tcp_syncookies=1\nsudo sysctl -w net.ipv4.tcp_max_syn_backlog=4096\nsudo sysctl -w net.ipv4.tcp_synack_retries=2\n\n# 2. iptables 配合 limit 模块限制单源新建 SYN 速率\nsudo iptables -A INPUT -p tcp --syn -m hashlimit \\\n  --hashlimit-name syn_limit --hashlimit-mode srcip \\\n  --hashlimit-above 30/sec --hashlimit-burst 60 -j DROP\n```',
      ],
    ],
    example:
      '【核心辨析】SYN Cookie 不是简单丢弃超出阈值的 SYN 包，而是**把连接状态无状态编码进 `SYN/ACK` 的初始序列号中**；伪造源地址收不到 `SYN/ACK` 因而无法构造有效 `ACK = Cookie + 1`，服务端全程零内存消耗。',
  },
  kp14: {
    sections: [
      [
        '1. 三大协议畸形 DoS 的报文字段构造分析',
        '早期 TCP/IP 协议栈缺乏边界校验，畸形首部字段即可触发内核崩溃：\n```text\n① 死 Ping (Ping of Death) — IPv4 总长上限 2^16 - 1 = 65535 字节\n   [分片 1: offset=0] ... [末片: offset=65520, len=40]  => 重组总长 65560 > 65535 字节!\n   后果：早期栈缓冲区分配溢出/崩溃（Win98/NT SP3 前）\n\n② 泪滴攻击 (Teardrop) — IP 分片偏移重叠\n   [分片 1: bytes 0 .. 36]    len = 36\n   [分片 2: bytes 24 .. 27]   offset=24 完全落入前片内部 => 重组长度算出负数/下溢!\n   后果：早期 NT/Linux TCP/IP 栈蓝屏死机\n\n③ Land 攻击 — 自环 SYN 报文\n   IP Header:  Src IP = 192.168.1.100,  Dst IP = 192.168.1.100  (源 = 目!)\n   TCP Header: Src Port = 80,           Dst Port = 80,  Flags = SYN\n   后果：目标向自己发 SYN-ACK 并建立空连接自环，早期 UNIX 崩溃/WinNT 卡顿约 5 分钟\n```',
      ],
      [
        '2. `iptables` 畸形包与 Land 攻击阻断配置',
        '除及时升级系统协议栈补丁外，边界网关与防火墙须落实分片安全重组与源目地址异常校验：\n```bash\n# 阻断伪造源 IP == 目的 IP 或非法回环源进入外网接口的异常包（防 Land / Spoofing）\nsudo iptables -A INPUT -i eth0 -s 127.0.0.0/8 -j DROP\nsudo iptables -A INPUT -i eth0 -s <SERVER_PUBLIC_IP> -j DROP\n# 限制异常 ICMP 频率与超大 ICMP 探测包\nsudo iptables -A INPUT -p icmp --icmp-type echo-request -m length --length 1000:65535 -j DROP\nsudo iptables -A INPUT -p icmp --icmp-type echo-request -m limit --limit 5/sec -j ACCEPT\nsudo iptables -A INPUT -p icmp --icmp-type echo-request -j DROP\n```',
      ],
    ],
    example:
      '【速记口诀】“死 Ping 超 64K，泪滴分片有重叠（0–36 与 24–27），Land 源目同地址自己打自己”。',
  },
  kp15: {
    sections: [
      [
        '1. Smurf、Fraggle 与现代 UDP 反射放大倍数计算',
        '反射放大攻击借 **IP 源地址欺骗（`src = victim`）** 与广播/无连接 UDP 接口实现“以小博大”。带宽放大倍数公式为 $$B = \\frac{\\text{响应总字节}}{\\text{请求字节}}$$。\n- **Smurf**：伪造受害者源 IP 向定向广播地址发 **ICMP Echo**，局域网全部主机同时回复 ICMP Echo Reply 淹没受害者。\n- **Fraggle**：同样机制，将 ICMP 替换为 **UDP Echo（端口 7/19）**。\n- **现代反射协议典型放大倍数**：DNS `ANY`（约 60B → 3000B，约 **28–54×**）、NTP `monlist`（约 234B → 上百包累计，约 **556×**）、SSDP（约 **30×**）、CLDAP（约 **56–70×**）、Memcached UDP 11211（极端请求 15B → 响应超 750KB，**>10,000×**）。',
      ],
      [
        '2. 放大链路切断配置与炸弹攻击防御',
        '```text\n# 1. Cisco 路由器禁用定向广播转发（根治 Smurf / Fraggle 广播放大）\nRouter(config)# interface GigabitEthernet0/1\nRouter(config-if)# no ip directed-broadcast\n\n# 2. Linux 防火墙屏蔽外部入站 UDP Echo / 限制 NTP monlist / 启用 BCP 38 出站过滤\n# /etc/ntp.conf 中禁用 monlist 查询：\nrestrict default kod nomodify notrap nopeer noquery\ndisable monitor\n\n# 3. Memcached 绑定本地回环并禁用 UDP 监听端口 11211：\nmemcached -l 127.0.0.1 -U 0\n```\n对于应用层**炸弹攻击**（邮件炸弹、聊天室炸弹），则应在网关配置单源速率限制（Rate Limiting）并自动丢弃同源过量重复垃圾消息。',
      ],
    ],
    example:
      '【计算例题】攻击者利用 100 台可响应的 DNS 放大器，每台发送 64 字节 `ANY` 查询并收到 3200 字节响应。单台放大倍数 $$B = 3200 / 64 = 50$$ 倍；若攻击者自身仅发 10 Mbps 请求流量，汇聚至受害者处峰值带宽可达 **500 Mbps**！',
  },
  kp16: {
    sections: [
      [
        '1. DDoS 三层体系结构与 IRC Botnet 僵尸网络',
        '**DDoS** 通过分布式傀儡机协作耗尽目标带宽或连接资源，常用于敲诈勒索（2021《弈剑行》）或地缘对抗（2019 腾讯 194 Gbps CDN TCP 反射 SYN/ACK、2026 DeepSeek 遭 NTP/SSDP/CLDAP 反射）。其三层架构严格分工：① **攻击者（Attacker）**——总控发命令；② **主控端（Master）**——中转分发控制指令，**不直接向受害者发射攻击包**；③ **代理端（Agent / Zombie 傀儡机）**——实际倾泻洪水流量的执行层。\n\n经典 **Botnet** 由 Bot 程序、Zombie 肉鸡与 C&C Server（早期基于 IRC 频道）组成，课件列出 IRC Bot 八大功能：发起 DDoS、窃取敏感信息、上传/下载文件、充当代理/SMTP 垃圾邮件源、在线升级/卸载 Bot 等；三大发现法为 **IDS 特征提取、行为监测（快连信道/长在线发呆）、蜜罐捕获**。',
      ],
      [
        '2. TFN/TFN2K UDP Flood 检测特征与防御趋势',
        '课件第三章（p36–37）给出了针对 UDP 泛洪型 DDoS 的精确 IDS 检测规则思路：\n```text\n[TFN / TFN2K UDP Flood 典型报文特征]\n  - 每条 UDP 报文载荷常包含 4 个空字符 (0x00 0x00 0x00 0x00)\n  - 均源自【相同的源 IP + 相同的源端口】，却随机扫射目标主机的【不同目的端口】\n  - 目标主机端口未开放，触发海量【同源同目的】的 ICMP Port Unreachable 差错回包\n\n[检测方法]\n  连续采样约 10 个 UDP 报文 -> 若 (src_ip, dst_ip, src_port) 相同但 dst_port 随机分散 -> 告警阻断！\n```\n因 DDoS 核心耗尽带宽，终端难以独扛，需结合运营商/云端高防流量清洗、SYN Cookie 及关闭放大协议协同应对。未来趋势：**重放追踪技术升级、攻击过程智能化、攻击手段多样化**。',
      ],
    ],
    example:
      '【职责陷阱题】判断：“在 DDoS 三层攻击结构中，主控端（Master）会与代理端（Agent）一起直接向受害者服务器发送海量攻击报文。”答：**错误**！主控端只负责接收攻击者指令并中转下发给代理端，不直接发攻击包，避免自身 IP 过早暴露。',
  },
  kp17: {
    sections: [
      [
        '1. 32 位虚拟内存映像分区对照代码与 PEB/TEB',
        '程序内存由低地址到高地址分为代码段（Text）、已初始化数据段、未初始化数据段（BSS）、堆（Heap，向高地址生长）、共享 DLL、栈（Stack，向低地址生长）、PEB/TEB（`0x7FFFFFFF` 以下）与内核空间（`0x80000000` 以上）。其中 **PEB（进程环境块，Win 2000 固定 `0x7FFDF000`）**每进程一份，**TEB（线程环境块，每块 4KB 从 `0x7FFDE000` 向下扩展）**每线程一份。\n```cpp\nint g_init = 10;              // 全局已初始化数据段 (.data)\nchar *g_uninit;               // 全局未初始化数据段 (.bss)\nvoid f() {\n    char s[] = "abc";         // 数组本体在【栈空间】\n    const char *p3 = "12345"; // "12345" 在【只读常量区】，指针 p3 本身在【栈空间】\n    int *p = new int[5];      // 指针 p 在【栈空间】，5 个 int 的数组在【堆空间】!\n    delete[] p;               // 释放数组必须用 delete[]，不能用 delete p\n}\n```',
      ],
      [
        '2. 堆与栈的核心区别及三大危害',
        '**栈（Stack）**绑定线程、编译器自动压弹出栈、速度快；**堆（Heap）**绑定进程、程序员手动 `malloc/free` 或 `new/delete[]` 管理（忘释放即内存泄漏）。一旦写入数据超过缓冲区边界，轻则程序异常崩溃，重则覆盖关键控制数据引发控制权被窃（如 2017 年 WannaCry 利用 MS17-010 SMB v1 内核缓冲区溢出）。',
      ],
    ],
    example:
      '【课件原题】`void f() { int *p = new int[5]; }` 使用了什么内存空间？怎么释放？答：**同时使用了栈空间（指针变量 `p`）和堆空间（`new int[5]` 数组）**，释放时必须调用 **`delete[] p;`**。',
  },
  kp18: {
    sections: [
      [
        '1. 32 位 x86 核心寄存器、堆栈操作与小端序',
        'x86 32 位寄存器宽度均为 4 字节：`EAX/EBX/ECX/EDX` 为通用寄存器，`ESI/EDI` 为源/目的变址，`ESP` 为栈顶指针，`EBP` 为栈帧基址指针，`EIP` 为指令指针（指向下一条待执行指令）。\n```asm\n; 32 位 x86 栈操作粒度 = 4 字节（栈向低地址增长）\npush eax          ; 等价于：ESP = ESP - 4;  [ESP] = EAX\npop  ebx          ; 等价于：EBX = [ESP];    ESP = ESP + 4\ncall func1        ; 等价于：push 下一条指令地址(RET); jmp func1\nret               ; 等价于：POP EIP  (从栈顶弹出 4 字节装入 EIP！)\n```\nx86 采用**小端序（Little-Endian，“倒读”）**：低位字节存放在低地址。例如 `0x0040106D` 在内存中由低地址到高地址依次存放为 `6D 10 40 00`。',
      ],
      [
        '2. 为什么栈溢出最常用 `ret` 控制执行流？',
        '改变 `EIP` 的三类指令是 `jmp`、`call`、`ret`。攻击者想把 `EIP` 导流至自己的攻击代码地址（假设为 `0x12345678`），但正常代码段（`.text`）只读且不可能事先存在硬编码的 `jmp 0x12345678`；而**函数返回地址存放在可写的栈内存中**，只要利用溢出覆写它，函数执行末尾 `ret`（等价于 `POP EIP`）就会无条件把恶意地址弹入 `EIP`！',
      ],
    ],
    example:
      '【小端序排布练习】若要让 `func1` 返回时跳转至 `exploit = 0x004011A0`，写入 `gbuf + 8` 起的 4 个字节在内存（低→高）中必须为 **`A0 11 40 00`**。',
  },
  kp19: {
    sections: [
      [
        '1. `func1` 完整 x86 汇编反汇编与栈帧演变',
        '以课件经典 `void func1(char *src) { char buf[4]; strcpy(buf, src); }` 为例，逐行剖析栈帧建立与销毁：\n```asm\n; --- 调用方 main 准备参数并调用 ---\npush eax                  ; 将参数 src 压栈（高地址）\ncall func1                ; 自动将返回地址 RET 压栈，跳入 func1\n\n; --- 被调函数 func1 序言 (Prologue) ---\npush ebp                  ; 保存调用方旧 EBP (4 字节)\nmov  ebp, esp             ; 建立本函数栈帧基址 EBP\nsub  esp, 4               ; 向低地址开辟局部变量 char buf[4]\n\n; --- 函数体：无边界拷贝 ---\nlea  eax, [ebp+8]         ; 取出参数 src 地址\npush eax                  ; 压入 strcpy 第 2 参数\nlea  ecx, [ebp-4]         ; 取出 buf[0] 首地址\npush ecx                  ; 压入 strcpy 第 1 参数\ncall strcpy               ; 从 [ebp-4] 向高地址逐字节复制，直冲旧 EBP 与 RET!\nadd  esp, 8               ; 清理 cdecl 调用参数\n\n; --- 函数尾声 (Epilogue) ---\nmov  esp, ebp             ; 释放局部变量（以上两句等价 leave）\npop  ebp                  ; 弹出被覆写的旧 EBP\nret                       ; POP EIP! 弹出被覆写的返回地址 -> 劫持控制流！\n```',
      ],
      [
        '2. 覆盖方向矛盾与通用偏移公式',
        '虽然栈空间整体向低地址生长，但局部数组 `buf[0] → buf[N-1]` 和 `strcpy` 复制方向却是**由低地址向高地址**！在 32 位 x86、无 Canary 与无额外对齐填充下：\n- `buf + 0` ～ `buf + N - 1`：局部数组本身（`N` 字节）\n- `buf + N` ～ `buf + N + 3`：保存的旧 `EBP`（4 字节）\n- **`buf + N + 4` ～ `buf + N + 7`：返回地址 `RET`（4 字节）**',
      ],
    ],
    example:
      '【偏移演算】① 课件 `char buf[4]`：旧 EBP 在 `buf+4`，`RET` 在 **`buf+8`**；② 若题目改为 `char buf[16]`：旧 EBP 在 `buf+16`，`RET` 在 **`buf+20`**；③ 若编译器按 16 字节对齐并在 `buf[10]` 后补了 6 字节填充，则需先通过反汇编看 `[ebp - X]`，精确偏移恒等于 **`X + 4`**！',
  },
  kp20: {
    sections: [
      [
        '1. 课件完整栈溢出 C 代码逐行剖析',
        '下面还原课件第四章（1）经典栈溢出演示源码（Visual Studio 需关闭 **SDL 检查** 与 **SecurityCookie `/GS`**，否则会被栈金丝雀拦截）：\n```c\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nvoid exploit(void) {\n    printf("这里模拟攻击代码，控制流已被劫持!\\n");\n    system("pause");\n    exit(0);\n}\n\nvoid func1(char *src) {\n    char buf[4];\n    strcpy(buf, src);          /* 无边界检查，向高地址冲毁 EBP 与返回地址 */\n}\n\nint main(void) {\n    char gbuf[13] = "111111111111"; /* 前 8 字节填满 buf[4] + 旧 EBP */\n    *((void **)(gbuf + 8)) = exploit; /* 偏移 8 恰好写入返回地址（需避开 0x00 提前截断） */\n    func1(gbuf);\n    printf("正常情况不会执行到这里\\n");\n    return 0;\n}\n```\n注：若 `exploit` 地址最高字节为 `0x00`（如 `0x0040106D`），因小端序最后写入 `0x00` 恰作字符串终止符而不会被提前截断；若中间字节含 `0x00` 则 `strcpy` 会中途停止拷贝。',
      ],
      [
        '2. Shellcode 功能、SQL Slammer 跳板与四大不通用原因',
        '真实目标中不存在现成的 `exploit()` 函数，需注入原生机器码 **Shellcode**（添加管理员、开远程 Shell、下载木马、抗 NIDS）。如 2003 年 **SQL Slammer** 蠕虫将返回地址覆写为 `sqlsort.dll` 内 `jmp esp` 指令地址 `0x42B0C9DC`，`ret` 后 CPU 恰好跳回栈顶执行 `EB 0E`（`JMP +0x0E`）落入 `0x90` NOP 滑行区启动蠕虫本体。\n\nShellcode **无法跨环境通用**的四大原因：① **硬件指令集平台不同**（x86/ARM/PowerPC/Alpha）；② **操作系统不同**（Windows API vs Linux `int 0x80` 系统调用）；③ **内核与补丁版本不同**（系统 DLL 函数与 `jmp esp` 基址变化）；④ **漏洞输入字符限制不同**（如 `strcpy` 禁含 `0x00` 空字节、`gets` 禁含换行 `0x0A`）。',
      ],
    ],
    example:
      '【思考题】如果把 `strcpy(buf, src)` 替换为 `strncpy(buf, src, sizeof(buf) - 1); buf[sizeof(buf) - 1] = \'\\0\';`，能否阻断上述 `exploit` 覆盖？答：**可以**，因为最多拷贝 3 字节加终止符 `\\0`，完全无法触及 `buf+4` 旧 EBP 与 `buf+8` 返回地址。',
  },
  kp21: {
    sections: [
      [
        '1. 三类整型溢出与堆溢出/UAF 完整 C 代码剖析',
        '课件第四章（2）中的典型整型溢出与现代堆利用 UAF 源码对照：\n```c\n/* ① 宽度溢出：高位被截断，小端内存 6c 78 79 00 按字符串读出 "lxy" */\nint a = 0x0079786c;\nshort c = a;              /* c = 0x786c */\nchar  d = a;              /* d = 0x6c (\'l\') */\n\n/* ② 运算溢出：16 位乘法回绕归零，诱发 malloc(0) 后续严重堆溢出 */\nvoid vuln_alloc(short size) {\n    int *p = (int *)malloc(size * 2);  /* 传入 size = 0x8000 => size * 2 = 0x0000! */\n    /* 若后续仍按原 size 拷贝数据，将冲毁相邻堆块管理结构 */\n}\n\n/* ③ 符号溢出：负数绕过 <= MAX 检查，传给 memcpy(size_t) 变极大无符号数 */\nvoid vuln_copy(char *dst, char *src, int len) {\n    if (len <= 64) {                   /* 攻击者传入 len = -1，顺利绕过! */\n        memcpy(dst, src, len);         /* (size_t)-1 = 0xFFFFFFFF 超级越界拷贝! */\n    }\n}\n\n/* ④ 堆 UAF (Use-After-Free) 示例 */\ntypedef struct { void (*fn)(void); } Obj;\nObj *o = (Obj *)malloc(sizeof(Obj));\nfree(o);                               /* 释放后未置 o = NULL（悬空指针!） */\nchar *fake = (char *)malloc(sizeof(Obj)); /* 攻击者申请同大小块伪造函数指针 */\no->fn();                               /* 悬空指针调用伪造函数指针 -> 劫持控制流! */\n```',
      ],
      [
        '2. 常见危险 C 函数与安全替代清单',
        '编写系统级 C/C++ 代码时须严格替换无界函数：\n- `gets(buf)` → **`fgets(buf, sizeof(buf), stdin)`**（`gets` 已在 C11 标准彻底移除）\n- `strcpy(d, s)` / `wcscpy` → **`strncpy`（务必手动补 `\\0`）/ `strlcpy` / $$\\texttt{strcpy\\_s}$$**\n- `strcat(d, s)` / `wcscat` → **`strncat(d, s, sizeof(d) - strlen(d) - 1)`**\n- `sprintf(buf, fmt, ...)` → **`snprintf(buf, sizeof(buf), fmt, ...)`**\n- `scanf("%s", buf)` → **`scanf("%15s", buf)`**（长度不超过数组大小减 1）',
      ],
    ],
    example:
      '【算术边界提醒】32 位有符号整数最大值 `int a = 0x7FFFFFFF`（2147483647），执行 `a + 1` 后静默回绕为 **`0x80000000`（-2147483648）**；无符号 `unsigned short c = 0xFFFF` 加 1 后回绕为 **`0x0000`**！',
  },
  kp22: {
    sections: [
      [
        '1. 格式化字符串漏洞完整 C 代码（越界读栈 & `%n` 任意写）',
        '当用户输入被直接作为 `printf` 第一参数时，栈窥探与任意地址写同时打开：\n```c\n#include <stdio.h>\n\nint main(void) {\n    char str[] = "secret";\n    int bytes_formatted = 0;\n\n    /* ① 越界读栈：占位符多于实参，printf 顺着栈高地址持续打印敏感内存（可泄 Canary/ASLR） */\n    printf("%s, %p, %p, %x\\n", str);\n\n    /* ② 任意内存写：%n 将已输出字符总数(20)写入 &bytes_formatted（MSVC 需 _set_printf_count_output(1)） */\n    printf("%.20x%n\\n", 0x1234, &bytes_formatted);\n    printf("bytes_formatted = %d\\n", bytes_formatted); /* 输出 20! */\n\n    /* ③ 错误写法 vs 安全修复 */\n    /* 危险: printf(user_input); */\n    /* 安全: */ printf("%s", user_input);\n    return 0;\n}\n```',
      ],
      [
        '2. 其他溢出类型与全部缓冲区溢出的三大共性',
        '除栈、堆、整型、格式化字符串外，还有 **Data Section（数据段）溢出**、**PEB/TEB 结构溢出**、以及 **文件流溢出**（伪造堆上 `FILE` 结构体并覆写其虚函数指针）。一切溢出共享**三大本质共性**：① 大对象向小对象复制数据且缺乏边界检查；② 溢出覆盖关键控制数据（返回地址、堆管理元数据、异常处理链或函数指针）；③ 借助程序后续正常执行路径（`ret`、`free`、函数回调）劫持控制权。',
      ],
    ],
    example:
      '【高频判断】在格式化字符串占位符 `%s`、`%p`、`%x`、`%n` 中，唯一能够向目标内存**写入数据**的是 **`%n`**！此外 `%hn` 写入 2 字节（short）、`%hhn` 写入 1 字节（char），常用于分字节精准改写返回地址。',
  },
  kp23: {
    sections: [
      [
        '1. 六层缓冲区溢出纵深防护体系',
        '现代系统构建了从人到硬件的六层纵深防线：① **人（代码作者）**——安全编程规范、代码审查、静态分析工具；② **编译器**——数组边界检查、**Stack Canary（/GS 金丝雀）**（在 `buf` 与旧 EBP/返回地址间置入随机值，`ret` 前校验防覆写）；③ **编程语言**——迁移至 Java/C#/Rust 等内存/类型安全语言；④ **Runtime 层**——二进制地址重写或 Hook 拦截高危库函数；⑤ **操作系统层**——非执行堆栈内核补丁（PaX、Exec Shield、Solar Designer、kNoX、OpenBSD）与 **ASLR** 随机化内存布局；⑥ **硬件层**——CPU 页表 **NX（No-Execute）页执行位**（WinXP SP2 / Linux 2.6 起支持）。\n```bash\n# Linux GCC 生产安全编译推荐选项组合\ngcc -O2 -Wall -fstack-protector-strong -D_FORTIFY_SOURCE=2 \\\n    -fPIE -pie -Wl,-z,relro,-z,now app.c -o app\n```',
      ],
      [
        '2. 安全系统设计原则与 STRIDE 威胁模型',
        '设计安全软件必须遵循五原则：**最小权限、纵深防御、假设外部输入均不安全、使用安全默认值、做好失效计划**。微软 **STRIDE 威胁模型**涵盖六大维度：\n- **S - Spoofing（欺骗标识）** → 强身份认证、保护秘密\n- **T - Tampering（篡改数据）** → 授权、哈希、MAC、数字签名\n- **R - Repudiation（拒绝履约/抵赖）** → 数字签名、时间戳、审核日志\n- **I - Information Disclosure（信息泄露）** → 加密存储与传输、严格鉴权\n- **D - Denial of Service（拒绝服务）** → 过滤、限流扼杀、QoS 保障\n- **E - Elevation of Privilege（特权提升）** → 最小权限运行与严格鉴权',
      ],
    ],
    example:
      '【综合设计题思路】为 C 语言网络服务端设计防溢出方案时，按层次回答：源码期禁用 `gets`/`strcpy`/`printf(input)` 改用 `fgets`/`snprintf`/`printf("%s", input)` → 编译期开启 `-fstack-protector-strong`（Canary）与 `-fPIE -pie`（配合 ASLR）→ 系统与硬件层强制启用 DEP/NX → 进程以最小权限非 root 用户运行并建立 STRIDE 审计日志。',
  },
};
