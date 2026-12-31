import type { PracticeQuestion } from '@/types/subject';

/** 第 5–9 章（m5–m9）期末练习题（q33–q72，每章 6 单选 + 2 判断） */
export const QUESTIONS_PART2: PracticeQuestion[] = [
  // ==================== m5：Web应用安全攻防 (q33–q40) ====================
  {
    id: 'q33',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '后台认证逻辑采用字符串拼接：`SELECT * FROM accounts WHERE username =\'<u1>\' AND passwd = \'<u2>\'`。攻击者输入 `huangrong\' OR \'1\'=\'1` 成功绕过认证，其根本漏洞成因是？',
    options: [
      'HTTP 协议未升级为 HTTPS 导致密码明文传输',
      '未过滤转义单引号等元字符且直接动态拼接用户输入构造 SQL 指令，未做到代码与数据分离',
      '数据库未开启 SSL 证书双向认证',
      '客户端浏览器未开启 HttpOnly Cookie 属性',
    ],
    answer: 1,
    explanation:
      'SQL 注入发生在 Web 应用的数据访问层，根本原因是未过滤元字符或未校验类型并直接拼接动态 SQL；HTTPS 仅保护传输链路，无法阻止 SQL 注入。',
  },
  {
    id: 'q34',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '在 SQL 注入第二步“判断后台数据库类型”时，若探测语句 `and (select count(*) from sysobjects) > 0` 返回正常页面，最可能对应的后台数据库是？',
    options: [
      'Microsoft Access',
      'Microsoft SQL Server',
      'MySQL',
      'SQLite',
    ],
    answer: 1,
    explanation:
      '三大数据库特有系统表对应：ACCESS 为 `msysobjects`，MS SQL Server 为 `sysobjects`（系统变量 `user`/$$\\texttt{db\\_name()}$$），MySQL 为 `mysql`（系统变量 `basedir`）。',
  },
  {
    id: 'q35',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '下列防御措施中，能够从架构根源上彻底阻断字符型与整型 SQL 注入攻击的核心技术手段是？',
    options: [
      '仅在前端 JavaScript 中过滤单引号字符',
      '采用参数化查询 / 预编译 SQL / 类型安全参数绑定，并配合数据库最小权限原则',
      '把数据库报错信息完整打印在网页上以便用户自行排查',
      '使用 `sa` 最高权限账户连接 Web 应用以提升查询性能',
    ],
    answer: 1,
    explanation:
      '参数化查询/预编译 SQL 将 SQL 语法树提前固化，用户输入仅作为字面量参数绑定，同时防御字符型与整型注入；前端过滤极易绕过，且严禁暴露详细报错或使用 `sa` 连接。',
  },
  {
    id: 'q36',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '对比跨站脚本攻击（XSS）与 SQL 等代码注入攻击，以下表述最准确的是？',
    options: [
      '两者的漏洞根源完全不同，但最终攻击目标都是后台数据库',
      '两者的漏洞根源相同（输入验证与净化不完善），但代码注入攻击 Web 服务器，XSS 攻击访问该站点的其他浏览器用户',
      '反射型 XSS 会把脚本持久写入后台数据库，存储型 XSS 则不会落库',
      'DOM-based XSS 必须依赖服务端将恶意脚本直接拼入原始 HTTP 响应体',
    ],
    answer: 1,
    explanation:
      'XSS 与代码注入属于“同源异靶”：均源于输入未充分检查净化，但代码注入针对 Web 站点/数据库，XSS 借受信任网站攻击其他访问者的浏览器。',
  },
  {
    id: 'q37',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '为了防止攻击者通过 XSS 漏洞执行 `document.cookie` 脚本窃取用户会话令牌，并在服务端从根源阻止脚本注入，最恰当的组合防护方案是？',
    options: [
      '服务端启用 `HTMLEncode()` 输出净化编码 + 为敏感会话 Cookie 设置 `HttpOnly` 标志',
      '仅在路由器上禁用 ICMP 广播转发',
      '允许用户在留言板自由提交 `<iframe>` 标签并隐藏错误页',
      '把会话令牌直接写在 URL 明文查询参数中传递',
    ],
    answer: 0,
    explanation:
      '服务端输出编码（`HTMLEncode()`）将尖括号等元字符转为安全实体以根治 XSS，客户端会话 Cookie 设置 `HttpOnly` 可禁止前端 JS 读取敏感会话令牌。',
  },
  {
    id: 'q38',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '某银行在线交易系统对比“纯口令、软件数字证书、硬件 U 盾”三种认证方式抵御钓鱼与木马窃密的安全强度，其正确排序为？',
    options: [
      '口令 > 软证书 > 硬件 U 盾',
      '软证书 > 硬件 U 盾 > 口令',
      '硬件 U 盾 > 软证书 > 口令',
      '三者安全强度完全相同',
    ],
    answer: 2,
    explanation:
      '课件明确指出钓鱼与浏览器认证安全强度为：**硬件 U 盾 > 软证书 > 口令**，硬件 U 盾私钥隔离于安全芯片内且需物理确认。',
  },
  {
    id: 'q39',
    module: 'm5',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在论坛中结合 AJAX（`XMLHttpRequest`）自动携带当前访客 Cookie 发布含自身恶意脚本的新帖，可以构成能够自我复制扩散的 XSS 蠕虫。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。XSS 蠕虫在受害者浏览器同源环境下借 AJAX 自动发起带合法会话凭据的 POST 发帖请求，将自身脚本不断注入新页面实现快速传播。',
  },
  {
    id: 'q40',
    module: 'm5',
    type: 'tf',
    isCalc: false,
    stem: '【判断】IDN 同形异义 URL（基于 RFC 3492 Punycode）利用视觉上与拉丁字母几乎一致的多语种字符注册高仿域名，是网络钓鱼的高危欺骗技巧之一。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。IDN 同形异义攻击借西里尔/希腊字母伪造视觉几乎一模一样的域名，极具迷惑性，需依赖浏览器 Punycode 显示告警与直接书签访问防范。',
  },

  // ==================== m6：恶意代码与木马隐藏 (q41–q48) ====================
  {
    id: 'q41',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '关于计算机病毒、计算机蠕虫与特洛伊木马的核心区别，下列说法正确的是？',
    options: [
      '特洛伊木马具有最强的自我复制与文件感染能力',
      '计算机病毒无需宿主文件即可独立通过网络扫描自动传播',
      '计算机病毒需寄生感染宿主文件；蠕虫独立运行并主动网络传播副本；木马一般不主动繁殖，侧重伪装潜伏与远控窃密',
      'Code Red 和 SQL Slammer 均属于不具备网络传播能力的纯本地木马',
    ],
    answer: 2,
    explanation:
      '病毒=寄生并感染其他文件（如 CIH/熊猫烧香）；蠕虫=独立体+主动网络扩散（如 Code Red/SQL Slammer）；木马=一般不自我繁殖，伪装窃密或远控（如冰河/灰鸽子）。',
  },
  {
    id: 'q42',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '某恶意程序修改了注册表项 `HKCR\\exefile\\shell\\open\\command`，将其值改为 `virus.exe %1 %*`。这一自启动机制属于？',
    options: [
      'BHO 浏览器辅助对象加载',
      '注册表文件关联项劫持（每运行任意 exe 均先触发病毒）',
      '修改 `autoexec.bat` 批处理自启动',
      'BIOS Bootkit 硬件级引导劫持',
    ],
    answer: 1,
    explanation:
      '篡改 `HKCR\\exefile\\shell\\open\\command` 属于注册表文件关联项劫持，用户每次双击任意 `.exe` 可执行文件都会先启动 `virus.exe`。',
  },
  {
    id: 'q43',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '面对只拦截外部主动入站连接、却默认放行内网主机对外访问 80/443 端口的防火墙和 NAT 环境，哪种木马通信机制最容易穿透防御？',
    options: [
      '在受害机上主动监听冷门固定 TCP 端口等待控制端连入',
      '反弹端口型木马（由受害机服务端主动向外发起连接至攻击者控制端）',
      '仅依靠物理拔插 U 盘手工拷回数据的离线程序',
      '关闭网卡并断开所有网络连接的本地炸弹',
    ],
    answer: 1,
    explanation:
      '反弹端口型木马反转了传统 C/S 的主动建链方向，由内网肉鸡主动向外连接攻击者公网控制端，可顺利穿透 NAT 与传统入站防火墙。',
  },
  {
    id: 'q44',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '将恶意木马文件拷贝至 `system32` 目录并命名为 `Svch0st.exe`（用数字 0 冒充字母 o），或将恶意黑 DLL 与带正规数字签名的合法程序放在一起借其加载（“白加黑”），这属于木马的哪类技术？',
    options: [
      '伪装与植入技术',
      'ICMP 隧道连接技术',
      '硬件级 Bootkit 技术',
      'IP 分片重叠技术',
    ],
    answer: 0,
    explanation:
      '高仿系统文件名（`Svch0st.exe`）、程序捆绑、“白加黑”DLL 劫持及双进程保活均属于特洛伊木马的伪装与植入保活技术。',
  },
  {
    id: 'q45',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '在内核级 Rootkit 隐藏技术中，关于 Hook（钩子）技术的分类，以下哪一项属于**基于代码修改**的钩子技术？',
    options: [
      'SSDT Hook（修改 Windows 系统调用表）',
      'IDT 表项地址修改（修改中断描述符表）',
      'Inline-Hook（直接修改内存中目标函数入口机器指令跳转）',
      '替换 `/bin/ls` 可执行文件的应用级 Rootkit',
    ],
    answer: 2,
    explanation:
      'Hook 分为基于代码修改（Inline-Hook，直接改函数体指令）、基于表修改（导入表/导出表/虚表/SSDT/IDT Hook）以及基于异常处理/DR 断点机制。',
  },
  {
    id: 'q46',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '在 Linux 内核级 Rootkit 中，若攻击者希望在不使用 LKM 可加载内核模块接口的情况下直接修改内核，通常通过直接读写哪类设备文件实现？',
    options: [
      '`/etc/passwd` 与 `/etc/shadow`',
      '`/dev/mem` 与 `/dev/kmem`',
      '`/var/log/messages`',
      '`/tmp/socket`',
    ],
    answer: 1,
    explanation:
      'Linux 内核级 Rootkit 分为 LKM Rootkit 与非 LKM Rootkit，后者在不支持或禁用 LKM 时通过直接操作 `/dev/mem`、`/dev/kmem` 设备改写内核内存。',
  },
  {
    id: 'q47',
    module: 'm6',
    type: 'tf',
    isCalc: false,
    stem: '【判断】除引导区病毒外，其他类型的恶意代码都必须在系统中获得执行机会，才能完成感染、自启动与载荷激活。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。引导区病毒/Bootkit 可在操作系统加载前接管引导流程，而其余绝大多数恶意代码必须被执行并常借修改系统设置实现开机自启。',
  },
  {
    id: 'q48',
    module: 'm6',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在杀毒软件分类中，“灰色软件（无恶意行为的间谍软件）”因往往由合法厂商开发、检测可能引发法务争议，通常默认关闭检测，需用户手动开启。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。课件将间谍软件细分为“恶意间谍软件（默认开启查杀）”与“灰色软件（正邪难辨、默认关闭查杀）”。',
  },

  // ==================== m7：口令攻击与认证防护 (q49–q56) ====================
  {
    id: 'q49',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: '某高校规定重要科研系统只能在校园网指定 IP 范围登录，这种身份认证思路属于 4W 认证模型中的？',
    options: [
      'What do you know（所知）',
      'What do you have（所持）',
      'Who you are（所具）',
      'Where you are（所在）',
    ],
    answer: 3,
    explanation:
      '4W 认证包含 What do you know（口令）、What do you have（令牌/证件）、Who you are（指纹/虹膜）和 Where you are（地理位置/校内 IP 范围）。',
  },
  {
    id: 'q50',
    module: 'm7',
    type: 'single',
    isCalc: true,
    stem: '【口令空间计算】若某系统口令长度固定为 7 位，由纯数字（10 种字符）升级为“数字 + 小写字母 + 大写字母 + 32 种特殊符号”（共 94 种字符），则暴力穷举搜索空间从 $$10^7$$ 增长至约？',
    options: [
      '$$94 \\times 7 = 658$$',
      '$$94^7 \\approx 6 \\times 10^{13}$$',
      '$$2^7 = 128$$',
      '$$32^7 \\approx 3.4 \\times 10^{10}$$',
    ],
    answer: 1,
    explanation:
      '字符集大小 $$C = 10 + 26 + 26 + 32 = 94$$，长度 $$L = 7$$，总组合数为 $$N = 94^7 \\approx 6.48 \\times 10^{13}$$（课件近似记作 $$6 \\times 10^{13}$$），指数级拉高了穷举时间代价。',
  },
  {
    id: 'q51',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: '关于彩虹表（Rainbow Tables）攻击原理及防御，下列说法错误的是？',
    options: [
      '彩虹表通过预计算明文与哈希的映射表实现“以空间换时间”，加速离线哈希破解',
      'Ophcrack、RainbowCrack 与 Free Rainbow Tables 均是典型彩虹表破解工具',
      '对口令采用加盐哈希 $$H(\\text{Password} \\parallel \\text{Salt})$$ 可令通用预计算彩虹表失效',
      '彩虹表可以直接在线高速破解开启了账户锁定策略的 HTTPS 登录表单而无需获取哈希值',
    ],
    answer: 3,
    explanation:
      '彩虹表是典型的**离线哈希查表**破解手段，前提是先获取未加盐的密码哈希（如 LM/NTLM/MD5）；面对无法拿到哈希且有账户锁定的在线登录页无法发挥作用。',
  },
  {
    id: 'q52',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: 'Windows 早期 LAN Manager（LM）认证协议存在极易被秒破的致命设计缺陷，其中“无论口令多长，实际最大破解长度仅为 7 字节”是由哪一步处理导致的？',
    options: [
      '使用 Unicode 编码与 MD4 散列',
      '将口令截断/补齐至 14 字符后硬拆为两个 7 字符分组，分别独立用 DES 加密常量',
      '在认证过程中采用质询-应答机制不传散列',
      '将口令哈希保存在 SAM 数据库中',
    ],
    answer: 1,
    explanation:
      'LM 协议把口令全转大写、定长 14 字节并硬拆成两个独立 7 字节分组分别加密，攻击者可逐段破解，使 14 位口令退化为两段 7 位大写口令。',
  },
  {
    id: 'q53',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: '关于 Windows NTLM 口令散列与网络认证流程，下列描述完全正确的是？',
    options: [
      '口令先全部转大写再做 DES 加密，认证时将口令散列明文发给服务器',
      '口令先进行 Unicode 编码再做 MD4 散列（128 位），认证采用质询-应答机制，口令散列本身不在网络中传输',
      'NTLM 口令存储在 `%SystemRoot%\\win.ini` 明文文件中',
      '客户端将明文密码发送给域控制器，由域控制器完成 Unicode 编码',
    ],
    answer: 1,
    explanation:
      'NTLM 对原口令做 Unicode + MD4 散列得 128 位值；网络认证时客户端仅用散列加密服务器随机 Challenge 生成 Response 回传，口令散列全程不入网。',
  },
  {
    id: 'q54',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: '安全工具 Mimikatz 执行 `privilege::debug` 与 `sekurlsa::logonPasswords` 能在 Win7 等旧系统提取登录明文密码，其读取的目标系统进程与关键组件是？',
    options: [
      '`explorer.exe` 与 IE 浏览器缓存',
      '`lsass.exe` 进程内存中的 WDigest SSP 缓存凭据',
      '`notepad.exe` 剪贴板缓冲区',
      '`cmd.exe` 命令行历史记录',
    ],
    answer: 1,
    explanation:
      'Windows WDigest SSP 为兼容摘要认证会将可逆加密的登录明文缓存在 `lsass.exe` 内存中，Mimikatz 逆向定位密文与密钥直接还原明文；Win10 起默认关闭该缓存。',
  },
  {
    id: 'q55',
    module: 'm7',
    type: 'tf',
    isCalc: false,
    stem: '【判断】Windows 本地安全策略中，“密码最短使用期限”设置的核心目的是与“强制密码历史”配合使用，防止用户短时间内连续修改多次密码迅速绕回旧密码。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。若密码最短使用期限为 0，用户可瞬间连续修改密码刷满“强制密码历史”队列，随即重新换回原先的旧密码。',
  },
  {
    id: 'q56',
    module: 'm7',
    type: 'tf',
    isCalc: false,
    stem: '【判断】Windows 密码复杂性策略要求：密码长度至少 6 个字符、至少包含 5 类字符中的 3 类、且不得包含三个或以上来自用户账户名中的连续字符。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。5 类字符为大写 A–Z、小写 a–z、数字 0–9、非字母数字（如 `!$#%`）及 Unicode 字符，需至少覆盖其中 3 类。',
  },

  // ==================== m8：假消息与协议栈攻击 (q57–q64) ====================
  {
    id: 'q57',
    module: 'm8',
    type: 'single',
    isCalc: false,
    stem: 'IP 源地址欺骗能够在网络层大行其道的底层协议根源是？',
    options: [
      'IPv4 报头缺少目的 IP 地址字段',
      '路由器在转发 IP 数据包时仅参考目的 IP 地址，并不验证源 IP 地址的真实性',
      'TCP 三次握手不需要任何序列号确认',
      '以太网交换机默认会修改数据包的源 IP 地址',
    ],
    answer: 1,
    explanation:
      'IP 协议转发遵循“只看目的地址、不查源地址”机制，导致攻击者可借 Raw Socket、`Libnet`、`Scapy` 或 `netwox 41` 任意填入虚假源 IP。',
  },
  {
    id: 'q58',
    module: 'm8',
    type: 'single',
    isCalc: false,
    stem: '在经典的 Off-Path IP 源地址欺骗盲攻击（攻击者 A 冒充受信任主机 B 连接目标服务器 C）中，为何必须先对受信任主机 B 实施 DoS 使其失能？',
    options: [
      '为了迫使主机 B 把管理员密码发送给攻击者 A',
      '防止主机 B 收到目标服务器 C 发来的非预期 `SYN+ACK` 后自动回复 `RST` 报文直接终止伪造连接',
      '为了获取目标服务器 C 的物理 MAC 地址',
      '因为只有对 B 实施 DoS 后，路由器才会转发源 IP 为 B 的数据包',
    ],
    answer: 1,
    explanation:
      '服务器 C 收到伪源为 B 的 SYN 后，会将 `SYN+ACK` 发给真正的 B；若 B 正常运行，未发起握手的 B 会立刻回复 `RST` 撕毁连接。因此 Off-Path 盲攻必须“DoS 压制 B + 预测 C 的 ISN”双管齐下。',
  },
  {
    id: 'q59',
    module: 'm8',
    type: 'single',
    isCalc: false,
    stem: '攻击者在局域网中同时向受害主机 A 谎称自己是默认网关、又向默认网关谎称自己是主机 A，以实施不断网的中间人嗅探（MITM）。除此之外，攻击机还必须开启哪项系统功能？',
    options: [
      '开启攻击机自身的 IP 路由转发功能',
      '关闭攻击机网卡的混杂模式',
      '在受害主机上执行 `arp -s` 静态绑定网关',
      '开启服务器端的 SYN Cookie 功能',
    ],
    answer: 0,
    explanation:
      '网关 ARP 双向投毒后，主机 A 与网关的双向数据包都会发往攻击机；攻击机必须开启 IP 路由转发才能将数据无缝透传给真实目的地，否则会直接导致受害主机断网暴露攻击。',
  },
  {
    id: 'q60',
    module: 'm8',
    type: 'single',
    isCalc: true,
    stem: '【TCP RST 盲攻复杂度】关于 TCP RST 攻击的生效条件与状态响应，下列说法错误的是？',
    options: [
      '生效必须满足四元组（源/目的 IP 与端口）完全一致，且序列号 SEQ 落在接收窗口内',
      '当接收方 TCP 处于 `SYN-RECEIVED` 状态收到有效 RST 时，退回 `LISTEN` 状态；处于 `ESTABLISHED` 时直接进入 `CLOSE` 状态',
      'Off-Path 盲猜 32 位 SEQ（$$2^{32}$$）与 16 位随机源端口（$$2^{16}$$）组合空间高达 $$2^{48}$$，工程上几乎不可行',
      '只要客户端单方面配置内核忽略一切 RST 报文，即可彻底免疫来自 On-Path 的双向 TCP RST 断连攻击',
    ],
    answer: 3,
    explanation:
      'On-Path RST 攻击者会**同时向客户端和服务器双向发送伪造 RST**，即使客户端单方面忽略 RST，服务器端一旦接受伪造 RST 关闭会话，通信依然中断。',
  },
  {
    id: 'q61',
    module: 'm8',
    type: 'single',
    isCalc: false,
    stem: '在 On-Path DNS 欺骗攻击中，受害者先后收到攻击者伪造的 DNS 应答和远端权威服务器返回的真实应答，最终按“竞赛法则”采纳了伪造结果。其决定性原因是？',
    options: [
      '攻击者位于本地通信路径上延迟更短，伪造应答比真实应答更早到达受害者，后到的真应答被丢弃',
      'DNS 协议规定总是优先采纳最后一个到达的应答包',
      'DNS 协议强制使用 TCP 三次握手并只信任局域网广播应答',
      '真实权威 DNS 服务器无法返回 A 记录',
    ],
    answer: 0,
    explanation:
      'On-Path 攻击者嗅探请求即掌握源端口、QueryID 与域名，凭借极短本地延迟抢先回复伪造 IP；客户端依据竞赛法则采纳最先到达的有效应答并丢弃后到的真实包。',
  },
  {
    id: 'q62',
    module: 'm8',
    type: 'single',
    isCalc: false,
    stem: '在 TCP/IP 分层安全协议栈中，网络互联层的 IPsec 包含 AH 与 ESP 两大核心协议，以下关于二者功能的对比正确的是？',
    options: [
      'AH 提供机密性加密，ESP 不提供机密性加密',
      'AH 提供完整性、数据源认证与抗重放（不加密）；ESP 同时提供机密性、完整性、数据源认证与抗重放',
      'AH 和 ESP 都工作在应用层，用于替代 HTTPS',
      'IPsec 仅支持 IPv4，不支持 IPv6',
    ],
    answer: 1,
    explanation:
      'IPsec 中 AH（认证头）仅保完整性、认证与抗重放，不加密载荷；ESP（封装安全载荷）则完整兼顾机密性、认证、完整性与抗重放。',
  },
  {
    id: 'q63',
    module: 'm8',
    type: 'tf',
    isCalc: false,
    stem: '【判断】ICMP 路由重定向攻击与 ARP 欺骗均可用于将攻击者推入 On-Path 位置劫持流量，但前者篡改的是主机三层路由表，后者篡改的是二层 ARP 缓存表。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。ARP 欺骗在数据链路层污染 IP-MAC 映射表，ICMP 路由重定向在网络层污染主机路由表指向虚假下一跳网关。',
  },
  {
    id: 'q64',
    module: 'm8',
    type: 'tf',
    isCalc: false,
    stem: '【判断】下一代互联网协议 IPv6 取消了 ARP 协议并大幅扩大了地址空间，但因互联网底层可信基础仍然缺失，欺骗类攻击并未彻底消失。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。IPv6 取消了 ARP 并以巨大地址空间抑制主动扫描，但课件特别指出“欺骗攻击仍然存在：互联网已经缺少可信基础”，仍需端到端加密认证。',
  },

  // ==================== m9：无线网络与移动安全 (q65–q72) ====================
  {
    id: 'q65',
    module: 'm9',
    type: 'single',
    isCalc: false,
    stem: '关于 IEEE 802.11（WiFi）无线局域网的基础机制与接入流程，下列说法正确的是？',
    options: [
      'MAC 层采用带冲突检测的 CSMA/CD 机制，与有线以太网一致',
      'SSID 指 AP 设备的物理 MAC 地址，BSSID 指用户看到的 WiFi 名称',
      'MAC 层采用 CSMA/CA，SSID 为 WiFi 名称、BSSID 为 AP 的 MAC，接入依次为信道扫描 → 认证 → 关联 → DHCP',
      '802.11 属于 WPAN 无线个域网标准，802.15 属于 WLAN 标准',
    ],
    answer: 2,
    explanation:
      '802.11（WLAN/WiFi）MAC 层用 CSMA/CA（冲突避免）；SSID 是网络名，BSSID 是 AP 的 MAC；接入四步为信道扫描→认证→关联→DHCP；802.15 是 WPAN（蓝牙/ZigBee）。',
  },
  {
    id: 'q66',
    module: 'm9',
    type: 'single',
    isCalc: false,
    stem: '下列哪一项完整概括了 802.11 无线网络因开放广播介质而面临的四大核心安全威胁？',
    options: [
      '窃听、注入、信道抢占/干扰、身份假冒',
      '栈溢出、堆溢出、整型溢出、格式化字符串溢出',
      'SQL 注入、存储型 XSS、反射型 XSS、网页木马',
      '病毒、蠕虫、木马、逻辑炸弹',
    ],
    answer: 0,
    explanation:
      '802.11 无线电波无明确边界、共享介质且难溯源，核心四大安全威胁为：窃听、注入、信道抢占/干扰与身份假冒。',
  },
  {
    id: 'q67',
    module: 'm9',
    type: 'single',
    isCalc: false,
    stem: '某企业管理员为图省事，在开放式 WiFi 上仅开启了“MAC 地址过滤”和“禁止广播 SSID（隐藏网络）”。这种防护为什么不足以保障无线安全？',
    options: [
      '因为开启 MAC 过滤会导致所有合法设备无法获取 DHCP 地址',
      '因为无线帧头中的 MAC 地址明文传输可直接抓包伪造绕过，且合法终端重连/探测时仍可被动捕获隐藏的真实 SSID',
      '因为只有 WPA2 路由器支持 MAC 地址过滤',
      '因为隐藏 SSID 会强制路由器回退为有线通信模式',
    ],
    answer: 1,
    explanation:
      '802.11 帧头源/目的 MAC 全程明文，嗅探合法 MAC 后修改网卡 MAC 即可绕过过滤；隐藏 SSID 仅停发 Beacon 名称，合法终端重连仍会暴露真实 SSID（Kismet 等工具可被动发现）。',
  },
  {
    id: 'q68',
    module: 'm9',
    type: 'single',
    isCalc: false,
    stem: '对比 WEP、WPA 与 WPA2 三代无线加密协议的底层密码体制，完全对应的是？',
    options: [
      'WEP 用 AES/CCMP；WPA 用 DES；WPA2 用 RC4',
      'WEP 用 RC4 + 24 位明文 IV + CRC32；WPA 用 TKIP（RC4 + 动态重密钥）；WPA2 用 802.11i（AES / CCMP）',
      'WEP 用 MD4；WPA 用 SHA-256；WPA2 仅用 MAC 过滤',
      '三者底层均采用完全相同的静态 24 位密钥流算法',
    ],
    answer: 1,
    explanation:
      'WEP = RC4 + 24 位明文 IV + CRC32；WPA = 过渡方案 TKIP（RC4 + Rekeying）；WPA2 = IEEE 802.11i 标准，采用高强度 AES / CCMP 算法。',
  },
  {
    id: 'q69',
    module: 'm9',
    type: 'single',
    isCalc: true,
    stem: '【WEP 破解分析】WEP 协议的初始化向量（IV）仅 24 位明文传输（空间 $$2^{24}$$ 必然重复），且 802.11 SNAP 标头首字节恒定为 `0xAA`。采用 PTW 攻击以 50% 概率破解 WEP 密钥大约需要捕获多少完整报文？',
    options: [
      '约 600 万个 IV 报文',
      '约 70 万个 IV 报文',
      '约 4 万个完整报文',
      '约 10 亿个完整报文',
    ],
    answer: 2,
    explanation:
      'WEP 破解算法效率飞跃：2001 年 FMS 需约 600 万 IV → 2004 年 KoreK 降至 70 万 IV → 2007 年 **PTW 攻击仅需约 4 万完整报文**即可恢复密钥。',
  },
  {
    id: 'q70',
    module: 'm9',
    type: 'single',
    isCalc: false,
    stem: '在移动端与 IoT 恶意代码典型案例中，针对“xHelper、XcodeGhost、Mirai”三者特征的准确匹配是？',
    options: [
      'xHelper 是 iOS 供应链攻击；XcodeGhost 是 IoT 僵尸网络；Mirai 是 Android 脏牛病毒',
      'xHelper 是利用 Dirty COW（CVE-2016-5195）提权保活的 Android NDK 木马；XcodeGhost 是 iOS 供应链/水坑攻击；Mirai 是感染弱口令设备的 IoT 僵尸网络',
      '三者全部都是运行在 Windows Server 上的桌面端宏病毒',
      '三者均仅通过有线以太网 ARP 欺骗传播',
    ],
    answer: 1,
    explanation:
      '精确对应：xHelper（Android Native + Dirty COW CVE-2016-5195 顽固保活）、XcodeGhost（iOS 非官方编译器供应链污染）、Mirai（扫描默认弱口令摄像头/路由器的 IoT 僵尸网络）。',
  },
  {
    id: 'q71',
    module: 'm9',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在 Aircrack-ng 无线审计工具套件中，`aireplay-ng -0` 用于发动 Deauth 强制解除认证攻击，`-3` 用于 ARP-request 重放以快速激发大量含不同 IV 的数据包。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。`aireplay-ng` 六大模式：`-0` Deauth、`-1` FakeAuth 伪关联、`-2` 交互注入、`-3` ARP 重放放大、`-4` ChopChop、`-5` Fragment。',
  },
  {
    id: 'q72',
    module: 'm9',
    type: 'tf',
    isCalc: false,
    stem: '【判断】即使无线网络启用了 WPA2-PSK 加密，若管理员设置的预共享密码过于简单（如常见弱口令），攻击者抓取四次握手包后依然可以通过离线字典攻击将其破解。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。WPA2 的 AES/CCMP 加密本身强度很高，但个人版（WPA2-PSK）依赖预共享口令派生密钥，若口令薄弱仍面临离线字典/GPU 爆破风险；企业级应部署 802.1X + RADIUS 认证。',
  },
];
