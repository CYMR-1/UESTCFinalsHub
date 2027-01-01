import type { SvgDiagramItem, SvgNodeDetail } from '@/types/subject';

/**
 * 模块四至模块七（m4–m7）动态流程 SVG 图解（7 张）
 * 严格 100% 使用 src/styles/tokens.css 的 --svg-* 语义变量，零硬编码色值，零裸露 ASCII 数学记法。
 */
export const FLOW_SVGS_P2: Record<string, SvgDiagramItem> = {
  kp26: {
    title: '动态流程演示：connectsock / connectTCP / connectUDP 客户端分层调用链路',
    note: '业务程序只需调用一行 connectTCP(host, service) 或 connectUDP(host, service)，底层由 connectsock 统一完成服务端口映射、域名/IP 解析、协议号查询、socket 创建与 connect 建连。',
    svg: `<svg viewBox="0 0 760 264" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m26-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m26-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
  </defs>
  <rect width="760" height="264" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">Comer 客户端公共过程库：connectsock() 分层封装与解析流水线</text>

  <rect x="24" y="48" width="142" height="36" rx="7" fill="var(--svg-accent-solid)"/>
  <text x="95" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">connectTCP(h, s)</text>
  <rect x="24" y="102" width="142" height="36" rx="7" fill="var(--svg-amber-solid)"/>
  <text x="95" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">connectUDP(h, s)</text>

  <path d="M166 66 L206 90" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m26-acc)"/>
  <path d="M166 120 L206 102" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m26-acc)"/>

  <rect x="212" y="46" width="160" height="94" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="292" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">① 解析端口与主机</text>
  <text x="292" y="88" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">getservbyname → s_port</text>
  <text x="292" y="104" text-anchor="middle" font-size="8.8" fill="var(--svg-ink-muted)">失败回退 htons(atoi())</text>
  <text x="292" y="124" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">gethostbyname / inet_addr</text>

  <path d="M372 93 L408 93" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m26-acc)"/>

  <rect x="414" y="46" width="154" height="94" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
  <text x="491" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">② 协议与创建</text>
  <text x="491" y="88" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">getprotobyname</text>
  <text x="491" y="106" text-anchor="middle" font-size="8.8" fill="var(--svg-ink-muted)">STREAM / DGRAM</text>
  <text x="491" y="124" text-anchor="middle" font-size="8.8" fill="var(--svg-violet)">socket(PF_INET,...)</text>

  <path d="M568 93 L602 93" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m26-ok)"/>

  <rect x="608" y="46" width="130" height="94" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6" class="svg-pulse-node"/>
  <text x="673" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">③ 连接返回</text>
  <text x="673" y="92" text-anchor="middle" font-size="9" fill="var(--svg-ink)">connect(s, sin)</text>
  <text x="673" y="110" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">成功返回描述符 s</text>
  <text x="673" y="126" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">出错调 errexit()</text>

  <rect x="24" y="164" width="714" height="78" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="381" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">模块化过程库三大工程收益</text>
  <text x="148" y="216" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">① 隐藏字节序/强转细节降出错率</text>
  <text x="381" y="216" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">② 高度重用（ECHO/TIME/DAYTIME 共用）</text>
  <text x="614" y="216" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">③ 隔离 OS 依赖便于跨平台移植</text>
</svg>`,
  },

  kp48: {
    title: '动态流程演示：getaddrinfo() IPv4/IPv6 双栈地址链表遍历建连',
    note: '使用 `AF_UNSPEC` 一次调用获得全部候选 IPv4/IPv6 addrinfo 节点；循环 socket + connect 直到成功（支持多宿主容错），末尾务必 freeaddrinfo 释放内存。',
    svg: `<svg viewBox="0 0 760 256" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m48-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m48-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
  </defs>
  <rect width="760" height="256" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">现代可重入双栈解析：getaddrinfo() 返回链表与遍历建连流程</text>

  <rect x="22" y="54" width="160" height="66" rx="8" fill="var(--svg-accent-solid)"/>
  <text x="102" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">getaddrinfo()</text>
  <text x="102" y="97" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">AF-UNSPEC · 线程安全</text>
  <text x="102" y="111" text-anchor="middle" font-size="8" fill="var(--svg-on-solid)">出错调 gai-strerror</text>

  <path d="M182 87 L218 87" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m48-acc)"/>

  <rect x="224" y="54" width="144" height="66" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
  <text x="296" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-violet)">节点 1：IPv6</text>
  <text x="296" y="96" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">socket → connect</text>
  <text x="296" y="111" text-anchor="middle" font-size="8" fill="var(--svg-warn)">失败 → close 试下个</text>

  <path d="M368 87 L404 87" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m48-acc)"/>
  <text x="386" y="78" text-anchor="middle" font-size="8" font-weight="700" fill="var(--svg-accent)">next</text>

  <rect x="410" y="54" width="144" height="66" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6" class="svg-pulse-node"/>
  <text x="482" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">节点 2：IPv4</text>
  <text x="482" y="96" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">socket → connect</text>
  <text x="482" y="111" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">成功 → break 返回 s</text>

  <path d="M554 87 L590 87" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m48-ok)"/>

  <rect x="596" y="54" width="142" height="66" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.5"/>
  <text x="667" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">freeaddrinfo(res)</text>
  <text x="667" y="98" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">必须释放堆链表</text>
  <text x="667" y="112" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">严防内存泄漏</text>

  <rect x="22" y="150" width="716" height="84" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="380" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">为何取代旧版 gethostbyname / getservbyname？</text>
  <text x="380" y="198" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">① 旧函数返回内部静态指针，多线程并发调用会互相覆盖数据（非线程安全）</text>
  <text x="380" y="218" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">② 服务端设 AI-PASSIVE 与 node=NULL 即可自动生成 IPv4/IPv6 通配监听地址</text>
</svg>`,
  },

  kp31: {
    title: '动态流程演示：passivesock / passiveTCP / passiveUDP 绑定监听流程',
    note: 'passivesock 统一设置 INADDR_ANY 通配地址并映射端口；仅面向连接 SOCK_STREAM 额外执行 listen(s, qlen) 进入被动监听模式。',
    svg: `<svg viewBox="0 0 760 256" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m31-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m31-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-m31-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-amber-solid)"/></marker>
  </defs>
  <rect width="760" height="256" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">passivesock() 服务端被动套接字封装流程（含 PPT4 双重字节序勘误）</text>

  <rect x="22" y="48" width="136" height="36" rx="7" fill="var(--svg-accent-solid)"/>
  <text x="90" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">passiveTCP(s, q)</text>
  <rect x="22" y="102" width="136" height="36" rx="7" fill="var(--svg-amber-solid)"/>
  <text x="90" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">passiveUDP(s)</text>

  <path d="M158 66 L192 88" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m31-acc)"/>
  <path d="M158 120 L192 102" fill="none" stroke="var(--svg-amber)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m31-a)"/>

  <rect x="198" y="46" width="166" height="94" rx="8" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="281" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">① 填通配地址与端口</text>
  <text x="281" y="88" text-anchor="middle" font-size="9" fill="var(--svg-ink)">s_addr = INADDR_ANY</text>
  <text x="281" y="106" text-anchor="middle" font-size="9" fill="var(--svg-warn)">sin_port = pse→s_port</text>
  <text x="281" y="124" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">勿再套 htons (防双重翻转!)</text>

  <path d="M364 93 L396 93" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m31-acc)"/>

  <rect x="402" y="46" width="146" height="94" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="475" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">② 建套接字与绑定</text>
  <text x="475" y="88" text-anchor="middle" font-size="9" fill="var(--svg-ink)">socket(PF_INET,...)</text>
  <text x="475" y="106" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">setsockopt(SO_REUSEADDR)</text>
  <text x="475" y="124" text-anchor="middle" font-size="9" fill="var(--svg-ok)">bind(s, sin, 16)</text>

  <path d="M548 76 L588 68" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m31-acc)"/>
  <path d="M548 110 L588 122" fill="none" stroke="var(--svg-amber)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m31-a)"/>

  <rect x="594" y="44" width="144" height="46" rx="7" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5" class="svg-pulse-node"/>
  <text x="666" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">TCP: listen(s, qlen)</text>
  <text x="666" y="80" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">置为被动监听返回 msock</text>

  <rect x="594" y="102" width="144" height="46" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.5"/>
  <text x="666" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">UDP: 跳过 listen</text>
  <text x="666" y="138" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">直接返回 sock</text>

  <rect x="22" y="168" width="716" height="66" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
  <text x="380" y="192" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">第七讲 PPT4 经典勘误提醒</text>
  <text x="380" y="214" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">getservbyname() 返回的 s_port 已是网络字节序！若误写成 htons(pse→s_port)，在小端 x86 上端口 37 (0x0025) 会被翻成 9472 (0x2500)</text>
</svg>`,
  },

  kp34: {
    title: '动态流程演示：多进程并发服务器 fork 套接字分流与 SIGCHLD 僵尸回收',
    note: '主进程 accept 得到 ssock 后立即 fork：父进程必须关闭 ssock 继续监听 msock，子进程必须关闭 msock 专注服务 ssock；子进程退出触发 SIGCHLD，reaper 用 waitpid(-1, &status, WNOHANG) 循环回收。',
    svg: `<svg viewBox="0 0 760 276" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m34-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m34-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-m34-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
  </defs>
  <rect width="760" height="276" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">多进程并发服务器：主从套接字双端关闭与 SIGCHLD 非阻塞回收链路</text>

  <rect x="22" y="48" width="144" height="68" rx="8" fill="var(--svg-accent-solid)"/>
  <text x="94" y="73" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">主进程监听 msock</text>
  <text x="94" y="92" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">accept() → ssock</text>
  <text x="94" y="107" text-anchor="middle" font-size="8.8" fill="var(--svg-on-solid)">调用 fork() 派生子进程</text>

  <path d="M166 70 L232 70" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m34-b)"/>
  <text x="199" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">pid &gt; 0</text>
  <path d="M166 96 L196 96 L196 178 L232 178" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m34-g)"/>
  <text x="174" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">pid == 0</text>

  <rect x="238" y="44" width="218" height="58" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
  <text x="347" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">父进程：close(ssock)</text>
  <text x="347" y="86" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">ssock 引用计数 2→1；立即回 accept()</text>

  <rect x="238" y="146" width="218" height="68" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6" class="svg-pulse-node"/>
  <text x="347" y="169" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">子进程：close(msock)</text>
  <text x="347" y="187" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">独占处理 TCPechod(ssock)</text>
  <text x="347" y="203" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">结束后 close(ssock) (计数→0) 并 exit(0)</text>

  <path d="M456 180 L516 180" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m34-r)"/>
  <rect x="522" y="146" width="216" height="68" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.8" class="svg-pulse-warn"/>
  <text x="630" y="169" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">内核发送 SIGCHLD 信号</text>
  <text x="630" y="187" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">未回收前子进程处于僵尸态 (Z)</text>
  <text x="630" y="203" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">耗尽进程表项 → 服务瘫痪</text>

  <path d="M630 146 L630 108" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m34-r)"/>
  <rect x="522" y="44" width="216" height="58" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
  <text x="630" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">reaper 信号处理函数</text>
  <text x="630" y="86" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">while(waitpid(-1, &amp;st, WNOHANG) &gt; 0)</text>

  <path d="M522 73 L462 73" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-m34-b)"/>

  <rect x="22" y="232" width="716" height="30" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="380" y="251" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-ink)">核心口诀：父关从（ssock）、子关主（msock）、SIGCHLD 配 WNOHANG 循环收尸，杜绝句柄与进程双重泄漏</text>
</svg>`,
  },

  kp38: {
    title: '动态流程演示：单线程 select I/O 多路复用事件循环与位域分发机制',
    note: '每轮先备份全局活跃位域 afds 到 rfds，阻塞在 select() 等待唤醒；主监听套接字就绪则 accept 新连接并 FD_SET，从套接字就绪则读写并在 EOF 时关闭及 FD_CLR。',
    svg: `<svg viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m38-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m38-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-m38-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-amber-solid)"/></marker>
  </defs>
  <rect width="760" height="286" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">单线程数据驱动并发（select 事件循环 · afds 位图拷贝与主从统一调度）</text>

  <rect x="22" y="54" width="154" height="74" rx="8" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.6"/>
  <text x="99" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">① 位域集合准备</text>
  <text x="99" y="97" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">memcpy(rfds, afds)</text>
  <text x="99" y="114" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">因 select 会原地改写 rfds</text>

  <path d="M176 91 L214 91" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m38-b)"/>

  <rect x="220" y="48" width="166" height="86" rx="8" fill="var(--svg-accent-solid)" class="svg-pulse-node"/>
  <text x="303" y="73" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">② select() 阻塞监控</text>
  <text x="303" y="93" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">select(nfds, &amp;rfds, 0, 0, t)</text>
  <text x="303" y="112" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">O(n) 扫描就绪位</text>

  <path d="M386 72 L456 72" fill="none" stroke="var(--svg-amber)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m38-a)"/>
  <text x="421" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-amber)">msock 就绪</text>
  <rect x="462" y="42" width="276" height="62" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
  <text x="600" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">③A 主线程职责：FD_ISSET(msock)</text>
  <text x="600" y="83" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">ssock = accept(msock) → FD_SET(ssock, &amp;afds)</text>

  <path d="M386 112 L420 112 L420 166 L456 166" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m38-g)"/>
  <text x="392" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">fd != msock</text>
  <rect x="462" y="128" width="276" height="74" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
  <text x="600" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">③B 从线程职责：FD_ISSET(fd)</text>
  <text x="600" y="170" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">读取请求并写回响应 (recv / send)</text>
  <text x="600" y="188" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">若返回 0 (EOF)：close(fd) + FD_CLR(fd, &amp;afds)</text>

  <path d="M600 202 L600 228 L99 228 L99 134" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" stroke-dasharray="6 4" class="svg-flow-dash" marker-end="url(#np-m38-b)"/>
  <rect x="260" y="216" width="186" height="22" rx="11" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="353" y="231" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">进入下一轮 while(1) 事件循环</text>

  <rect x="22" y="248" width="716" height="26" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border-soft)"/>
  <text x="380" y="265" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink-muted)">局限：默认 FD_SETSIZE=1024 上限，每次拷贝并 O(n) 扫位图；海量连接由 epoll 替代</text>
</svg>`,
  },

  kp43: {
    title: '动态流程演示：TCP 预分配进程池惊群效应 vs 互斥锁 / flock 保护 accept',
    note: '多个常驻从进程同时等待同一监听套接字：左侧展示无锁惊群唤醒全部进程空跑；右侧展示用互斥锁或 flock 串行化极短 accept() 调用，耗时业务依然在 N 个进程间并行。',
    svg: `<svg viewBox="0 0 760 264" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m43-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
    <marker id="np-m43-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
  </defs>
  <rect width="760" height="264" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="190" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-warn)">① 惊群效应（多进程并发唤醒竞争）</text>

  <rect x="22" y="92" width="110" height="58" rx="8" fill="var(--svg-warn-solid)"/>
  <text x="77" y="117" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">1 条新连接</text>
  <text x="77" y="134" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">到达 msock</text>

  <path d="M132 104 L212 64" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m43-w)"/>
  <path d="M132 121 L212 121" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m43-w)"/>
  <path d="M132 138 L212 178" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m43-w)"/>

  <rect x="218" y="46" width="140" height="36" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="288" y="68" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">从进程 1：抢到连接</text>
  <rect x="218" y="103" width="140" height="36" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
  <text x="288" y="125" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">从进程 2：空跑再睡</text>
  <rect x="218" y="160" width="140" height="36" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
  <text x="288" y="182" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">从进程 3：空跑再睡</text>

  <line x1="380" y1="20" x2="380" y2="216" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

  <text x="570" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">② 共享 mutex / flock 文件锁保护 accept</text>

  <rect x="404" y="88" width="128" height="66" rx="8" fill="var(--svg-accent-solid)" class="svg-pulse-node"/>
  <text x="468" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">互斥锁 / flock</text>
  <text x="468" y="132" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">仅 1 个进程调 accept</text>

  <path d="M532 104 L582 70" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m43-g)"/>
  <rect x="588" y="46" width="150" height="44" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="663" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">进程 1 立即解锁</text>
  <text x="663" y="81" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">并发执行业务 TCPechod</text>

  <rect x="588" y="106" width="150" height="36" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="663" y="128" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">进程 2：静默排队等锁</text>
  <rect x="588" y="154" width="150" height="36" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="663" y="176" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">进程 3：静默排队等锁</text>

  <rect x="22" y="216" width="716" height="34" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border-soft)"/>
  <text x="380" y="237" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink-muted)">重要警示：预分配常驻进程永不退出，任何漏释放的堆内存与句柄都会持续累积造成严重泄漏！</text>
</svg>`,
  },

  kp45: {
    title: '动态流程演示：预分配与延迟分配结合的动态并发管理与收敛回路',
    note: '启动时不预创建从进程；新请求先循环处理并启动定时器，短请求零创建开销直接返回，长请求超时后动态派生常驻从进程，同时通过“上限控制”或“空闲回收”防止并发等级无限膨胀。',
    svg: `<svg viewBox="0 0 760 284" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m45-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m45-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-m45-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
    <marker id="np-m45-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-violet-solid)"/></marker>
  </defs>
  <rect width="760" height="284" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">统一并发管理：延迟分配自适应分流 + 预分配常驻复用 + 收敛控制</text>

  <rect x="22" y="64" width="128" height="66" rx="8" fill="var(--svg-accent-solid)"/>
  <text x="86" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">新连接到达</text>
  <text x="86" y="106" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">先按循环方式处理</text>
  <text x="86" y="121" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">并启动定时器 T</text>

  <path d="M150 97 L192 97" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m45-b)"/>

  <rect x="198" y="64" width="136" height="66" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-pulse-node"/>
  <text x="266" y="89" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">定时器 T 到期前</text>
  <text x="266" y="108" text-anchor="middle" font-size="10" fill="var(--svg-ink)">是否处理完毕？</text>

  <path d="M334 78 L412 78" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m45-g)"/>
  <text x="373" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">是 (短请求)</text>
  <rect x="418" y="46" width="320" height="58" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
  <text x="578" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">清除定时器 → 直接返回响应</text>
  <text x="578" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">完全省去进程/线程创建开销 c，性能等同循环服务器</text>

  <path d="M334 114 L374 114 L374 166 L412 166" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m45-r)"/>
  <text x="358" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">否 (超时)</text>
  <rect x="418" y="132" width="320" height="68" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.6"/>
  <text x="578" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">派生常驻从进程/线程转入并发处理</text>
  <text x="578" y="172" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">处理完后不立即退出，留存复用以分摊创建成本</text>
  <text x="578" y="189" text-anchor="middle" font-size="9" fill="var(--svg-violet)">避免长请求阻塞其他客户，同时避免退化为按需并发</text>

  <path d="M418 186 L266 186 L266 210" fill="none" stroke="var(--svg-violet)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-m45-v)"/>
  <rect x="22" y="216" width="716" height="52" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="380" y="237" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">统一原理：扩大请求到达与进程创建的时间间隔，将并发等级从当前活跃请求数中分离</text>
  <text x="380" y="256" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">防并发等级无限膨胀双策略：① 上限控制（达到最大从进程数 N 后不再新增） ② 空闲回收（超期不活跃的从进程自动退出）</text>
</svg>`,
  },

  kp50: {
    title: '动态流程演示：inetd 超级服务器统一监听与 fork / dup2 / exec 分派',
    note: 'inetd 读取 /etc/inetd.conf 统一托管多端口低频服务：TCP 配 nowait 立刻回 select 继续监听，UDP 配 wait 防止反复惊群 fork；派生后 dup2 将套接字重定向至 fd 0/1/2。',
    svg: `<svg viewBox="0 0 760 272" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m50-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m50-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-m50-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-amber-solid)"/></marker>
  </defs>
  <rect width="760" height="272" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">inetd 超级服务器架构：单进程多协议监听 → 按需 fork / dup2 / exec 分派</text>

  <rect x="22" y="48" width="144" height="44" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="94" y="68" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">TCP:13 (daytime)</text>
  <text x="94" y="83" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">stream · nowait</text>

  <rect x="22" y="106" width="144" height="44" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="94" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">UDP:37 (time)</text>
  <text x="94" y="141" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">dgram · wait</text>

  <rect x="22" y="164" width="144" height="44" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
  <text x="94" y="184" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">TCP:7 (echo)</text>
  <text x="94" y="199" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">internal / nowait</text>

  <path d="M166 70 L216 112" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m50-acc)"/>
  <path d="M166 128 L216 128" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m50-a)"/>
  <path d="M166 186 L216 144" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m50-acc)"/>

  <rect x="222" y="72" width="174" height="112" rx="8" fill="var(--svg-accent-solid)" class="svg-pulse-node"/>
  <text x="309" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">inetd 主守护进程</text>
  <text x="309" y="122" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">读 /etc/inetd.conf</text>
  <text x="309" y="140" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">单 select() 统一监控</text>
  <text x="309" y="158" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">低频服务零常驻浪费</text>

  <path d="M396 128 L442 128" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m50-ok)"/>
  <text x="419" y="118" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">按需</text>

  <rect x="448" y="60" width="290" height="136" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
  <text x="593" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">派生子进程标准 3 步</text>
  <text x="593" y="108" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">1. fork() 派生服务子进程（关多余监听 fd）</text>
  <text x="593" y="130" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">2. dup2(ssock, 0/1/2) 映射为 stdin/out/err</text>
  <text x="593" y="152" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">3. execv(prog, argv) 替换为真实服务程序</text>
  <text x="593" y="176" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">服务本身只需读写标准输入输出即可联网!</text>

  <rect x="22" y="224" width="716" height="32" rx="6" fill="var(--svg-surface-alt)"/>
  <text x="380" y="244" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">演进路线：inetd（基础分派） → xinetd（ACL 与限流） → systemd.socket（现代 Linux 按需套接字激活）</text>
</svg>`,
  },
};

