import type { SvgDiagramItem, SvgNodeDetail } from '@/types/subject';

/**
 * 5 张动态流程 SVG 图解（100% 使用 src/styles/tokens.css 的 --svg-* 语义变量，零硬编码色值）
 */
export const ANIMATED_FLOW_SVGS: Record<string, SvgDiagramItem> = {
  kp06: {
    title: '动态流程演示：TCP 三次握手建立连接与四次挥手终止连接（含 Socket 调用映射）',
    note: '左侧展示客户端主动打开（connect）与服务端被动打开（socket→bind→listen→accept）的三次握手过程；右侧展示主动关闭方（close）与被动关闭方（read 返回 0/EOF）的四次挥手时序。',
    svg: `<svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
  </defs>
  <rect width="760" height="330" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>

  <!-- 左半区：三次握手 -->
  <text x="190" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-accent)">① TCP 三次握手（连接建立）</text>
  <rect x="24" y="40" width="110" height="34" rx="7" fill="var(--svg-accent-solid)"/>
  <text x="79" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">客户端 (主动打开)</text>
  <rect x="244" y="40" width="116" height="34" rx="7" fill="var(--svg-ok-solid)"/>
  <text x="302" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">服务器 (被动打开)</text>

  <line x1="79" y1="74" x2="79" y2="286" stroke="var(--svg-border)" stroke-width="2"/>
  <line x1="302" y1="74" x2="302" y2="286" stroke="var(--svg-border)" stroke-width="2"/>

  <rect x="234" y="84" width="134" height="24" rx="5" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.2"/>
  <text x="301" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">socket / bind / listen</text>

  <rect x="18" y="114" width="122" height="24" rx="5" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.2" class="svg-pulse-node"/>
  <text x="79" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">connect() 阻塞</text>

  <!-- 握手1 -->
  <path d="M84 140 L294 166" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-acc)"/>
  <rect x="148" y="133" width="84" height="18" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="190" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">1. SYN J</text>

  <!-- 握手2 -->
  <path d="M296 184 L86 212" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-ok)"/>
  <rect x="130" y="180" width="122" height="18" rx="4" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
  <text x="191" y="193" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">2. SYN K, ack J+1</text>

  <rect x="18" y="218" width="122" height="24" rx="5" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.2"/>
  <text x="79" y="234" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">connect() 返回 0</text>

  <!-- 握手3 -->
  <path d="M84 244 L294 268" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-acc)"/>
  <rect x="146" y="240" width="90" height="18" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="191" y="253" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">3. ack K+1</text>

  <rect x="234" y="274" width="134" height="26" rx="5" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.3"/>
  <text x="301" y="291" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">accept() 返回 → read</text>

  <!-- 中间分隔线 -->
  <line x1="384" y1="22" x2="384" y2="308" stroke="var(--svg-border-soft)" stroke-dasharray="5 4"/>

  <!-- 右半区：四次挥手 -->
  <text x="572" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-warn)">② TCP 四次挥手（连接终止）</text>
  <rect x="408" y="40" width="112" height="34" rx="7" fill="var(--svg-warn-solid)"/>
  <text x="464" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">主动关闭方</text>
  <rect x="626" y="40" width="112" height="34" rx="7" fill="var(--svg-violet-solid)"/>
  <text x="682" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">被动关闭方</text>

  <line x1="464" y1="74" x2="464" y2="286" stroke="var(--svg-border)" stroke-width="2"/>
  <line x1="682" y1="74" x2="682" y2="286" stroke="var(--svg-border)" stroke-width="2"/>

  <rect x="410" y="84" width="108" height="24" rx="5" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.2" class="svg-pulse-warn"/>
  <text x="464" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">调用 close()</text>

  <!-- 挥手1 -->
  <path d="M469 112 L674 134" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-warn)"/>
  <rect x="530" y="104" width="86" height="18" rx="4" fill="var(--svg-surface)" stroke="var(--svg-warn)"/>
  <text x="573" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">1. FIN M</text>

  <!-- 挥手2 -->
  <path d="M676 146 L471 170" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-acc)"/>
  <rect x="528" y="140" width="90" height="18" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="573" y="153" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">2. ack M+1</text>

  <rect x="618" y="162" width="128" height="28" rx="5" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.2"/>
  <text x="682" y="180" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">read() 返回 0 (EOF)</text>

  <rect x="626" y="198" width="112" height="24" rx="5" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.2"/>
  <text x="682" y="214" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">被动方 close()</text>

  <!-- 挥手3 -->
  <path d="M676 226 L471 248" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-warn)"/>
  <rect x="530" y="219" width="86" height="18" rx="4" fill="var(--svg-surface)" stroke="var(--svg-warn)"/>
  <text x="573" y="232" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">3. FIN N</text>

  <!-- 挥手4 -->
  <path d="M469 258 L674 282" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-ok)"/>
  <rect x="528" y="254" width="90" height="18" rx="4" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
  <text x="573" y="267" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">4. ack N+1</text>

  <rect x="18" y="304" width="724" height="20" rx="5" fill="var(--svg-surface-alt)"/>
  <text x="380" y="318" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink-muted)">关键点：全双工连接需双向各自发 FIN 关闭；半关闭阶段可用 shutdown(s, 1) 先关输出并继续读完对方尾包</text>
</svg>`,
  },

  kp19: {
    title: '动态流程演示：TCP 面向连接 vs UDP 无连接 Socket API 生命周期对照',
    note: '上层为 TCP 面向连接交互，服务端需 listen + accept 生成新连接套接字并循环 recv；下层为 UDP 无连接交互，无需 listen/accept/connect，直接通过 sendto/recvfrom 携带对端地址收发完整数据报。',
    svg: `<svg viewBox="0 0 760 326" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-arr-b19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-arr-g19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-arr-a19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-amber-solid)"/></marker>
  </defs>
  <rect width="760" height="326" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>

  <!-- 上层：TCP -->
  <text x="22" y="25" font-size="12" font-weight="700" fill="var(--svg-accent)">① TCP 面向连接（SOCK_STREAM）完整调用序列</text>
  <text x="22" y="54" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">服务端</text>
  <rect x="74" y="36" width="84" height="30" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <text x="116" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">socket()</text>
  <path d="M158 51 L182 51" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-b19)"/>

  <rect x="188" y="36" width="84" height="30" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <text x="230" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">bind()</text>
  <path d="M272 51 L296 51" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-b19)"/>

  <rect x="302" y="36" width="84" height="30" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <text x="344" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">listen()</text>
  <path d="M386 51 L410 51" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-b19)"/>

  <rect x="416" y="36" width="96" height="30" rx="6" fill="var(--svg-accent-solid)" class="svg-pulse-node"/>
  <text x="464" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">accept() 阻塞</text>
  <path d="M512 51 L536 51" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-g19)"/>

  <rect x="542" y="36" width="110" height="30" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="597" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">recv()/send()</text>
  <path d="M652 51 L672 51" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-b19)"/>

  <rect x="678" y="36" width="64" height="30" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="710" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">close()</text>

  <!-- TCP 客户端 -->
  <text x="22" y="138" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">客户端</text>
  <rect x="260" y="120" width="90" height="30" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.4"/>
  <text x="305" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">socket()</text>
  <path d="M350 135 L408 135" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-b19)"/>

  <rect x="416" y="120" width="96" height="30" rx="6" fill="var(--svg-violet-solid)" class="svg-pulse-node"/>
  <text x="464" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">connect()</text>
  <path d="M512 135 L536 135" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-g19)"/>

  <rect x="542" y="120" width="110" height="30" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="597" y="139" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">send()/recv()</text>
  <path d="M652 135 L672 135" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-b19)"/>

  <rect x="678" y="120" width="64" height="30" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="710" y="139" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">close()</text>

  <!-- TCP 交互连接线 -->
  <path d="M464 120 L464 72" fill="none" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-arr-b19)"/>
  <text x="416" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">三次握手</text>
  <path d="M582 120 L582 72" fill="none" stroke="var(--svg-ok)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-arr-g19)"/>
  <path d="M614 66 L614 114" fill="none" stroke="var(--svg-ok)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-arr-g19)"/>
  <text x="646" y="100" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">字节流</text>

  <line x1="20" y1="168" x2="740" y2="168" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

  <!-- 下层：UDP -->
  <text x="22" y="191" font-size="12" font-weight="700" fill="var(--svg-amber)">② UDP 无连接（SOCK_DGRAM）完整调用序列</text>
  <text x="22" y="224" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">服务端</text>
  <rect x="74" y="206" width="96" height="30" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
  <text x="122" y="225" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">socket()</text>
  <path d="M170 221 L202 221" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-a19)"/>

  <rect x="208" y="206" width="118" height="30" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
  <text x="267" y="225" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">bind(熟知端口)</text>
  <path d="M326 221 L360 221" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-a19)"/>

  <rect x="366" y="206" width="136" height="30" rx="6" fill="var(--svg-amber-solid)" class="svg-pulse-node"/>
  <text x="434" y="225" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">recvfrom() 取源地址</text>
  <path d="M502 221 L536 221" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-g19)"/>

  <rect x="542" y="206" width="136" height="30" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="610" y="225" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">sendto() 原路应答</text>

  <!-- UDP 客户端 -->
  <text x="22" y="298" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">客户端</text>
  <rect x="208" y="280" width="118" height="30" rx="6" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.4"/>
  <text x="267" y="299" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">socket()</text>
  <path d="M326 295 L360 295" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-a19)"/>

  <rect x="366" y="280" width="136" height="30" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
  <text x="434" y="299" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">sendto(服务地址)</text>
  <path d="M502 295 L536 295" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-arr-g19)"/>

  <rect x="542" y="280" width="136" height="30" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="610" y="299" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">recvfrom() 读整报</text>

  <path d="M434 280 L434 242" fill="none" stroke="var(--svg-amber)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-arr-a19)"/>
  <path d="M610 236 L610 274" fill="none" stroke="var(--svg-ok)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-arr-g19)"/>
  <text x="522" y="264" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink-muted)">无连接 · 保留报文边界</text>
</svg>`,
  },

  kp34: {
    title: '动态流程演示：多进程并发服务器 fork 套接字分流与 SIGCHLD 僵尸回收',
    note: '主进程 accept 得到 ssock 后立即 fork：父进程必须关闭 ssock 继续监听 msock，子进程必须关闭 msock 专注服务 ssock；子进程退出触发 SIGCHLD，reaper 用 wait3(WNOHANG) 清理僵尸进程。',
    svg: `<svg viewBox="0 0 760 276" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-arr-b34" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-arr-g34" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-arr-r34" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
  </defs>
  <rect width="760" height="276" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">多进程并发服务器：主从套接字双端关闭与 SIGCHLD 非阻塞回收链路</text>

  <!-- Step 1: accept -->
  <rect x="22" y="48" width="144" height="68" rx="8" fill="var(--svg-accent-solid)"/>
  <text x="94" y="73" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-on-solid)">主进程监听 msock</text>
  <text x="94" y="92" text-anchor="middle" font-size="10" fill="var(--svg-on-solid)">accept() → ssock</text>
  <text x="94" y="107" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">调用 fork() 派生子进程</text>

  <!-- 分叉箭头 -->
  <path d="M166 70 L232 70" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-b34)"/>
  <text x="199" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">pid &gt; 0</text>
  <path d="M166 96 L196 96 L196 178 L232 178" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-g34)"/>
  <text x="174" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">pid == 0</text>

  <!-- 父进程分支 -->
  <rect x="238" y="44" width="218" height="58" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
  <text x="347" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">父进程：close(ssock)</text>
  <text x="347" y="86" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">ssock 引用计数 2→1；立即回 accept()</text>

  <!-- 子进程分支 -->
  <rect x="238" y="146" width="218" height="68" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6" class="svg-pulse-node"/>
  <text x="347" y="169" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">子进程：close(msock)</text>
  <text x="347" y="187" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">独占处理 TCPechod(ssock)</text>
  <text x="347" y="203" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">结束后 close(ssock) (计数→0) 并 exit(0)</text>

  <!-- SIGCHLD 回收回路 -->
  <path d="M456 180 L516 180" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-r34)"/>
  <rect x="522" y="146" width="216" height="68" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.8" class="svg-pulse-warn"/>
  <text x="630" y="169" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">内核发送 SIGCHLD 信号</text>
  <text x="630" y="187" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">未回收前子进程处于僵尸态 (Z)</text>
  <text x="630" y="203" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">耗尽进程表项 → 服务瘫痪</text>

  <path d="M630 146 L630 108" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-r34)"/>
  <rect x="522" y="44" width="216" height="58" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
  <text x="630" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">reaper 信号处理函数</text>
  <text x="630" y="86" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">while(wait3(&amp;st, WNOHANG, 0) &gt; 0)</text>

  <path d="M522 73 L462 73" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-arr-b34)"/>

  <rect x="22" y="232" width="716" height="30" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="380" y="251" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-ink)">核心口诀：父关从（ssock）、子关主（msock）、SIGCHLD 配 WNOHANG 循环收尸，杜绝句柄与进程双重泄漏</text>
</svg>`,
  },

  kp38: {
    title: '动态流程演示：单线程 select I/O 多路复用事件循环与位域分发机制',
    note: '单线程同时承担主/从职责：每轮先备份全局活跃位域 afds 到 rfds，阻塞在 select() 等待内核唤醒；主监听套接字就绪则 accept 新连接并 FD_SET，从套接字就绪则读写并在 EOF 时关闭及 FD_CLR。',
    svg: `<svg viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-arr-b38" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-arr-g38" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-arr-a38" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-amber-solid)"/></marker>
  </defs>
  <rect width="760" height="286" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">单线程数据驱动并发（select 事件循环 · 主/从套接字统一调度）</text>

  <!-- Step 1: afds -> rfds -->
  <rect x="22" y="54" width="154" height="74" rx="8" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.6"/>
  <text x="99" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">① 位域集合准备</text>
  <text x="99" y="97" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">memcpy(rfds, afds)</text>
  <text x="99" y="114" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">因 select 会原地改写 rfds</text>

  <path d="M176 91 L214 91" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-b38)"/>

  <!-- Step 2: select -->
  <rect x="220" y="48" width="166" height="86" rx="8" fill="var(--svg-accent-solid)" class="svg-pulse-node"/>
  <text x="303" y="73" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-on-solid)">② select() 阻塞监控</text>
  <text x="303" y="93" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">select(nfds, &amp;rfds, 0, 0, t)</text>
  <text x="303" y="112" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">任一 fd 可读即唤醒返回</text>

  <!-- 分支 1：主套接字就绪 -->
  <path d="M386 72 L456 72" fill="none" stroke="var(--svg-amber)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-a38)"/>
  <text x="421" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-amber)">msock 就绪</text>
  <rect x="462" y="42" width="276" height="62" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
  <text x="600" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">③A 主线程职责：FD_ISSET(msock)</text>
  <text x="600" y="83" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">ssock = accept(msock) → FD_SET(ssock, &amp;afds)</text>

  <!-- 分支 2：从套接字就绪 -->
  <path d="M386 112 L420 112 L420 166 L456 166" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-g38)"/>
  <text x="392" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">fd != msock</text>
  <rect x="462" y="128" width="276" height="74" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
  <text x="600" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">③B 从线程职责：FD_ISSET(fd)</text>
  <text x="600" y="170" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">读取请求并写回响应 (recv / send)</text>
  <text x="600" y="188" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">若返回 0 (EOF)：close(fd) + FD_CLR(fd, &amp;afds)</text>

  <!-- 回到下一轮循环 -->
  <path d="M600 202 L600 228 L99 228 L99 134" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" stroke-dasharray="6 4" class="svg-flow-dash" marker-end="url(#np-arr-b38)"/>
  <rect x="260" y="216" width="186" height="22" rx="11" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="353" y="231" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">进入下一轮 while(1) 事件循环</text>

  <rect x="22" y="248" width="716" height="26" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border-soft)"/>
  <text x="380" y="265" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink-muted)">局限：select 每次需用户/内核间拷贝位域并线性 O(n) 扫描，高并发海量连接场景下由 epoll (红黑树+就绪链表) 替代</text>
</svg>`,
  },

  kp45: {
    title: '动态流程演示：预分配与延迟分配结合的动态并发管理与收敛回路',
    note: '启动时不预创建从进程；新请求先循环处理并启动定时器，短请求零创建开销直接返回，长请求超时后动态派生常驻从进程，同时通过“上限控制”或“空闲回收”防止并发等级无限膨胀。',
    svg: `<svg viewBox="0 0 760 284" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-arr-b45" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-arr-g45" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-arr-r45" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
    <marker id="np-arr-v45" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-violet-solid)"/></marker>
  </defs>
  <rect width="760" height="284" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">统一并发管理：延迟分配自适应分流 + 预分配常驻复用 + 收敛控制</text>

  <!-- 到达 -->
  <rect x="22" y="64" width="128" height="66" rx="8" fill="var(--svg-accent-solid)"/>
  <text x="86" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">新连接到达</text>
  <text x="86" y="106" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">先按循环方式处理</text>
  <text x="86" y="121" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">并启动定时器 T</text>

  <path d="M150 97 L192 97" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-b45)"/>

  <!-- 判定 -->
  <rect x="198" y="64" width="136" height="66" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-pulse-node"/>
  <text x="266" y="89" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">定时器 T 到期前</text>
  <text x="266" y="108" text-anchor="middle" font-size="10" fill="var(--svg-ink)">是否处理完毕？</text>

  <!-- 分支 Y：短请求 -->
  <path d="M334 78 L412 78" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-g45)"/>
  <text x="373" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">是 (短请求)</text>
  <rect x="418" y="46" width="320" height="58" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
  <text x="578" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">清除定时器 → 直接返回响应</text>
  <text x="578" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">完全省去进程/线程创建开销 c，性能等同循环服务器</text>

  <!-- 分支 N：长请求 -->
  <path d="M334 114 L374 114 L374 166 L412 166" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-arr-r45)"/>
  <text x="358" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">否 (超时)</text>
  <rect x="418" y="132" width="320" height="68" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.6"/>
  <text x="578" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">派生常驻从进程/线程转入并发处理</text>
  <text x="578" y="172" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">处理完后不立即退出，留存复用以分摊创建成本</text>
  <text x="578" y="189" text-anchor="middle" font-size="9" fill="var(--svg-violet)">避免长请求阻塞其他客户，同时避免退化为按需并发</text>

  <!-- 收敛控制 -->
  <path d="M418 186 L266 186 L266 210" fill="none" stroke="var(--svg-violet)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-arr-v45)"/>
  <rect x="22" y="216" width="716" height="52" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="380" y="237" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">统一原理：扩大请求到达与进程创建的时间间隔，将并发等级从当前活跃请求数中分离</text>
  <text x="380" y="256" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">防并发等级无限膨胀双策略：① 上限控制（达到最大从进程数 N 后不再新增） ② 空闲回收（超期不活跃的从进程自动退出）</text>
</svg>`,
  },
};

