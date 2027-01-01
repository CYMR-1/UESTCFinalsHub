import type { SvgNodeDetail } from '@/types/subject';

/** 新增 24 张 SVG 图解的热点节点点击详解字典 */
export const EXTRA_SVG_NODE_DETAILS: Record<string, SvgNodeDetail[]> = {
  kp04: [
    {
      match: '鱼叉钓鱼邮件',
      title: '阶段 1：社工突破（钓鱼邮件三类欺骗）',
      desc: '利用紧迫感与权威冒充诱骗目标回复账密、点击高仿登录页或打开带毒附件；部署邮件网关 SPF/DKIM 与常态化演练可显著压低点击率。',
    },
    {
      match: '漏洞渗透植入',
      title: '阶段 2：系统漏洞利用（如 IE 0day）',
      desc: '借助浏览恶意页触发浏览器或插件内存破坏漏洞静默落地木马；及时打补丁与现代多进程浏览器沙箱是最有效阻断层。',
    },
    {
      match: '加密 C&C',
      title: '阶段 3–5：隐蔽回连、邮箱扩散与窃密',
      desc: '反弹连接穿透入站防火墙后，通过 Man-in-the-Mailbox 伪装同事进一步扩散，最终加密分块窃取高价值源码与资料。',
    },
  ],
  kp06: [
    {
      match: '递归查询',
      title: '递归查询（客户端 → 本地 DNS）',
      desc: '客户端只发送 1 次请求，要求本地递归 DNS 服务器负责到底并直接返回最终 IP 或错误码。',
    },
    {
      match: ['根域名', '顶级域', '权威 DNS'],
      title: '迭代查询（本地 DNS → 根 / TLD / 权威）',
      desc: '各级服务器只返回下一跳权威服务器指引，由本地 DNS 逐级追问直至拿到目标 A 记录。',
    },
    {
      match: ['Registrant', 'Registrar', 'Registry'],
      title: '域名 3R 注册体系',
      desc: '顺序不可逆：Registrant（注册人）→ Registrar（注册商）→ Registry（顶级域注册局，如 CNNIC/VeriSign）。',
    },
  ],
  kp07: [
    {
      match: '第 1 跳',
      title: 'TTL = 1 归零触发 ICMP Time Exceeded',
      desc: '每经过一台三层路由器 TTL 减 1，归零后路由器丢弃数据包并返回超时差错报文，从而逐跳暴露路径 IP。',
    },
    {
      match: '目标主机',
      title: '到达终点响应',
      desc: 'Linux `traceroute` 默认向冷门 UDP 高端口发包，终点返回 `ICMP Port Unreachable`；Windows `tracert` 默认发 ICMP Echo，终点返回 Echo Reply。',
    },
  ],
  kp14: [
    {
      match: '死 Ping',
      title: '死 Ping（Ping of Death）',
      desc: '通过分片构造重组后超过 IPv4 理论上限 65535 字节（64 KB）的超大 ICMP 包，导致早期内核缓冲区溢出或崩溃。',
    },
    {
      match: '泪滴',
      title: '泪滴攻击（Teardrop）',
      desc: '构造偏移量相互重叠的 IP 分片（如 0–36 与 24–27 字节），诱发早期协议栈分片重组长度下溢死机。',
    },
    {
      match: 'Land',
      title: 'Land 攻击（自环空连接）',
      desc: '把 TCP SYN 包的源 IP/端口与目的 IP/端口均填为受害者自身地址，令其向自己发 SYN-ACK 形成死环。',
    },
  ],
  kp15: [
    {
      match: 'Smurf',
      title: 'Smurf / Fraggle 广播放大',
      desc: '伪造受害者源 IP 向定向广播地址发 ICMP Echo（Smurf）或 UDP Echo（Fraggle）；防线是路由器禁用 `no ip directed-broadcast`。',
    },
    {
      match: ['DNS', 'NTP'],
      title: 'DNS ANY（~50×）与 NTP monlist（~556×）',
      desc: '无连接 UDP 查询响应高度不对称；应禁用开放递归与 `monlist` 查询（`disable monitor`）。',
    },
    {
      match: 'Memcached',
      title: 'Memcached 超高倍数放大（UDP 11211）',
      desc: '极端情况下请求数字节即可诱发数百 KB 响应（放大 >10,000×）；生产须绑定 `127.0.0.1` 并设 `-U 0` 关闭 UDP。',
    },
  ],
  kp17: [
    {
      match: '堆 (Heap)',
      title: '堆空间（进程共享，向高地址生长）',
      desc: '存放 `malloc`/`new` 动态分配的对象与数组，需程序员手动 `free`/`delete[]` 释放，否则产生内存泄漏。',
    },
    {
      match: '栈 (Stack)',
      title: '栈空间（线程独享，向低地址生长）',
      desc: '存放函数参数、返回地址、旧 EBP 与局部变量（含指针变量 `p` 本身），由编译器自动压弹出栈维护。',
    },
    {
      match: 'PEB / TEB',
      title: 'Windows PEB 与 TEB 关键环境块',
      desc: '位于 `0x7FFFFFFF` 以下用户空间：PEB 每进程一个（Win 2000 固定 `0x7FFDF000`），TEB 每线程 4KB 向下扩展（从 `0x7FFDE000` 起）。',
    },
  ],
  kp21: [
    {
      match: '悬空指针',
      title: 'UAF（Use-After-Free）成因',
      desc: '`free(o)` 释放内存后未将指针置 `NULL`；攻击者随即申请同等大小堆块覆盖原内存内容并伪造函数指针即可在 `o->fn()` 时劫持控制流。',
    },
    {
      match: '运算溢出',
      title: '16 位运算溢出诱发 `malloc(0)`',
      desc: '`short size = 0x8000` 执行 `size * 2` 时高位溢出回绕为 `0x0000`，仅分配极小空间却按原大小写入数据。',
    },
  ],
  kp22: [
    {
      match: '%n',
      title: '`%n` 唯一写入型格式化占位符',
      desc: '不向屏幕打印任何字符，而是把此前已输出的字节总数写入对应指针指向的内存单元，配合宽度修饰符可精确篡改返回地址或 GOT。',
    },
    {
      match: '额外栈数据',
      title: '越界读栈泄露 Canary 与 ASLR 基址',
      desc: '连续构造 `%p.%p.%p` 在无界读取栈内存时可窃取 Stack Canary 值与共享库返回地址，常作为绕过 ASLR 的信息泄露前置步骤。',
    },
  ],
  kp25: [
    {
      match: '① 正常查询 WHERE 子树',
      title: '正常登录 WHERE 子树（双条件合取）',
      desc: '预期语法结构要求用户名与口令两个子条件同时成立，任何单条件为假均会拒绝认证。',
    },
    {
      match: 'AND',
      title: '逻辑 `AND` 根节点（合法结构）',
      desc: '正常查询与预编译查询的 AST 根节点均为 `AND`，确保账号匹配与口令核验缺一不可。',
    },
    {
      match: "user = 'alice'",
      title: '正常用户名比较节点',
      desc: '合法用户输入 `alice` 仅充当字符串比较右侧的数据值，不破坏单引号界限。',
    },
    {
      match: "passwd = '***'",
      title: '正常口令校验叶子节点',
      desc: '位于 `AND` 右侧分支；一旦注入把根节点改为 `OR` 或用 `-- ` 注释掉此分支，口令校验即失效。',
    },
    {
      match: '② 注入后 AST 变造（恒真!）',
      title: '动态拼接导致 SQL 语法树变造',
      desc: '攻击者输入的单引号提前闭合字符串字面量，随后注入的 `OR \'1\'=\'1\'` 直接提升为语法树逻辑分支，使整句恒真绕过认证。',
    },
    {
      match: 'OR',
      title: '逻辑 `OR` 劫持根节点',
      desc: '注入关键字 `OR` 取代了原本的 `AND` 优先级成为顶层分支，左侧为假时仍可凭右侧永真条件直接登录。',
    },
    {
      match: "user='huang'",
      title: '提前闭合的左分支条件',
      desc: '攻击者在 `huang` 后主动插入单引号强行结束字符串参数，为后续拼接 SQL 关键字腾出语法位置。',
    },
    {
      match: "'1'='1'",
      title: '永真右分支 `\'1\'=\'1\'`（短路认证）',
      desc: '恒成立布尔表达式配合 `OR` 直接让 `WHERE` 子句对首条记录（常为管理员）返回真，彻底绕过密码校验。',
    },
    {
      match: '③ 预编译参数化（锁死 AST）',
      title: 'JDBC `PreparedStatement` 锁死 AST',
      desc: '预编译阶段已完成语法树解析，后续通过占位符 `?` 传入的用户输入永远只作为数据叶子处理，绝不可能改变 SQL 结构。',
    },
    {
      match: 'user = ?',
      title: '占位符 `?` 绑定的字面量参数',
      desc: '即使传入 `"huang\' OR \'1\'=\'1"`，数据库也只会按纯文本字面量查找同名账号，彻底阻断语法树变造。',
    },
    {
      match: 'passwd = ?',
      title: '独立的口令参数占位符',
      desc: '与用户名占位符严格隔离，无法被单引号或注释符 `-- ` 截断跳过；生产中仍需对口令做加盐慢哈希校验。',
    },
  ],
  kp28: [
    {
      match: 'DOM-based',
      title: 'DOM-based XSS（前端 Source → Sink）',
      desc: '后端响应本身完全干净，但前端 JS 把 `location.hash` 等不可信输入直接送入 `innerHTML` 或 `document.write` 导致本地执行恶意脚本。',
    },
    {
      match: 'Source',
      title: 'DOM XSS 不可信输入源（Source）',
      desc: '包括 `location.hash`、`location.search`、`document.referrer` 等可由 URL 或外部控制的浏览器端数据入口。',
    },
    {
      match: 'Sink',
      title: 'DOM XSS 危险渲染汇聚点（Sink）',
      desc: '`innerHTML`、`outerHTML`、`document.write` 与 `eval()` 会把字符串当作 HTML/JS 解析执行，极易触发本地脚本注入。',
    },
    {
      match: 'textContent',
      title: '前端根治：`textContent` + CSP',
      desc: '展示纯文本数据时一律使用 `textContent` / `innerText` 而非 `innerHTML`，并配置 CSP 响应头拦截未授权脚本。',
    },
    {
      match: '恶意站点',
      title: 'CSRF 恶意诱导站点（隐藏表单）',
      desc: '第三方页面内嵌隐藏自动提交的 `<form>`，无需在目标站注入 JS 即可借受害者浏览器向银行接口发起 `POST` 请求。',
    },
    {
      match: '已登录受害者浏览器',
      title: 'CSRF 关键跳板：Cookie 自动携带',
      desc: '浏览器向目标域名发跨站请求时会自动附带已登录会话 Cookie；设置 `SameSite=Lax/Strict` 可直接截断该路径。',
    },
    {
      match: '银行站点',
      title: '目标站缺陷：仅凭 Cookie 鉴权',
      desc: '服务端未校验随机 Anti-CSRF Token 与 `Origin`/`Referer` 请求头，把跨站伪造请求误判为受害者本人的合法操作。',
    },
  ],
  kp29: [
    {
      match: '真实官方域名',
      title: '合法官方域名（拉丁字母 `a`）',
      desc: '正常 `paypal.com` 使用 ASCII 拉丁字符 `U+0061`，核对地址栏与手动访问官方书签是防钓鱼基础习惯。',
    },
    {
      match: '视觉假冒域名',
      title: '视觉同形假域名（西里尔字母 `а`）',
      desc: '攻击者将拉丁 `a`（`U+0061`）替换为外观完全一致的西里尔字母 `а`（`U+0430`），肉眼几乎无法察觉差异。',
    },
    {
      match: 'Punycode',
      title: 'IDN 同形异义真实解析（RFC 3492）',
      desc: '国际化域名在 DNS 查询前会转码为 `xn--` 开头的 Punycode 字符串（如 `xn--pypal-4ve.com`），现代浏览器会对此显示警告。',
    },
    {
      match: '受害者正常浏览器',
      title: '网页木马受害端（免点击浏览触发）',
      desc: 'Drive-by Download 不要求用户主动下载或确认运行，只要浏览器/插件存在未修补漏洞即可在访问页面瞬间被侵入。',
    },
    {
      match: '隐藏',
      title: '被黑门户挂马：`0×0` 隐藏 `<iframe>`',
      desc: '攻击者常先攻陷正规高流量站点并植入不可见的零宽高 `<iframe>`，悄然将访客导流至后台网马分发页。',
    },
    {
      match: '网马漏洞分发页',
      title: '浏览器与插件漏洞分发页',
      desc: '按访客浏览器指纹精准下发对应 Exploit（如历史经典 MS06-014、MS07-017 ANI 动画光标漏洞）穿透进程。',
    },
    {
      match: '静默落地木马',
      title: '木马静默落地与沙箱/补丁阻断',
      desc: '最终释放窃密或远控木马；开启系统与浏览器自动更新、采用多进程沙箱隔离与杀软实时监控可有效拦截。',
    },
  ],
  kp33: [
    {
      match: '全反弹端口',
      title: '全反弹端口穿透 NAT 与入站防火墙',
      desc: '由内网被控端主动向外连接攻击者监听的 TCP 80/443 端口，但缺点是直接暴露控制端公网 IP。',
    },
    {
      match: 'ICMP',
      title: 'ICMP 隧道无端口隐蔽通信',
      desc: '把指令与窃密数据藏入 ICMP Echo 报文数据区，不新增任何 TCP/UDP 监听端口，令普通 `netstat` 排查难以察觉。',
    },
  ],
  kp34: [
    {
      match: '内核级 Rootkit',
      title: 'Linux LKM vs 非 LKM Rootkit',
      desc: 'LKM 通过可加载内核模块接口注入 Ring 0；非 LKM 在内核禁模块时直接读写 `/dev/mem`、`/dev/kmem` 改写内核内存。',
    },
    {
      match: '恶意 Hook 函数',
      title: '系统调用拦截与模块摘链',
      desc: '拦截 `sys_getdents64` 过滤隐藏文件，修改 `tcp4_seq_show` 隐藏网络连接，用 `list_del` 摘除模块链表令 `lsmod` 彻底失明。',
    },
  ],
  kp36: [
    {
      match: ['链首', '链尾'],
      title: '彩虹表压缩存储原理',
      desc: '通过哈希函数 `H` 与归约函数 `R` 交替迭代生成长链，磁盘仅需保存 `(链首, 链尾)` 对即可覆盖海量明文空间，大幅节省空间换取破解速度。',
    },
    {
      match: 'Salt',
      title: '随机盐值彻底瓦解通用彩虹表',
      desc: '每个用户拥有唯一随机盐值后，即使口令同为 `123456` 最终摘要也截然不同，叠加 Argon2id/bcrypt 慢哈希更可压制 GPU 爆破速度。',
    },
  ],
  kp38: [
    {
      match: 'SHA-512',
      title: 'Linux `/etc/shadow` 哈希格式标识',
      desc: '第 2 字段由 `$算法ID$盐值$摘要` 构成：`$1$`=MD5、`$2a$`/`$2b$`=bcrypt、`$5$`=SHA-256、`$6$`=SHA-512、`$y$`=yescrypt。',
    },
    {
      match: '最短天',
      title: '最短与最长使用期限联动',
      desc: '第 4 字段最短改密天数配合密码历史策略使用，防止用户短时间内连续改密绕回旧口令；第 5 字段设为 `99999` 表示近似永不过期。',
    },
  ],
  kp43: [
    {
      match: '攻击机 A',
      title: '`netwox 86` 伪造 ICMP Redirect（Type 5）',
      desc: '冒充合法默认网关向受害主机下发 `/32` 高优先级主机路由（Metric=1），开启转发并禁 `send_redirects` 防止回弹告知真网关。',
    },
    {
      match: '受害主机 B',
      title: '对比 ARP 欺骗与 ICMP 重定向',
      desc: 'ARP 欺骗篡改二层 IP-MAC 缓存表，ICMP 重定向篡改三层主机路由表（可用 Windows `route print` 直接对比劫持前后差异）。',
    },
  ],
  kp44: [
    {
      match: '双向伪造',
      title: '为何客户端单方面忽略 RST 无效？',
      desc: 'On-Path RST 攻击者同时向客户端与服务器双方发送伪造 RST（如 `netwox 78`），只要服务器接收并进入 `CLOSE` 状态，会话同样中断。',
    },
    {
      match: '会话劫持',
      title: 'TCP 会话劫持与 ACK 风暴',
      desc: '在已认证会话中按准确 `SEQ`/`ACK` 注入伪造数据报文；因服务端推进 `ACK` 与真客户端不一致，若未抑制真客户端将引发 ACK 失同步风暴。',
    },
  ],
  kp49: [
    {
      match: 'SNAP 0xAA',
      title: '已知明文突破口：SNAP 首字节 `0xAA`',
      desc: '802.11 数据帧 SNAP 标头首字节恒定 `0xAA`，用 `密文[0] XOR 0xAA` 即可恢复 RC4 密钥流首字节，再结合 24 位明文 IV 做统计学相关求解。',
    },
    {
      match: 'PTW',
      title: 'WEP 破解报文量断崖下降',
      desc: '从 2001 年 FMS（600 万 IV）→ 2004 年 KoreK（70 万 IV）→ 2007 年 PTW（仅约 4 万完整报文），配合 `aireplay-ng -3` ARP 重放可分钟级秒破。',
    },
  ],
  kp50: [
    {
      match: '现场收集层',
      title: '高低交互移动蜜罐诱捕',
      desc: '低交互蜜罐模拟蓝牙/WiFi 接口低成本捕获常见样本，高交互蜜罐提供真实运行环境诱捕新型未知恶意代码。',
    },
    {
      match: 'API Hooking',
      title: '终端轻量级实时监控',
      desc: '针对移动终端算力与电量有限的特点，终端仅运行高效多模式特征码匹配与 API Hooking 行为拦截，重度分析下沉至分析中心。',
    },
  ],
  kp51: [
    {
      match: '封闭持有',
      title: '0day 窗口期（官方补丁尚未发布）',
      desc: '攻击者掌握未公开漏洞并封闭持有用于 APT 定向攻击，防守方难以靠特征码与官方补丁防范。',
    },
    {
      match: '大爆发',
      title: '1day 爆发期（如 2017 WannaCry）',
      desc: '微软 3.14 发布 MS17-010 补丁后近两月，5.12 仍因海量终端未修复导致全球 30 万台设备中招。',
    },
  ],
  kp52: [
    {
      match: '交换式网络',
      title: '突破交换机单播隔离',
      desc: 'Hub 天然广播全网可见；交换机需借 SPAN 镜像口（合规运维）、MAC 洪泛（溢出 CAM 表退化）或 ARP/MAC 欺骗方能嗅探他人流量。',
    },
    {
      match: 'BPF/libpcap',
      title: '内核捕获过滤 vs 用户显示过滤',
      desc: 'BPF 语法（如 `tcp port 80`）在内核入口抓包前生效省磁盘；显示过滤器（如 `http.request.method=="POST"`）抓包后在界面精细筛选。',
    },
  ],
  kp53: [
    {
      match: 'NOP Sled',
      title: '`0x90` 空指令滑行区（容错跳转）',
      desc: '扩大目标命中窗口，返回地址落入任意 `0x90` 处均会滑入真实 Shellcode；但开启 DEP/NX 后栈页不可执行，该方法直接失效。',
    },
    {
      match: 'G1',
      title: 'ROP Gadget 地址链绕过 DEP/NX',
      desc: '栈上仅存放程序自身 `.text` 或 libc 中以 `ret` 结尾的指令片段地址及参数，借每次 `ret`（`POP EIP`）串联调用绕过堆栈不可执行限制。',
    },
  ],
  kp56: [
    {
      match: '随机不存在子域',
      title: 'Kaminsky 核心技巧：绕过缓存 TTL',
      desc: '每次询问不同随机子域迫使递归 DNS 均向外查询，并在伪造响应的 Authority/Glue 段偷渡主域恶意 `NS` 记录，一次命中即劫持整域。',
    },
    {
      match: '随机源端口',
      title: '防御组合：源端口随机化 + DNSSEC',
      desc: '叠加 16 位随机源端口将盲猜空间从 $$2^{16}$$ 扩至 $$2^{32}$$（提升 65,536 倍）；DNSSEC 以非对称签名从密码学根源验证解析真实性。',
    },
  ],
  kp57: [
    {
      match: 'Msg 4 ACK',
      title: '截断 Msg 4 触发 AP 重传 Msg 3',
      desc: '中间人拦截客户端发出的第 4 步 ACK，导致 AP 超时重发第 3 步消息，漏洞终端再次安装同一 TK 并将 AES-CCMP Nonce 计数归零。',
    },
    {
      match: '密钥流重用',
      title: '为何无需 WiFi 密码就能解密？',
      desc: 'AES-CCMP 属流式计数器加密，同一 `(Key, Nonce)` 复加密两段明文时密文异或会直接消去密钥流；修复须更新终端固件补丁或升级 WPA3。',
    },
  ],
};
