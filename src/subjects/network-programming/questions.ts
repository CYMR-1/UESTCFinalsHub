import type { PracticeQuestion } from '@/types/subject';

/** 70 道《网络编程》期末模拟练习题（7 大模块 × 10 题，覆盖单选、判断与计算题） */
export const QUESTIONS: PracticeQuestion[] = [
  // ==================== 模块一：网络基础与传输协议（q01–q10） ====================
  {
    id: 'q01',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '在课程采用的 TCP/IP 五层模型中，应用层合并了 OSI/RM 七层模型中的哪三层？',
    options: [
      '传输层、会话层、应用层',
      '会话层、表示层、应用层',
      '网络层、表示层、应用层',
      '数据链路层、表示层、会话层',
    ],
    answer: 1,
    explanation:
      'TCP/IP 模型将 OSI/RM 顶部的会话层、表示层与应用层合并为统一的应用层（包含 HTTP、FTP、TELNET、SMTP、DNS、NFS、SNMP 等）。',
  },
  {
    id: 'q02',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '数据自顶向下进入 TCP/IP 协议栈封装时，按传输层、IP 层、数据链路层的顺序，各层封装后的协议数据单元分别称为？',
    options: [
      'IP 分组 → TCP 段 → 以太网帧',
      'TCP 段 → IP 分组 → 以太网帧',
      '以太网帧 → IP 分组 → TCP 段',
      'TCP 帧 → IP 段 → 以太网分组',
    ],
    answer: 1,
    explanation:
      '封装顺序为用户数据 → App 头部 → 加 TCP 头部形成 TCP 段 → 加 IP 头部形成 IP 分组 → 加以太网头部和尾部形成以太网帧（数据区 40～1500 字节）。',
  },
  {
    id: 'q03',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '关于网络中的四类“地址”，下列说法错误的是？',
    options: [
      '物理地址（MAC）长 48 位，由 24 位 OUI 与 24 位厂商分配组成，用于局部范围寻址',
      'IPv4 逻辑地址长 32 位，划分为网络号与主机号，便于跨网络路由寻址',
      '域名地址（DNS）位于应用层，计算机通信时可以直接将其填入 IP 首部进行路由',
      '端口号位于传输层，为 16 位无符号整数，用于标识同一主机上的不同网络进程',
    ],
    answer: 2,
    explanation:
      '域名地址便于人类记忆，但计算机底层通信无法直接使用，必须先通过 DNS（如 `gethostbyname`）解析为二进制 IP 地址。',
  },
  {
    id: 'q04',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '在传统 IPv4 分类编址中，首字节范围为 224～239（高位前缀 1110）的 D 类地址专门用于什么用途？',
    options: ['大型主干网络单播', '局域网私有回环测试', '组播（Multicast）通信', '未来保留实验地址'],
    answer: 2,
    explanation:
      'A 类 0～126，B 类 128～191，C 类 192～223，D 类 224～239（高位 1110）专用于组播地址（Multicast Address）。',
  },
  {
    id: 'q05',
    module: 'm1',
    type: 'single',
    isCalc: true,
    stem: 'TCP 与 UDP 均采用 16 位无符号整数作为端口号（共 $$2^{16} = 65536$$ 个）。按照 IANA 划分标准，“注册端口”与“动态或私有端口”的准确范围分别是？',
    options: [
      '0～1023 与 1024～65535',
      '1024～49151 与 49152～65535',
      '1024～32767 与 32768～65535',
      '1000～50000 与 50001～65535',
    ],
    answer: 1,
    explanation:
      'IANA 端口三段划分：熟知端口 0～1023，注册端口 1024～49151，动态或私有端口 49152～65535。',
  },
  {
    id: 'q06',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '网络中通信双方由“五元组”唯一确定，这五个元素依次是？',
    options: [
      '（MAC 地址、本地 IP、本地端口、远程 IP、远程端口）',
      '（协议、本地 IP 地址、本地端口号、远程 IP 地址、远程端口号）',
      '（协议、本地域名、本地端口、远程域名、远程端口）',
      '（协议、子网掩码、本地 IP、远程 IP、端口号）',
    ],
    answer: 1,
    explanation:
      '通信双方的五元组为（协议、本地 IP 地址、本地端口号、远程 IP 地址、远程端口号）；确定协议后常简化为四元组。',
  },
  {
    id: 'q07',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: 'TCP 首部包含 6 个控制码位，下列哪一项完整且准确地列出了全部 6 个码位？',
    options: [
      'URG、ACK、PSH、RST、SYN、FIN',
      'URG、ACK、EOF、RST、SYN、FIN',
      'URG、NAK、PSH、RST、SYN、FIN',
      'MTU、ACK、PSH、RST、SYN、FIN',
    ],
    answer: 0,
    explanation:
      'TCP 首部 6 个标准控制码位为 URG（紧急）、ACK（确认）、PSH（推送）、RST（复位）、SYN（同步建连）、FIN（终止连接）。',
  },
  {
    id: 'q08',
    module: 'm1',
    type: 'single',
    isCalc: false,
    stem: '关于 TCP 三次握手建立连接与 Socket 系统调用的对应关系，下列说法正确的是？',
    options: [
      '客户端调用 `listen()` 执行主动打开并发送第一个 `SYN` 报文',
      '服务器在第二次握手中必须分两个独立报文先后发送 `ACK` 和 `SYN`',
      '客户端收到 `SYN K, ack J+1` 后 `connect()` 返回，并发送 `ack K+1` 确认服务器 SYN',
      '服务器在收到第一次握手的 `SYN J` 后，`accept()` 就会立即返回新的连接套接字',
    ],
    answer: 2,
    explanation:
      '服务器通过 `socket/bind/listen` 被动打开；第二次握手在单个报文中合发 `SYN K, ack J+1`；客户端发完第三次握手 `ack K+1` 且服务器收到后，`accept()` 才返回。',
  },
  {
    id: 'q09',
    module: 'm1',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在 TCP 四次挥手连接终止过程中，被动关闭方收到主动关闭方发来的 `FIN` 报文后，内核会向其上层应用程序传递文件结束标志（EOF），表现为 `read()`/`recv()` 返回 0。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。被动关闭方 TCP 确认 `FIN M`（回 `ack M+1`）并向上层应用交付 EOF，上层 `read`/`recv` 返回 0，待应用处理收尾后再调用 `close()` 发送 `FIN N`。',
  },
  {
    id: 'q10',
    module: 'm1',
    type: 'tf',
    isCalc: false,
    stem: '【判断】支持硬件广播或组播的网络服务器必须采用面向连接的 TCP 协议来实现，以确保所有组内主机可靠接收。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。TCP 仅支持点到点单播连接；支持硬件广播或组播的服务器必须采用无连接的 UDP 协议。',
  },

  // ==================== 模块二：C/S 模型与并发基础（q11–q20） ====================
  {
    id: 'q11',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '分布式计算追求的一个主要目标是？客户-服务器（C/S）模型的核心动机是为了解决什么问题？',
    options: [
      '实时性；路由寻址问题',
      '透明性；通信会聚问题',
      '保密性；拥塞控制问题',
      '便携性；字节序对齐问题',
    ],
    answer: 1,
    explanation:
      '分布式计算的主要目标是“透明性”；C/S 模型主要解决“通信会聚问题”（TCP/IP 只管怎么传，不管何时与谁先发，让服务器先启动常驻等待更可靠且简化下层协议）。',
  },
  {
    id: 'q12',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '在网络编程中，区分“客户（Client）”与“服务器（Server）”的根本依据是？',
    options: [
      '运行主机的硬件性能高低',
      '是否运行在 Linux 操作系统上',
      '通信发起的方向',
      '发送数据量的大小',
    ],
    answer: 2,
    explanation:
      '客户与服务器完全按通信发起的方向区分：主动发起对等通信的是客户，被动等待接收请求并提供服务的是服务器。',
  },
  {
    id: 'q13',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '导致服务器软件设计比客户软件复杂得多的两大根本根源是？',
    options: ['字节序与路由', '特权与并发', '域名解析与缓冲区', '端口划分与加密'],
    answer: 1,
    explanation:
      '服务器常需访问受 OS 保护的资源（系统特权，且严禁把特权传给客户），同时需响应多远程客户（并发处理），因此“特权”和“并发”是服务器复杂性的两大根源。',
  },
  {
    id: 'q14',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '服务器必须处理的 5 大安全问题包括鉴别、授权、数据安全、保密和保护。其中“确保网络程序不能滥用系统资源”对应哪一项？',
    options: ['鉴别', '授权', '保密', '保护'],
    answer: 3,
    explanation:
      '鉴别=验证身份；授权=判断是否有权用服务；数据安全=防无意泄漏或损坏；保密=防未经授权访问信息；保护=确保网络程序不滥用系统资源。',
  },
  {
    id: 'q15',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '标准客户软件与非标准客户软件的核心区别在于？',
    options: [
      '是否使用 C 语言编写',
      '所访问服务是否指派了熟知（Well-known）协议端口',
      '是否支持多线程运行',
      '是否使用 TCP 协议',
    ],
    answer: 1,
    explanation:
      '标准客户调用标准 TCP/IP 服务（如 HTTP/FTP/TELNET/SMTP），非标准客户调用网点本地自定义服务，核心区别在于是否指派了熟知协议端口。',
  },
  {
    id: 'q16',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '关于操作系统中进程、线程及变量共享规则，下列说法正确的是？',
    options: [
      '线程最重要的信息是文件描述符表，不同线程不能执行同一段代码',
      '同一进程内的多个线程共享局部变量，但各自拥有独立的全局变量副本',
      '同一进程内的多个线程各自拥有局部变量副本，但共享全局变量与文件描述符',
      '通过 `fork()` 创建的不同进程共享同一份全局变量内存，修改会立即相互覆盖',
    ],
    answer: 2,
    explanation:
      '线程最重要的信息是指令指针；同进程多线程各自在私有栈上拥有局部变量副本，但共享全局变量与文件描述符；不同进程则各自拥有独立的全局变量副本。',
  },
  {
    id: 'q17',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '在 Linux 中调用 `pid = fork()` 成功创建子进程后，父进程与子进程分别得到的返回值 `pid` 是？',
    options: [
      '父进程返回 0，子进程返回父进程 PID',
      '父进程返回子进程 PID（> 0），子进程返回 0',
      '父进程和子进程都返回新建子进程的 PID',
      '父进程返回 1，子进程返回 -1',
    ],
    answer: 1,
    explanation:
      '`fork()` 在父进程中返回子进程 PID（大于 0），在子进程中返回 0，仅在创建失败时返回 -1。',
  },
  {
    id: 'q18',
    module: 'm2',
    type: 'tf',
    isCalc: false,
    stem: '【判断】调用 `exec` 函数族（如 `execl`、`execve`）会创建一个全新的子进程并为其分配一个新的进程 ID（PID）。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。`exec` 函数族不创建新进程，进程 ID（PID）前后保持不变；它只是用新程序替换当前进程的正文、数据、堆和栈段，执行成功不会返回。',
  },
  {
    id: 'q19',
    module: 'm2',
    type: 'tf',
    isCalc: false,
    stem: '【判断】当某一个应用的服务器在执行过程中需要调用另一服务器（如文件服务器查询时间服务器）而充当客户时，设计上必须避免服务器之间出现循环依赖关系。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。一个应用的服务器完全可以充当另一应用的客户，但若服务器间存在循环依赖，将导致相互阻塞死锁。',
  },
  {
    id: 'q20',
    module: 'm2',
    type: 'single',
    isCalc: false,
    stem: '操作系统通过时间分片在多个进程间切换实现表面并发时，其核心性能代价是什么？',
    options: ['域名解析开销', '上下文切换开销', '广播风暴开销', '端口复用开销'],
    answer: 1,
    explanation:
      '并发的核心代价是上下文切换（进程地址空间切换与处理器状态切换）；设计服务器时应尽量减少切换次数，并确保并发收益大于切换代价。',
  },

  // ==================== 模块三：协议接口与套接字 API（q21–q30） ====================
  {
    id: 'q21',
    module: 'm3',
    type: 'tf',
    isCalc: false,
    stem: '【判断】TCP/IP 协议标准在 RFC 中明确、精确地规定了操作系统提供给应用程序的套接字函数名、参数列表与数据结构细节。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。TCP/IP 与应用程序之间的接口是“不精确指明”的，标准只提供概念性接口规约（建议功能集），以提高对多厂商 OS 的灵活性和容错性。',
  },
  {
    id: 'q22',
    module: 'm3',
    type: 'single',
    isCalc: false,
    stem: 'BSD UNIX 套接字将网络通信纳入操作系统接口时，采用的是三种基本方法中的哪一种？',
    options: [
      '全部采用全新系统调用，完全不复用文件 I/O',
      '仅用 `open`/`read`/`write` 而不增加任何新系统调用',
      '混合方法：尽可能复用基本 I/O，同时补充必要的网络新系统调用',
      '完全在用户态实现，不经过操作系统系统调用接口',
    ],
    answer: 2,
    explanation:
      'BSD Socket 采用混合方法：复用 `read`/`write`/`close` 与文件描述符表，同时新增 `socket`/`bind`/`listen`/`accept`/`connect`/`sendto`/`recvfrom` 等专用调用。',
  },
  {
    id: 'q23',
    module: 'm3',
    type: 'single',
    isCalc: false,
    stem: '下列哪一组完整列出了 Linux 中六个基本 I/O 系统函数？',
    options: [
      '`open`、`close`、`read`、`write`、`lseek`、`ioctl`',
      '`socket`、`bind`、`listen`、`accept`、`connect`、`close`',
      '`open`、`close`、`send`、`recv`、`fork`、`exec`',
      '`fopen`、`fclose`、`fread`、`fwrite`、`fseek`、`printf`',
    ],
    answer: 0,
    explanation:
      '第三讲明确列出 Linux 6 个基本 I/O 系统函数：`open`、`close`、`read`、`write`、`lseek`、`ioctl`。',
  },
  {
    id: 'q24',
    module: 'm3',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在 Linux 系统中，同一个进程内已打开的普通文件描述符和网络套接字描述符可以取相同的整数值。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。操作系统为每个进程维护一张统一的文件描述符表，套接字描述符也在该表中分配，因此同一进程的文件描述符和套接字描述符整数值绝不能相同。',
  },
  {
    id: 'q25',
    module: 'm3',
    type: 'tf',
    isCalc: false,
    stem: '【判断】主动套接字（客户端用）和被动套接字（服务器用）在调用 `socket()` 创建时方式完全不同，创建时就必须指明端点地址。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。主动套接字与被动套接字的创建方式完全相同（均不指定端点地址），区别仅在于后续使用方式（`connect` 主动发起 vs `bind`/`listen` 被动等待）。',
  },
  {
    id: 'q26',
    module: 'm3',
    type: 'single',
    isCalc: false,
    stem: '使用 BSD Socket 创建面向 TCP/IP 协议族的可靠流式套接字时，最标准的调用形式是？',
    options: [
      '`socket(PF_INET, SOCK_DGRAM, 0)`',
      '`socket(PF_INET, SOCK_STREAM, 0)`',
      '`open(AF_INET, SOCK_STREAM, 0)`',
      '`socket(AF_UNIX, SOCK_STREAM, 1)`',
    ],
    answer: 1,
    explanation:
      'TCP/IP 协议族使用 `PF_INET`，面向连接的 TCP 流服务使用 `SOCK_STREAM`，第三参数通常取 `0`（由系统默认匹配协议）。',
  },
  {
    id: 'q27',
    module: 'm3',
    type: 'single',
    isCalc: false,
    stem: '关于 TCP 服务器调用 `accept(sockfd, addr, addrlen)` 的行为与返回值，下列描述最准确的是？',
    options: [
      '关闭原监听套接字 `sockfd`，并用它直接与新客户通信',
      '返回 0 表示成功接受连接，数据收发仍在原 `sockfd` 上进行',
      '返回一个全新的连接套接字描述符用于该客户通信，原监听套接字继续监听其他连接',
      '仅用于无连接 UDP 服务器提取发送方源地址',
    ],
    answer: 2,
    explanation:
      '`accept` 为每个传入连接创建一个全新的连接套接字描述符专门负责该连接的数据收发，原监听套接字保持不变以继续接收后续连接请求。',
  },
  {
    id: 'q28',
    module: 'm3',
    type: 'tf',
    isCalc: false,
    stem: '【判断】TCP/IP 规定的网络字节顺序（Network Byte Order）采用小端（Little Endian）排列方式。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。网络字节顺序统一采用大端（Big Endian，高字节存低地址）排列，以保证异构 CPU 平台间数据解释一致。',
  },
  {
    id: 'q29',
    module: 'm3',
    type: 'single',
    isCalc: true,
    stem: '【字节序计算】一台大端（Big Endian）机器直接向一台小端（Little Endian）机器发送 16 位无符号整数 `2`（十六进制 `0x0002`）。若小端机器未调用 `ntohs()` 转换，它读出的十进制数值将是？',
    options: ['2', '256', '512', '1024'],
    answer: 2,
    explanation:
      '大端发送的字节流为低地址 `0x00`、高地址 `0x02`；小端机器误将高地址 `0x02` 当作高 8 位、低地址 `0x00` 当作低 8 位，解释为 `0x0200` = $$2 \\times 2^8 = 512$$。',
  },
  {
    id: 'q30',
    module: 'm3',
    type: 'tf',
    isCalc: false,
    stem: '【判断】当多个进程通过 `fork()` 共享同一个套接字描述符时，只要任意一个进程调用了 `close()`，底层 TCP 连接就会立刻被强制终止。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。多进程共享同一套接字时，`close()` 只会将其内核引用计数减 1；只有当引用计数降为 0 时，系统才真正终止连接并撤销该套接字。',
  },

  // ==================== 模块四：客户软件与经典服务（q31–q40） ====================
  {
    id: 'q31',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '关于客户软件体系结构特征，下列说法错误的是？',
    options: [
      '客户程序一般不必明显地处理并发性',
      '客户程序和常规应用程序一样执行，不需要系统特权',
      '全参数化客户允许用户同时指定远程服务器地址和协议端口号，便于测试',
      '客户程序在连接服务器前必须手动调用 `bind()` 绑定一个 0～1023 的熟知端口',
    ],
    answer: 3,
    explanation:
      '客户端不能占用熟知端口，也不必手动 `bind()`，通常由 `connect()` 自动选择一个未冲突且非熟知的临时本地端口。',
  },
  {
    id: 'q32',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '在客户软件的端点解析中，哪一个实用例程负责将“服务名 + 协议名”（如 `"smtp", "tcp"`）映射为包含网络字节序端口号 `s_port` 的结构指针？',
    options: ['`inet_addr`', '`gethostbyname`', '`getservbyname`', '`getprotobyname`'],
    answer: 2,
    explanation:
      '`getservbyname` 返回 `struct servent *`（端口在 `s_port`）；`gethostbyname` 查域名得 IP；`getprotobyname` 查协议号；`inet_addr` 转点分十进制 IP。',
  },
  {
    id: 'q33',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '关于客户端调用 `connect()` 所执行的四项核心任务，下列哪一项不属于其中？',
    options: [
      '检测指定套接字是否有效且尚未连接',
      '将参数给出的远端端点地址填入套接字数据结构',
      '将套接字置为被动监听模式并分配传入连接请求队列',
      '为该套接字自动选择本地端点地址并发起 TCP 三次握手',
    ],
    answer: 2,
    explanation:
      '将套接字置为被动监听模式并设定请求队列长度是服务器端 `listen()` 的任务，不属于客户端 `connect()` 的四项任务。',
  },
  {
    id: 'q34',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '对于挂载在多个网络上的多网卡（多宿主）客户端主机，为什么通常在填充地址时不手动指定本地 IP，而交由内核自动选择？',
    options: [
      '因为 `sockaddr_in` 结构体没有存放 IP 地址的字段',
      '因为应用程序很少掌握内核选路信息，随机选定本地 IP 可能与实际出站接口不匹配导致管理混乱与可靠性下降',
      '因为 Linux 禁止多网卡主机运行客户端程序',
      '因为只有 UDP 支持多网卡，TCP 不支持',
    ],
    answer: 1,
    explanation:
      '正确选择本地 IP 依赖底层选路表；应用层盲目硬选易造成源 IP 与出站接口错配，交由内核根据路由自动选择最可靠。',
  },
  {
    id: 'q35',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '客户端向 TCP 服务器一次 `send` 了 128 字节数据，为什么接收方必须用 `while` 循环多次调用 `recv`/`read` 才能保证收全？',
    options: [
      '因为 TCP 每次 `recv` 最多只能读取 1 个字节',
      '因为 TCP 提供面向字节流服务，不保留记录边界，底层可能分片或合并交付',
      '因为 `recv` 函数每次调用后会自动清空内核接收缓冲区',
      '因为 TCP 不提供可靠交付，需要循环重传',
    ],
    answer: 1,
    explanation:
      'TCP 面向字节流、不维护写操作的数据块边界；单次 `recv` 返回字节数受数据报分片、可用缓存与网络时延影响，故必须循环读取。',
  },
  {
    id: 'q36',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '若 TCP 客户端发完最后一个请求后，希望告知服务器“我不再发送数据”，但仍继续接收服务器发回的最后响应，应调用？',
    options: [
      '`shutdown(s, 0)`',
      '`shutdown(s, 1)`',
      '`shutdown(s, 2)`',
      '`listen(s, 0)`',
    ],
    answer: 1,
    explanation:
      '`shutdown(s, direction)` 中：`0` 禁止输入，`1` 禁止输出（发 FIN 实现半关闭，保留输入通道读完尾包），`2` 双向关闭。',
  },
  {
    id: 'q37',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '在教材的过程库设计中，`connectTCP` 与 `connectUDP` 底层均调用 `connectsock`。下列哪项不是这种过程抽象的主要收益？',
    options: [
      '隐藏繁琐的地址解析与字节序细节，减少出错机会',
      '高度重用连接初始化代码',
      '将依赖特定操作系统的调用集中隔离，便于跨平台移植',
      '彻底消除 TCP 三次握手的网络往返时延',
    ],
    answer: 3,
    explanation:
      '过程库抽象属于软件工程模块化优化，无法消除传输层 TCP 协议本身的三次握手时延。',
  },
  {
    id: 'q38',
    module: 'm4',
    type: 'single',
    isCalc: false,
    stem: '关于经典 TIME 服务（端口 37）与现代时钟同步，下列说法正确的是？',
    options: [
      'TIME 服务返回可读的英文日期时间字符串，不需要字节序转换',
      'TIME 服务返回自 1900 年 1 月 1 日午夜起的 32 位 UTC 秒数，可用 $$\\text{RTT}/2$$ 近似补偿单向时延；现代主流已演进为 NTP/SNTP',
      'TIME 服务只能运行在 TCP 协议之上，不支持 UDP',
      'TIME 服务提供微秒级高精度授时，无需任何延迟估算',
    ],
    answer: 1,
    explanation:
      'DAYTIME（端口 13）返回可读文本；TIME（端口 37）返回自 1900-01-01 午夜起的 32 位 UTC 秒数（精度秒级 $$\\pm 1$$ 秒，可用 $$\\text{RTT}/2$$ 估时延），现代校时主流为 NTP/SNTP。',
  },
  {
    id: 'q39',
    module: 'm4',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在基于 TCP 的 DAYTIME 服务中，客户端建立连接后必须先发送一个包含 `"GET TIME"` 的请求报文，服务器才会返回当前日期时间。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。TCP 版 DAYTIME 只要检测到连接建立就会立即构造并发送当前日期时间字符串随后关闭连接，客户无需发送任何数据（发送了也会被忽略）。',
  },
  {
    id: 'q40',
    module: 'm4',
    type: 'tf',
    isCalc: false,
    stem: '【判断】与 TCP ECHO 客户需按字节计数循环读回显不同，UDP ECHO 客户因 UDP 面向报文记录，正常情况下只需一次读操作即可收到服务器返回的整行数据报。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。UDP 保留报文边界，除非出错，客户端要么一次收到完整返回的数据报，要么什么都没收到。',
  },

  // ==================== 模块五：服务器设计与循环实现（q41–q50） ====================
  {
    id: 'q41',
    module: 'm5',
    type: 'single',
    isCalc: true,
    stem: '【队列溢出计算】某循环服务器同时服务 $$K = 25$$ 个客户，每个客户每秒平均发送 $$R = 4$$ 个请求。为防止请求队列溢出，服务器处理单个请求的时间必须严格小于多少？',
    options: ['0.1 秒（100 ms）', '0.01 秒（10 ms）', '0.04 秒（40 ms）', '0.25 秒（250 ms）'],
    answer: 1,
    explanation:
      '根据第六讲定量条件，单请求处理时间必须满足 $$T < \\frac{1}{KR} = \\frac{1}{25 \\times 4} = \\frac{1}{100} = 0.01\\text{ 秒} = 10\\text{ ms}$$，否则队列溢出须改用并发服务器。',
  },
  {
    id: 'q42',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '在四种基本类型的服务器中，哪一种最为常见通用？哪一种因创建线程开销常高于单报处理开销而最少采用？',
    options: [
      '循环无连接最常用；循环面向连接最少用',
      '并发面向连接最常用；并发无连接最少用',
      '并发无连接最常用；循环面向连接最少用',
      '循环面向连接最常用；并发面向连接最少用',
    ],
    answer: 1,
    explanation:
      '并发面向连接（TCP）是最一般、最常用的服务器模型；并发无连接（UDP 每报建从线程）由于创建进程/线程成本远超处理单报成本，极少采用。',
  },
  {
    id: 'q43',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '关于面向连接（TCP）并发服务器的并发粒度，下列理解最准确的是？',
    options: [
      '将单个 TCP 连接内的每条请求拆给多个线程乱序并行处理',
      '在多个不同的客户端 TCP 连接之间实现并发处理',
      '仅在服务端调用 `bind()` 时开启并发',
      '只允许同时处理一个 TCP 连接，但多线程加速单包校验',
    ],
    answer: 1,
    explanation:
      '第六讲特别强调：并发面向连接服务器是在“多个连接之间”实现并发，而不是在单个连接内的各个请求之间并发。',
  },
  {
    id: 'q44',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '在多网络接口（多网卡）服务器主机上编写 `passivesock()` 绑定本地地址时，常将 `sin.sin_addr.s_addr` 赋值为哪个通配常量，以接收任意网卡上的请求？',
    options: ['`INADDR_NONE`', '`INADDR_ANY`', '`AF_INET`', '`PF_INET`'],
    answer: 1,
    explanation:
      '`INADDR_ANY` 表示通配本地 IP 地址，使服务器监听套接字能够接受发往本机任一网络接口 IP 的传入连接或数据报。',
  },
  {
    id: 'q45',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '对比循环无连接服务器（如 `UDPtimed`）与循环面向连接服务器（如 `TCPdaytimed`）的运行时进程结构，二者分别需要几个执行线程与几个套接字？',
    options: [
      '前者 1 线程 + 2 套接字；后者 1 线程 + 1 套接字',
      '前者 1 线程 + 1 套接字；后者 1 线程 + 2 套接字（主监听 + 临时连接）',
      '前者多线程 + 1 套接字；后者 1 线程 + 2 套接字',
      '两者均需要 2 个线程与 2 个套接字',
    ],
    answer: 1,
    explanation:
      '循环无连接仅用 1 线程 + 1 个熟知端口套接字；循环面向连接用 1 线程 + 2 个套接字（1 个持久监听 `msock` + 1 个每次 `accept` 生成、用完即关的临时 `ssock`）。',
  },
  {
    id: 'q46',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '在 `passivesock(service, transport, qlen)` 函数内部，第三个参数 `qlen` 仅在哪种情况下生效？',
    options: [
      '仅用于 UDP 套接字的 `recvfrom` 缓冲长度',
      '仅用于 TCP 面向连接套接字调用 `listen(s, qlen)` 指定请求等待队列最大长度',
      '用于指定最大子进程数量',
      '用于设置域名解析超时秒数',
    ],
    answer: 1,
    explanation:
      '`qlen` 仅在 `type == SOCK_STREAM` 时传给 `listen(s, qlen)` 设置传入连接队列上限；`passiveUDP` 传 `0` 且不调用 `listen`。',
  },
  {
    id: 'q47',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '关于试图通过 `hash(IP, port)` 内存缓存表来优化无状态文件服务器所带来的潜在隐患，下列说法正确的是？',
    options: [
      '客户崩溃重启后将获得新的临时端口号，导致旧表项永久失效并耗尽服务器内存',
      '若采用 LRU 策略淘汰旧表项，频繁崩溃重启的客户可能会挤掉合法活跃客户的缓存条目',
      '以上两项均为优化无状态服务器时必须警惕的真实风险',
      '缓存表属于纯内存结构，不会引入任何状态管理风险',
    ],
    answer: 2,
    explanation:
      '第六讲明确指出这两种风险：崩溃重启换端口会留下僵尸表项耗尽资源，加 LRU 又可能被频繁崩溃客户驱逐合法条目。',
  },
  {
    id: 'q48',
    module: 'm5',
    type: 'single',
    isCalc: false,
    stem: '循环面向连接服务器或单线程并发服务器在调用阻塞式 I/O 时，以下哪种情形会导致整个服务器发生阻塞死锁？',
    options: [
      '恶意或故障客户建连后始终不发送任何请求，使服务器卡在 `recv`/`read`',
      '故障客户拒不接收服务器响应，导致服务器发送缓冲区写满并卡在 `send`/`write`',
      '以上两种情形均会导致整个服务器阻塞死锁',
      'TCP 协议会自动强制断开沉默 1 秒的连接，不会产生死锁',
    ],
    answer: 2,
    explanation:
      '读阻塞（客户不发）与写阻塞（客户不收致发送缓冲满）均会让循环或单线程服务器永久卡死，无法服务其他客户。',
  },
  {
    id: 'q49',
    module: 'm5',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在 `TCPdaytimed` 服务器写完日期字符串后调用 `close(ssock)` 时，由于 TCP 采用从容关闭机制确保数据可靠送达，该 `close` 调用可能不会立即返回而是短暂阻塞。',
    options: ['正确', '错误'],
    answer: 0,
    explanation:
      '正确。第七讲强调 TCP 的 `close` 是从容关闭，需确保已写入数据可靠交付并收到确认，因此可能阻塞。',
  },
  {
    id: 'q50',
    module: 'm5',
    type: 'tf',
    isCalc: false,
    stem: '【判断】面向连接（TCP）服务器不存在连接资源耗尽的问题，而无连接（UDP）服务器则极易因客户崩溃残留大量无用套接字而耗尽资源。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误，正好说反！TCP 每连接独占套接字且空闲连接不发包，客户崩溃易遗留死连接耗尽资源；UDP 无连接则没有此资源耗尽问题。',
  },

  // ==================== 模块六：并发服务器与多路复用（q51–q60） ====================
  {
    id: 'q51',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '在基于 `fork()` 的多进程并发 TCP 服务器中，主进程 `accept` 获得新连接套接字 `ssock` 并 `fork` 子进程后，父子进程各自必须执行的关键关闭动作是？',
    options: [
      '父进程关闭 `msock`，子进程关闭 `ssock`',
      '父进程关闭 `ssock`，子进程关闭 `msock`',
      '父子进程都保持 `msock` 和 `ssock` 同时打开直至停服',
      '父进程同时关闭 `msock` 和 `ssock`',
    ],
    answer: 1,
    explanation:
      '父进程专司监听，必须立即 `close(ssock)`（否则子进程退出后引用计数无法归 0）；子进程专司服务当前客户，必须立即 `close(msock)`。',
  },
  {
    id: 'q52',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '多进程并发服务器为防止子进程退出后沦为僵尸进程，应捕获哪个 UNIX 信号？并在处理函数中配合哪个标志调用 `wait3`？',
    options: [
      '`SIGINT` 与 `WSTOPPED`',
      '`SIGCHLD` 与 `WNOHANG`',
      '`SIGHUP` 与 `MSG_WAITALL`',
      '`SIGQUIT` 与 `O_RDWR`',
    ],
    answer: 1,
    explanation:
      '子进程结束时内核向父进程发送 `SIGCHLD`；在 `reaper` 处理函数中循环调用 `wait3(&status, WNOHANG, 0)`，`WNOHANG` 确保无僵尸进程时不阻塞主进程。',
  },
  {
    id: 'q53',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '在 POSIX 多线程并发服务器（如 `TCPmtechod.c`）中，单个工作线程处理完客户连接准备结束自身时，绝不能调用下列哪个函数（否则会直接杀死整个服务器进程）？',
    options: ['`pthread_exit()`', '从线程入口函数正常 `return`', '`exit()`', '`close(ssock)`'],
    answer: 2,
    explanation:
      '`exit()` 作用于整个进程，会导致主线程与所有正在服务的其他工作线程瞬间全部终止；单线程结束应返回或调用 `pthread_exit()`。',
  },
  {
    id: 'q54',
    module: 'm6',
    type: 'tf',
    isCalc: false,
    stem: '【判断】在多线程并发服务器中，由于每个线程拥有独立的私有堆栈，因此某个工作线程发生严重内存越界崩溃时不会影响同一进程内的其他线程。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。同一进程内的所有线程共享进程地址空间与状态，缺乏健壮性——任意一个线程发生严重错误都会导致操作系统终止整个服务器进程。',
  },
  {
    id: 'q55',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '关于多线程并发服务器相对于多进程并发服务器的优缺点，下列说法错误的是？',
    options: [
      '同进程内线程切换无需切换虚拟地址空间，上下文切换开销更小',
      '线程间天然共享全局变量，便于构造实时状态监控模块（如 `prstats`）',
      '多线程访问共享统计变量时必须使用 `pthread_mutex_lock` / `pthread_mutex_unlock` 互斥保护',
      '所有传统 C 标准库函数（如返回静态指针的 `ctime`/`gethostbyname`）都天然是线程安全的',
    ],
    answer: 3,
    explanation:
      '第八讲特别警示：将指针返回给静态数据项的库函数不是线程安全的，多线程并发调用会相互覆盖造成错误。',
  },
  {
    id: 'q56',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '在单线程并发服务器中，用于操作 `fd_set` 文件描述符位域的 4 个标准宏，按“全部清零 / 置位 / 清位 / 检测就绪”顺序排列是？',
    options: [
      '`FD_ZERO`、`FD_SET`、`FD_CLR`、`FD_ISSET`',
      '`FD_INIT`、`FD_ADD`、`FD_DEL`、`FD_CHECK`',
      '`FD_CLR`、`FD_SET`、`FD_ZERO`、`FD_ISSET`',
      '`FD_ZERO`、`FD_ISSET`、`FD_CLR`、`FD_SET`',
    ],
    answer: 0,
    explanation:
      '必背 4 宏：`FD_ZERO`（全清 0）、`FD_SET`（对应位置 1）、`FD_CLR`（对应位清 0）、`FD_ISSET`（检测对应位是否为 1）。',
  },
  {
    id: 'q57',
    module: 'm6',
    type: 'single',
    isCalc: true,
    stem: '【`fd_set` 位域与 `select` 参数计算】若某 32 位整型数组表示 `fd_set`，且监控描述符集合中仅通过 `FD_SET` 设置了描述符 `5` 和 `33`，则描述符 `33` 位于数组第几个元素（从 0 计），且调用 `select()` 时第一参数 `maxfd` 至少应传多少？',
    options: [
      '第 0 个元素；`maxfd` 至少为 33',
      '第 1 个元素；`maxfd` 至少为 34',
      '第 1 个元素；`maxfd` 至少为 2',
      '第 2 个元素；`maxfd` 至少为 33',
    ],
    answer: 1,
    explanation:
      '32 位整型数组元素 0 表示 fd 0～31，元素 1 表示 fd 32～63（故 33 在元素 1）；`maxfd` 是待检测比特数（最大 fd 值 + 1），故至少为 `33 + 1 = 34`！',
  },
  {
    id: 'q58',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '在单线程 `select` 并发服务器（`TCPmechod.c`）中，为什么每一轮循环调用 `select()` 之前都要将全局活跃集 `afds` 拷贝一份到临时集 `rfds`？',
    options: [
      '因为 C 语言不支持把全局变量地址传给系统调用',
      '因为 `select()` 返回时会原地修改传入的 `readfds`（仅保留本轮就绪位，清除未就绪位）',
      '因为 `select()` 每次只能监控一个描述符',
      '为了加速 TCP 三次握手',
    ],
    answer: 1,
    explanation:
      '`select()` 将 `readfds` 作为输入-输出参数，返回时会清掉所有本轮未就绪的位；若直接传 `afds` 会丢失其他仍在监听的活跃连接。',
  },
  {
    id: 'q59',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '横向对比 Linux 三代 I/O 多路复用机制 `select`、`poll` 与 `epoll`，下列哪一项准确指出了 `epoll` 支撑海量高并发连接的核心优势？',
    options: [
      '`epoll` 采用固定 1024 位图，内存占用最小',
      '`epoll` 内部用红黑树管理描述符并用就绪链表回调直取活跃事件，免除每轮整表拷贝与 $$O(n)$$ 线性扫描',
      '`epoll` 为每个 TCP 连接自动创建一个内核线程实现并行',
      '`epoll` 仅支持 UDP 数据报，不支持 TCP 字节流',
    ],
    answer: 1,
    explanation:
      '`epoll` 通过红黑树免去重复拷贝、通过事件驱动就绪链表将活跃事件检索降至 $$O(1)$$，且无 1024 描述符上限，支持 LT/ET 两种触发模式。',
  },
  {
    id: 'q60',
    module: 'm6',
    type: 'single',
    isCalc: false,
    stem: '在 Linux 下重启刚关闭的 TCP 服务器时若遭遇 `Address already in use`（因端口处于 `TIME_WAIT` 状态），通常在 `bind()` 之前调用 `setsockopt()` 设置哪个选项解决？',
    options: ['`SO_REUSEADDR`', '`SO_KEEPALIVE`', '`SO_RCVTIMEO`', '`EPOLLET`'],
    answer: 0,
    explanation:
      '设置 `SOL_SOCKET` 层的 `SO_REUSEADDR` 选项可允许服务器在原连接处于 `TIME_WAIT` 期间立即重新绑定同一本地端口快速重启。',
  },

  // ==================== 模块七：并发统一管理与论述（q61–q70） ====================
  {
    id: 'q61',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: '在第九讲《服务器并发性的统一、高效管理》中，“并发等级（Level of Concurrency）”的严格定义是？',
    options: [
      '服务器每秒能完成的字节吞吐量',
      '服务器整个生命周期中，同时并发的最大线程/进程数量',
      '服务器监听队列 `listen` 的最大长度参数 `qlen`',
      '操作系统分配给服务器的物理 CPU 核心总数',
    ],
    answer: 1,
    explanation:
      '并发等级定义为服务器整个生命周期中同时并发的最大线程/进程数量，在一定程度上直接代表该服务器的最大资源开销。',
  },
  {
    id: 'q62',
    module: 'm7',
    type: 'single',
    isCalc: true,
    stem: '【$$p < c$$ 量化计算】设服务器创建一个从进程的耗时为 $$c = 4\\text{ ms}$$，处理单个请求的纯业务耗时为 $$p = 1\\text{ ms}$$。当 2 个请求同时到达时，按需并发方式与循环方式的平均处理耗时分别是？',
    options: [
      '按需并发 $$7\\text{ ms}$$；循环方式 $$1.5\\text{ ms}$$',
      '按需并发 $$5\\text{ ms}$$；循环方式 $$2\\text{ ms}$$',
      '按需并发 $$2.5\\text{ ms}$$；循环方式 $$4.5\\text{ ms}$$',
      '按需并发 $$6\\text{ ms}$$；循环方式 $$1\\text{ ms}$$',
    ],
    answer: 0,
    explanation:
      '按需并发均时 = $$\\frac{3c}{2} + p = \\frac{3 \\times 4}{2} + 1 = 7\\text{ ms}$$（2 请求分别在 5ms、9ms 完成）；循环均时 = $$\\frac{3p}{2} = \\frac{3 \\times 1}{2} = 1.5\\text{ ms}$$（分别在 1ms、2ms 完成）。',
  },
  {
    id: 'q63',
    module: 'm7',
    type: 'single',
    isCalc: true,
    stem: '【吞吐临界区间计算】承上题（创建开销 $$c = 4\\text{ ms}$$，处理耗时 $$p = 1\\text{ ms}$$），当外部请求到达速率 $$\\lambda$$ 落在哪个区间时，按需并发服务器会因队列溢满而拒绝连接，而循环服务器仍能正常工作？',
    options: [
      '$$\\lambda < 250\\text{ req/s}$$',
      '$$250\\text{ req/s} < \\lambda < 1000\\text{ req/s}$$',
      '$$\\lambda > 1000\\text{ req/s}$$',
      '$$100\\text{ req/s} < \\lambda < 200\\text{ req/s}$$',
    ],
    answer: 1,
    explanation:
      '按需并发最大承受速率 $$\\frac{1}{c} = \\frac{1}{0.004} = 250\\text{ req/s}$$，循环最大承受速率 $$\\frac{1}{p} = \\frac{1}{0.001} = 1000\\text{ req/s}$$；故在 $$(250, 1000)$$ 区间内按需并发拒连而循环正常！',
  },
  {
    id: 'q64',
    module: 'm7',
    type: 'tf',
    isCalc: false,
    stem: '【判断】并发服务器在任何负载与业务耗时场景下，其平均响应速度与最大吞吐率都一定优于循环服务器。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误。当单请求处理时间 $$p < c$$（线程/进程创建开销）时，循环服务器不仅响应更快（$$\\frac{3p}{2} < \\frac{3c}{2} + p$$），最大吞吐率（$$\\frac{1}{p} > \\frac{1}{c}$$）也高于按需并发服务器。',
  },
  {
    id: 'q65',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: '从进程/线程预分配（Preallocation）策略的核心优化抓手与最需要警惕的编程缺点分别是？',
    options: [
      '降低单次创建耗时 $$c$$；缺点是无法处理 TCP 连接',
      '减少进程/线程创建次数以均摊开销；缺点是从进程常驻不退，分配的内存等资源不会自动释放，易发生泄漏',
      '把业务处理耗时 $$p$$ 降为零；缺点是必须禁用多核 CPU',
      '省去 `bind()` 调用；缺点是仅支持 Windows 平台',
    ],
    answer: 1,
    explanation:
      '预分配无法改变单次创建开销 $$c$$ 或业务耗时 $$p$$，而是通过减少创建次数摊薄成本；其核心缺点是常驻进程不退出，必须极其小心资源释放防内存泄漏。',
  },
  {
    id: 'q66',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: '在面向连接（TCP）预分配服务器中，若操作系统无法安全支持多进程同时 `accept` 同一监听套接字（或会唤醒全部阻塞进程引发惊群），程序应采用哪两种方式自行保护 `accept`？',
    options: [
      '共享互斥量（`pthread_mutex_lock` / `pthread_mutex_unlock`）或文件锁定（`flock`）',
      '增大 TCP 窗口或启用广播',
      '关闭 `SIGCHLD` 信号或改用 `exec`',
      '改用 `htonl` 或 `inet_addr`',
    ],
    answer: 0,
    explanation:
      '第九讲明确指出：当 OS 不自动互斥唤醒 `accept` 时，应用层可通过共享互斥量 mutex 或文件锁定 `flock` 串行化保护 `accept` 调用。',
  },
  {
    id: 'q67',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: '为什么无连接（UDP）服务器（例如经典分布式文件系统 NFS）也常采用从进程预分配策略？若系统有 $$K$$ 个处理器，多处理器预分配通常建议预建多少个从进程？',
    options: [
      '为了强制执行三次握手；预建 $$2K + 1$$ 个',
      '为了缓解 UDP 接收队列较短时突发通信量导致的溢满丢包；预建 $$K$$ 个从进程',
      '为了降低以太网帧头大小；预建 1 个从进程',
      '为了替代 DNS 域名解析；预建 $$K^2$$ 个从进程',
    ],
    answer: 1,
    explanation:
      'UDP 接收队列短，遇突发流量极易溢满丢包，NFS 采用 UDP 预分配多进程共同 `recvfrom` 降低丢包；系统有 $$K$$ 个处理器时预分配 $$K$$ 个从进程可趋近零延迟并行接收。',
  },
  {
    id: 'q68',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: '关于延迟分配（Delayed Allocation）的工作机制，下列描述最准确的是？',
    options: [
      '服务器启动后延迟 10 分钟再开始监听端口',
      '接收新连接后先按循环方式处理并启动定时器；若超时前完成则清除定时器，超时未完再创建从进程转入并发处理',
      '把所有客户请求延迟到夜间批量处理',
      '仅在发生网络拥塞丢包时才调用 `socket()`',
    ],
    answer: 1,
    explanation:
      '延迟分配通过定时器自适应区分短请求与长请求：短请求零创建开销按循环快速返回，长请求超时后动态转为并发处理不阻塞队列。',
  },
  {
    id: 'q69',
    module: 'm7',
    type: 'tf',
    isCalc: false,
    stem: '【判断】预分配（启动时提前创建）与延迟分配（超时后延后创建）是两种方向完全对立、毫无共同理论基础的优化手段。',
    options: ['正确', '错误'],
    answer: 1,
    explanation:
      '错误！第九讲核心结论指出二者基于同一基本原理：将请求到达与进程/线程创建之间的时间间隔扩大，从而把服务器并发等级从当前活跃（挂起）请求数中分离出来。',
  },
  {
    id: 'q70',
    module: 'm7',
    type: 'single',
    isCalc: false,
    stem: '将延迟分配与预分配结合（启动不预建，超时创建且处理完不退出以复用）时，为防止长期运行导致并发等级无限增长，课程提出了哪两种收敛控制策略？',
    options: [
      '上限控制（只允许创建有限个从进程）与空闲回收（让一定时间内不活跃的从进程自动退出）',
      '关闭所有定时器与强制改用循环服务器',
      '禁用互斥锁与强制每次请求调用 `exec`',
      '将所有 TCP 连接降级为 UDP 广播',
    ],
    answer: 0,
    explanation:
      '第九讲指出两种防止并行等级无限增长的处理方法：① 上限控制——达到最大从进程数后不再创建；② 空闲回收——不限创建数量，但让超期不活跃的从进程自动退出。',
  },
];