/**
 * 3 张静态原理与架构 SVG 图解（100% 语义变量）
 */
export const KP_DIAGRAMS: Record<string, SvgDiagramItem> = {
  kp01: {
    title: 'TCP/IP 五层数据封装过程与四类网络地址层次映射',
    note: '数据自顶向下逐层添加协议首部（链路层同时加尾校验）：应用数据 → TCP 段 → IP 分组 → 以太网帧（数据区 40～1500 字节），每一层对应不同语义的地址标识。',
    svg: `<svg viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="286" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">TCP/IP 五层封装链路与四类网络地址对应关系</text>

  <!-- 表头 -->
  <text x="90" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">TCP/IP 层次</text>
  <text x="380" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">协议数据单元（逐层封装）</text>
  <text x="665" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">对应地址类型</text>

  <!-- 应用层 -->
  <rect x="22" y="60" width="136" height="42" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.4"/>
  <text x="90" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">应用层</text>
  <text x="90" y="94" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">HTTP/FTP/DNS/SMTP</text>
  <rect x="330" y="64" width="76" height="34" rx="4" fill="var(--svg-violet-solid)"/>
  <text x="368" y="85" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">App 头部</text>
  <rect x="406" y="64" width="130" height="34" rx="4" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="471" y="85" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">用户数据</text>
  <rect x="594" y="60" width="144" height="42" rx="6" fill="var(--svg-surface)" stroke="var(--svg-violet)"/>
  <text x="666" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-violet)">域名地址 (DNS)</text>
  <text x="666" y="94" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">层次空间 · 需解析</text>

  <!-- 传输层 -->
  <rect x="22" y="112" width="136" height="42" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <text x="90" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">传输层 (TCP 段)</text>
  <text x="90" y="146" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">TCP / UDP</text>
  <rect x="274" y="116" width="56" height="34" rx="4" fill="var(--svg-accent-solid)"/>
  <text x="302" y="137" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">TCP 头</text>
  <rect x="330" y="116" width="206" height="34" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="433" y="137" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">App 头部 + 用户数据</text>
  <rect x="594" y="112" width="144" height="42" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="666" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">端口号 (16 位)</text>
  <text x="666" y="146" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">区分主机内进程</text>

  <!-- 网络层 -->
  <rect x="22" y="164" width="136" height="42" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="90" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">IP 层 (IP 分组)</text>
  <text x="90" y="198" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">IP / ICMP / ARP</text>
  <rect x="224" y="168" width="50" height="34" rx="4" fill="var(--svg-ok-solid)"/>
  <text x="249" y="189" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">IP 头</text>
  <rect x="274" y="168" width="262" height="34" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="405" y="189" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">TCP 头 + 应用数据</text>
  <rect x="594" y="164" width="144" height="42" rx="6" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
  <text x="666" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">逻辑地址 (IP)</text>
  <text x="666" y="198" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">32/128 位 · 网络+主机</text>

  <!-- 链路层 -->
  <rect x="22" y="216" width="136" height="48" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
  <text x="90" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">数据链路/物理层</text>
  <text x="90" y="253" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">以太网帧 (40~1500B)</text>
  <rect x="172" y="220" width="52" height="34" rx="4" fill="var(--svg-amber-solid)"/>
  <text x="198" y="241" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-on-solid)">帧头部</text>
  <rect x="224" y="220" width="312" height="34" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="380" y="241" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">IP 头 + TCP 头 + 用户数据 (40～1500 B)</text>
  <rect x="536" y="220" width="46" height="34" rx="4" fill="var(--svg-amber-solid)"/>
  <text x="559" y="241" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-on-solid)">帧尾部</text>
  <rect x="594" y="216" width="144" height="48" rx="6" fill="var(--svg-surface)" stroke="var(--svg-amber)"/>
  <text x="666" y="236" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">物理地址 (MAC)</text>
  <text x="666" y="253" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">48 位 · 局部寻址</text>
</svg>`,
  },

  kp30: {
    title: '四种基本类型服务器矩阵与并发面向连接三类实现模型全景',
    note: '服务器按“循环/并发 × 无连接/面向连接”构成四大象限；其中最通用的“并发面向连接服务器”又演化出多进程（fork）、多线程（pthread）与单线程异步 I/O（select）三种典型实现。',
    svg: `<svg viewBox="0 0 760 294" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="294" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">服务器架构四象限分类（第 6 讲）及并发面向连接三类实现（第 8 讲）</text>

  <!-- 四象限 -->
  <rect x="22" y="42" width="170" height="106" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="107" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">① 循环无连接 (UDP)</text>
  <text x="107" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">单线程 + 1 套接字</text>
  <text x="107" y="102" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">recvfrom → sendto</text>
  <text x="107" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">常见 · 如 UDP TIME</text>

  <rect x="204" y="42" width="170" height="106" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="289" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">② 循环面向连接 (TCP)</text>
  <text x="289" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">单线程 + 2 套接字</text>
  <text x="289" y="102" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">accept → 读写 → close</text>
  <text x="289" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">较常见 · 如 TCP DAYTIME</text>

  <rect x="386" y="42" width="170" height="106" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
  <text x="471" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">③ 并发无连接 (UDP)</text>
  <text x="471" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">每数据报派生从线程</text>
  <text x="471" y="102" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">创建开销远高于处理</text>
  <text x="471" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">不常见 · 性价比低</text>

  <rect x="568" y="42" width="170" height="106" rx="8" fill="var(--svg-violet-solid)"/>
  <text x="653" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">④ 并发面向连接 (TCP)</text>
  <text x="653" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">在多连接间并发处理</text>
  <text x="653" y="102" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">可靠传输 + 高吞吐</text>
  <text x="653" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">最一般 · 如并发 ECHO</text>

  <!-- 展开三类实现 -->
  <line x1="653" y1="148" x2="653" y2="168" stroke="var(--svg-violet)" stroke-width="2"/>
  <line x1="138" y1="168" x2="653" y2="168" stroke="var(--svg-violet)" stroke-width="1.6"/>
  <line x1="138" y1="168" x2="138" y2="182" stroke="var(--svg-violet)" stroke-width="1.6"/>
  <line x1="380" y1="168" x2="380" y2="182" stroke="var(--svg-violet)" stroke-width="1.6"/>
  <line x1="622" y1="168" x2="622" y2="182" stroke="var(--svg-violet)" stroke-width="1.6"/>

  <rect x="22" y="184" width="232" height="92" rx="8" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="138" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">方案 A：多进程并发 (fork)</text>
  <text x="138" y="226" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">地址空间隔离 · 健壮性最高</text>
  <text x="138" y="244" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">缺点：切换开销大、并发度低</text>
  <text x="138" y="262" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">须 SIGCHLD + wait3 防僵尸</text>

  <rect x="264" y="184" width="232" height="92" rx="8" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.5"/>
  <text x="380" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">方案 B：多线程并发 (pthread)</text>
  <text x="380" y="226" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">切换快 · 共享内存易监控</text>
  <text x="380" y="244" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">缺点：须加锁、单线程崩拖垮全进程</text>
  <text x="380" y="262" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">分离态 + mutex + pthread_exit</text>

  <rect x="506" y="184" width="232" height="92" rx="8" fill="var(--svg-surface)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="622" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">方案 C：单线程异步 I/O (select)</text>
  <text x="622" y="226" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">零创建/切换开销 · 数据驱动</text>
  <text x="622" y="244" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">缺点：重计算或阻塞调用致全服卡顿</text>
  <text x="622" y="262" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">现代高并发演进：poll → epoll</text>
</svg>`,
  },

  kp42: {
    title: '小时延陷阱量化甘特图：p < c 时按需并发 vs 循环服务器时序对比',
    note: '设线程创建耗时 c、单请求处理耗时 p 且满足 p < c：按需并发处理 2 个请求分别在 c+p 与 2c+p 时刻完成（平均 1.5c+p）；而循环方式在 p 与 2p 时刻即完成（平均 1.5p），响应更快且最大吞吐率 1/p 高于 1/c。',
    svg: `<svg viewBox="0 0 760 256" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="256" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">第九讲核心推导可视化：当处理耗时 p &lt; 创建开销 c 时的时间轴对照</text>

  <!-- 需求驱动并发时间轴 -->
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

  <!-- 循环方式时间轴 -->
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
  <text x="380" y="234" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">核心结论：当到达速率 λ 落在 (1/c, 1/p) 区间时，按需并发队列溢满拒连，而循环方式仍正常运行 → 引出预分配/延迟分配</text>
</svg>`,
  },
};