/**
 * 模块四至模块七（m4–m7）静态原理与架构 SVG 图解（11 张）
 */
export const KP_DIAGRAMS_P2: Record<string, SvgDiagramItem> = {
  kp25: {
    title: 'TCP 字节流粘包/拆包现象 vs UDP 报文边界保留对比图',
    note: 'TCP 发送端连续写入两个 64B 数据块，接收端可能 1 次读出 128B（粘包）或分 3 次读完（拆包）；UDP 严格保留记录边界，一次 recvfrom 交付完整报文。',
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m25-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m25-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
  </defs>
  <rect width="760" height="250" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">TCP 面向字节流（无边界 · 须循环 recv）vs UDP 面向报文（保边界 · 单次读）</text>

  <text x="22" y="56" font-size="10.5" font-weight="700" fill="var(--svg-accent)">① TCP 字节流</text>
  <rect x="132" y="42" width="84" height="30" rx="4" fill="var(--svg-accent-solid)"/>
  <text x="174" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">send 64B</text>
  <rect x="220" y="42" width="84" height="30" rx="4" fill="var(--svg-violet-solid)"/>
  <text x="262" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">send 64B</text>

  <path d="M308 57 L356 57" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#np-m25-acc)"/>

  <rect x="362" y="38" width="160" height="38" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <text x="442" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">内核连续无界字节流 (128B)</text>

  <path d="M524 48 L560 40" fill="none" stroke="var(--svg-warn)" stroke-width="1.6" marker-end="url(#np-m25-acc)"/>
  <rect x="564" y="28" width="174" height="28" rx="4" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
  <text x="651" y="46" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">粘包：1 次 recv 得 128B</text>

  <path d="M524 68 L560 76" fill="none" stroke="var(--svg-accent)" stroke-width="1.6" marker-end="url(#np-m25-acc)"/>
  <rect x="564" y="62" width="174" height="28" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="651" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">拆包：3 次 40+50+38B</text>

  <line x1="22" y1="112" x2="738" y2="112" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

  <text x="22" y="156" font-size="10.5" font-weight="700" fill="var(--svg-ok)">② UDP 报文模式</text>
  <rect x="132" y="138" width="84" height="32" rx="5" fill="var(--svg-ok-solid)"/>
  <text x="174" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">报 1 (64B)</text>
  <rect x="226" y="138" width="84" height="32" rx="5" fill="var(--svg-amber-solid)"/>
  <text x="268" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">报 2 (64B)</text>

  <path d="M314 154 L356 154" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#np-m25-ok)"/>

  <rect x="362" y="134" width="76" height="40" rx="5" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="400" y="158" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">完整报 1</text>
  <rect x="446" y="134" width="76" height="40" rx="5" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="484" y="158" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-amber)">完整报 2</text>

  <path d="M524 154 L560 154" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#np-m25-ok)"/>

  <rect x="564" y="136" width="174" height="36" rx="5" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="651" y="158" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">每次 recvfrom 返整 64B</text>

  <rect x="22" y="196" width="716" height="36" rx="6" fill="var(--svg-surface-alt)"/>
  <text x="380" y="218" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">提示：TCP 客户发完末次请求可调 shutdown(s, 1) 半关闭写端并循环读完响应；UDP 缓冲过小则截断丢弃多余字节</text>
</svg>`,
  },

  kp27: {
    title: '三大经典服务（DAYTIME / TIME / ECHO）交互与 RTT/2 时延补偿图',
    note: 'DAYTIME(13) 与 TIME(37) 的 TCP 版均无需客户发数据（连上即发）；UDP 版需客户发任意触发报文；改进 TIME 通过测 RTT/2 近似补偿单向传输延迟。',
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="250" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">第五讲三大标准客户应用服务协议对比与 RTT/2 校时补偿</text>

  <rect x="22" y="44" width="228" height="126" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="136" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">DAYTIME (端口 13)</text>
  <text x="136" y="92" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">返回可读日期时间字符串</text>
  <text x="136" y="114" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">TCP：建连即发后关（免请求）</text>
  <text x="136" y="134" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">UDP：发任意包激活（内容忽略）</text>
  <text x="136" y="156" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-accent)">精度 ±1 秒 · 教学/兼容</text>

  <rect x="266" y="44" width="228" height="126" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.5"/>
  <text x="380" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">TIME (端口 37)</text>
  <text x="380" y="92" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">32 位大端 UTC 秒数</text>
  <text x="380" y="114" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">起点：1900-01-01 午夜</text>
  <text x="380" y="134" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">ntohl − 2208988800 → ctime</text>
  <text x="380" y="156" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-amber)">现代主流已演进为 NTP/SNTP</text>

  <rect x="510" y="44" width="228" height="126" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="624" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">ECHO (端口 7)</text>
  <text x="624" y="92" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">原样回显客户发送内容</text>
  <text x="624" y="114" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">TCP：按字符计数循环读</text>
  <text x="624" y="134" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">UDP：保边界一次读整行</text>
  <text x="624" y="156" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">用于连通测试与选路排查</text>

  <rect x="22" y="186" width="716" height="46" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="380" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-violet)">改进 TIME 精度：测量往返时延 RTT = t1 − t0</text>
  <text x="380" y="223" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">估算单向传输时延 ≈ RTT / 2，叠加到服务器返回秒数上补偿网络传播慢滞</text>
</svg>`,
  },

  kp30: {
    title: '四种基本类型服务器矩阵与并发面向连接三类实现模型全景',
    note: '按“循环/并发 × 无连接/面向连接”构成四大象限；最通用的并发面向连接演化出多进程（fork）、多线程（pthread）与单线程异步 I/O（select）三种实现。',
    svg: `<svg viewBox="0 0 760 294" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="294" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">服务器架构四象限分类（第 6 讲）及并发面向连接三类实现（第 8 讲）</text>

  <rect x="22" y="42" width="170" height="106" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="107" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">① 循环无连接 (UDP)</text>
  <text x="107" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">单线程 + 1 套接字</text>
  <text x="107" y="102" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">recvfrom → sendto</text>
  <text x="107" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">常见 · 如 UDP TIME</text>

  <rect x="204" y="42" width="170" height="106" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="289" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">② 循环面向连接 (TCP)</text>
  <text x="289" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">单线程 + 2 套接字</text>
  <text x="289" y="102" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">accept → 读写 → close</text>
  <text x="289" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">较常见 · TCP DAYTIME</text>

  <rect x="386" y="42" width="170" height="106" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
  <text x="471" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">③ 并发无连接 (UDP)</text>
  <text x="471" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">每数据报派生从线程</text>
  <text x="471" y="102" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">创建开销远高于处理</text>
  <text x="471" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">不常见 · 性价比低</text>

  <rect x="568" y="42" width="170" height="106" rx="8" fill="var(--svg-violet-solid)"/>
  <text x="653" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">④ 并发面向连接 (TCP)</text>
  <text x="653" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">在多连接间并发处理</text>
  <text x="653" y="102" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">可靠传输 + 高吞吐</text>
  <text x="653" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">最一般 · 并发 ECHO</text>

  <line x1="653" y1="148" x2="653" y2="168" stroke="var(--svg-violet)" stroke-width="2"/>
  <line x1="138" y1="168" x2="653" y2="168" stroke="var(--svg-violet)" stroke-width="1.6"/>
  <line x1="138" y1="168" x2="138" y2="182" stroke="var(--svg-violet)" stroke-width="1.6"/>
  <line x1="380" y1="168" x2="380" y2="182" stroke="var(--svg-violet)" stroke-width="1.6"/>
  <line x1="622" y1="168" x2="622" y2="182" stroke="var(--svg-violet)" stroke-width="1.6"/>

  <rect x="22" y="184" width="232" height="92" rx="8" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="138" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">方案 A：多进程并发 (fork)</text>
  <text x="138" y="226" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">地址空间隔离 · 健壮性最高</text>
  <text x="138" y="244" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">缺点：切换开销大、并发度低</text>
  <text x="138" y="262" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">须 SIGCHLD + waitpid 防僵尸</text>

  <rect x="264" y="184" width="232" height="92" rx="8" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.5"/>
  <text x="380" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">方案 B：多线程并发 (pthread)</text>
  <text x="380" y="226" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">切换快 · 共享内存易监控</text>
  <text x="380" y="244" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">缺点：须加锁、单线程崩全挂</text>
  <text x="380" y="262" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">分离态 + mutex + pthread_exit</text>

  <rect x="506" y="184" width="232" height="92" rx="8" fill="var(--svg-surface)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="622" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">方案 C：单线程异步 I/O (select)</text>
  <text x="622" y="226" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">零创建/切换开销 · 数据驱动</text>
  <text x="622" y="244" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">缺点：重计算致全服卡顿</text>
  <text x="622" y="262" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">现代高并发演进：poll → epoll</text>
</svg>`,
  },

  kp32: {
    title: '循环无连接（1 线程 + 1 套接字）vs 循环面向连接（1 线程 + 2 套接字）',
    note: 'UDP TIME 服务器全程仅维护 1 个熟知端口套接字；TCP DAYTIME 服务器需同时维护长期监听的 msock 与临时服务客户的 ssock（服务完从容关闭）。',
    svg: `<svg viewBox="0 0 760 232" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="232" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="190" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">① 循环无连接（UDPtimed：1 线程 + 1 套）</text>

  <rect x="28" y="44" width="324" height="146" rx="8" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.5"/>
  <rect x="52" y="62" width="128" height="44" rx="6" fill="var(--svg-amber-solid)"/>
  <text x="116" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">唯一执行线程</text>
  <rect x="210" y="62" width="122" height="44" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="271" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">唯一 UDP 套接字</text>
  <text x="271" y="96" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">熟知端口 37</text>
  <line x1="180" y1="84" x2="210" y2="84" stroke="var(--svg-amber)" stroke-width="2"/>
  <text x="190" y="138" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">while(1): recvfrom() → 算时间 → sendto()</text>
  <text x="190" y="162" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">无连接状态、无 close、无套接字耗尽风险</text>

  <line x1="380" y1="22" x2="380" y2="210" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

  <text x="570" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">② 循环面向连接（TCPdaytimed：1 线程 + 2 套）</text>
  <rect x="408" y="44" width="324" height="146" rx="8" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <rect x="424" y="80" width="110" height="48" rx="6" fill="var(--svg-accent-solid)"/>
  <text x="479" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">唯一执行线程</text>
  <rect x="566" y="54" width="146" height="40" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="639" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">主监听 msock (13)</text>
  <text x="639" y="86" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">长期接受新连接</text>
  <rect x="566" y="108" width="146" height="40" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="639" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">临时连接 ssock</text>
  <text x="639" y="140" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">服务完即从容 close</text>
  <line x1="534" y1="94" x2="566" y2="74" stroke="var(--svg-accent)" stroke-width="1.8"/>
  <line x1="534" y1="114" x2="566" y2="128" stroke="var(--svg-ok)" stroke-width="1.8"/>
  <text x="570" y="172" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">TCP close 为从容关闭，可能短暂阻塞等 ACK</text>

  <text x="380" y="216" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">注：普通用户无权绑定端口 13/37，实验调试需传高端口如 ./UDPtimed 9000 与 ./TCPdaytimed 8000</text>
</svg>`,
  },

  kp33: {
    title: '无状态文件服务器 hash(IP, port) 缓存优化与失效风险结构图',
    note: '第六讲 PPT30 案例：按 hash(IP, port) 索引缓存文件偏移与缓冲区虽提升读取速度，但客户崩溃重启换端口会产生永不访问的僵尸表项，LRU 又可能驱逐合法活跃客户条目。',
    svg: `<svg viewBox="0 0 760 236" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m33-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m33-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
  </defs>
  <rect width="760" height="236" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">优化无状态服务器的隐蔽风险：hash(IP, port) 文件缓存表与 LRU 隐患</text>

  <rect x="22" y="66" width="150" height="68" rx="8" fill="var(--svg-accent-solid)"/>
  <text x="97" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">hash(IP, port)</text>
  <text x="97" y="114" text-anchor="middle" font-size="8.8" fill="var(--svg-on-solid)">客户重启会换新端口!</text>

  <path d="M172 88 L224 72" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" marker-end="url(#np-m33-acc)"/>
  <path d="M172 112 L224 134" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" marker-end="url(#np-m33-w)"/>

  <rect x="230" y="44" width="276" height="52" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="368" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">合法客户表项：文件名 X | 偏移 512</text>
  <text x="368" y="84" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">缓存指针 → 文件 X 内存缓冲（从 512B 开始）</text>

  <rect x="230" y="110" width="276" height="52" rx="7" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
  <text x="368" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">崩溃旧表项：文件名 Y | 偏移 1024</text>
  <text x="368" y="150" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">客户已换端口重连 → 永久废弃耗尽内存</text>

  <rect x="526" y="44" width="212" height="118" rx="8" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-width="1.5"/>
  <text x="632" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">LRU 驱逐反噬风险</text>
  <text x="632" y="96" text-anchor="middle" font-size="9" fill="var(--svg-ink)">异常客户频繁崩溃重启</text>
  <text x="632" y="116" text-anchor="middle" font-size="9" fill="var(--svg-ink)">不断插入新端口条目</text>
  <text x="632" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">反而挤掉合法活跃表项!</text>

  <rect x="22" y="182" width="716" height="36" rx="6" fill="var(--svg-surface-alt)"/>
  <text x="380" y="204" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">叠加风险：循环/单线程阻塞调用 recv/send 若遇慢客户会触发服务器死锁，恶意占连引发 DoS 耗尽</text>
</svg>`,
  },

  kp35: {
    title: 'fork() 后内核文件表与 Socket 引用计数（2→1→0）生命周期图',
    note: 'fork() 复制文件描述符指针指向同一内核套接字对象，使引用计数从 1 升为 2；父关 ssock（2→1），子结束关 ssock（1→0）才真正触发四次挥手释放连接。',
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m35-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m35-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
  </defs>
  <rect width="760" height="250" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">内核引用计数演进：为何父进程必须 close(ssock) 且子进程必须回收僵尸</text>

  <rect x="24" y="48" width="166" height="62" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="107" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">父进程 fd 表</text>
  <text x="107" y="92" text-anchor="middle" font-size="9" fill="var(--svg-ink)">msock (保留) | ssock (必关!)</text>

  <rect x="24" y="128" width="166" height="62" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="107" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">子进程 fd 表</text>
  <text x="107" y="172" text-anchor="middle" font-size="9" fill="var(--svg-ink)">msock (必关!) | ssock (服务)</text>

  <path d="M190 88 L266 112" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#np-m35-acc)"/>
  <path d="M190 154 L266 130" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#np-m35-ok)"/>

  <rect x="272" y="64" width="218" height="114" rx="8" fill="var(--svg-surface)" stroke="var(--svg-violet)" stroke-width="1.6"/>
  <text x="381" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">共享内核 Socket 对象 (ssock)</text>
  <text x="381" y="112" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">fork 瞬间：引用计数 = 2</text>
  <text x="381" y="134" text-anchor="middle" font-size="9.5" fill="var(--svg-accent)">父 close(ssock) 后：计数 2 → 1</text>
  <text x="381" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">子 close(ssock) 后：计数 1 → 0 挥手</text>

  <rect x="514" y="64" width="224" height="114" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
  <text x="626" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">僵尸进程状态 (Zombie)</text>
  <text x="626" y="112" text-anchor="middle" font-size="9" fill="var(--svg-ink)">子 exit() 后内核发 SIGCHLD</text>
  <text x="626" y="134" text-anchor="middle" font-size="9" fill="var(--svg-ink)">PCB 保留退出码待父读取</text>
  <text x="626" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">while(waitpid(-1,&amp;st,WNOHANG)&gt;0)</text>

  <rect x="24" y="206" width="714" height="28" rx="6" fill="var(--svg-surface-alt)"/>
  <text x="381" y="224" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">提示：对比 UDP 并发服务器，因全程共用同一监听套接字，父进程绝不能 close(sock)</text>
</svg>`,
  },

  kp36: {
    title: '多线程并发 ECHO：共享 stats 临界区、mutex 互斥锁与 prstats 监控线程',
    note: '所有分离态 TCPechod 工作线程与后台 prstats 监控线程共享 stats 统计结构体，读写前后必须成对调用 `pthread_mutex_lock` / `pthread_mutex_unlock` 防止竞态数据撕裂。',
    svg: `<svg viewBox="0 0 760 258" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m36-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m36-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
  </defs>
  <rect width="760" height="258" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">TCPmtechod 多线程架构：分离态工作线程 + 互斥锁临界区 + 实时监控线程</text>

  <rect x="22" y="46" width="176" height="44" rx="7" fill="var(--svg-accent-solid)"/>
  <text x="110" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">主线程 accept()</text>
  <text x="110" y="81" text-anchor="middle" font-size="8" fill="var(--svg-on-solid)">PTHREAD_CREATE_DETACHED</text>

  <path d="M198 68 L236 68" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#np-m36-acc)"/>
  <rect x="242" y="46" width="150" height="44" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="317" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">工作线程 1 (TCPechod)</text>
  <text x="317" y="81" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">值传递 ssock (非取址)</text>

  <rect x="242" y="102" width="150" height="44" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="317" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">工作线程 2 (TCPechod)</text>
  <text x="317" y="137" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">结束须用 pthread_exit</text>

  <rect x="22" y="158" width="176" height="44" rx="7" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.4"/>
  <text x="110" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-violet)">prstats 监控线程</text>
  <text x="110" y="193" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">每 INTERVAL 秒加锁打印</text>

  <path d="M392 68 L452 104" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" marker-end="url(#np-m36-ok)"/>
  <path d="M392 124 L452 124" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" marker-end="url(#np-m36-ok)"/>
  <path d="M198 180 L452 150" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" marker-end="url(#np-m36-acc)"/>

  <rect x="458" y="48" width="280" height="148" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.8"/>
  <text x="598" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">临界区：全局 stats 结构体</text>
  <rect x="478" y="84" width="240" height="24" rx="4" fill="var(--svg-amber-solid)"/>
  <text x="598" y="100" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-on-solid)">pthread_mutex_lock(&amp;st_mutex)</text>
  <text x="598" y="126" text-anchor="middle" font-size="9" fill="var(--svg-ink)">st_concount · st_contotal</text>
  <text x="598" y="144" text-anchor="middle" font-size="9" fill="var(--svg-ink)">st_bytecount · 累计时长</text>
  <rect x="478" y="158" width="240" height="24" rx="4" fill="var(--svg-amber-solid)"/>
  <text x="598" y="174" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-on-solid)">pthread_mutex_unlock(&amp;st_mutex)</text>

  <rect x="22" y="214" width="716" height="30" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
  <text x="380" y="233" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-warn)">健壮性短板：任一线程误调 exit() 或发生段错误崩溃，整个服务器进程全部终止；须避开 ctime 等非线程安全库</text>
