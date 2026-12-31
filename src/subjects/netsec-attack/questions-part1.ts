import type { PracticeQuestion } from '@/types/subject';

/** 第 1–4 章（m1–m4）期末练习题（q01–q32，每章 6 单选 + 2 判断） */
export const QUESTIONS_PART1: PracticeQuestion[] = [
  // ==================== m1：概述与社工攻击 (q01–q08) ====================
  {
    id: 'q01',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '关于网络安全的本质与信息安全五大属性，下列说法最为准确的是？',
    options: [
      '网络安全只需关注算法与代码本身，与人的因素无关',
      '网络安全的核心在于寻找“单向函数”实现攻难守易，归根结底是人与人之间的技术博弈',
      '信息安全五大属性仅包含 CIA 三要素，不包含真实性与不可抵赖性',
      '网络嗅探主要破坏数据的可用性，而 DoS 攻击主要破坏数据的机密性',
    ],
    answer: 1,
    explanation:
      '网络安全在有敌手模型下运行，核心在于构造类似“单向函数”的非对称机制使攻难守易，归根结底是人与人的博弈；五大属性含 CIA + 真实性 + 不可抵赖性；嗅探破机密性、DoS 破可用性。',
  },
  {
    id: 'q02',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '1988 年爆发并直接催生 CERT 与 FIRST 应急响应组织成立的标志性安全事件是？',
    options: [
      'WannaCry（永恒之蓝）勒索事件',
      'Morris 蠕虫事件',
      'SQL Slammer 蠕虫事件',
      '西北工业大学遭 NSA/TAO 攻击事件',
    ],
    answer: 1,
    explanation:
      '1988 年罗伯特·莫里斯编写的 Morris 蠕虫导致大量互联网主机瘫痪，直接催生了 CERT（计算机应急响应小组）与 FIRST 国际组织的成立。',
  },
  {
    id: 'q03',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '2017 年全球大爆发的 WannaCry 勒索软件利用了 Windows 的哪一经典漏洞？',
    options: [
      'MS04-011（LSASS 漏洞）',
      'MS07-017（ANI 动画光标漏洞）',
      'MS17-010（永恒之蓝，Windows SMB v1 内核缓冲区溢出漏洞）',
      'CVE-2016-5195（Dirty COW 脏牛漏洞）',
    ],
    answer: 2,
    explanation:
      'WannaCry 利用 NSA 泄露的“永恒之蓝”MS17-010 漏洞，其根源位于 Windows SMB v1 内核函数处理 FEA 转换时的长度计算错误并引发缓冲区溢出。',
  },
  {
    id: 'q04',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '下列选项中，不属于钓鱼邮件（Phishing Email）三大典型欺骗方式的是？',
    options: [
      '骗取收件人直接回复邮件告知账号与口令',
      '引导点击邮件内链接访问伪装网站窃取身份验证信息',
      '诱骗收件人下载并运行附带恶意代码的文档或附件获取访问权限',
      '通过发送重叠偏移的 IP 分片导致邮件服务器协议栈蓝屏崩溃',
    ],
    answer: 3,
    explanation:
      '钓鱼邮件的三类欺骗方式为直接骗回复账密、引导访问高仿钓鱼页、诱骗运行带毒附件；发送重叠 IP 分片属于第 3 章的 Teardrop（泪滴）DoS 攻击。',
  },
  {
    id: 'q05',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '下列关于物理安全威胁与实体破坏的描述中，错误的是？',
    options: [
      '物理攻击目标涵盖路由器、配线室、网络主干段、电源及机房冷却设备',
      '将网络电缆接地、引入强电磁干扰信号或拔除总线端接器都可造成物理层断网',
      '只要系统部署了高强度防火墙与 AES-256 加密，物理安全威胁便不会影响服务可用性',
      '物理实体破坏同时也是拒绝服务（DoS）的四大基本模式之一',
    ],
    answer: 2,
    explanation:
      '逻辑层的防火墙与加密无法抵御针对硬件供电、冷却、主干光缆或配线室的物理实体破坏，一旦物理中断，系统可用性直接归零。',
  },
  {
    id: 'q06',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '在安全攻防技术体系中，以下哪一项最适合用于防范针对员工的定向钓鱼邮件社会工程学攻击？',
    options: [
      '仅依赖员工记忆更短的纯数字口令',
      '常态化安全意识演练、核验发件人与真实跳转域名，并启用多因素认证/硬件 U 盾',
      '将所有业务系统改为明文 HTTP 以便快速排查流量',
      '关闭操作系统的自动补丁更新机制',
    ],
    answer: 1,
    explanation:
      '社工钓鱼针对“人”的薄弱环节，须采用管理（安全意识培训与定期演练）与技术（核验域名、多因素认证/硬件 U 盾、邮件网关与及时打补丁）协同防范。',
  },
  {
    id: 'q07',
    module: 'm1',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在黑客文化中，“黑客（Hacker）”与“骇客（Cracker）”含义完全相同，均专指从事非法入侵破坏的犯罪分子。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。黑客（Hacker）原指热衷探索与研究底层技术的极客，而恶意入侵破坏者应称为骇客（Cracker）；按行为合规性又细分为白帽、灰帽与黑帽。',
  },
  {
    id: 'q08',
    module: 'm1',
    type: 'tf',
    isCalc: false,
    stem: '【判断】信息安全属性中的“不可抵赖性（Non-Repudiation）”又称可审查性（Accountability），旨在确保行为主体事后无法否认其已执行的通信或操作。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。信息安全在 CIA 三大基本属性之外，还包含真实性（Authentication）与不可抵赖性/可审查性（Non-Repudiation / Accountability）。',
  },

  // ==================== m2：网络信息搜集与嗅探 (q09–q16) ====================
  {
    id: 'q09',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '网络信息搜集遵循由浅入深、由被动到主动的规范步骤，其正确的三阶段顺序是？',
    options: [
      '扫描（Scanning）→ 踩点（Footprinting）→ 查点（Enumeration）',
      '踩点（Footprinting）→ 扫描（Scanning）→ 查点（Enumeration）',
      '查点（Enumeration）→ 踩点（Footprinting）→ 扫描（Scanning）',
      '嗅探（Sniffing）→ 查点（Enumeration）→ 踩点（Footprinting）',
    ],
    answer: 1,
    explanation:
      '信息搜集三阶段依次为：踩点（公开情报收集描绘轮廓）→ 扫描（探测活跃主机、端口、OS 与漏洞）→ 查点（深入服务枚举账号、共享与配置）。',
  },
  {
    id: 'q10',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '关于互联网域名管理 3R 体系与 Traceroute 拓扑发现机制，下列叙述正确的是？',
    options: [
      '3R 体系流向为：注册局（Registry）→ 注册商（Registrar）→ 注册人（Registrant）',
      'Traceroute 通过发送 TTL 从 1 递增的探测包，利用沿途路由器返回的 ICMP Time Exceeded 报文描绘路径',
      'Windows 下的 tracert 与 Linux 下的 traceroute 默认均仅发送 TCP SYN 报文',
      'Google Hacking 语法中 filetype: 用于限定搜索域名，site: 用于限定文件后缀',
    ],
    answer: 1,
    explanation:
      'Traceroute 利用 IP 首部 TTL 逐跳减 1 归零后触发沿途路由器回发 ICMP Time Exceeded 来绘制拓扑；3R 顺序是注册人→注册商→注册局；`site:` 限域名、`filetype:` 限文件类型。',
  },
  {
    id: 'q11',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '在针对网段执行主机扫描（Ping 扫射）时，若某目标主机回复了 ICMP Port Unreachable 报文，这说明？',
    options: [
      '目标主机一定处于离线或关机状态',
      '正在执行 UDP Ping 扫描，且该目标主机处于活跃在线状态（被探测 UDP 端口关闭）',
      '正在执行 TCP SYN Ping 扫描且该端口处于开放监听状态',
      '沿途某台路由器丢弃了 TTL 归零的探测报文',
    ],
    answer: 1,
    explanation:
      'UDP Ping 向目标冷门端口发 UDP 包，若主机在线且该端口关闭，协议栈会回复 ICMP Port Unreachable，这恰恰证实目标主机存活。',
  },
  {
    id: 'q12',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '使用 Nmap 对一台运行 Windows Server 操作系统的主机执行端口扫描，下列哪一组扫描方式由于协议栈实现差异而**不适用**？',
    options: [
      'TCP Connect（-sT）与 TCP SYN（-sS）',
      'FIN（-sF）、NULL（-sN）与 XMAS（-sX）',
      'UDP 扫描（-sU）与服务版本探测（-sV）',
      'TCP SYN（-sS）与操作系统探测（-O）',
    ],
    answer: 1,
    explanation:
      'FIN/NULL/XMAS 扫描依赖 RFC 793 规定（开放端口静默丢弃、关闭端口回 RST）；而 Windows 与 Cisco 协议栈不论端口开闭均回复 RST，因此三者对其均不适用。',
  },
  {
    id: 'q13',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '在操作系统与应用服务指纹识别工具中，以下哪一项属于**完全被动、不向目标发送探测包**的操作系统指纹识别工具？',
    options: [
      'nmap -O',
      'nmap -sV',
      'p0f',
      'Nessus',
    ],
    answer: 2,
    explanation:
      '`p0f`（及 `siphon`）通过静默监听目标正常外发流量中的 TTL、Window Size、DF、TOS 和 TCP 选项顺序实现被动 OS 指纹识别；`nmap -O` 与 `nmap -sV` 均为主动探测。',
  },
  {
    id: 'q14',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '在交换式局域网（Switch）环境中，下列哪一项**不是**突破交换机端口隔离以实施网络嗅探的常见手段？',
    options: [
      '配置交换机 SPAN 端口镜像',
      'MAC 地址洪泛（填满交换机 CAM 表）',
      'ARP 欺骗或 MAC 欺骗劫持流量',
      '将客户端注册表 restrictanonymous 设为 2',
    ],
    answer: 3,
    explanation:
      '交换网嗅探依赖 SPAN 镜像口、MAC 洪泛、MAC 欺骗或 ARP 欺骗；设置 `restrictanonymous = 2` 是 Windows 防范 SMB 匿名空会话查点的加固配置。',
  },
  {
    id: 'q15',
    module: 'm2',
    type: 'tf',
    isCalc: false,
    stem: '【判断】Nmap 的 ACK 扫描（`-sA`）主要用于判断目标端口是开放还是关闭，而无法判断防火墙过滤规则。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。恰恰相反，`-sA`（ACK 扫描）不用于判断端口是否开放监听，而是专门用于探测目标端口是否被防火墙过滤（未过滤时无论开闭均回 RST）。',
  },
  {
    id: 'q16',
    module: 'm2',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在 Wireshark 协议分析中，捕获过滤器采用 BPF 语法且在抓包阶段即生效以减少捕获量，而显示过滤器用于对已捕获报文进行精细筛选。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。捕获过滤器（BPF 规则）作用在底层 libpcap/WinPcap 抓包入口，显示过滤器作用在捕获后的界面展示层，两者语法与生效时机不同。',
  },

  // ==================== m3：拒绝服务与DDoS攻击 (q17–q24) ====================
  {
    id: 'q17',
    module: 'm3',
    type: 'single',
    isCalc: false,
    stem: '攻击者利用某系统的“连续输错 5 次口令即锁定账户”安全策略，持续对管理员账号提交错误密码致使合法管理员无法登录。这属于 DoS 四种基本模式中的？',
    options: [
      '资源耗尽型',
      '配置修改型',
      '基于系统缺陷型',
      '物理实体破坏型',
    ],
    answer: 2,
    explanation:
      '课件明确将“利用系统口令试探限制策略故意输错口令锁定合法用户账户”归类为 DoS 四种基本模式中的“基于系统缺陷型”。',
  },
  {
    id: 'q18',
    module: 'm3',
    type: 'single',
    isCalc: true,
    stem: '【超时退避计算】在经典 Windows NT 3.5/4.0 TCP/IP 协议栈中，服务端收到伪造源 IP 的 SYN 包后默认可重发 SYN-ACK 答复 5 次，等待间隔按指数退避依次为 3、6、12、24、48、96 秒。则单条半连接占坑直至释放资源共耗时多久？',
    options: [
      '96 秒',
      '120 秒',
      '189 秒',
      '255 秒',
    ],
    answer: 2,
    explanation:
      '总等待时长为 $$3 + 6 + 12 + 24 + 48 + 96 = 189$$ 秒（超过 3 分钟），这正是少量 SYN Flood 报文就能迅速耗尽早期服务端半连接队列的原因。',
  },
  {
    id: 'q19',
    module: 'm3',
    type: 'single',
    isCalc: false,
    stem: '关于 SYN Cookie 防御 TCP SYN Flood 攻击的核心机理，下列叙述正确的是？',
    options: [
      '服务器收到首个 SYN 后立即扩大半连接队列内存并向客户端发送验证码',
      '服务器收到 SYN 后不立即分配缓冲区，而是用连接信息算得 Cookie 作为 SYN/ACK 的初始序列号，直到收到合法 ACK = Cookie + 1 才分配资源建连',
      '防火墙直接丢弃所有外部发来的 TCP SYN 报文',
      '强制要求所有客户端改用无连接 UDP 协议访问 Web 服务',
    ],
    answer: 1,
    explanation:
      'SYN Cookie 的精髓是“延迟分配资源 + 无状态三次握手”：首包 SYN 零内存分配，将 Cookie 编码进 SYN/ACK 的 SEQ，仅在验算回传 ACK = Cookie + 1 通过后才正式建连。',
  },
  {
    id: 'q20',
    module: 'm3',
    type: 'single',
    isCalc: false,
    stem: '某攻击者构造一个特殊 IP 数据报并拆成两片发送：第一片携带偏移 0–36 字节，第二片携带偏移 24–27 字节，致使早期目标系统重组分片时协议栈崩溃。该攻击称为？',
    options: [
      '死 Ping（Ping of Death）',
      '泪滴攻击（Teardrop）',
      'Land 攻击',
      'Smurf 攻击',
    ],
    answer: 1,
    explanation:
      'Teardrop（泪滴攻击）专门伪造偏移量相互重叠的 IP 分片（如课件原例 0–36 与 24–27 字节），诱发早期协议栈分片重组长度计算异常而死机。',
  },
  {
    id: 'q21',
    module: 'm3',
    type: 'single',
    isCalc: false,
    stem: '关于 Land、Smurf 与 Fraggle 三种经典 DoS 攻击的区别，下列说法完全正确的是？',
    options: [
      'Land 攻击将 SYN 包的源 IP 和目的 IP 都设为受害服务器地址；Smurf 用 ICMP Echo 广播放大；Fraggle 用 UDP Echo 广播放大',
      'Land 攻击利用超 64KB 的 ICMP 包；Smurf 用 UDP Echo；Fraggle 用 TCP SYN',
      'Smurf 与 Fraggle 攻击都不需要伪造源 IP 地址',
      '防御 Smurf 攻击的唯一方法是增大服务器半连接队列长度',
    ],
    answer: 0,
    explanation:
      'Land 攻击构造源 IP = 目的 IP 的自环 SYN 包；Smurf 与 Fraggle 均需伪造受害者源 IP 向定向广播地址发包放大，前者基于 ICMP Echo，后者基于 UDP Echo。',
  },
  {
    id: 'q22',
    module: 'm3',
    type: 'single',
    isCalc: false,
    stem: '在标准 DDoS 三层体系结构（攻击者、主控端、代理端）及受害者模型中，真正向受害者发送洪水攻击流量的是哪一层？',
    options: [
      '仅由攻击者主控台直接发送',
      '主控端（Master）直接向受害者倾泻全部洪水包',
      '代理端（Agent / 傀儡机）接受主控端命令并实际向受害者发送攻击包',
      '攻击者与主控端共同发送，代理端仅负责转发控制命令',
    ],
    answer: 2,
    explanation:
      'DDoS 三层职责清晰：攻击者发命令给主控端；主控端（Master）只负责中转下发控制指令、**不直接发攻击包**；代理端（Agent/傀儡机）才是真正向受害者发洪水的执行层。',
  },
  {
    id: 'q23',
    module: 'm3',
    type: 'tf',
    isCalc: false,
    stem: '【判断】UNIX 系统中 `main(){ fork(); main(); }` 这一经典两行 C 代码通过无限递归创建子进程耗尽 CPU 与内存，属于资源耗尽型 DoS。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。`fork()` 进程炸弹呈指数级衍生进程消耗 CPU 调度与内存资源，是课件中资源耗尽型 DoS 的经典实例。',
  },
  {
    id: 'q24',
    module: 'm3',
    type: 'tf',
    isCalc: false,
    stem: '【判断】针对 UDP 洪水型 DDoS，IDS 可通过检测“来自相同源 IP 与相同源端口、但随机扫射目标主机不同目的端口的 UDP 报文序列”及大量 ICMP Port Unreachable 报文来识别攻击来源。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。这是课件中应对 DDoS 攻击的典型 IDS 检测策略：分析同源 IP/源端口却打向不同目的端口的 UDP 包以及密集的 ICMP Port Unreachable 回包。',
  },

  // ==================== m4：缓冲区溢出与安全编程 (q25–q32) ====================
  {
    id: 'q25',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '【课件原题】对于 C++ 代码 `void f() { int *p = new int[5]; }`，该语句使用了哪些内存空间？释放该数组内存应使用哪条语句？',
    options: [
      '只使用了堆空间；使用 `delete p;`',
      '只使用了栈空间；使用 `free(p);`',
      '既使用了栈空间（指针变量 p），也使用了堆空间（动态数组）；释放应使用 `delete[] p;`',
      '既未使用栈空间也未使用堆空间；系统自动回收无需释放',
    ],
    answer: 2,
    explanation:
      '指针变量 `p` 是局部变量存放在栈上，`new int[5]` 申请的对象数组存放在堆上，故同时使用了栈和堆；释放数组必须用 `delete[] p;` 以正确调用析构函数并释放整块堆内存。',
  },
  {
    id: 'q26',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '在 32 位 x86 进程虚拟内存布局中，关于栈（Stack）与堆（Heap）的增长方向及 `ret` 指令本质，下列说法正确的是？',
    options: [
      '堆向低地址增长，栈向高地址增长，`ret` 等价于 `PUSH EIP`',
      '堆向高地址增长，栈向低地址增长，`ret` 等价于 `POP EIP`',
      '堆和栈都向高地址增长，`pop` 执行后 `ESP = 原 ESP - 4`',
      '堆和栈都向低地址增长，且栈与进程相关、堆与线程相关',
    ],
    answer: 1,
    explanation:
      '32 位进程中堆向高地址增长、栈向低地址增长；`ret` 指令从栈顶弹出返回地址装入 `EIP`（等价于 `POP EIP`），执行 `pop` 后 `ESP = 原 ESP + 4`；栈线程相关、堆进程相关。',
  },
  {
    id: 'q27',
    module: 'm4',
    type: 'single',
    isCalc: true,
    stem: '【栈帧偏移计算】在 32 位 x86 且关闭 Canary 与额外对齐填充的编译环境下，函数 `void func1(char *src) { char buf[16]; strcpy(buf, src); }` 的局部数组首地址为 `buf`。则覆盖函数返回地址（RET）的起始偏移位置为？',
    options: [
      '`buf + 12`',
      '`buf + 16`',
      '`buf + 20`',
      '`buf + 24`',
    ],
    answer: 2,
    explanation:
      '栈帧由低到高依次为 `buf[0..15]`（16 字节）→ 保存的旧 `EBP`（4 字节，位于 `buf+16`）→ 返回地址（4 字节，位于 `buf+20`）。故 $$\\text{Offset}_{\\text{RET}} = 16 + 4 = 20$$。',
  },
  {
    id: 'q28',
    module: 'm4',
    type: 'single',
    isCalc: true,
    stem: '【整型溢出分析】针对 16 位有符号/无符号整型运算 `void func(short size) { int *p = malloc(size * 2); }`，当外部传入 `size = 0x8000` 时，按 16 位截断 `size * 2` 的结果将发生运算溢出变为？',
    options: [
      '`0xFFFF`',
      '`0x8002`',
      '`0x0000`（导致 `malloc(0)` 分配极小空间，进而诱发堆溢出）',
      '`0x4000`',
    ],
    answer: 2,
    explanation:
      '按 16 位运算，$$\\texttt{0x8000} \\times 2 = \\texttt{0x10000} \\equiv \\texttt{0x0000} \\pmod{2^{16}}$$，导致 `malloc(0)` 仅分配极小堆块，随后若按原始 `size` 拷贝数据即引发严重堆溢出。',
  },
  {
    id: 'q29',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '在 C 语言格式化字符串漏洞中，哪一个格式占位符具有“将此前已输出的字节总数写入指定指针内存地址”的危险写入能力？',
    options: [
      '`%p`',
      '`%x`',
      '`%s`',
      '`%n`',
    ],
    answer: 3,
    explanation:
      '`%p`/`%x`/`%s` 主要用于越界读取栈内存信息泄露，而 `%n` 会将当前已格式化的字符总数写入对应指针指向的内存单元，可被利用实施任意地址写。',
  },
  {
    id: 'q30',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '关于缓冲区溢出六层防护技术，下列说法错误的是？',
    options: [
      '编译器层面的 Stack Canary 会在局部缓冲区与返回地址之间埋入校验值，并在 `ret` 执行前核对',
      '硬件层面的 NX（No-Execute）页执行保护位解决了早期 x86 数据页可读即可执行的问题',
      'PaX 与 Exec Shield 属于操作系统层面的非执行缓冲区内核补丁',
      '在 Visual Studio 中演示教学栈溢出实验时，必须开启 SDL 与 SecurityCookie 检查才能成功触发跳转',
    ],
    answer: 3,
    explanation:
      '在 Visual Studio 复现教学栈溢出示例时，必须**关闭** SDL 检查与 SecurityCookie（`/GS` 金丝雀）检查，否则编译器会拦截溢出并终止进程。',
  },
  {
    id: 'q31',
    module: 'm4',
    type: 'tf',
    isCalc: false,
    stem: '【判断】一段在 Windows x86 环境下编写成功的 Shellcode 机器码可以直接不加修改地用于攻击 Linux ARM 服务器，因为 Shellcode 具有跨平台通用性。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。Shellcode 不通用的四大原因正是：硬件平台不同、操作系统不同、内核/补丁版本不同、以及不同漏洞对输入字符（如 `\\0`）限制不同。',
  },
  {
    id: 'q32',
    module: 'm4',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在微软 STRIDE 威胁模型中，字母 R 代表 Repudiation（拒绝履约/抵赖），其核心缓解手段包括数字签名、时间戳与审核跟踪日志。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。STRIDE 依次为 Spoofing（欺骗）、Tampering（篡改）、Repudiation（拒绝履约）、Information Disclosure（信息泄露）、DoS（拒绝服务）、Elevation of Privilege（特权提升）。',
  },
];