/**
 * SVG 交互热点节点详情映射（点击或键盘聚焦节点时弹出深度解析）
 */
export const SVG_NODE_DETAILS: Record<string, SvgNodeDetail[]> = {
  kp01: [
    {
      match: '应用层',
      title: '应用层与域名地址（DNS）',
      desc: '合并了 OSI 的会话层、表示层与应用层（含 HTTP/FTP/TELNET/SMTP/DNS/NFS/SNMP）；域名便于记忆但无法直接路由，须通过 `gethostbyname` 等解析为 IP 地址。',
    },
    {
      match: '传输层',
      title: '传输层与 16 位端口号',
      desc: '提供端到端进程间通信（TCP 段或 UDP 数据报）。16 位端口号范围 0～65535，分为熟知端口（0～1023）、注册端口（1024～49151）与动态/私有端口（49152～65535）。',
    },
    {
      match: 'IP 层',
      title: 'IP 层与逻辑地址（IP）',
      desc: '负责跨网络路由转发 IP 分组（配套 ICMP、ARP/RARP）。IPv4 为 32 位、IPv6 为 128 位，由网络号与主机号组成，支持 CIDR 无类域间路由。',
    },
    {
      match: '数据链路',
      title: '数据链路层与 48 位 MAC 地址',
      desc: '封装为以太网帧（数据区 40～1500 字节），使用 48 位平面 MAC 地址（24 位 OUI + 24 位厂商分配）完成局域网局部寻址。',
    },
  ],
  kp06: [
    {
      match: '被动打开',
      title: '服务器被动打开：socket → bind → listen',
      desc: '服务器先创建监听套接字，用 `bind` 绑定熟知端口，再经 `listen` 置为被动模式并建立连接请求队列，等待客户端 `SYN` 报文。',
    },
    {
      match: 'SYN J',
      title: '第一次握手：客户端 connect() 主动打开',
      desc: '客户端调用阻塞式 `connect()` 发送 `SYN J`，携带客户端初始序列号 $$J$$；同时完成套接字校验、远端地址填充与本地临时端口自动分配。',
    },
    {
      match: 'SYN K',
      title: '第二次握手：服务器合并回复 SYN + ACK',
      desc: '服务器在同一报文中同时确认客户端初始序号（`ack J+1`）并同步服务器自身初始序号（`SYN K`），节省一次往返。',
    },
    {
      match: 'EOF',
      title: '被动关闭方的 EOF 信号（read 返回 0）',
      desc: '主动关闭方调用 `close()` 发送 `FIN M` 后，被动方内核回 `ack M+1` 并向上层应用传递文件结束符（`read`/`recv` 返回 0），通知应用层收尾并调用 `close()` 发回 `FIN N`。',
    },
  ],
  kp19: [
    {
      match: 'accept()',
      title: 'accept()：分离监听套接字与连接套接字',
      desc: '从 `listen` 队列取出已完成握手的连接，返回全新的连接套接字描述符用于该客户数据交互；原监听套接字保持不变继续监听新连接。',
    },
    {
      match: 'connect()',
      title: 'connect()：触发三次握手与四项任务',
      desc: '校验套接字有效且未连 → 填充远端端点地址 → 自动选择未冲突非熟知本地端口 → 发起底层三次握手。',
    },
    {
      match: 'recvfrom()',
      title: 'UDP recvfrom() 与 sendto() 配对',
      desc: '无连接服务器通过 `recvfrom` 在读取数据报的同时获得发送方的源 IP 与源端口，再直接传给 `sendto` 构造原路应答，且严格保留报文边界。',
    },
  ],
  kp30: [
    {
      match: '循环无连接',
      title: '循环无连接服务器（UDP）',
      desc: '单线程 + 单套接字，适合请求处理极短、无状态的服务（如 UDP TIME）；最易实现且无连接套接字耗尽风险。',
    },
    {
      match: '循环面向连接',
      title: '循环面向连接服务器（TCP）',
      desc: '单线程 + 2 个套接字（1 个主监听套接字 + 1 个临时连接套接字），适合可靠且处理极短的服务（如 TCP DAYTIME）；易受慢客户阻塞死锁影响。',
    },
    {
      match: '多进程并发',
      title: '多进程并发服务器（fork）',
      desc: '进程间地址空间完全隔离、健壮性高，但上下文切换代价大、并发度受限，且必须配合 `SIGCHLD` 与 `wait3(..., WNOHANG)` 回收僵尸进程。',
    },
    {
      match: '多线程并发',
      title: '多线程并发服务器（pthread）',
      desc: '线程同属一进程、切换不换虚拟地址空间、共享内存便于统计监控；但须用互斥量同步共享变量，且单线程崩溃会拖垮整个进程。',
    },
    {
      match: '单线程异步',
      title: '单线程数据驱动并发（select）',
      desc: '零进程/线程创建与切换开销，在 I/O 密集轻计算场景下极其高效；缺点是重计算会卡死所有连接，高并发海量连接下演进为 `epoll`。',
    },
  ],
  kp34: [
    {
      match: '父进程',
      title: '父进程立即 close(ssock)',
      desc: '`fork()` 后父子进程共享所有打开的文件描述符，`ssock` 引用计数变为 2。父进程必须关闭 `ssock`，否则子进程结束后连接仍不会真正释放，最终耗尽文件描述符。',
    },
    {
      match: '子进程',
      title: '子进程立即 close(msock)',
      desc: '子进程不负责接受新连接，应先关闭继承来的监听套接字 `msock`，随后专心在 `ssock` 上读写，结束后关闭 `ssock` 并退出。',
    },
    {
      match: 'reaper',
      title: 'SIGCHLD 信号与 wait3(WNOHANG)',
      desc: '子进程终止时内核发送 `SIGCHLD`；在信号处理函数 `reaper` 中循环执行非阻塞 `wait3(&status, WNOHANG, NULL)`，可一次性回收多个同时退出的僵尸子进程而不阻塞主线程。',
    },
  ],
  kp38: [
    {
      match: '位域集合',
      title: '为何每轮必须把 afds 拷贝到 rfds？',
      desc: '`select()` 返回时会原地修改传入的 `readfds` 位图，仅保留本轮就绪的描述符位；因此必须单独保存全局活跃集 `afds`，每次循环前复制一份给 `rfds` 传入。',
    },
    {
      match: 'select()',
      title: 'select() 第一参数 maxfd 的易错点',
      desc: '`maxfd` 不是描述符总数，而是待检测最大描述符整数值加 1（即需扫描的位宽，如监控 fd 5 与 33 时至少传 34 或 `getdtablesize()`）。',
    },
    {
      match: 'FD_ISSET(msock)',
      title: '主套接字就绪：接受新连接',
      desc: '若 `FD_ISSET(msock, &rfds)` 为真，说明有新客户完成了三次握手，主循环调用 `accept` 拿到新 `ssock` 并调用 `FD_SET(ssock, &afds)` 纳入后续监控。',
    },
    {
      match: 'FD_ISSET(fd)',
      title: '从套接字就绪：读写与 EOF 摘除',
      desc: '对就绪的客户套接字执行读写；若 `read`/`recv` 返回 0 表示对端关闭连接，必须调用 `close(fd)` 并用 `FD_CLR(fd, &afds)` 从活跃位域中移除。',
    },
  ],
  kp42: [
    {
      match: '需求驱动并发',
      title: '按需并发的瓶颈速率 1/c',
      desc: '当 $$p < c$$ 时，主进程串行创建从进程的开销 $$c$$ 主导系统瓶颈：第 1 个请求耗时 $$c+p$$，第 2 个耗时 $$2c+p$$，平均 $$\\frac{3c}{2}+p$$，最大可承受到达率仅为 $$\\frac{1}{c}$$。',
    },
    {
      match: '循环服务器',
      title: '循环服务器在 p < c 时的优势',
      desc: '省去了创建开销 $$c$$，2 个请求依次在 $$p$$ 和 $$2p$$ 时刻完成，平均仅 $$\\frac{3p}{2}$$，最大可承受到达率达 $$\\frac{1}{p} > \\frac{1}{c}$$。',
    },
  ],
  kp45: [
    {
      match: '定时器',
      title: '延迟分配定时器阈值权衡',
      desc: '定时器过短会退化为频繁创建的按需并发；过长则会延迟长请求的并发化导致后续短请求排队；工程中常动态微调阈值。',
    },
    {
      match: '派生常驻',
      title: '与预分配结合的常驻复用',
      desc: '超时派生的从进程在处理完当前长请求后不直接退出，而是留作后续请求的常驻处理池，从而同时兼顾“冷启动零冗余”与“热负载低创建开销”。',
    },
    {
      match: '统一原理',
      title: '解耦并发等级与活跃请求数',
      desc: '预分配提前创建、延迟分配延后创建，二者本质都是扩大“请求到达”与“进程创建”的时间间隔，打破并发等级与挂起请求数的 1:1 刚性绑定。',
    },
  ],
};