</svg>`,
  },

  kp39: {
    title: 'poll() 动态 pollfd 数组 vs epoll 内核红黑树与就绪链表（LT/ET）',
    note: 'poll 突破了 1024 位图上限但仍整表拷贝与 O(n) 扫描；epoll 在内核用红黑树增删监控 fd、用网卡中断回调把活跃节点填入就绪链表，epoll_wait 直取活跃事件（O(1)）。',
    svg: `<svg viewBox="0 0 760 278" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m39-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m39-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
  </defs>
  <rect width="760" height="278" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="172" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">① poll() 动态 pollfd 数组</text>

  <rect x="22" y="46" width="300" height="170" rx="8" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.5"/>
  <rect x="36" y="60" width="272" height="32" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="172" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-amber)">[0] fd=msock | events=POLLIN | revents</text>
  <rect x="36" y="98" width="272" height="32" rx="4" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
  <text x="172" y="118" text-anchor="middle" font-size="9" fill="var(--svg-ink)">[1] fd=5 | events=POLLIN | revents=0</text>
  <rect x="36" y="136" width="272" height="32" rx="4" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
  <text x="172" y="156" text-anchor="middle" font-size="9" fill="var(--svg-ink)">[...] 无 1024 上限，但仍整表拷贝</text>
  <text x="172" y="196" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">返回后仍需 O(n) 遍历所有元素</text>

  <line x1="342" y1="22" x2="342" y2="220" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

  <text x="550" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">② epoll 内核实例（epoll_create1）</text>
  <rect x="362" y="46" width="180" height="114" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
  <text x="452" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">内核红黑树</text>
  <circle cx="452" cy="96" r="13" fill="var(--svg-accent-solid)"/>
  <text x="452" y="100" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-on-solid)">fd6</text>
  <circle cx="406" cy="132" r="13" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="406" y="136" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">fd4</text>
  <circle cx="498" cy="132" r="13" fill="var(--svg-ok-solid)"/>
  <text x="498" y="136" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-on-solid)">fd9</text>
  <line x1="442" y1="106" x2="416" y2="122" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <line x1="462" y1="106" x2="488" y2="122" stroke="var(--svg-accent)" stroke-width="1.4"/>

  <path d="M542 104 L574 104" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#np-m39-ok)"/>
  <text x="558" y="94" text-anchor="middle" font-size="7.5" font-weight="700" fill="var(--svg-ok)">回调</text>

  <rect x="580" y="46" width="158" height="114" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
  <text x="659" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">就绪链表 rdlist</text>
  <rect x="598" y="84" width="122" height="24" rx="4" fill="var(--svg-ok-solid)"/>
  <text x="659" y="100" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-on-solid)">活跃 fd9 → 可读</text>
  <text x="659" y="128" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">epoll_wait 直取活跃</text>
  <text x="659" y="144" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">复杂度 O(1) / O(k)</text>

  <rect x="362" y="170" width="180" height="46" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="452" y="189" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">LT 水平触发（默认）</text>
  <text x="452" y="205" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">有数据即反复通知</text>

  <rect x="558" y="170" width="180" height="46" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
  <text x="648" y="189" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-violet)">ET 边缘触发 (EPOLLET)</text>
  <text x="648" y="205" text-anchor="middle" font-size="8" fill="var(--svg-ink)">非阻塞循环读至 EAGAIN</text>

  <rect x="22" y="230" width="716" height="32" rx="6" fill="var(--svg-surface-alt)"/>
  <text x="380" y="250" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">epoll_ctl 仅在增删改时拷一次描述符，告别 select/poll 每轮整表反复拷贝用户↔内核态</text>
