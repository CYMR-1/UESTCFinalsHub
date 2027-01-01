import type { DetailedLecture, KnowledgePoint } from '@/types/subject';

/** 查漏补缺新增独立核心考点（kp51–kp57，覆盖漏洞生命周期/刑法、嗅探深化、ROP/DEP/ASLR、CSRF/上传/命令注入、分析处置、Kaminsky/SSL剥离、WPA2/KRACK/蓝牙） */
export const KNOWLEDGE_POINTS_EXTRA: KnowledgePoint[] = [
  {
    id: 'kp51',
    module: 'm1',
    level: '分析',
    title: '软件漏洞生命周期（0day/1day）、地下产业链与《刑法》网安红线',
    summary:
      '系统安全攻防围绕“安全漏洞”展开七阶段生命周期博弈，黑帽经济形成四大地下产业链，而我国《刑法》第 285/286/287 条明确划定网络攻防法律红线。',
    details: [
      '安全漏洞生命周期七阶段：① 研究与挖掘 → ② Exploit 代码开发与测试 → ③ 限封闭团队内持有（**0day** 窗口期）→ ④ 漏洞与利用代码开始扩散（漏洞披露公布）→ ⑤ 攻击工具/恶意程序出现并传播（补丁发布后未打补丁目标面临 **1day** 攻击）→ ⑥ 大规模危害因特网 → ⑦ 补丁/检测/移除广泛应用后逐渐消亡。',
      '地下产业链四大类型与课件典型案件：① 真实资产盗窃（2009 央视 315“顶狐”信用卡木马案，主犯判 10.5–11.5 年）；② 网络虚拟资产盗窃（2007“熊猫烧香”案，破坏计算机信息系统罪判 4 年）；③ 互联网资源与服务滥用（“剑客 DDoS 勒索”案、FishBot 安卓僵尸吸费案、2022 央视 315“高速下载”静默捆绑年营收超 12 亿）；④ 黑帽技术/工具/培训（2009“大小姐”木马案首用刑法 285 修正案七、2020–2021“鸡腿”外挂案）。',
      '《刑法》核心计算机犯罪条款：第 285 条【非法侵入计算机信息系统罪】（含 2009 刑法修正案（七）新增第 2 款非法获取数据/控制罪与第 3 款提供侵入/非法控制程序工具罪）；第 286 条【破坏计算机信息系统罪】（删改干扰功能/数据、制作传播病毒）；第 287 条【利用计算机实施金融诈骗、盗窃、窃取国家秘密等罪】。',
    ],
    examTip:
      '区分 0day 与 1day：0day 指官方尚未知晓或未发布补丁前的漏洞；补丁发布后利用未及时修复主机的攻击称 1day 攻击。“大小姐”案是我国首例适用《刑法》285 条第 3 款起诉的案件！',
  },
  {
    id: 'kp52',
    module: 'm2',
    level: '应用',
    title: '网络嗅探底层架构（BPF/libpcap）、混杂模式检测与 tcpdump/Wireshark 过滤',
    summary:
      '深入理解抓包底层驱动机制（BPF/NPF）、交换网退化手法、混杂模式检测原理，并熟练掌握 tcpdump 与 Wireshark 捕获/显示过滤器的实战语法。',
    details: [
      '抓包底层架构：网卡默认只接收目的 MAC 为本机或广播/组播的帧；开启**混杂模式（Promiscuous Mode）**后接收链路全部帧。Unix/Linux 通过 **BPF（伯克利包过滤器）+ libpcap** 捕获，Windows 通过 **NPF + WinPcap/Npcap** 捕获。',
      '交换网四大嗅探突破：SPAN 交换机端口镜像（合规抓包）、MAC 地址洪泛（填满交换机 CAM 表迫使其退化为集线器广播转发）、MAC 欺骗、ARP 欺骗（双向投毒 MITM）。',
      '混杂模式三大检测方法：① **ICMP/ARP 响应探测**（发送目的 IP 正确但目的 MAC 略畸形的报文，混杂态网卡交由内核协议栈误回复）；② **DNS 反向查询负载测试**（向网段注入海量伪造 IP 流量，嗅探器会尝试反向解析产生 DNS 流量）；③ **响应延迟测定**（高负载下混杂态主机 CPU 负担加重，ICMP RTT 显著上升）。',
      '流量分析标准：NetFlow 在路由器/交换机侧输出五元组级会话遥测汇总，适用于大规模骨干网威胁监测与 DDoS 流量溯源。',
    ],
    examTip:
      '辨析捕获过滤器（BPF 语法，抓包前在内核过滤省内存，如 `tcp port 80`）与显示过滤器（抓包后在界面层筛选，如 `http.request.method == "POST"`），二者语法不通用！',
  },
  {
    id: 'kp53',
    module: 'm4',
    level: '分析',
    title: '现代漏洞利用与缓解对抗：NOP Sled、ROP 面向返回编程、DEP/NX 与 ASLR',
    summary:
      '当 DEP/NX 禁用栈执行且 ASLR 随机化内存布局后，攻击者演进出 NOP 滑行区、Return-to-libc 与 ROP（面向返回编程）等高阶绕过技术，形成持续攻防博弈。',
    details: [
      'NOP Sled（空指令滑行区）：因栈地址受环境变量等因素微调而难以精准命中 Shellcode 首字节，攻击者在载荷前填充大段 `0x90`（x86 `NOP`）指令；返回地址只要落入滑行区任意位置，CPU 就会顺滑执行至真正 Shellcode。',
      'DEP / NX（数据执行保护）：依靠硬件页表不可执行位（NX/XD）强制“写与执行互斥（W XOR X）”，使栈和堆中的数据即使被覆盖也无法直接作为机器指令执行，直接终结传统栈上 Shellcode 注入。',
      'ROP（Return-Oriented Programming，面向返回编程）：为绕过 DEP/NX，攻击者**不注入新代码**，而是从程序自身或已加载系统库的可执行代码段（`.text`）中寻找以 `ret` 结尾的短指令序列（**Gadget**），在栈上依次拼接多个 Gadget 地址与参数，借每次 `ret`（`POP EIP`）串联执行任意图灵完备逻辑（如调用 `mprotect`/`VirtualProtect` 关闭 NX 或直接执行 `system("/bin/sh")`）。',
      'ASLR（地址空间布局随机化）：每次进程启动时随机化栈、堆、共享库及 PIE 可执行文件加载基址，大幅提高硬编码 Gadget 或 `jmp esp` 地址的难度；但若配合信息泄露漏洞（如格式化字符串 `%p`）泄漏任一库函数地址，即可算出真实基址从而绕过 ASLR。',
    ],
    examTip:
      '核心对抗链条：传统栈溢出 → 被 **DEP/NX** 拦住 → 攻击者改用 **Return-to-libc / ROP** 借现有可执行代码段绕过 → 防御方叠加 **ASLR** 随机化基址 + **Stack Canary** 防栈覆盖 → 攻击者需配合信息泄露（如 `%p`）绕过 ASLR！',
  },
  {
    id: 'kp54',
    module: 'm5',
    level: '应用',
    title: '扩展 Web 漏洞攻防：CSRF 跨站请求伪造、文件上传、路径遍历与命令注入',
    summary:
      '除 SQL 注入与 XSS 外，现代 Web 评估高频覆盖 CSRF、任意文件上传、目录路径遍历及 OS 命令注入，其共性在于过度信任客户端请求、缺少权限校验与边界过滤。',
    details: [
      'CSRF（Cross-Site Request Forgery，跨站请求伪造）：攻击者诱骗已登录受害者访问恶意页面，利用**浏览器会自动携带目标站点 Cookie** 的特性，在用户毫不知情下以受害者身份发起转账、改密等敏感请求。对比 XSS：**XSS 是在目标站执行恶意 JS 偷权限，CSRF 是借浏览器自动带票据代发合法格式请求（通常拿不到响应）**。防御：随机 **Anti-CSRF Token**、Cookie 设置 **`SameSite=Lax/Strict`**、校验 `Origin`/`Referer` 请求头、关键操作二次验证。',
      '文件上传漏洞：未严格校验扩展名/MIME/文件内容导致攻击者上传 Webshell（如 `shell.php`）；常见绕过有双写/大小写、修改 `Content-Type`、IIS `+.htr`/`::$DATA` 或 `%00` 截断、图片马。防御：白名单后缀 + 随机重命名 + 独立无执行权限文件服务器存储 + 魔术字节校验。',
      '路径遍历（Path Traversal）：将用户文件名直接拼入路径读取（如 `../../../../etc/passwd` 或 `..\\..\\windows\\win.ini`）。防御：禁止路径分隔符、使用 `basename()` 与规范化绝对路径白名单校验。',
      'OS 命令注入：后台调用 `system()`/`exec()` 拼接用户输入（如 `127.0.0.1; cat /etc/passwd` 或 `| id`）。防御：优先使用原生 API 替代系统命令行、参数列表方式传参（禁用 Shell 解析）、严格正则白名单。',
    ],
    examTip:
      'XSS vs CSRF 高频对比：XSS 利用“站点信任浏览器（执行脚本）”，CSRF 利用“浏览器信任站点（自动携带 Cookie）”；防御 CSRF 三件套为 **Anti-CSRF Token + SameSite Cookie + Origin/Referer 校验**！',
  },
  {
    id: 'kp55',
    module: 'm6',
    level: '应用',
    title: '恶意代码动静结合分析、防病毒查杀机制（DCS）与灰鸽子应急排查',
    summary:
      '理解杀毒软件扫毒引擎与损害清除服务（DCS）的工作机理，解释为何运行中恶意代码难以删除，并掌握以“灰鸽子”为代表的主机木马五维度应急排查与清除流程。',
    details: [
      '防病毒产品两大核心模块：① **扫毒模块**（扫描引擎 + 病毒/间谍/云特征码库，静态扫描并修复感染文件）；② **损害清除服务（DCS）**（含损害清除引擎 DCE 与模板 DCT，负责终止活跃进程、脱钩注入 DLL、删除文件并恢复被篡改的注册表项）。',
      '为何常出现无法清除/删除/隔离：Windows 锁机制禁止修改正在运行的进程映像与已加载 DLL；且若新型木马不在 DCT 模板内，DCS 难以自动化脱钩与修复。解决之道为**重启进入安全模式**、关闭系统还原、借工具终止可疑进程/脱钩 DLL 后再彻底清理。',
      '动静结合分析流程：**静态分析**（计算哈希查 VirusTotal、查看数字签名/PE 结构/加壳/导入表/字符串、IDA Pro/Ghidra 反汇编）+ **动态分析**（隔离虚拟机/沙箱运行，用 Process Monitor/Regmon/Filemon/Wireshark 监控进程、文件、注册表与外连流量）。',
      '木马人工排查核心维度（灰鸽子实战）：① 进程维度（PCHunter/Process Explorer 查无签名/仿冒路径进程）；② 启动项维度（Autoruns 查 Run/服务/Winlogon `Shell`、`Userinit`、`Notify`/$$\\texttt{AppInit\\_DLLs}$$/BHO）；③ 文件维度（`sfc /scannow`、`System32` 按修改时间排序、修复被改的 `hosts` 与隐藏文件显示键值 `SHOWALL`）；④ 网络维度（`netstat -ano`/`TCPView` 查反弹端口）。',
    ],
    examTip:
      '记住 `Winlogon` 默认合法键值：`Shell = Explorer.exe`，`Userinit = C:\\Windows\\system32\\userinit.exe,`；`hosts` 文件应排查异常重定向项，只留 `127.0.0.1 localhost`！',
  },
  {
    id: 'kp56',
    module: 'm8',
    level: '计算',
    title: 'DNS 缓存投毒（Kaminsky 生日攻击概率推导）、TCP 会话劫持与 SSL 剥离',
    summary:
      '在无法嗅探的 Off-Path 环境下，攻击者借 Kaminsky 技巧绕过缓存 TTL 并利用生日攻击压低猜测成本毒化递归 DNS 缓存；传输层与应用层还面临 TCP 会话劫持与 SSL 剥离攻击。',
    details: [
      '传统 Off-Path DNS 投毒困境：递归 DNS 有缓存 TTL（命中后不再对外查询），且需盲猜 16 位事务 ID（$$N = 2^{16} = 65{,}536$$）并抢先返回假响应。',
      'Kaminsky 攻击突破与生日攻击概率（2008）：① 攻击者连续查询**不存在的随机子域名**（如 `r1234.bank.com`），强制递归 DNS 每次绕过缓存向上游发起查询；② 并发发送大量伪造响应（不同 TXID），并在权威记录区（Authority/Additional Glue）偷渡注入主域 `bank.com` 的恶意 `NS` 记录，一次命中即接管整个主域！③ 若发送 $$k$$ 个随机猜解或利用双侧匹配，按生日悖论，在空间 $$N$$ 中发生碰撞/命中概率近似满足 $$P \\approx 1 - e^{-k^2/(2N)}$$（仅需约 $$\\sqrt{2N \\ln 2} \\approx 1.177\\sqrt{N}$$ 次即达 50%！当 $$N=65{,}536$$ 时约 **302** 次）；因此现代 DNS 引入 **源端口随机化（16 位）** 将猜测空间扩至 $$2^{32}$$ 并部署 **DNSSEC** 数字签名验真。',
      'TCP 会话劫持：区别于仅断连的 RST 攻击，会话劫持在认证完成后接管会话——攻击者需掌握四元组与双方当前 `SEQ`/`ACK`，向受害者发伪造数据包注入恶意命令（同时对另一端实施抑制或失同步防止 `ACK` 风暴）。',
      'SSL/HTTPS 剥离攻击（SSL Strip）：MITM 拦截用户发起的明文 `http://` 请求，攻击者对外与真站建立 HTTPS，对内却把响应中所有 `https://` 重写为 `http://` 呈现给受害者以明文窃密。防御：**HSTS（HTTP Strict Transport Security）** 强制浏览器直连 HTTPS + 预加载列表。',
    ],
    formula: '$$P_{\\text{collision}} \\approx 1 - e^{-\\frac{k^2}{2N}} \\quad ; \\quad k_{50\\%} \\approx 1.177\\sqrt{N} \\approx 302 \\text{ (}N=2^{16}\\text{)}$$',
    examTip:
      'Kaminsky 攻击最精妙之处在于用“随机不存在子域名”绕过 TTL 缓存限制，并借权威段 Glue 记录一次污染整个主域！防御三板斧：源端口随机化 + TXID 随机化 + DNSSEC。',
  },
  {
    id: 'kp57',
    module: 'm9',
    level: '分析',
    title: 'WPA2 四次握手原理、KRACK 密钥重装攻击、Evil Twin 与蓝牙安全威胁',
    summary:
      'WPA2 的 AES/CCMP 密码算法本身虽强，但四次握手协议状态机在 2017 年被爆出 KRACK 重放重置漏洞；此外无线环境还面临 Evil Twin 伪热点与 802.15.1 蓝牙近场攻击威胁。',
    details: [
      'WPA2 四次握手流程（派生 PTK）：双方先共享 **PMK**（PSK 模式由口令+SSID 经 PBKDF2-SHA1 迭代 4096 次生成）；① AP→STA：`ANonce`；② STA 生成 `SNonce` 并算出 `PTK`（含 KCK/KEK/TK），回传 `SNonce + MIC`；③ AP 算出同 `PTK` 并验签，下发加密后的 **`GTK + MIC`**（触发 STA 安装 PTK）；④ STA 回 `ACK`（确认安装完成）。注意离线爆破 WPA2-PSK 只需截获前 2–4 条握手包中的 `ANonce`/`SNonce`/`MIC` 即可字典验算。',
      'KRACK 攻击（Key Reinstallation Attack，2017，Mathy Vanhoef）：攻击者借通道切换中间人拦截第 4 条 `ACK` 报文，诱导 AP 超时**重传第 3 条消息（Msg 3）**；存在漏洞的客户端（如旧版 Android/Linux `wpa_supplicant`）再次收到 Msg 3 时会**重新安装正在使用的 TK（临时密钥），并将 AES-CCMP 数据包计数 Nonce/IV 归零重置**！密钥流被重用后，攻击者可实施重放、解密乃至篡改注入（**注：无需破解 WiFi 密码即可生效**）。防御：及时更新终端与 AP 固件补丁（阻止重复安装密钥）、升级 WPA3（SAE 蜻蜓握手）。',
      'Evil Twin（邪恶双胞胎/钓鱼热点）：攻击者架设同名 **SSID** 且信号更强的伪造 AP，配合 `aireplay-ng -0` Deauth 踢下线受害者诱导其自动连入假热点，结合伪造 Portal 认证页或中间人嗅探窃密。',
      '蓝牙（IEEE 802.15.1）安全威胁：覆盖约 10m 短距，常见威胁含 **Bluejacking**（匿名推骚扰名片/消息）、**Bluesnarfing**（利用漏洞未授权窃取通讯录/短信）、**Bluebugging**（接管 AT 指令远控拨号发短信）、**BlueBorne**（免配对无线内存破坏接管）与 PIN 弱配对爆破。防护：非使用时段关闭蓝牙、拒绝未知配对、保持系统补丁更新。',
    ],
    formula: '$$\\text{PTK} = \\text{PRF}(\\text{PMK},\\ \\text{ANonce} \\parallel \\text{SNonce} \\parallel \\text{MAC}_{\\text{AP}} \\parallel \\text{MAC}_{\\text{STA}})$$',
    examTip:
      'KRACK 攻击核心考法：拦截第 4 步 ACK → 触发 AP 重发第 3 步 Msg 3 → 客户端**重装密钥并将 Nonce 归零** → 造成密钥流重用解密/伪造报文；修复只需修补终端 `wpa_supplicant` 等驱动，并非修改密码！',
  },
];

