import type { PracticeQuestion } from '@/types/subject';

/** 深度扩充新增期末练习题（q73–q90，每模块新增 2 题，覆盖 kp51–kp57 与代码/计算/现代攻防对抗） */
export const QUESTIONS_EXTRA: PracticeQuestion[] = [
  // ==================== m1 (q73–q74) ====================
  {
    id: 'q73',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '在 2009 年“大小姐”木马案中，法院首次适用《刑法》修正案（七）第 285 条新增条款追究了编写并出售木马程序团伙的刑事责任，该新增第 3 款对应的罪名行为是？',
    options: [
      '仅针对入侵国防军工计算机系统的行为定罪',
      '提供专门用于侵入、非法控制计算机信息系统的程序、工具罪',
      '仅针对物理剪断光纤线路的行为定罪',
      '侵犯计算机软件著作权罪',
    ],
    answer: 1,
    explanation:
      '2009 年《刑法修正案（七）》在第 285 条新增第 2 款（非法获取数据/控制罪）与第 3 款（提供专门侵入、非法控制程序/工具罪），“大小姐”案成为全国首例援引该条款起诉的案例。',
  },
  {
    id: 'q74',
    module: 'm1',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在安全漏洞生命周期中，“0day 漏洞”指厂商补丁已发布一年以上但管理员仍未修补的已知漏洞，“1day 漏洞”则指尚未公开的未知漏洞。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。恰恰相反：0day 指官方尚未知晓或补丁尚未发布的未知漏洞；补丁公布后利用未及时修复主机发起的攻击称为 1day 攻击（如 2017 年 WannaCry 爆发距微软发布 MS17-010 补丁已近两月）。',
  },

  // ==================== m2 (q75–q76) ====================
  {
    id: 'q75',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '使用 `tcpdump` 在抓包阶段仅捕获“设置了 SYN 标志但未设置 ACK 标志”的新建 TCP 连接请求，以下哪项说明了捕获过滤器与 Wireshark 显示过滤器的正确差异？',
    options: [
      '两者语法完全相同，都可以直接写入 `http.request.method == "POST"`',
      '捕获过滤器采用 BPF 语法并在内核抓包入口生效（如 `tcp port 80`）；显示过滤器在界面展示层对已捕获报文筛选',
      '捕获过滤器只能在离线打开 `.pcap` 文件后使用',
      'Wireshark 的 NetFlow 模块会自动解密所有 HTTPS 会话明文',
    ],
    answer: 1,
    explanation:
      'BPF 捕获过滤器工作在底层 libpcap/WinPcap 抓包入口，减少内存与磁盘写入；显示过滤器支持协议字段精细匹配（如 `http.request.method == "POST"`），语法不同且生效时机不同。',
  },
  {
    id: 'q76',
    module: 'm2',
    type: 'tf',
    isCalc: false,
    stem: '【判断】交换式网络下，向目标主机发送“目标 IP 正确、但目标 MAC 略微异常”的 ICMP 报文若收到响应，可作为辅助检测该主机网卡可能处于混杂模式嗅探的依据。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。正常网卡在硬件层会直接丢弃目的 MAC 不匹配的帧；处于混杂模式的网卡将其全部上交内核，部分系统协议栈会因 IP 匹配而误回复响应。',
  },

  // ==================== m3 (q77–q78) ====================
  {
    id: 'q77',
    module: 'm3',
    type: 'single',
    isCalc: true,
    stem: '【反射放大倍数计算】某 UDP 反射放大攻击中，攻击者伪造受害者源 IP 向反射服务器发送 60 字节的请求报文（如早期 NTP `monlist`），服务器向受害者返回了总计 3000 字节的响应数据。则该次反射的带宽放大倍数为？',
    options: [
      '10 倍',
      '30 倍',
      '50 倍',
      '100 倍',
    ],
    answer: 2,
    explanation:
      '带宽放大倍数 $$B = \\frac{3000}{60} = 50$$ 倍。早期未加固的 NTP `monlist`、DNS `ANY` 与 Memcached UDP 接口均存在极高放大倍数，防御需禁用反射指令并在路由器启用源地址验证（BCP 38 / Egress 过滤）。',
  },
  {
    id: 'q78',
    module: 'm3',
    type: 'tf',
    isCalc: false,
    stem: '【判断】Linux 服务器通过配置 `sysctl -w net.ipv4.tcp_syncookies=1` 开启 SYN Cookie 后，在遭遇 SYN Flood 攻击时能够避免在首个 SYN 阶段耗尽半连接队列内存。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。启用 `tcp_syncookies` 后，内核在半连接队列吃紧时延迟分配 TCB，将连接参数加密哈希为 Cookie 装入 `SYN/ACK` 序列号，仅在合法 `ACK = Cookie + 1` 回传验证通过后才建立连接。',
  },

  // ==================== m4 (q79–q80) ====================
  {
    id: 'q79',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '当操作系统与硬件同时启用了 **DEP/NX（堆栈不可执行）** 后，攻击者为了不向栈中注入新代码却依然能够执行任意攻击逻辑，最经典的绕过技术是？',
    options: [
      '在栈上放置更多 `0x90` NOP Sled 空指令',
      'ROP（面向返回编程）：串联现有可执行代码段中以 `ret` 结尾的短指令片段（Gadget）',
      '把 `strcpy` 替换为 `gets`',
      '将小端序地址改为大端序',
    ],
    answer: 1,
    explanation:
      'DEP/NX 阻止了栈/堆数据页上直接执行 Shellcode（即便前面铺了 NOP Sled 也会异常中止）；ROP 利用程序或系统库已有 `.text` 可执行代码段中以 `ret` 结尾的 Gadget 地址链在栈上拼接执行流程，从而绕过 NX。',
  },
  {
    id: 'q80',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '在 Linux GCC 生产安全编译中，下列哪组防护机制分别对应“拦截栈帧返回地址覆写”与“随机化库/栈加载基址防硬编码 Gadget”？',
    options: [
      'Stack Canary（`-fstack-protector-strong`）与 ASLR（配合 `-fPIE -pie`）',
      'NX（不可执行）与 NOP Sled',
      'UAF（释放后使用）与 Heap Spray',
      'Little-Endian 与 Big-Endian',
    ],
    answer: 0,
    explanation:
      'Stack Canary 在局部缓冲区与返回地址间插入随机值校验以拦截栈覆盖；ASLR（结合可执行文件 `-fPIE -pie`）随机化内存映射基址以增加 ROP Gadget 地址猜测难度。',
  },

  // ==================== m5 (q81–q82) ====================
  {
    id: 'q81',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '用户刚刚登录网银站点且未注销，随后误点黑客邮件中的恶意网页，该页面内嵌自动提交的隐藏 `<form>` 指向银行转账接口。该攻击类型及最有效的服务端防御组合是？',
    options: [
      'SQL 注入；使用 `HTMLEncode()`',
      'CSRF 跨站请求伪造；使用随机 Anti-CSRF Token + Cookie `SameSite=Lax/Strict` + 校验 `Origin`/`Referer`',
      '存储型 XSS；关闭 ICMP 广播转发',
      '路径遍历；禁用 `xp_cmdshell`',
    ],
    answer: 1,
    explanation:
      'CSRF 利用浏览器向目标域名发请求时自动携带 Cookie 的特性代发敏感请求；通过不可预测的 Anti-CSRF Token、`SameSite` Cookie 属性及 `Origin`/`Referer` 校验可有效阻断。',
  },
  {
    id: 'q82',
    module: 'm5',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在 Java Web 开发中使用 JDBC `PreparedStatement` 参数化查询（如 `WHERE username = ?`）并将用户输入通过 `setString()` 绑定，能够从语法树层面隔离代码与数据，根治 SQL 注入。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。预编译 SQL 会提前解析并固化查询语法树，后续绑定参数仅被当作纯字面量数据，无法篡改 SQL 结构（无论是字符型还是整型注入）。',
  },

  // ==================== m6 (q83–q84) ====================
  {
    id: 'q83',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '在 Linux 内核级 Rootkit 隐藏技术中，若攻击者想让 `ls` 命令看不见恶意文件、且让 `lsmod` 看不见自身内核模块，分别通常采用哪种手段？',
    options: [
      '修改 `/etc/hosts` 与删除 `autoexec.bat`',
      'Hook `sys_getdents64` 过滤目录项；Hook `sys_query_module` 或直接从内核模块链表摘除（`list_del`）',
      '将 `SHOWALL` 注册表键值设为 1',
      '修改 `HKCR\\txtfile\\shell\\open\\command`',
    ],
    answer: 1,
    explanation:
      '课件第六章（p59–61）明确说明：`ls` 底层依赖 `sys_getdents64` 获取目录项；`lsmod` 依赖 `sys_query_module` 或内核模块链表，摘除链表节点即可隐藏模块。',
  },
  {
    id: 'q84',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '商业杀毒软件中的“损害清除服务（DCS）”包含损害清除引擎（DCE）和模板（DCT）。为什么有时杀毒软件明确检出活跃木马却提示“无法删除或清除”？',
    options: [
      '因为计算机没有连接打印机',
      '因为 Windows 锁定了已运行进程映像与已加载 DLL，且新木马可能未收录至 DCS 的清除模板（DCT）中',
      '因为杀毒软件只能在 Linux 系统中删除文件',
      '因为病毒文件一定保存在只读光盘里',
    ],
    answer: 1,
    explanation:
      'Windows 禁止直接改动已加载的进程与 DLL 文件；需重启进入安全模式或使用专门内核工具终止进程、脱钩 DLL 并恢复被改注册表后彻底清除。',
  },

  // ==================== m7 (q85–q86) ====================
  {
    id: 'q85',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: '在 Linux `/etc/shadow` 文件的 `alice:$6$xyz$hash...:19500:0:99999:7:::` 记录中，第 2 个冒号分隔字段 `$6$xyz$hash...` 开头标识 `$6$` 代表的口令哈希算法是？',
    options: [
      'MD5',
      'Blowfish',
      'SHA-256',
      'SHA-512（带随机盐值 `xyz`）',
    ],
    answer: 3,
    explanation:
      'Linux `/etc/shadow` 哈希算法前缀规范：`$1$` = MD5，`$2a$`/`$2b$` = bcrypt/Blowfish，`$5$` = SHA-256，**`$6$` = SHA-512**，`$y$` = yescrypt；其后 `xyz` 为该账户独立随机盐值。',
  },
  {
    id: 'q86',
    module: 'm7',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在现代口令存储设计中，直接使用快速无盐哈希（如裸 MD5 或裸 SHA-256）已极不安全，应采用加盐慢哈希算法（如 Argon2id、bcrypt 或 PBKDF2）显著抬高离线 GPU 暴力破解成本。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。裸快速哈希不仅惧怕通用彩虹表，而且在现代 GPU 上每秒可计算数百亿次；加盐（Salt）瓦解彩虹表，慢哈希/内存硬化算法（PBKDF2/scrypt/bcrypt/Argon2）显著压制暴力吞吐。',
  },

  // ==================== m8 (q87–q88) ====================
  {
    id: 'q87',
    module: 'm8',
    type: 'single',
    isCalc: true,
    stem: '【Kaminsky 生日攻击概率】某老旧递归 DNS 服务器仅依赖 16 位事务 ID（$$N = 2^{16} = 65{,}536$$）校验应答且固定源端口。按生日近似 $$k_{50\\%} \\approx 1.177\\sqrt{N}$$ 计算，大约需要多少次碰撞尝试即可达到 50% 命中概率？',
    options: [
      '约 16 次',
      '约 302 次',
      '约 32,768 次',
      '约 65,536 次',
    ],
    answer: 1,
    explanation:
      '由 $$P \\approx 1 - e^{-k^2/(2N)}$$ 解得 50% 概率阈值 $$k_{50\\%} \\approx 1.177 \\times \\sqrt{65536} = 1.177 \\times 256 \\approx 301.3 \\approx 302$$ 次！现代 DNS 引入源端口随机化（16 位）将 $$N$$ 扩至 $$2^{32}$$ 并部署 DNSSEC 根治。',
  },
  {
    id: 'q88',
    module: 'm8',
    type: 'single',
    isCalc: false,
    stem: '在针对 HTTPS 网站的 MITM 攻击中，攻击者利用 SSL Strip（SSL 剥离）将服务端返回的所有 `https://` 链接降级重写为明文 `http://` 发给用户。以下哪项 HTTP 响应头能从浏览器端根治该首跳降级攻击？',
    options: [
      '`Access-Control-Allow-Origin: *`',
      '`Strict-Transport-Security`（HSTS，强制浏览器仅使用 HTTPS 通信）',
      '`X-Powered-By: PHP`',
      '`Cache-Control: public`',
    ],
    answer: 1,
    explanation:
      'HSTS 响应头（如 `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`）强制浏览器在缓存期内自动把明文 `http://` 升级为 `https://` 直连，彻底阻止 SSL Strip 降级劫持。',
  },

  // ==================== m9 (q89–q90) ====================
  {
    id: 'q89',
    module: 'm9',
    type: 'single',
    isCalc: false,
    stem: '2017 年披露的 **KRACK 攻击（Key Reinstallation Attack）** 能够威胁使用 WPA2 协议的旧版终端，其核心攻击触发点是？',
    options: [
      '破解了 AES-128 的底层 S 盒数学结构',
      '利用四次握手重传机制拦截 Msg 4 ACK，迫使 AP 重发 Msg 3，导致存在漏洞的客户端重装 TK 并将加密计数器 Nonce 归零重置',
      '通过物理剪断 WiFi 天线实现离线解密',
      '要求攻击者必须事先通过社会工程学获取用户的 WiFi 明文密码',
    ],
    answer: 1,
    explanation:
      'KRACK 攻击无需知晓 WiFi 密码，也未攻破 AES 数学本身；它借四次握手重传状态机缺陷诱导客户端重复安装临时密钥 TK 并归零 Nonce，引发密钥流重用进而解密或伪造数据。',
  },
  {
    id: 'q90',
    module: 'm9',
    type: 'single',
    isCalc: false,
    stem: '在蓝牙（IEEE 802.15.1）安全威胁中，攻击者无需配对认证即可利用蓝牙漏洞向受害者手机推送控制指令并窃取通讯录/短信的经典威胁组合是？',
    options: [
      'SQL 注入与 XSS 蠕虫',
      'Bluesnarfing（未授权窃密）与 Bluebugging（接管 AT 指令远控）',
      'SYN Flood 与 Land 攻击',
      'Smurf 与 Fraggle 攻击',
    ],
    answer: 1,
    explanation:
      '蓝牙常见四大威胁：Bluejacking（匿名推骚扰消息）、Bluesnarfing（未授权窃取通讯录/短信）、Bluebugging（接管 AT 指令远程操控）、BlueBorne（免配对内存破坏接管）。',
  },
];