</svg>`,
  },

  kp49: {
    title: 'TCP 应用层三大成帧方案对比（定长 / 分隔符 / 长度前缀 TLV）',
    note: '为在无边界字节流上精准还原应用消息，工程上采用定长报文、特殊分隔符定界（如 HTTP \\r\\n）或 4 字节网络序长度前缀（TLV 二进制协议首选）。',
    svg: `<svg viewBox="0 0 760 248" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="248" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">解决 TCP 粘包/半包：三大应用层成帧格式对照（配合 readn / writen）</text>

  <text x="22" y="64" font-size="10.5" font-weight="700" fill="var(--svg-accent)">① 定长报文</text>
  <rect x="136" y="46" width="160" height="34" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="216" y="67" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">消息 1 + 填充 (固定 L)</text>
  <rect x="302" y="46" width="160" height="34" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="382" y="67" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">消息 2 + 填充 (固定 L)</text>
  <text x="610" y="67" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">实现极简 · 变长数据浪费带宽</text>

  <text x="22" y="118" font-size="10.5" font-weight="700" fill="var(--svg-amber)">② 分隔符定界</text>
  <rect x="136" y="100" width="150" height="34" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="211" y="121" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-amber)">GET /index.html</text>
  <rect x="288" y="100" width="44" height="34" rx="4" fill="var(--svg-amber-solid)"/>
  <text x="310" y="121" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-on-solid)">\\r\\n</text>
  <rect x="342" y="100" width="102" height="34" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="393" y="121" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-amber)">Host: a.com</text>
  <rect x="446" y="100" width="44" height="34" rx="4" fill="var(--svg-amber-solid)"/>
  <text x="468" y="121" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-on-solid)">\\r\\n</text>
  <text x="618" y="121" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">配 readline() · 载荷须转义</text>

  <text x="22" y="172" font-size="10.5" font-weight="700" fill="var(--svg-ok)">③ 长度前缀 (TLV)</text>
  <rect x="136" y="154" width="76" height="34" rx="4" fill="var(--svg-ok-solid)"/>
  <text x="174" y="175" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-on-solid)">Len=12 (4B)</text>
  <rect x="214" y="154" width="144" height="34" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="286" y="175" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">任意二进制载荷 (12B)</text>
  <rect x="368" y="154" width="70" height="34" rx="4" fill="var(--svg-violet-solid)"/>
  <text x="403" y="175" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-on-solid)">Len=5</text>
  <rect x="440" y="154" width="60" height="34" rx="4" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
  <text x="470" y="175" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-violet)">载荷</text>
  <text x="624" y="175" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">无需转义 · 二进制协议首选</text>

  <rect x="22" y="204" width="716" height="28" rx="6" fill="var(--svg-surface-alt)"/>
  <text x="380" y="222" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">接收安全红线：先 readn(4) 解出网络序 Len，必须校验 Len ≤ 最大帧上限，再 readn(Len) 防 OOM 崩溃</text>