/** kp51–kp57 深度精讲内容（含完整代码、命令、概率推导与防御落地） */
export const DETAILED_LECTURES_EXTRA: Record<string, DetailedLecture> = {
  kp51: {
    sections: [
      [
        '1. 安全漏洞七阶段生命周期：0day 与 1day 攻防竞赛',
        '课件第一章（p93）指出，系统层面安全攻防的核心围绕**安全漏洞、Exploit 渗透利用代码/恶意程序、防御与检测机制**三者的时间赛跑。从时间轴看，一个漏洞完整经历七个阶段：① 安全漏洞研究与挖掘 → ② Exploit 代码开发与测试 → ③ 漏洞与 Exploit 限于封闭团队内部（**0day 隐秘期**）→ ④ 漏洞与 Exploit 开始扩散并被公开披露（**Patch 发布节点**）→ ⑤ 攻击工具/蠕虫出现并传播（针对未打补丁主机发动 **1day 攻击**）→ ⑥ 大规模传播危害全网 → ⑦ 补丁、检测规则与查杀工具普及后逐渐消亡。WannaCry（2017.5.12）正是典型的 1day 惨案：微软早在 2017.3.14 发布 MS17-010 补丁，CNCERT 于 4.16 发布预警，但海量终端未及时打补丁导致 150 个国家逾 30 万台设备沦陷。',
      ],
      [
        '2. 地下黑产四大生态与《刑法》计算机犯罪红线',
        '根据课件对百度贴吧（8 年 75.3 万贴、25.5 万参与者）与黑市 QQ 群（130 群 4.3 万消息）的实证监测，地下产业链分为四大类：① **真实资产盗窃**（网银木马/信用卡诈骗，如“顶狐”案）；② **网络虚拟资产盗窃**（盗号木马/网游装备，如“熊猫烧香”案，当时肉鸡黑市均价仅约 0.1 元/台）；③ **互联网资源与服务滥用**（“剑客 DDoS 勒索”案、FishBot 手机吸费僵尸、2022 央视 315 曝光的“高速下载”静默捆绑年营收超 12 亿）；④ **黑帽技术、工具与培训**（“大小姐”木马案 3 个月敛财 3000 万、“鸡腿”外挂案）。\n\n课程在第一章与第八章反复强调法律红线（以下为法规要点速查）：\n```text\n《刑法》第 285 条（含 2009 修正案七新增第 2、3 款）—— 非法侵入计算机信息系统罪：\n  第 1 款：侵入国家事务、国防建设、尖端科技系统 -> 3 年以下有期徒刑或拘役\n  第 2 款：非法获取前款以外系统数据 / 非法控制 -> 3 年以下（特别严重 3-7 年）+ 罚金\n  第 3 款：提供专门侵入/非法控制程序、工具 -> 同第 2 款（“大小姐”案首例适用）\n\n《刑法》第 286 条 —— 破坏计算机信息系统罪：\n  删改干扰功能、删改数据/应用程序、故意制作传播病毒 -> 后果严重 5 年以下；特别严重 5 年以上\n\n《刑法》第 287 条 —— 利用计算机实施传统犯罪：\n  金融诈骗、盗窃、贪污、挪用公款、窃取国家秘密等 -> 按对应罪名从重或依规处罚\n```',
      ],
    ],
    example:
      '【案例映射】若某团伙编写并向他人出售一款专用于绕过鉴权、远控网银计算机的木马程序，即便其本人并未亲自入侵目标系统，仍触犯《刑法》第 285 条第 3 款【提供侵入、非法控制计算机信息系统程序、工具罪】（参见“大小姐”木马案判决）。',
  },
  kp52: {
    sections: [
      [
        '1. 嗅探底层机制、交换网劫持与混杂模式检测',
        '网络嗅探的本质是把网卡置入**混杂模式（Promiscuous Mode）**，绕过目的 MAC 地址过滤，经底层捕获引擎（Unix **BPF / libpcap**，Windows **NPF / WinPcap**）将原始二进制帧拷贝至用户态协议分析器。交换机虽隔离单播流量，但攻击者可借 **SPAN 镜像口**、**MAC 洪泛**、**MAC 欺骗** 或 **ARP 欺骗** 重新捕获他人数据。防御方判断网内是否存在混杂监听点，可使用三种主动测试策略：① 向目标发送“真实 IP + 伪造错误 MAC”的 ICMP 请求（正常主机在网卡硬件层直接丢弃，部分处于混杂模式的旧内核会交给协议栈误回响应）；② 伪造不存在 IP 的通讯流诱发嗅探工具做 DNS 反向查询；③ 在高背景流量下对比目标的 Ping RTT 延迟飙升特征。',
      ],
      [
        '2. `tcpdump` 与 Wireshark 捕获/显示过滤器实战对比',
        '抓包效率的关键在于区分**内核态捕获过滤器（BPF 语法，抓包前生效）**与**用户态显示过滤器（Wireshark 语法，抓包后筛选）**：\n```bash\n# 1. tcpdump（BPF 捕获过滤器，Linux 命令行抓包实战）\nsudo tcpdump -i eth0 -nn -s 0 "tcp port 80 and host 192.168.1.10" -w http_cap.pcap\n\n# 2. 抓取仅含 SYN 标志的新建连接（TCP 首部第 13 字节 0x02 位）\nsudo tcpdump -i eth0 -nn "tcp[tcpflags] & (tcp-syn) != 0 and tcp[tcpflags] & (tcp-ack) == 0"\n\n# 3. 抓取 DNS 查询/应答并显示 ASCII 载荷\nsudo tcpdump -i eth0 -nn -A port 53\n\n# 4. 从已保存的 pcap 文件离线过滤 ARP 或 ICMP 异常包\ntcpdump -r capture.pcap -nn "arp or icmp"\n```\n在 Wireshark 界面顶部栏则使用**显示过滤器**：\n```text\n# 常用 Wireshark 显示过滤器（注意：不可直接填入捕获过滤器框！）\nhttp.request.method == "POST" && ip.src == 192.168.1.10   # 过滤指定主机的 POST 明文提交\ntcp.flags.syn == 1 && tcp.flags.ack == 0                  # 排查 SYN Flood 洪流\ndns.flags.response == 1 && dns.a == 10.0.0.99             # 追查可疑伪造 DNS 应答\ntcp.stream eq 5                                           # 配合 Follow TCP Stream 重组第 5 条流\n```',
      ],
    ],
    example:
      '【排障场景】某校园网出口带宽突增且需在 100 Gbps 骨干链路上持续统计“谁在向哪台服务器发异常流量”，此时逐包保存 Wireshark `.pcap` 磁盘瞬间爆满，应优先启用交换机/路由器侧的 **NetFlow** 会话流遥测汇总。',
  },
  kp53: {
    sections: [
      [
        '1. NOP Sled 滑行区与 DEP/NX 硬件执行拦截',
        '实战栈溢出时，攻击者往往无法精准预测环境变量、argv 长度变化带来的栈地址偏移，因此常在 Shellcode 之前铺设一段连续的 `0x90`（`NOP` 空指令），称为 **NOP Sled（滑行区）**。返回地址只要砸中这段滑行区任意字节，CPU 就会无副作用地一路“滑”入紧随其后的真实 Shellcode。为从根源扼杀栈/堆注入代码执行，CPU 与操作系统联合落地 **DEP / NX（Data Execution Prevention / No-Execute）**：页表新增 NX 位标记数据页不可执行，一旦 `EIP` 跳往栈或堆中，立即触发硬件缺页异常终止进程。',
      ],
      [
        '2. ROP（面向返回编程）绕过 DEP/NX 逐行剖析',
        '既然栈不可执行，攻击者干脆**不再把指令放进栈里**，而是把**已有可执行代码段（`.text` / `libc`）中以 `ret` 结尾的指令片段（Gadget）地址序列**放进栈里！以 64 位 Linux 调用 `execve("/bin/sh", 0, 0)` 或 32 位 `system("/bin/sh")` 为例，观察 ROP 栈布局与 Gadget 串联：\n```asm\n; 假设目标二进制或 libc 中存在如下合法代码片段（Gadget）\n0x08048450: pop eax ; ret          ; Gadget 1：弹出栈顶值给 EAX\n0x08048460: pop ebx ; ret          ; Gadget 2：弹出栈顶值给 EBX\n0x08048470: pop ecx ; ret          ; Gadget 3：弹出栈顶值给 ECX\n0x08048480: int 0x80               ; Gadget 4：触发 Linux 32 位系统调用\n```\n构造的溢出栈载荷（从覆盖返回地址 `RET` 开始，由低地址向高地址）：\n```text\n[ 填充 buf + 旧 EBP ]\n[ 0x08048450 ]  <-- 覆写原 RET，函数 ret 后进入 Gadget 1 (pop eax; ret)\n[ 0x0000000b ]  <-- 被 pop eax 弹入 EAX（11 = sys_execve 系统调用号）\n[ 0x08048460 ]  <-- Gadget 1 末尾 ret 跳入 Gadget 2 (pop ebx; ret)\n[ addr_binsh ]  <-- 被 pop ebx 弹入 EBX（指向 "/bin/sh" 字符串地址）\n[ 0x08048470 ]  <-- Gadget 2 末尾 ret 跳入 Gadget 3 (pop ecx; ret)\n[ 0x00000000 ]  <-- 被 pop ecx 弹入 ECX（argv = NULL）\n[ 0x08048480 ]  <-- Gadget 3 末尾 ret 跳入 Gadget 4，执行 int 0x80 拿到 Shell！\n```\n在开启 **ASLR（地址空间布局随机化）** 后，上述 `0x08048450` 等硬编码基址每次运行都会随机漂移，迫使攻击者先通过信息泄露漏洞（如格式化字符串 `%p`、UAF 泄露指针）读出一个真实地址以减去偏移反推基址，再动态组装 ROP 链。',
      ],
    ],
    example:
      '【编译开关对照】Linux GCC 常用安全编译选项：`gcc -fno-stack-protector -z execstack -no-pie vuln.c -o vuln`（教学复现：关 Canary + 开栈可执行 + 关地址随机化）；生产环境应启用 **`-fstack-protector-strong -D_FORTIFY_SOURCE=2 -Wl,-z,relro,-z,now -fPIE -pie`** 构建全套纵深防线。',
  },
  kp54: {
    sections: [
      [
        '1. CSRF 跨站请求伪造完整 PoC 与防御代码',
        '**CSRF** 抓住“浏览器向目标域名发请求时自动附加其 Cookie”的机制：受害者刚登录网上银行未退出，误打开黑客诱骗页面，隐藏表单便自动提交转账请求：\n```html\n<!-- 恶意站点 evil.com/prize.html 中的 CSRF PoC -->\n<form id="csrf" action="https://bank.example/transfer" method="POST">\n  <input type="hidden" name="to" value="attacker_acct" />\n  <input type="hidden" name="amount" value="5000" />\n</form>\n<script>document.getElementById("csrf").submit();</script>\n```\n服务端根治 CSRF 的三层代码防线：\n```http\n# 1. Cookie 启用 SameSite 与 HttpOnly、Secure 属性\nSet-Cookie: sessionid=abc123; HttpOnly; Secure; SameSite=Lax; Path=/\n\n# 2. 表单嵌入不可预测的随机 Anti-CSRF Token 并校验 Origin/Referer\nPOST /transfer HTTP/1.1\nHost: bank.example\nOrigin: https://bank.example\n\nto=alice&amount=100&csrf_token=9f8c2a1e7b4d3f6a...\n```',
      ],
      [
        '2. 文件上传绕过、路径遍历与 OS 命令注入对比及修复',
        '三大高危服务端漏洞典型载荷与修复范式对照：\n```bash\n# ① 路径遍历（Path Traversal）攻击 Payload\nGET /download?file=../../../../etc/passwd HTTP/1.1\n# Windows 服务器：GET /download?file=..\\..\\..\\windows\\win.ini HTTP/1.1\n\n# ② OS 命令注入（Command Injection）攻击 Payload\n# 危险实现：system("ping -c 1 " + user_ip)\nPOST /diag  body: ip=127.0.0.1;cat /etc/passwd\n# 其他命令连接符：&&、||、|、反引号 `id`、$(whoami)\n```\n```python\n# Python 安全修复示例（参数列表禁 shell=True + basename 防遍历 + 白名单后缀）\nimport os, re, subprocess\nfrom pathlib import Path\n\nALLOWED_EXT = {".png", ".jpg", ".pdf"}\n\ndef safe_ping(user_ip: str) -> str:\n    if not re.fullmatch(r"(?:\\d{1,3}\\.){3}\\d{1,3}", user_ip):\n        raise ValueError("非法 IP 地址")\n    return subprocess.check_output(["ping", "-c", "1", user_ip], shell=False, text=True)\n\ndef safe_read(base_dir: str, user_name: str) -> bytes:\n    base = Path(base_dir).resolve()\n    target = (base / os.path.basename(user_name)).resolve()\n    if target.parent != base or target.suffix.lower() not in ALLOWED_EXT:\n        raise PermissionError("拒绝越权路径或非法扩展名")\n    return target.read_bytes()\n```',
      ],
    ],
    example:
      '【高频辨析】用户已登录 A 站，点击了 B 站一个图片链接 `<img src="https://A/delete?id=10">` 导致帖子被删。这属于 **CSRF**（利用 Cookie 自动携带伪造请求，未在 A 站注入任何脚本）；而若 B 站发来含 `<script>` 并在 A 站页面里直接执行的链接，则属于 **反射型 XSS**。',
  },
  kp55: {
    sections: [
      [
        '1. 防病毒产品双引擎架构（扫毒模块 + DCS 损害清除服务）',
        '课件第六章（p122–129）详细拆解了商业杀毒软件的两大协作部件：① **扫毒模块**：由扫描引擎与特征码库（病毒特征码、间谍软件特征码、云端网络特征码）构成，专攻磁盘文件查杀与感染型 PE 文件修复；② **损害清除服务（DCS）**：包含**损害清除引擎（DCE）**与**损害清除模板（DCT）**，专门面向“已经运行在内存中”的活跃木马，执行终止进程、脱钩注入 DLL、删文件和恢复注册表等通用专杀任务。很多时候用户遇到“杀毒报毒但反复删不掉”，根本原因在于 **Windows 锁定正在运行的映像/已加载 DLL** 且新变种尚未录入 DCT 模板。',
      ],
      [
        '2. 恶意代码动静分析与灰鸽子木马应急清除 SOP',
        '规范的应急响应与查杀操作应先**断开网络并进入安全模式**（关闭系统还原防止病毒快照复活），再执行四步排查命令：\n```bash\n# 1. 网络维度：排查可疑监听与反弹外连端口，关联进程 PID（Windows）\nnetstat -ano\n# Linux 环境等价命令\nss -tunap   # 或 netstat -anp\n\n# 2. 文件完整性校验：检测被替换或篡改的系统核心文件\nsfc /scannow\n\n# 3. 修复 hosts 文件（%SystemRoot%\\System32\\drivers\\etc\\hosts）仅保留合法回环\n# 127.0.0.1 localhost\n```\n同时重点核查容易被篡改的注册表隐蔽加载键与隐藏文件修复键：\n```text\n# Winlogon 默认合法值（被追加恶意 DLL/EXE 即为劫持）\nHKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon\n  Shell    = Explorer.exe\n  Userinit = C:\\WINDOWS\\system32\\userinit.exe,\nHKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon\\Notify\\<可疑子键> -> 查 DllName\n\n# AppInit_DLLs 与 BHO 项\nHKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Windows\\AppInit_DLLs  (默认应为空)\nHKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Browser Helper Objects\n\n# 病毒屏蔽“显示隐藏文件”时的注册表修复值\nHKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced\\Folder\\Hidden\\SHOWALL\n  CheckedValue = 1   (若被改 0 则无法勾选显示隐藏文件)\n  DefaultValue = 2\n```\n工具链搭配：**Autoruns**（全启动项）、**Process Explorer / PCHunter / 火绒剑**（进程/内核/驱动/隐藏检测）、**HijackThis**、**LSPFix**（网络层 LSP 修复）与 **Process Monitor**（动态监视文件/注册表）。',
      ],
    ],
    example:
      '【灰鸽子案例四维排查】查杀经典国产反弹木马“灰鸽子”时，按四维闭环定位：① 进程维度用 PCHunter/Process Explorer 识别无签名可疑驻留进程；② 启动项维度排查被伪装注册的系统服务（`HKLM\\SYSTEM\\CurrentControlSet\\Services`）；③ 文件维度定位并清除进程映像与释放 DLL；④ 网络维度抓出持续外连攻击者控制端的反弹端口连接。',
  },
  kp56: {
    sections: [
      [
        '1. Off-Path DNS 缓存投毒与 Kaminsky 攻击数学推导',
        '传统 Off-Path DNS 攻击面临两大障碍：域名有 TTL 缓存（查询一次后短时间内不再向外发请求），以及 16 位事务 ID（TXID）共有 $$N = 2^{16} = 65{,}536$$ 种可能。2008 年 Dan Kaminsky 提出**随机子域缓存投毒**彻底瓦解了该防线：① 攻击者向目标递归 DNS 高频请求不存在的随机子域名（如 `x8k2p.bank.com`），确保每次都未命中缓存而触发外发查询；② 同时倾泻大量伪造上游权威应答包（携带不同 TXID，**并在 Authority / Additional Glue 记录段把主域 `bank.com` 的 NS 指向攻击者服务器**）；③ 一旦有一包碰撞命中，整个 `bank.com` 域名都被持久劫持！按生日悖论近似，发送 $$k$$ 次尝试命中概率为：\n$$P \\approx 1 - e^{-\\frac{k^2}{2N}}$$\n若要求 $$P = 0.5$$，解得 $$k \\approx \\sqrt{2N \\ln 2} \\approx 1.177\\sqrt{N}$$。对于纯 16 位 TXID（$$N = 65{,}536$$），仅需约 **302** 次碰撞尝试即可达半数概率（若考虑多包竞速窗口同样可在数秒内攻破）。因此现代 DNS 强制启用 **16 位随机 UDP 源端口**（总空间扩至 $$2^{32} \\approx 4.3 \\times 10^9$$）并推进 **DNSSEC** 非对称数字签名验证。',
      ],
      [
        '2. TCP 会话劫持与 SSL/HTTPS 剥离攻击防御',
        '```text\n[TCP 会话劫持报文时序（已通过认证的 Telnet/HTTP 会话）]\n  1. 受害端 C (SEQ=100, ACK=500) <==== 正常通信 ====> 服务端 S (SEQ=500, ACK=100)\n  2. 攻击者 M 嗅探获知四元组与当前 SEQ/ACK\n  3. M 伪造源 IP=C，发送恶意指令：SEQ=100, ACK=500, Data="whoami\\n"\n  4. S 验 SEQ=100 合法执行命令并回显（S 的 ACK 变为 107，与真 C 产生 ACK 失同步风暴）\n\n[SSL Strip（HTTPS 剥离）响应头防御：HSTS]\n  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload\n```\n通过启用 **HSTS**，浏览器在一年内只要访问过该站点一次，后续即使用户手动输入 `http://`，也会在本地直接升级为 `https://`，令中间人根本没有机会劫持首个明文 HTTP 跳转进行剥离降级。同时在 DNS 服务器侧启用 `DNSSEC` 校验链（如 BIND9 `dnssec-validation auto;`）可彻底阻断缓存投毒。',
      ],
    ],
    example:
      '【计算演练】某老旧 DNS 递归服务器固定使用 UDP 53 源端口发送查询，仅依赖 16 位 QueryID（$$N = 65{,}536$$）。当升级为同时随机化 16 位源端口与 16 位 QueryID 后，总搜索空间从 $$2^{16}$$ 跃升至 $$2^{32}$$，暴力盲猜难度提升了整整 **65,536 倍**！',
  },
  kp57: {
    sections: [
      [
        '1. WPA2 四次握手与 KRACK 密钥重装攻击（2017）',
        'WPA2-PSK 依赖预共享口令与 SSID 派生主密钥 **PMK**（PBKDF2-SHA1，迭代 4096 次），连接时通过四次 EAPOL 握手交换 `ANonce` 与 `SNonce` 导出本次会话密钥 **PTK**（含加密密钥 TK）。2017 年披露的 **KRACK** 攻击揭示了 802.11 协议状态机漏洞而非 AES 数学弱点：中间人截断第 4 条 `ACK` 报文，AP 误以为客户端未收到 Msg 3 遂按规范重传 Msg 3；旧版终端（如 Android 6.0 / Linux `wpa_supplicant`）再次处理 Msg 3 时竟**重新安装了同一把 TK，并将 AES-CCMP 数据包加密计数器 Nonce 归零**！由于流式 CTR 模式严禁复用 `(Key, Nonce)`，密文异或直接消掉密钥流暴露明文差值。',
      ],
      [
        '2. WPA/WPA2 离线审计命令、Evil Twin 与蓝牙安全防御',
        '课件第 9 章给出的 WPA/WPA2-PSK 握手包捕获与彩虹表加速（`genpmk` 提速 **60–300 倍**）完整命令链：\n```bash\n# 1. 监听目标信道捕获 WPA/WPA2 四次握手包\nairodump-ng -w ciw.cap --channel 6 rausb0\n\n# 2. 对已连终端发送 Deauth 解除认证，迫使其重连以抓到完整握手包\naireplay-ng -0 5 -a <AP_BSSID> -c <STA_MAC> rausb0\n\n# 3. 方式 A：使用 aircrack-ng 字典爆破握手包\naircrack-ng -w password.txt ciw.cap\n\n# 4. 方式 B：cowpatty + genpmk 预计算 SSID 彩虹表（PMK 哈希表，提速 60-300 倍）\ngenpmk -f dictionary.txt -d pmk_hash.db -s "TargetSSID"\ncowpatty -d pmk_hash.db -r ciw.cap -s "TargetSSID"\n```\n同时需警惕 **Evil Twin（邪恶双胞胎）**伪造同名强信号热点配合 Captive Portal 钓鱼；以及 **802.15.1 蓝牙**四大攻击：**Bluejacking**（匿名推消息）、**Bluesnarfing**（未授权窃密）、**Bluebugging**（接管 AT 指令远控）、**BlueBorne**（免配对远程内存破坏）。企业级 WiFi 防御应升级 **WPA2/WPA3-Enterprise（802.1X + RADIUS）**，个人端启用 WPA3（SAE）或 WPA2 强随机长密码并及时打补丁修复 KRACK。',
      ],
    ],
    example:
      '【高频辨析】KRACK 攻击是否需要事先知道 WiFi 密码？答：**不需要**！KRACK 攻击利用的是第 3/4 条握手重传时的状态机重装漏洞，直接诱使终端重置 Nonce 重用密钥流；而使用 `aircrack-ng` / `cowpatty` 破解 WPA2-PSK 握手包则需要弱口令字典命中 PMK。',
  },
};