</svg>`,
  },

  kp42: {
    title: '小时延陷阱量化甘特图：p < c 时按需并发 vs 循环服务器时序对比',
    note: '设线程创建耗时 c、单请求处理耗时 p 且 p < c：按需并发在 c+p 与 2c+p 完成（均时 1.5c+p，最大速率 1/c）；循环方式在 p 与 2p 完成（均时 1.5p，最大速率 1/p）。',
    svg: `<svg viewBox="0 0 760 256" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="256" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">第九讲核心推导可视化：当处理耗时 p &lt; 创建开销 c 时的时间轴对照</text>

  <text x="22" y="56" font-size="11" font-weight="700" fill="var(--svg-warn)">① 需求驱动并发（按需创建）</text>
  <rect x="190" y="42" width="160" height="28" rx="4" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.4"/>
  <text x="270" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">创建从进程 1 (耗时 c)</text>

  <rect x="350" y="42" width="160" height="28" rx="4" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.4"/>
  <text x="430" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">创建从进程 2 (耗时 c)</text>

  <rect x="350" y="76" width="76" height="24" rx="4" fill="var(--svg-accent-solid)"/>
  <text x="388" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">请求 1 (p)</text>

  <rect x="510" y="76" width="76" height="24" rx="4" fill="var(--svg-violet-solid)"/>
  <text x="548" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">请求 2 (p)</text>

  <line x1="190" y1="112" x2="720" y2="112" stroke="var(--svg-border)" stroke-width="1.5"/>
  <text x="190" y="126" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">0</text>
  <text x="350" y="126" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">c</text>
  <text x="426" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">c+p</text>
  <text x="510" y="126" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">2c</text>
  <text x="586" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">2c+p</text>
  <text x="665" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">最大速率 1/c</text>
  <text x="665" y="95" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">均时 3c/2 + p</text>

  <text x="22" y="166" font-size="11" font-weight="700" fill="var(--svg-ok)">② 循环服务器（无创建开销）</text>
  <rect x="190" y="150" width="76" height="28" rx="4" fill="var(--svg-ok-solid)"/>
  <text x="228" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">请求 1 (p)</text>

  <rect x="266" y="150" width="76" height="28" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="304" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">请求 2 (p)</text>

  <line x1="190" y1="190" x2="720" y2="190" stroke="var(--svg-border)" stroke-width="1.5"/>
  <text x="190" y="204" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">0</text>
  <text x="266" y="204" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">p</text>
  <text x="342" y="204" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">2p</text>
  <text x="530" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">在 2p 时刻即全部完成（远早于 2c+p）</text>
  <text x="530" y="181" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">最大速率 1/p · 平均耗时 3p/2</text>

  <rect x="22" y="216" width="716" height="28" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
  <text x="380" y="234" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">核心结论：当到达速率 λ 落在 (1/c, 1/p) 区间时，按需并发队列溢满拒连，而循环方式仍正常运行</text>
</svg>`,
  },
};

/**
 * 模块四至模块七（m4–m7）交互热点解析（100% 唯一、互不雷同）
 */
export const NODE_DETAILS_P2: Record<string, SvgNodeDetail[]> = {
  kp25: [
    { match: '粘包', title: 'TCP 粘包现象', desc: '发送端两次 send(64B) 被内核合并缓冲，接收端单次 recv() 可能一下读出 128B。' },
    { match: '拆包', title: 'TCP 拆包现象', desc: '受网络分片与接收缓存影响，大报文可能被拆为 40B+50B+38B 三次 recv() 才收齐。' },
    { match: 'UDP 报文模式', title: 'UDP 保留报文记录边界', desc: 'UDP 不合并也不拆散应用报文，只要缓冲足够大，每次 recvfrom() 都交付完整数据报。' },
  ],
  kp26: [
    { match: 'connectTCP', title: 'connectTCP 高层封装', desc: '内部一行调用 connectsock(host, service, "tcp")，屏蔽协议查找与结构体清零细节。' },
    { match: '解析端口与主机', title: '级联解析回退机制', desc: '先查 getservbyname 与 gethostbyname；若失败再回退 atoi+htons 与 inet_addr 支持数字与 IP。' },
    { match: '协议与创建', title: 'getprotobyname 与 socket()', desc: '按传输协议名获取官方协议号并映射 SOCK_STREAM 或 SOCK_DGRAM，最后调用 socket()。' },
    { match: '连接返回', title: 'connect() 与 errexit()', desc: '建连成功直接返回描述符 s；任何步骤出错即经变参 errexit() 打印原因并退出。' },
  ],
  kp27: [
    { match: 'DAYTIME', title: 'DAYTIME（端口 13）', desc: '返回可读日期时间字符串；TCP 连上即发无需请求，UDP 须先发任意数据报触发。' },
    { match: 'TIME', title: 'TIME（端口 37）', desc: '返回自 1900-01-01 午夜起的 32 位大端 UTC 秒数，客户须 ntohl() 后减去 2208988800。' },
    { match: 'ECHO', title: 'ECHO（端口 7）', desc: '原样回显测试连通性与路由；TCPecho 须按 outchars 循环读，UDPecho 一次读整行。' },
    { match: 'RTT', title: 'RTT/2 单向时延补偿', desc: '记录请求发出与应答到达的差值 RTT，取其一半作为服务器→客户单向时延近似值。' },
  ],
  kp48: [
    { match: 'getaddrinfo()', title: 'getaddrinfo() 双栈统一入口', desc: '可重入线程安全，一次调用解析域名/IPv4/IPv6 与端口；出错必用 `gai_strerror()` 而非 `strerror()`。' },
    { match: '节点 1', title: '候选链表首节点（IPv6）', desc: '按优先级依次尝试 socket + connect；若当前地址族不可达则 close() 并沿 ai-next 顺移。' },
    { match: '节点 2', title: '候选链表回退节点（IPv4）', desc: '一旦某个候选地址 connect() 返回 0 立即 break，实现零配置多地址容错建连。' },
    { match: 'freeaddrinfo', title: 'freeaddrinfo() 释放链表', desc: 'getaddrinfo 内部动态申请堆内存，使用完毕（无论成败）必须调用 freeaddrinfo(res) 防止泄漏。' },
  ],
  kp30: [
    { match: '循环无连接', title: '循环无连接（算法 8.2）', desc: '单线程 + 1 套接字，适合处理极短无状态 UDP 服务（如 UDP TIME），无连接耗尽风险。' },
    { match: '循环面向连接', title: '循环面向连接（算法 8.1）', desc: '单线程 + 2 套接字（主监听 + 临时连接），可靠但易受慢客户阻塞死锁影响。' },
    { match: '并发无连接', title: '并发无连接（算法 8.3）', desc: '每收一报建从线程应答，因线程创建开销远超单报处理开销，生产中极少采用。' },
    { match: '多进程并发', title: '多进程并发（fork）', desc: '进程地址空间隔离健壮性最高，但切换开销大，须配 SIGCHLD 与 waitpid 清除僵尸。' },
    { match: '多线程并发', title: '多线程并发（pthread）', desc: '切换不换虚拟地址空间、共享内存易监控，但须互斥锁同步且单线程崩溃拖垮全进程。' },
    { match: '单线程异步', title: '单线程异步 I/O（select）', desc: '零创建/切换开销的数据驱动模型，重计算会卡死全服，高并发下演进为 poll/epoll。' },
  ],
  kp31: [
    { match: 'passiveTCP', title: 'passiveTCP(service, qlen)', desc: '内部委托 passivesock(service, "tcp", qlen)，额外执行 listen() 设置连接队列上限。' },
    { match: 'passiveUDP', title: 'passiveUDP(service)', desc: '内部委托 passivesock(service, "udp", 0)，无连接协议直接 bind 后返回，不调 listen。' },
    { match: '通配地址', title: 'INADDR_ANY 与 PPT4 勘误', desc: '绑定 INADDR_ANY 可接收任意网卡请求；s_port 已是网络序，切勿再套 htons()。' },
    { match: 'TCP: listen', title: 'listen() 置被动监听', desc: '只有 SOCK_STREAM 才进入被动监听态并分配内核半/全连接队列，返回 msock。' },
  ],
  kp32: [
    { match: '循环无连接', title: 'UDPtimed：1 线程 + 1 套接字', desc: '单套接字循环执行 recvfrom() 与 sendto()，无 accept/close 概念，资源极省。' },
    { match: '循环面向连接', title: 'TCPdaytimed：1 线程 + 2 套接字', desc: '主 msock 持续监听，临时 ssock 服务完即调用从容 close()，保证尾包送达。' },
  ],
  kp33: [
    { match: 'hash(IP, port)', title: '无状态缓存索引陷阱', desc: '用客户端源 IP 与端口作哈希键，客户一旦崩溃重启就会被分配新临时端口导致键失效。' },
    { match: '崩溃旧表项', title: '失效僵尸表项占满内存', desc: '无法获知客户何时崩溃，旧的文件句柄与读缓冲表项长期驻留最终耗尽服务器内存。' },
    { match: 'LRU 驱逐', title: 'LRU 淘汰反噬合法客户', desc: '频繁崩溃重启的异常客户不断制造新表项，反而会把正常活跃客户的缓存条目挤出表外。' },
  ],
  kp34: [
    { match: '父进程', title: '父进程立即 close(ssock)', desc: '将 ssock 引用计数从 2 降至 1 并立即回 accept()，否则子退出后连接不会断开且泄漏句柄。' },
    { match: '子进程', title: '子进程立即 close(msock)', desc: '释放不用的监听套接字副本，专心执行 TCPechod(ssock)，完毕后关闭 ssock 并 exit(0)。' },
    { match: 'reaper', title: 'SIGCHLD + waitpid 循环收尸', desc: '非阻塞 WNOHANG 配合 while > 0 一次收净多个同时退出的僵尸进程，并保护 errno。' },
  ],
  kp35: [
    { match: '父进程 fd 表', title: '父进程持 msock、关 ssock', desc: '父进程只负责监听新连接，关闭 ssock 不会断开已建立连接（内核引用计数仍为 1）。' },
    { match: '子进程 fd 表', title: '子进程关 msock、用 ssock', desc: '服务完后子进程 close(ssock) 使引用计数归 0，内核正式发出 FIN 启动四次挥手。' },
    { match: '僵尸进程', title: 'Zombie 僵尸态与槽位耗尽', desc: '子 exit() 后内核保留 PCB 等父读取退出码，若不调 waitpid/wait3 回收会打满进程表。' },
  ],
  kp36: [
    { match: '主线程 accept', title: '分离态线程 PTHREAD_CREATE_DETACHED', desc: '主线程创建分离态从线程，结束时自动释放栈与控制块，无需主线程调用 pthread_join。' },
    { match: '工作线程 1', title: '安全按值传参（避免取地址竞态）', desc: '直接传 `&ssock` 指针会因主线程快速覆盖产生竞态，强转 `(void *)(intptr_t)ssock;` 按值传递更安全。' },
    { match: 'prstats', title: '后台实时监控线程 prstats', desc: '利用线程天然共享进程地址空间的优势，周期加锁读取统计字段并用线程安全 `ctime_r()` 输出。' },
    { match: '临界区', title: '互斥锁保护全局 stats', desc: '所有线程对 `st_concount`、`st_contotal`、`st_bytecount` 的读写必须成对加解锁防数据撕裂。' },
  ],
  kp38: [
    { match: '位域集合', title: '每轮 memcpy(rfds, afds) 的原因', desc: 'select() 返回时会原地清空未就绪位，故须单独保存持久活跃集 afds，每轮拷贝副本传入。' },
    { match: 'select()', title: 'select() 首参数 maxfd 陷阱', desc: 'maxfd 为最大被监控描述符数值加 1（比特数），而非活跃连接个数，且不能超 FD_SETSIZE。' },
    { match: 'FD_ISSET(msock)', title: '主套接字就绪：accept + FD_SET', desc: '说明有新连接完成握手，立即 accept() 得 ssock 并置入 afds 纳入后续轮询监控。' },
    { match: 'FD_ISSET(fd)', title: '从套接字就绪：读写与 EOF 摘除', desc: '数据到达执行回显；若 read 返回 0（EOF）必须 close(fd) 并调用 FD_CLR(fd, &afds)。' },
  ],
  kp39: [
    { match: 'poll()', title: 'poll() 分离 events 与 revents', desc: '突破 FD_SETSIZE 1024 限制且无需每轮重置关注事件，但仍需整表拷贝与 O(n) 扫描。' },
    { match: '内核红黑树', title: 'epoll_ctl 红黑树管理', desc: '仅在增删改连接时操作一次红黑树（O(log n)），彻底消除用户态/内核态重复全表拷贝。' },
    { match: '就绪链表', title: '网卡中断回调挂入就绪链表', desc: 'epoll_wait 直接从 rdlist 弹出活跃事件，单次调度复杂度与总连接数解耦（O(1)）。' },
    { match: 'ET 边缘触发', title: 'ET 模式必须非阻塞循环读', desc: 'EPOLLET 仅在状态跃变瞬间通知一次，必须设 `O_NONBLOCK` 循环 `read()` 至返回 `EAGAIN`。' },
  ],
  kp49: [
    { match: '定长报文', title: '定长报文成帧', desc: '收发固定 L 字节最易解析，但短消息须补零填充，带宽利用率低。' },
    { match: '分隔符定界', title: '分隔符定界（readline）', desc: '如 HTTP 首部以 \\r\\n 结尾，文本可读性好，但若二进制载荷含分隔符则需转义。' },
    { match: '长度前缀', title: '4 字节长度前缀 TLV', desc: '首部放网络序长度头，无需转义支持任意二进制，接收时必校验最大帧长防 OOM。' },
  ],
  kp42: [
    { match: '需求驱动并发', title: '按需并发瓶颈 1/c', desc: '当 p < c 时，主进程串行创建开销 c 成为瓶颈，2 请求均时 3c/2 + p，速率上限 1/c。' },
    { match: '循环服务器', title: '循环服务器反超优势', desc: '省去创建开销 c，2 请求在 p 与 2p 时刻即完成，均时 3p/2，速率上限 1/p 高于 1/c。' },
  ],
  kp43: [
    { match: '惊群效应', title: '惊群（Thundering Herd）损耗', desc: '若 OS 在单条连接到来时唤醒全部阻塞在 accept() 的进程，除 1 个外均白跑上下文切换。' },
    { match: '互斥锁 / flock', title: '仅串行化微秒级 accept()', desc: '用共享 `pthread_mutex_lock()` 或 `flock()` 保护 `accept()`，取到连接立刻解锁，业务处理仍高度并发。' },
  ],
  kp45: [
    { match: '定时器', title: '延迟分配定时器阈值', desc: '阈值过短退化为按需并发，过长延迟长请求并发化导致短请求排队，须动态调优。' },
    { match: '派生常驻', title: '超时派生后常驻复用', desc: '处理完当前长请求不退出而是留存复用，既防冷启动冗余又避免退化为按需并发。' },
    { match: '统一原理', title: '扩大到达与创建间隔', desc: '预分配提前建、延迟分配延后建，本质均是将并发等级从活跃请求数中分离解耦。' },
  ],
  kp50: [
    { match: 'TCP:13', title: 'TCP nowait 并发分派', desc: 'TCP 每连接有独立 ssock，inetd 派生子进程后立即回 select 继续监听，支持并发实例。' },
    { match: 'UDP:37', title: 'UDP wait 防止无限 fork', desc: 'UDP 共用同一监听套接字，wait 让子进程处理完队列报文退出后 inetd 才恢复监控。' },
    { match: 'inetd 主守护进程', title: '单进程托管低频熟知服务', desc: '通过 /etc/inetd.conf 统一绑定多端口，无请求时不常驻业务进程，极大节省内存。' },
    { match: '派生子进程', title: 'dup2(ssock, 0/1/2) 魔法', desc: '把连接描述符重定向至标准输入/输出/错误，使普通命令行程序无需 Socket 代码也能联网。' },
  ],
};
