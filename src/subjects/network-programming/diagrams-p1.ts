import type { SvgDiagramItem, SvgNodeDetail } from '@/types/subject';

/**
 * 模块一至模块三（m1–m3）动态流程 SVG 图解（4 张）
 * 严格 100% 使用 src/styles/tokens.css 的 --svg-* 语义变量，零硬编码色值，零裸露 ASCII 数学记法。
 */
export const FLOW_SVGS_P1: Record<string, SvgDiagramItem> = {
  kp06: {
    title: '动态流程演示：TCP 三次握手建立连接与四次挥手终止连接（含 Socket 调用映射）',
    note: '左侧展示客户端主动打开（connect）与服务端被动打开（socket→bind→listen→accept）的三次握手过程；右侧展示主动关闭方（close）与被动关闭方（read 返回 0/EOF）的四次挥手时序。',
    svg: `<svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m06-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m06-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-m06-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
  </defs>
  <rect width="760" height="330" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>

  <text x="190" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-accent)">① TCP 三次握手（连接建立）</text>
  <rect x="20" y="40" width="124" height="34" rx="7" fill="var(--svg-accent-solid)"/>
  <text x="82" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">客户端（主动打开）</text>
  <rect x="236" y="40" width="126" height="34" rx="7" fill="var(--svg-ok-solid)"/>
  <text x="299" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">服务器（被动打开）</text>

  <line x1="82" y1="74" x2="82" y2="286" stroke="var(--svg-border)" stroke-width="2"/>
  <line x1="299" y1="74" x2="299" y2="286" stroke="var(--svg-border)" stroke-width="2"/>

  <rect x="228" y="84" width="142" height="24" rx="5" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.2"/>
  <text x="299" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">socket / bind / listen</text>

  <rect x="18" y="114" width="128" height="24" rx="5" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.2" class="svg-pulse-node"/>
  <text x="82" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">connect() 阻塞</text>

  <path d="M88 140 L292 166" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m06-acc)"/>
  <rect x="148" y="132" width="84" height="19" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="190" y="145" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">1. SYN J</text>

  <path d="M294 184 L90 212" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m06-ok)"/>
  <rect x="128" y="179" width="126" height="19" rx="4" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
  <text x="191" y="192" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">2. SYN K, ack J+1</text>

  <rect x="18" y="218" width="128" height="24" rx="5" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.2"/>
  <text x="82" y="234" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">connect() 返回 0</text>

  <path d="M88 244 L292 268" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m06-acc)"/>
  <rect x="144" y="239" width="94" height="19" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="191" y="252" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">3. ack K+1</text>

  <rect x="228" y="274" width="142" height="24" rx="5" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.3"/>
  <text x="299" y="290" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">accept() 返回 → read</text>

  <line x1="384" y1="22" x2="384" y2="300" stroke="var(--svg-border-soft)" stroke-dasharray="5 4"/>

  <text x="572" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-warn)">② TCP 四次挥手（连接终止）</text>
  <rect x="404" y="40" width="118" height="34" rx="7" fill="var(--svg-warn-solid)"/>
  <text x="463" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">主动关闭方</text>
  <rect x="622" y="40" width="118" height="34" rx="7" fill="var(--svg-violet-solid)"/>
  <text x="681" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">被动关闭方</text>

  <line x1="463" y1="74" x2="463" y2="286" stroke="var(--svg-border)" stroke-width="2"/>
  <line x1="681" y1="74" x2="681" y2="286" stroke="var(--svg-border)" stroke-width="2"/>

  <rect x="408" y="84" width="110" height="24" rx="5" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.2" class="svg-pulse-warn"/>
  <text x="463" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">调用 close()</text>

  <path d="M469 112 L674 134" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m06-warn)"/>
  <rect x="528" y="103" width="90" height="19" rx="4" fill="var(--svg-surface)" stroke="var(--svg-warn)"/>
  <text x="573" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">1. FIN M</text>

  <path d="M675 146 L470 170" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m06-acc)"/>
  <rect x="526" y="139" width="94" height="19" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="573" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">2. ack M+1</text>

  <rect x="612" y="162" width="134" height="26" rx="5" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.2"/>
  <text x="679" y="179" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">read() 返回 0 (EOF)</text>

  <rect x="622" y="198" width="118" height="24" rx="5" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.2"/>
  <text x="681" y="214" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">被动方 close()</text>

  <path d="M675 226 L470 248" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m06-warn)"/>
  <rect x="528" y="218" width="90" height="19" rx="4" fill="var(--svg-surface)" stroke="var(--svg-warn)"/>
  <text x="573" y="231" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">3. FIN N</text>

  <path d="M469 258 L674 282" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m06-ok)"/>
  <rect x="526" y="253" width="94" height="19" rx="4" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
  <text x="573" y="266" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">4. ack N+1</text>

  <rect x="18" y="303" width="724" height="20" rx="5" fill="var(--svg-surface-alt)"/>
  <text x="380" y="317" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink-muted)">关键点：全双工连接需双向各自发 FIN 关闭；半关闭阶段可用 shutdown(s, 1) 先关输出并读完对方尾包</text>
</svg>`,
  },

  kp07: {
    title: '动态流程演示：TCP 四次挥手与 TIME_WAIT（2MSL）/ CLOSE-WAIT 状态机',
    note: '上方路径追踪主动关闭方历经 FIN-WAIT-1 → FIN-WAIT-2 → TIME_WAIT（保持 2MSL）回到 CLOSED；下方路径追踪被动关闭方停留在 CLOSE-WAIT 等待应用层 close() 后经 LAST-ACK 释放。',
    svg: `<svg viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m07-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m07-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
    <marker id="np-m07-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
  </defs>
  <rect width="760" height="286" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">TCP 连接终止关键状态机（聚焦 TIME_WAIT 与 CLOSE-WAIT 排错）</text>

  <rect x="24" y="106" width="114" height="50" rx="8" fill="var(--svg-ok-solid)"/>
  <text x="81" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">ESTABLISHED</text>
  <text x="81" y="145" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">全双工数据传输</text>

  <path d="M138 118 L178 72 L198 72" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m07-acc)"/>
  <text x="158" y="64" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-accent)">close()/发FIN</text>

  <rect x="204" y="48" width="120" height="48" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="264" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">FIN-WAIT-1</text>
  <text x="264" y="86" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">等对方 ACK</text>

  <path d="M324 72 L364 72" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m07-acc)"/>
  <text x="344" y="62" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-accent)">收 ACK</text>

  <rect x="370" y="48" width="120" height="48" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="430" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">FIN-WAIT-2</text>
  <text x="430" y="86" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">半关闭 · 可继续收</text>

  <path d="M490 72 L530 72" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m07-warn)"/>
  <text x="510" y="62" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-warn)">收FIN回ACK</text>

  <rect x="536" y="44" width="134" height="56" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.8" class="svg-pulse-warn"/>
  <text x="603" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">TIME_WAIT</text>
  <text x="603" y="84" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">保持 2MSL 防旧包干扰</text>

  <path d="M138 144 L178 190 L228 190" fill="none" stroke="var(--svg-amber)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m07-warn)"/>
  <text x="172" y="205" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-amber)">收FIN回ACK</text>

  <rect x="234" y="164" width="144" height="54" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-pulse-node"/>
  <text x="306" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">CLOSE-WAIT</text>
  <text x="306" y="202" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">大量堆积=漏调 close()</text>

  <path d="M378 190 L446 190" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m07-ok)"/>
  <text x="412" y="180" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">应用 close()</text>

  <rect x="452" y="166" width="128" height="50" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
  <text x="516" y="187" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">LAST-ACK</text>
  <text x="516" y="204" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">发 FIN 等最后 ACK</text>

  <rect x="646" y="114" width="94" height="44" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.6"/>
  <text x="693" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">CLOSED</text>
  <text x="693" y="150" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">彻底释放资源</text>

  <path d="M670 72 L693 72 L693 108" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m07-ok)"/>
  <text x="716" y="94" text-anchor="middle" font-size="8" font-weight="700" fill="var(--svg-ok)">2MSL到期</text>
  <path d="M580 191 L693 191 L693 164" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m07-ok)"/>
  <text x="638" y="182" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">收 ACK</text>

  <rect x="24" y="236" width="716" height="34" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border-soft)"/>
  <text x="382" y="257" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink-muted)">工程提示：TIME_WAIT 只出现在主动关闭方（重启可配 SO_REUSEADDR）；CLOSE-WAIT 堆积需排查服务端 EOF 分支是否漏关描述符</text>
</svg>`,
  },

  kp13: {
    title: '动态流程演示：fork() 一次调用两次返回与 exec 进程映像替换',
    note: '左侧展示 fork() 复制生成新子进程并按返回值（>0 / ==0 / -1）分流父子职责；右侧展示子进程调用 execl()/execve() 原地替换代码与数据段，PID 保持不变且成功绝不返回。',
    svg: `<svg viewBox="0 0 760 272" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m13-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m13-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-m13-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-violet-solid)"/></marker>
  </defs>
  <rect width="760" height="272" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">进程创建与替换：fork() 三分支返回值与 exec 函数族映像替换</text>

  <rect x="22" y="88" width="136" height="68" rx="8" fill="var(--svg-accent-solid)"/>
  <text x="90" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">父进程 (PID 100)</text>
  <text x="90" y="132" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">调用 pid = fork()</text>
  <text x="90" y="147" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">sum=0, mul=1</text>

  <path d="M158 106 L218 72" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m13-acc)"/>
  <text x="184" y="76" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-accent)">返回 101</text>
  <rect x="224" y="46" width="218" height="58" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="333" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">父分支：pid &gt; 0</text>
  <text x="333" y="88" text-anchor="middle" font-size="9" fill="var(--svg-ink)">独立 sum 副本求和 15 · 继续 accept</text>

  <path d="M158 134 L218 164" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#np-m13-ok)"/>
  <text x="184" y="166" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">返回 0</text>
  <rect x="224" y="132" width="218" height="62" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5" class="svg-pulse-node"/>
  <text x="333" y="154" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">子分支：pid == 0 (PID 101)</text>
  <text x="333" y="172" text-anchor="middle" font-size="9" fill="var(--svg-ink)">共享打开 fd · 独立 mul 副本求积 120</text>
  <text x="333" y="186" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">可选调用 execl() 载入新服务程序</text>

  <path d="M442 163 L496 163" fill="none" stroke="var(--svg-violet)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#np-m13-v)"/>
  <text x="469" y="153" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-violet)">execl</text>
  <rect x="502" y="122" width="236" height="82" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.6"/>
  <text x="620" y="145" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">exec 替换映像（PID 仍为 101）</text>
  <text x="620" y="164" text-anchor="middle" font-size="9" fill="var(--svg-ink)">废弃旧正文/数据/堆/栈 → 载入新程序</text>
  <text x="620" y="180" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">成功永不返回；仅失败返回 -1 置 errno</text>
  <text x="620" y="195" text-anchor="middle" font-size="8.5" fill="var(--svg-violet)">不创建新进程！</text>

  <rect x="22" y="218" width="716" height="36" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="380" y="240" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink-muted)">口诀：fork() 分身改 PID（一次调用两次返回，出错返 -1）；exec() 夺舍不改 PID（换代码不建进程，成功不返回）</text>
</svg>`,
  },

  kp19: {
    title: '动态流程演示：TCP 面向连接 vs UDP 无连接 Socket API 生命周期对照',
    note: '上层为 TCP 面向连接交互，服务端需 listen + accept 生成新连接套接字并循环 recv；下层为 UDP 无连接交互，无需 listen/accept/connect，直接通过 sendto/recvfrom 携带对端地址收发完整数据报。',
    svg: `<svg viewBox="0 0 760 326" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m19-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m19-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
    <marker id="np-m19-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-amber-solid)"/></marker>
  </defs>
  <rect width="760" height="326" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>

  <text x="22" y="25" font-size="12" font-weight="700" fill="var(--svg-accent)">① TCP 面向连接（SOCK_STREAM）完整调用序列</text>
  <text x="22" y="54" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">服务端</text>
  <rect x="74" y="36" width="84" height="30" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <text x="116" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">socket()</text>
  <path d="M158 51 L182 51" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-b)"/>

  <rect x="188" y="36" width="84" height="30" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <text x="230" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">bind()</text>
  <path d="M272 51 L296 51" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-b)"/>

  <rect x="302" y="36" width="84" height="30" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <text x="344" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">listen()</text>
  <path d="M386 51 L410 51" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-b)"/>

  <rect x="416" y="36" width="96" height="30" rx="6" fill="var(--svg-accent-solid)" class="svg-pulse-node"/>
  <text x="464" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">accept() 阻塞</text>
  <path d="M512 51 L536 51" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-g)"/>

  <rect x="542" y="36" width="110" height="30" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="597" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">recv()/send()</text>
  <path d="M652 51 L672 51" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-b)"/>

  <rect x="678" y="36" width="64" height="30" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="710" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">close()</text>

  <text x="22" y="138" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">客户端</text>
  <rect x="260" y="120" width="90" height="30" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.4"/>
  <text x="305" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">socket()</text>
  <path d="M350 135 L408 135" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-b)"/>

  <rect x="416" y="120" width="96" height="30" rx="6" fill="var(--svg-violet-solid)" class="svg-pulse-node"/>
  <text x="464" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">connect()</text>
  <path d="M512 135 L536 135" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-g)"/>

  <rect x="542" y="120" width="110" height="30" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="597" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">send()/recv()</text>
  <path d="M652 135 L672 135" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-b)"/>

  <rect x="678" y="120" width="64" height="30" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="710" y="139" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">close()</text>

  <path d="M464 120 L464 72" fill="none" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-m19-b)"/>
  <text x="416" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">三次握手</text>
  <path d="M582 120 L582 72" fill="none" stroke="var(--svg-ok)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-m19-g)"/>
  <path d="M614 66 L614 114" fill="none" stroke="var(--svg-ok)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-m19-g)"/>
  <text x="646" y="100" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">字节流</text>

  <line x1="20" y1="168" x2="740" y2="168" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

  <text x="22" y="191" font-size="12" font-weight="700" fill="var(--svg-amber)">② UDP 无连接（SOCK_DGRAM）完整调用序列</text>
  <text x="22" y="224" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">服务端</text>
  <rect x="74" y="206" width="96" height="30" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
  <text x="122" y="225" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">socket()</text>
  <path d="M170 221 L202 221" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-a)"/>

  <rect x="208" y="206" width="118" height="30" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
  <text x="267" y="225" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">bind(熟知端口)</text>
  <path d="M326 221 L360 221" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-a)"/>

  <rect x="366" y="206" width="136" height="30" rx="6" fill="var(--svg-amber-solid)" class="svg-pulse-node"/>
  <text x="434" y="225" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">recvfrom() 取源地址</text>
  <path d="M502 221 L536 221" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-g)"/>

  <rect x="542" y="206" width="136" height="30" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="610" y="225" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">sendto() 原路应答</text>

  <text x="22" y="298" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">客户端</text>
  <rect x="208" y="280" width="118" height="30" rx="6" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.4"/>
  <text x="267" y="299" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">socket()</text>
  <path d="M326 295 L360 295" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-a)"/>

  <rect x="366" y="280" width="136" height="30" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
  <text x="434" y="299" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">sendto(服务地址)</text>
  <path d="M502 295 L536 295" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#np-m19-g)"/>

  <rect x="542" y="280" width="136" height="30" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="610" y="299" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">recvfrom() 读整报</text>

  <path d="M434 280 L434 242" fill="none" stroke="var(--svg-amber)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-m19-a)"/>
  <path d="M610 236 L610 274" fill="none" stroke="var(--svg-ok)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#np-m19-g)"/>
  <text x="522" y="264" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink-muted)">无连接 · 保留报文边界</text>
</svg>`,
  },
};

/**
 * 模块一至模块三（m1–m3）静态原理与内存布局 SVG 图解（12 张）
 */
export const KP_DIAGRAMS_P1: Record<string, SvgDiagramItem> = {
  kp01: {
    title: 'TCP/IP 五层数据封装过程与四类网络地址层次映射',
    note: '数据自顶向下逐层添加协议首部（链路层同时加尾校验）：应用数据 → TCP 段 → IP 分组 → 以太网帧（数据区 40～1500 字节）。',
    svg: `<svg viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="286" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">TCP/IP 五层封装链路与四类网络地址对应关系</text>

  <text x="90" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">TCP/IP 层次</text>
  <text x="380" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">协议数据单元（逐层封装）</text>
  <text x="665" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink-muted)">对应地址类型</text>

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

  kp02: {
    title: 'IPv4 A/B/C/D 分类编址比特前缀与 CIDR 无类域间路由划分',
    note: 'A/B/C/D 类分别以 0 / 10 / 110 / 1110 为首字节前缀划分固定边界；CIDR 通过斜杠前缀长度（如 /25）打破类界实现精细子网聚合。',
    svg: `<svg viewBox="0 0 760 272" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="272" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">IPv4 32 位分类编址前缀结构 vs CIDR 灵活前缀划分</text>

  <text x="22" y="54" font-size="10.5" font-weight="700" fill="var(--svg-accent)">A 类（0～126）</text>
  <rect x="132" y="38" width="38" height="28" rx="4" fill="var(--svg-accent-solid)"/>
  <text x="151" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">0</text>
  <rect x="172" y="38" width="112" height="28" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="228" y="56" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">NetID (7 位)</text>
  <rect x="286" y="38" width="290" height="28" rx="4" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="431" y="56" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">HostID (24 位 · 单网超 400 万主机)</text>
  <text x="660" y="56" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">约 128 个网络</text>

  <text x="22" y="92" font-size="10.5" font-weight="700" fill="var(--svg-ok)">B 类（128～191）</text>
  <rect x="132" y="76" width="52" height="28" rx="4" fill="var(--svg-ok-solid)"/>
  <text x="158" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">10</text>
  <rect x="186" y="76" width="170" height="28" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="271" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">NetID (14 位)</text>
  <rect x="358" y="76" width="218" height="28" rx="4" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="467" y="94" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">HostID (16 位 · 约 64K 主机)</text>
  <text x="660" y="94" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">约 16K 个网络</text>

  <text x="22" y="130" font-size="10.5" font-weight="700" fill="var(--svg-violet)">C 类（192～223）</text>
  <rect x="132" y="114" width="66" height="28" rx="4" fill="var(--svg-violet-solid)"/>
  <text x="165" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">110</text>
  <rect x="200" y="114" width="242" height="28" rx="4" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
  <text x="321" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">NetID (21 位)</text>
  <rect x="444" y="114" width="132" height="28" rx="4" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="510" y="132" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">HostID (8 位 · 254)</text>
  <text x="660" y="132" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">超 200 万网络</text>

  <text x="22" y="168" font-size="10.5" font-weight="700" fill="var(--svg-amber)">D 类（224～239）</text>
  <rect x="132" y="152" width="80" height="28" rx="4" fill="var(--svg-amber-solid)"/>
  <text x="172" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">1110</text>
  <rect x="214" y="152" width="362" height="28" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="395" y="170" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">Multicast Group Address（28 位组播地址）</text>
  <text x="660" y="170" text-anchor="middle" font-size="9" fill="var(--svg-amber)">专用于组播</text>

  <line x1="22" y1="196" x2="738" y2="196" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

  <text x="22" y="226" font-size="10.5" font-weight="700" fill="var(--svg-warn)">CIDR 示例 (/25)</text>
  <rect x="132" y="210" width="346" height="30" rx="4" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
  <text x="305" y="229" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">可变网络前缀 25 位（192.168.1.0/25）</text>
  <rect x="480" y="210" width="96" height="30" rx="4" fill="var(--svg-surface)" stroke="var(--svg-warn)"/>
  <text x="528" y="229" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink)">主机 7 位</text>
  <text x="660" y="229" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">可用 126 主机</text>

  <text x="380" y="260" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">注：127.0.0.0/8 保留为本地环回地址（如 127.0.0.1），IPv6 已扩展为 128 位层次地址</text>
</svg>`,
  },

  kp03: {
    title: '16 位端口号三段划分与通信五元组多会话分流图',
    note: 'IANA 将 0～65535 划分为熟知端口（0～1023）、注册端口（1024～49151）与动态/私有端口（49152～65535）；内核凭五元组把多条并发连接精准投递给对应进程套接字。',
    svg: `<svg viewBox="0 0 760 248" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="248" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">16 位端口号三类区间（共 65536 个）与五元组会话分流</text>

  <rect x="22" y="46" width="166" height="58" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
  <text x="105" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">熟知端口 (0～1023)</text>
  <text x="105" y="88" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">IANA 控 · 7/13/23/37/80</text>

  <rect x="196" y="46" width="320" height="58" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="356" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">注册端口 (1024～49151)</text>
  <text x="356" y="88" text-anchor="middle" font-size="9" fill="var(--svg-ink)">IANA 登记使用 · 商业应用与实验测试端口</text>

  <rect x="524" y="46" width="214" height="58" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="631" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">动态/私有 (49152～65535)</text>
  <text x="631" y="88" text-anchor="middle" font-size="9" fill="var(--svg-ink)">OS 自动分配客户端临时端口</text>

  <text x="380" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">通信双方唯一标识：五元组（确定协议后简化为四元组）</text>

  <rect x="22" y="144" width="124" height="44" rx="6" fill="var(--svg-violet-solid)"/>
  <text x="84" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">协议</text>
  <text x="84" y="179" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">TCP / UDP</text>

  <rect x="156" y="144" width="150" height="44" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <text x="231" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">本地 IP 地址</text>
  <text x="231" y="179" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">192.168.1.10</text>

  <rect x="316" y="144" width="118" height="44" rx="6" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-width="1.4"/>
  <text x="375" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">本地端口</text>
  <text x="375" y="179" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">80（可复用）</text>

  <rect x="444" y="144" width="150" height="44" rx="6" fill="var(--svg-surface)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="519" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">远程 IP 地址</text>
  <text x="519" y="179" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">192.168.1.20</text>

  <rect x="604" y="144" width="134" height="44" rx="6" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.4"/>
  <text x="671" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">远程端口</text>
  <text x="671" y="179" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">51001 vs 51002</text>

  <rect x="22" y="204" width="716" height="28" rx="6" fill="var(--svg-surface-alt)"/>
  <text x="380" y="222" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink-muted)">同机两标签页同时访问服务器 80 端口，只要远程临时端口不同（51001 ≠ 51002），五元组即唯一且互不冲突</text>
</svg>`,
  },

  kp04: {
    title: 'UDP 8 字节极简首部 vs TCP 20 字节首部比特位域对比图',
    note: 'UDP 首部固定 8 字节仅含 4 个 16 位字段；TCP 固定 20 字节（可含最多 40 字节选项）包含 32 位序号/确认号、HLEN、6 控制码位与通告窗口。',
    svg: `<svg viewBox="0 0 760 284" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="284" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="24" font-size="12" font-weight="700" fill="var(--svg-ink)">传输层首部比特布局对照：UDP（8 字节）vs TCP（固定 20 字节 + 可选）</text>

  <text x="22" y="50" font-size="10.5" font-weight="700" fill="var(--svg-amber)">① UDP 首部（共 8 字节 · 2 行 × 32 位）</text>
  <rect x="22" y="58" width="168" height="32" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="106" y="78" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">源端口 (16 位)</text>
  <rect x="190" y="58" width="168" height="32" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="274" y="78" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">目的端口 (16 位)</text>

  <rect x="22" y="90" width="168" height="32" rx="4" fill="var(--svg-surface)" stroke="var(--svg-amber)"/>
  <text x="106" y="110" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">UDP 长度 (16 位)</text>
  <rect x="190" y="90" width="168" height="32" rx="4" fill="var(--svg-surface)" stroke="var(--svg-amber)"/>
  <text x="274" y="110" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">UDP 校验和 (16 位)</text>

  <rect x="22" y="122" width="336" height="44" rx="4" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-dasharray="4 3"/>
  <text x="190" y="148" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">报文数据载荷（保留应用写入边界）</text>

  <rect x="22" y="182" width="336" height="78" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="190" y="205" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">UDP 伪首部保护校验和</text>
  <text x="190" y="224" text-anchor="middle" font-size="9" fill="var(--svg-ink)">覆盖 12B 伪首部（源/目的IP）+ 8B 首部 + 数据</text>
  <text x="190" y="242" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">优点：开销极低、无连接、支持广播/组播</text>

  <text x="394" y="50" font-size="10.5" font-weight="700" fill="var(--svg-accent)">② TCP 首部（固定 20 字节 · 5 行 × 32 位）</text>
  <rect x="394" y="58" width="172" height="28" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="480" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">源端口 (16 位)</text>
  <rect x="566" y="58" width="172" height="28" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="652" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">目的端口 (16 位)</text>

  <rect x="394" y="86" width="344" height="28" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="566" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">32 位序列号 SeqNo（按字节编址）</text>

  <rect x="394" y="114" width="344" height="28" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="566" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">32 位确认号 AckNo（期望下一字节）</text>

  <rect x="394" y="142" width="56" height="32" rx="4" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="422" y="162" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ink)">HLEN</text>
  <rect x="450" y="142" width="38" height="32" rx="4" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
  <text x="469" y="162" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">保留</text>
  <rect x="488" y="142" width="136" height="32" rx="4" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
  <text x="556" y="156" text-anchor="middle" font-size="8" font-weight="700" fill="var(--svg-warn)">6 个控制码位</text>
  <text x="556" y="169" text-anchor="middle" font-size="7.5" fill="var(--svg-warn)">URG ACK PSH RST SYN FIN</text>
  <rect x="624" y="142" width="114" height="32" rx="4" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
  <text x="681" y="162" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-violet)">通告窗口 (16 位)</text>

  <rect x="394" y="174" width="172" height="28" rx="4" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="480" y="192" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">校验和 (16 位)</text>
  <rect x="566" y="174" width="172" height="28" rx="4" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="652" y="192" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">紧急指针 (16 位)</text>

  <rect x="394" y="202" width="344" height="28" rx="4" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-dasharray="4 3"/>
  <text x="566" y="220" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">选项 + 填充字节（0～40B，首部总长最大 60B）</text>

  <rect x="394" y="230" width="344" height="30" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-dasharray="4 3"/>
  <text x="566" y="249" text-anchor="middle" font-size="9" font-weight="600" fill="var(--svg-accent)">无边界字节流载荷</text>
</svg>`,
  },

  kp08: {
    title: 'C/S 模型解决通信会聚问题与“充当客户的服务器”依赖禁忌',
    note: '左半图对比双方同时互发消息的冲突风险与 C/S 常驻等待的可靠性优势；右半图展示文件服务器在响应客户时又作为时间服务器的客户，须严禁形成循环依赖死锁。',
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m08-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m08-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
  </defs>
  <rect width="760" height="250" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="190" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">① 通信会聚问题 → C/S 模型</text>

  <rect x="24" y="42" width="332" height="72" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
  <text x="190" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">反例：双方同时启动互发消息</text>
  <text x="190" y="84" text-anchor="middle" font-size="9" fill="var(--svg-ink)">未规定何时/谁先发起 → 时序错位、会聚不可靠</text>
  <text x="190" y="102" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">下层协议须自动应答，复杂度剧增</text>

  <rect x="24" y="132" width="332" height="96" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="190" y="155" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">正例：客户-服务器（C/S）</text>
  <rect x="44" y="170" width="96" height="38" rx="6" fill="var(--svg-accent-solid)"/>
  <text x="92" y="193" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">客户主动发起</text>
  <path d="M140 189 L226 189" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#np-m08-acc)"/>
  <rect x="232" y="170" width="104" height="38" rx="6" fill="var(--svg-ok-solid)"/>
  <text x="284" y="193" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">服务器常驻等待</text>

  <line x1="380" y1="22" x2="380" y2="230" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

  <text x="570" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-violet)">② 充当客户的服务器与循环依赖禁忌</text>

  <rect x="406" y="56" width="84" height="44" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <text x="448" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">终端客户</text>
  <path d="M490 78 L526 78" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" marker-end="url(#np-m08-acc)"/>

  <rect x="532" y="52" width="100" height="52" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
  <text x="582" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">文件服务器</text>
  <text x="582" y="92" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">兼作时间客户</text>
  <path d="M632 78 L658 78" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" marker-end="url(#np-m08-acc)"/>

  <rect x="664" y="56" width="76" height="44" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
  <text x="702" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">时间服务</text>

  <rect x="406" y="138" width="334" height="90" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.4"/>
  <text x="573" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">架构红线：严禁循环依赖死锁</text>
  <rect x="444" y="176" width="84" height="34" rx="6" fill="var(--svg-surface)" stroke="var(--svg-warn)"/>
  <text x="486" y="197" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">服务 A</text>
  <rect x="614" y="176" width="84" height="34" rx="6" fill="var(--svg-surface)" stroke="var(--svg-warn)"/>
  <text x="656" y="197" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">服务 B</text>
  <path d="M528 186 L608 186" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" marker-end="url(#np-m08-warn)"/>
  <path d="M614 200 L534 200" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" marker-end="url(#np-m08-warn)"/>
  <text x="571" y="180" text-anchor="middle" font-size="8" fill="var(--svg-warn)">互等应答</text>
</svg>`,
  },

  kp11: {
    title: '真并发（多核并行）vs 表面并发（单核时间分片轮转）时间轴',
    note: '多核并行在同一物理时刻同时执行多任务；单核表面并发依靠 OS 时间分片在任务间高速切换，宏观并发但伴随着上下文切换开销。',
    svg: `<svg viewBox="0 0 760 226" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="226" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">真正的并发（并行 Parallelism）vs 表面上的并发（时间分片 Concurrency）</text>

  <text x="22" y="64" font-size="10.5" font-weight="700" fill="var(--svg-ok)">① 真并发（多核并行）</text>
  <text x="22" y="88" font-size="9" fill="var(--svg-ink-muted)">CPU 核心 1</text>
  <rect x="148" y="72" width="460" height="24" rx="5" fill="var(--svg-ok-solid)"/>
  <text x="378" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">任务 A（物理同时运行）</text>
  <text x="22" y="118" font-size="9" fill="var(--svg-ink-muted)">CPU 核心 2</text>
  <rect x="148" y="102" width="460" height="24" rx="5" fill="var(--svg-accent-solid)"/>
  <text x="378" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">任务 B（物理同时运行）</text>
  <text x="676" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">零切换等待</text>

  <line x1="22" y1="138" x2="738" y2="138" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

  <text x="22" y="164" font-size="10.5" font-weight="700" fill="var(--svg-amber)">② 表面并发（单核分时）</text>
  <text x="22" y="188" font-size="9" fill="var(--svg-ink-muted)">单 CPU 核心</text>
  <rect x="148" y="172" width="90" height="26" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="193" y="189" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">任务 A</text>
  <rect x="242" y="172" width="90" height="26" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="287" y="189" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">任务 B</text>
  <rect x="336" y="172" width="90" height="26" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="381" y="189" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">任务 A</text>
  <rect x="430" y="172" width="90" height="26" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="475" y="189" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">任务 B</text>
  <rect x="524" y="172" width="84" height="26" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="566" y="189" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">任务 A</text>
  <text x="676" y="189" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-amber)">有切换开销</text>

  <text x="380" y="214" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">客户并发通常由 OS 天然支持；服务器并发必须由程序员显式编码实现以缩短多客户等待时延</text>
</svg>`,
  },

  kp12: {
    title: '多进程独立地址空间 vs 同进程多线程共享内存布局',
    note: '不同进程拥有相互隔离的全局变量与虚拟地址空间；同一进程内多线程共享代码段、全局变量与文件描述符表，仅私有各自栈（局部变量）与指令指针。',
    svg: `<svg viewBox="0 0 760 272" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="272" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="190" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">① 多进程模型（地址空间完全隔离）</text>

  <rect x="22" y="42" width="158" height="190" rx="8" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="101" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">进程 P1 (PID 100)</text>
  <rect x="34" y="76" width="134" height="32" rx="4" fill="var(--svg-accent-soft)"/>
  <text x="101" y="96" text-anchor="middle" font-size="9" fill="var(--svg-ink)">私有栈 (局部变量 i)</text>
  <rect x="34" y="114" width="134" height="32" rx="4" fill="var(--svg-warn-soft)"/>
  <text x="101" y="134" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">独立全局变量 sum</text>
  <rect x="34" y="152" width="134" height="32" rx="4" fill="var(--svg-surface-alt)"/>
  <text x="101" y="172" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">独立页表 / fd 表</text>
  <text x="101" y="214" text-anchor="middle" font-size="8.5" fill="var(--svg-accent)">指令指针 IP 1</text>

  <rect x="198" y="42" width="158" height="190" rx="8" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="277" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">进程 P2 (PID 101)</text>
  <rect x="210" y="76" width="134" height="32" rx="4" fill="var(--svg-accent-soft)"/>
  <text x="277" y="96" text-anchor="middle" font-size="9" fill="var(--svg-ink)">私有栈 (局部变量 i)</text>
  <rect x="210" y="114" width="134" height="32" rx="4" fill="var(--svg-warn-soft)"/>
  <text x="277" y="134" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">独立全局变量 sum</text>
  <rect x="210" y="152" width="134" height="32" rx="4" fill="var(--svg-surface-alt)"/>
  <text x="277" y="172" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">独立页表 / fd 表</text>
  <text x="277" y="214" text-anchor="middle" font-size="8.5" fill="var(--svg-accent)">指令指针 IP 2</text>

  <line x1="380" y1="22" x2="380" y2="250" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

  <text x="570" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">② 同进程多线程模型（共享全局与 fd）</text>
  <rect x="404" y="42" width="334" height="190" rx="8" fill="var(--svg-surface)" stroke="var(--svg-ok)" stroke-width="1.6"/>
  <text x="571" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">同一进程（共享虚拟地址空间）</text>

  <rect x="420" y="76" width="144" height="58" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="492" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">线程 T1 私有区</text>
  <text x="492" y="114" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">私有栈 (局部 i) · IP 1</text>

  <rect x="578" y="76" width="144" height="58" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
  <text x="650" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">线程 T2 私有区</text>
  <text x="650" y="114" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">私有栈 (局部 i) · IP 2</text>

  <rect x="420" y="148" width="302" height="68" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="571" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">共享区：全局变量 + 堆 + 代码段 + 文件描述符表</text>
  <text x="571" y="191" text-anchor="middle" font-size="9" fill="var(--svg-warn)">并发写共享变量须加互斥锁；单线程崩溃拖垮全进程</text>

  <text x="380" y="256" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">核心考点：线程最重要的私有状态是指令指针（Instruction Pointer）</text>
</svg>`,
  },

  kp15: {
    title: '用户空间应用、系统调用边界与内核 TCP/IP 协议栈架构',
    note: '应用程序位于用户地址空间，无法直接操作网卡或内核协议栈，必须通过受控的系统调用接口（混合方法：复用 6 个基本 I/O + 少量网络专用调用）陷入内核空间。',
    svg: `<svg viewBox="0 0 760 256" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="256" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">用户态与内核态边界：概念性规约 → 混合方法系统调用接口</text>

  <rect x="22" y="42" width="716" height="62" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="42" y="64" font-size="10" font-weight="700" fill="var(--svg-accent)">用户地址空间</text>
  <rect x="176" y="54" width="160" height="38" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="256" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">网络应用进程 1</text>
  <rect x="358" y="54" width="160" height="38" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
  <text x="438" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">网络应用进程 2</text>
  <rect x="540" y="54" width="176" height="38" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
  <text x="628" y="77" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">BSD Socket / Winsock</text>

  <rect x="22" y="114" width="716" height="38" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-dasharray="6 3"/>
  <text x="380" y="137" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">系统调用接口边界（权限检查 · 复用 6 个基本 I/O + 新增 socket/bind/listen/accept/connect）</text>

  <rect x="22" y="162" width="716" height="74" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="42" y="186" font-size="10" font-weight="700" fill="var(--svg-ok)">内核地址空间</text>
  <rect x="176" y="176" width="170" height="44" rx="6" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
  <text x="261" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">文件描述符与套接字层</text>
  <rect x="366" y="176" width="180" height="44" rx="6" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
  <text x="456" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">TCP / UDP / IP 协议栈</text>
  <rect x="566" y="176" width="150" height="44" rx="6" fill="var(--svg-ok-solid)"/>
  <text x="641" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">网卡驱动程序</text>
</svg>`,
  },

  kp17: {
    title: '进程文件描述符表（指针数组）映射内核套接字数据结构',
    note: '每个进程独占一张文件描述符表，普通文件与活动套接字共处其中（故同一进程内文件 fd 与套接字 fd 值绝不相同）；socket() 创建空结构后由 bind/connect 逐步补全五元组。',
    svg: `<svg viewBox="0 0 760 272" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m17-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m17-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
  </defs>
  <rect width="760" height="272" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">进程文件描述符表与内核套接字（Socket）数据结构映射</text>

  <rect x="28" y="46" width="210" height="202" rx="8" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.5"/>
  <text x="133" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">进程文件描述符表（指针数组）</text>

  <rect x="44" y="80" width="178" height="28" rx="4" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
  <text x="133" y="98" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">0 : 标准输入 stdin</text>
  <rect x="44" y="112" width="178" height="28" rx="4" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
  <text x="133" y="130" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">1 : 标准输出 stdout</text>
  <rect x="44" y="144" width="178" height="28" rx="4" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
  <text x="133" y="162" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">2 : 标准错误 stderr</text>
  <rect x="44" y="176" width="178" height="28" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="133" y="194" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">3 : 普通文件 (open)</text>
  <rect x="44" y="208" width="178" height="28" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
  <text x="133" y="226" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">4 : 活动套接字 (socket)</text>

  <path d="M222 190 L332 104" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" marker-end="url(#np-m17-acc)"/>
  <rect x="338" y="64" width="388" height="60" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
  <text x="532" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">内核文件表项（由 open() 创建）</text>
  <text x="532" y="108" text-anchor="middle" font-size="9" fill="var(--svg-ink)">含读写偏移量（支持 lseek）与 inode 指针 · 与 fd 4 绝不同值</text>

  <path d="M222 222 L332 192" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#np-m17-ok)"/>
  <rect x="338" y="140" width="388" height="110" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
  <text x="532" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">内核套接字数据结构（由 socket() 创建）</text>
  <text x="444" y="185" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">family: PF_INET</text>
  <text x="614" y="185" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">service: SOCK_STREAM</text>
  <text x="444" y="206" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">Local IP / port (bind 填)</text>
  <text x="614" y="206" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">Remote IP / port (connect 填)</text>
  <text x="532" y="232" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">引用计数 refcnt · 发送缓冲区 · 接收缓冲区</text>
</svg>`,
  },

  kp18: {
    title: 'struct sockaddr 与 struct sockaddr_in 16 字节内存对齐映射',
    note: '两个结构体总长严格相等（16 字节）且前 2 字节地址族偏移一致，因此可安全地将 (struct sockaddr *)&sin 强转传递给 bind/connect/accept。',
    svg: `<svg viewBox="0 0 760 232" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <rect width="760" height="232" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">16 字节内存对齐映射：通用 sockaddr vs TCP/IP 专用 sockaddr_in</text>

  <text x="22" y="54" font-size="9.5" fill="var(--svg-ink-muted)">偏移字节</text>
  <text x="150" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink-muted)">0..1 (2B)</text>
  <text x="242" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink-muted)">2..3 (2B)</text>
  <text x="382" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink-muted)">4..7 (4B)</text>
  <text x="606" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink-muted)">8..15 (8B)</text>

  <text x="22" y="92" font-size="10.5" font-weight="700" fill="var(--svg-accent)">sockaddr</text>
  <rect x="106" y="68" width="90" height="44" rx="5" fill="var(--svg-accent-solid)"/>
  <text x="151" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">sa_family</text>
  <rect x="200" y="68" width="538" height="44" rx="5" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
  <text x="469" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">sa_data[14]（14 字节泛化端点地址载荷）</text>

  <text x="22" y="156" font-size="10.5" font-weight="700" fill="var(--svg-ok)">sockaddr_in</text>
  <rect x="106" y="132" width="90" height="44" rx="5" fill="var(--svg-ok-solid)"/>
  <text x="151" y="151" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">sin_family</text>
  <text x="151" y="166" text-anchor="middle" font-size="8" fill="var(--svg-on-solid)">AF_INET</text>
  <rect x="200" y="132" width="88" height="44" rx="5" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
  <text x="244" y="151" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">sin_port</text>
  <text x="244" y="166" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">网络序 htons</text>
  <rect x="292" y="132" width="180" height="44" rx="5" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.4"/>
  <text x="382" y="151" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">sin_addr (s_addr)</text>
  <text x="382" y="166" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">网络序 IPv4 / INADDR_ANY</text>
  <rect x="476" y="132" width="262" height="44" rx="5" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-dasharray="4 3"/>
  <text x="607" y="151" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink-muted)">sin_zero[8]</text>
  <text x="607" y="166" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">memset/bzero 清零对齐</text>

  <rect x="22" y="192" width="716" height="26" rx="5" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="380" y="209" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">调用时安全强转：(struct sockaddr *)&amp;sin；长度传 sizeof(sin) = 16（注：早年 BSD 把首 2B 拆为 1B len + 1B family）</text>
</svg>`,
  },

  kp21: {
    title: '主机小端（Little Endian）vs 网络大端（Big Endian）内存布局',
    note: '大端高有效字节存低地址（TCP/IP 网络标准）；小端低有效字节存低地址（x86 默认）。课件经典示例：0x0002 若漏调 ntohs() 将被误读为 0x0200 = 512。',
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m21-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
  </defs>
  <rect width="760" height="250" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">字节序内存布局：16 位整数 0x0002（数值 2）误读为 512 &amp; 32 位 0x12345678</text>

  <rect x="22" y="44" width="336" height="90" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
  <text x="190" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">大端（Big Endian · 网络字节序标准）</text>
  <rect x="52" y="78" width="128" height="40" rx="5" fill="var(--svg-ok-solid)"/>
  <text x="116" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">地址 A : 0x00</text>
  <text x="116" y="110" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">高字节 MSB</text>
  <rect x="198" y="78" width="128" height="40" rx="5" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
  <text x="262" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">地址 A+1 : 0x02</text>
  <text x="262" y="110" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">低字节 LSB</text>

  <path d="M358 90 L398 90" fill="none" stroke="var(--svg-warn)" stroke-width="2" marker-end="url(#np-m21-warn)"/>
  <text x="378" y="82" text-anchor="middle" font-size="8" font-weight="700" fill="var(--svg-warn)">漏转</text>

  <rect x="404" y="44" width="334" height="90" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
  <text x="571" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">小端（Little Endian · 错读为 0x0200 = 512）</text>
  <rect x="434" y="78" width="128" height="40" rx="5" fill="var(--svg-surface)" stroke="var(--svg-warn)"/>
  <text x="498" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">地址 A : 0x00</text>
  <text x="498" y="110" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">当低字节读</text>
  <rect x="580" y="78" width="128" height="40" rx="5" fill="var(--svg-warn-solid)"/>
  <text x="644" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">地址 A+1 : 0x02</text>
  <text x="644" y="110" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">当高字节读!</text>

  <text x="22" y="162" font-size="10" font-weight="700" fill="var(--svg-ink)">32 位值 0x12345678 对比（地址递增方向 →）</text>
  <text x="22" y="188" font-size="9.5" font-weight="700" fill="var(--svg-ok)">大端（网络）</text>
  <rect x="116" y="170" width="56" height="28" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="144" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">0x12</text>
  <rect x="176" y="170" width="56" height="28" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="204" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">0x34</text>
  <rect x="236" y="170" width="56" height="28" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="264" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">0x56</text>
  <rect x="296" y="170" width="56" height="28" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
  <text x="324" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">0x78</text>

  <text x="394" y="188" font-size="9.5" font-weight="700" fill="var(--svg-accent)">小端（x86）</text>
  <rect x="488" y="170" width="56" height="28" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="516" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">0x78</text>
  <rect x="548" y="170" width="56" height="28" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="576" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">0x56</text>
  <rect x="608" y="170" width="56" height="28" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="636" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">0x34</text>
  <rect x="668" y="170" width="56" height="28" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
  <text x="696" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">0x12</text>

  <rect x="22" y="210" width="716" height="26" rx="5" fill="var(--svg-surface-alt)"/>
  <text x="380" y="227" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink-muted)">转换口诀：发前 htons / htonl，收后 ntohs / ntohl（s=16 位端口，l=32 位 IP 与 TIME 秒数）</text>
</svg>`,
  },

  kp47: {
    title: 'listen() 内核双队列（SYN 半连接队列 vs Accept 全连接队列）',
    note: '客户 SYN 到达后先进入 SYN 半连接队列（SYN-RCVD），收到第三次握手 ACK 后迁移至 Accept 全连接队列（ESTABLISHED），最终由服务端 accept() 出队返回新描述符。',
    svg: `<svg viewBox="0 0 760 248" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
  <defs>
    <marker id="np-m47-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
    <marker id="np-m47-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
  </defs>
  <rect width="760" height="248" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
  <text x="22" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">TCP listen(msock, backlog) 内核双队列与 Socket 缓冲流向</text>

  <rect x="22" y="72" width="114" height="72" rx="8" fill="var(--svg-accent-solid)"/>
  <text x="79" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">远程客户端</text>
  <text x="79" y="118" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">1. 发 SYN</text>
  <text x="79" y="133" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">3. 回 ACK</text>

  <path d="M136 108 L178 108" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#np-m47-acc)"/>

  <rect x="184" y="48" width="184" height="122" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
  <text x="276" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">① 半连接队列 (SYN)</text>
  <rect x="200" y="84" width="152" height="24" rx="4" fill="var(--svg-surface)" stroke="var(--svg-amber)"/>
  <text x="276" y="100" text-anchor="middle" font-size="9" fill="var(--svg-ink)">条目 A (SYN-RCVD)</text>
  <rect x="200" y="112" width="152" height="24" rx="4" fill="var(--svg-surface)" stroke="var(--svg-amber)"/>
  <text x="276" y="128" text-anchor="middle" font-size="9" fill="var(--svg-ink)">条目 B (SYN-RCVD)</text>
  <text x="276" y="156" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">上限受 tcp max syn backlog 控</text>

  <path d="M368 108 L408 108" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#np-m47-ok)"/>
  <text x="388" y="98" text-anchor="middle" font-size="8" font-weight="700" fill="var(--svg-ok)">ACK到</text>

  <rect x="414" y="48" width="184" height="122" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
  <text x="506" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">② 全连接队列 (Accept)</text>
  <rect x="430" y="84" width="152" height="24" rx="4" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
  <text x="506" y="100" text-anchor="middle" font-size="9" fill="var(--svg-ink)">连接 1 (ESTABLISHED)</text>
  <rect x="430" y="112" width="152" height="24" rx="4" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
  <text x="506" y="128" text-anchor="middle" font-size="9" fill="var(--svg-ink)">连接 2 (ESTABLISHED)</text>
  <text x="506" y="156" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">min(backlog, somaxconn)</text>

  <path d="M598 108 L636 108" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#np-m47-ok)"/>

  <rect x="642" y="72" width="96" height="72" rx="8" fill="var(--svg-violet-solid)"/>
  <text x="690" y="101" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">服务器应用</text>
  <text x="690" y="119" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">accept()</text>
  <text x="690" y="134" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">出队→ssock</text>

  <rect x="22" y="190" width="716" height="40" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
  <text x="380" y="214" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">用 ss -ltn 观察：Recv-Q = 当前全连接等待数，Send-Q = 生效 backlog 上限；SYN 泛洪攻击主要塞满左队列</text>
</svg>`,
  },
};

/**
 * 模块一至模块三（m1–m3）交互热点解析（100% 唯一、互不雷同）
 */
export const NODE_DETAILS_P1: Record<string, SvgNodeDetail[]> = {
  kp01: [
    { match: '应用层', title: '应用层与域名地址（DNS）', desc: '合并了 OSI 会话/表示/应用三层（HTTP/FTP/TELNET/SMTP/DNS/NFS/SNMP）；域名便于记忆但不能直接路由。' },
    { match: '传输层', title: '传输层与 TCP 段', desc: '提供端到端进程间传输（TCP 段或 UDP 数据报），靠 16 位端口号定位主机内具体进程。' },
    { match: 'IP 层', title: 'IP 层与逻辑地址', desc: '负责跨网络路由转发 IP 分组，配套 ICMP 差错报告与 ARP/RARP 地址解析协议。' },
    { match: '数据链路', title: '数据链路层与以太网帧', desc: '加帧头与校验尾形成以太网帧（数据载荷 40～1500 字节），靠 48 位 MAC 完成局域网局部寻址。' },
  ],
  kp02: [
    { match: 'A 类', title: 'A 类地址（0～126）', desc: '首比特固定 0，7 位 NetID 仅约 128 个网络，24 位 HostID 支持单网超 400 万台主机（127 为环回保留）。' },
    { match: 'B 类', title: 'B 类地址（128～191）', desc: '首两位固定 10，网络号与主机号各占余下 14/16 位，适合大型企业与高校校园网。' },
    { match: 'C 类', title: 'C 类地址（192～223）', desc: '首三位固定 110，网络数量超 200 万个，每网最多 254 台可用主机（扣除全 0 与全 1）。' },
    { match: 'D 类', title: 'D 类组播地址（224～239）', desc: '首四位固定 1110，余下 28 位标识组播组，不区分网络号与主机号，仅支持 UDP 组播通信。' },
    { match: 'CIDR', title: 'CIDR 无类域间路由', desc: '用“IP/前缀位数”（如 /25）灵活划分网络边界，有效消除传统分类地址浪费并支持路由聚合。' },
  ],
  kp03: [
    { match: '熟知端口', title: '熟知端口（0～1023）', desc: '由 IANA 统一控制，Linux 普通用户无权绑定，故实验测试 ./UDPtimed 9000 须改用高端口。' },
    { match: '注册端口', title: '注册端口（1024～49151）', desc: '不由 IANA 强制控制但经其登记，常见数据库、Web 框架及课堂实验端口（如 8000/8080）。' },
    { match: '动态/私有', title: '动态/私有端口（49152～65535）', desc: '客户端调 connect() 时由操作系统自动选取的不冲突临时源端口。' },
    { match: '五元组', title: '通信五元组唯一键', desc: '内核按（协议, 本地IP, 本地端口, 远程IP, 远程端口）区分成千上万条并发会话。' },
  ],
  kp04: [
    { match: 'UDP 首部', title: 'UDP 8 字节极简首部', desc: '仅源端口、目的端口、长度与校验和 4 个 16 位字段，无序号、无窗口、无连接状态开销。' },
    { match: '伪首部', title: 'UDP 伪首部校验和', desc: '计算校验和时临时纳入 12B 伪首部（源/目的IP、协议号17、UDP长度），防跨主机错递。' },
    { match: '序列号', title: 'TCP 32 位按字节序列号', desc: '为发送的每个字节独立编号（非报文个数），接收端据此排序重组与去重。' },
    { match: '控制码位', title: 'TCP 6 个控制标志位', desc: 'URG（紧急）、ACK（确认）、PSH（推送）、RST（复位）、SYN（建连）、FIN（挥手关连）。' },
    { match: '通告窗口', title: 'TCP 16 位通告窗口', desc: '接收方借此向发送方通告剩余接收缓存大小，实现端到端滑动窗口流量控制。' },
  ],
  kp06: [
    { match: '被动打开', title: '服务器被动打开：socket→bind→listen', desc: '依次创建监听套接字、绑定熟知端口并置为 LISTEN 监听态，准备接纳外来 SYN。' },
    { match: 'SYN J', title: '第 1 次握手：SYN J', desc: '客户端阻塞调用 connect() 主动打开，发送随机初始序列号 J。' },
    { match: 'SYN K', title: '第 2 次握手：SYN K, ack J+1', desc: '服务器合并回复自身初始序号 K 与对客户 SYN 的确认 J+1，节省一次 RTT。' },
    { match: 'ack K+1', title: '第 3 次握手：ack K+1', desc: '确认服务器序号 K 后连接正式建立，服务端 accept() 返回新连接套接字。' },
    { match: 'EOF', title: '被动关闭方的 EOF 信号', desc: '对端发来 FIN 后，本端 read()/recv() 返回 0（而非 -1），提示应用收尾并调用 close()。' },
  ],
  kp07: [
    { match: 'FIN-WAIT-1', title: 'FIN-WAIT-1 主动发起关闭', desc: '调用 close() 或 shutdown(SHUT_WR) 发出 FIN 后进入，等待对端返回 ACK。' },
    { match: 'FIN-WAIT-2', title: 'FIN-WAIT-2 半关闭等待', desc: '对方已确认我方 FIN，此时我方不再发数据，但仍可继续收完对方剩余响应。' },
    { match: 'TIME_WAIT', title: 'TIME_WAIT 保持 2MSL', desc: '防止末次 ACK 丢失需重传，并让旧连接残留迟到包在网络消亡；重启可加 SO_REUSEADDR。' },
    { match: 'CLOSE-WAIT', title: 'CLOSE-WAIT 排错信号', desc: '被动方收到 FIN 后若应用层忘记调 close()，连接将长期滞留 CLOSE-WAIT 泄漏句柄。' },
    { match: 'LAST-ACK', title: 'LAST-ACK 末次等待', desc: '被动方调用 close() 发出 FIN 后等待原主动方最后一次 ACK，收到即彻底进入 CLOSED。' },
  ],
  kp08: [
    { match: '反例', title: '双端互发的会聚困境', desc: 'TCP/IP 不规定何时及由谁发起会话，双方同时互发消息极易错位并迫使下层协议自动应答。' },
    { match: '正例', title: 'C/S 单向发起会聚', desc: '让服务器先启动并常驻等待、客户按需联系，极大提升会聚可靠性并简化协议栈。' },
    { match: '文件服务器', title: '角色的相对性', desc: '同一程序面向终端是服务器，向时间服务查询时间戳时即转为客户身份。' },
    { match: '循环依赖', title: '严禁服务器循环依赖', desc: 'A 等 B 应答而 B 又在等 A 应答会引发跨进程分布式永久死锁，架构设计必须杜绝。' },
  ],
  kp11: [
    { match: '真并发', title: '多核真并发（Parallelism）', desc: '依靠多处理器核心在同一物理瞬间真正并行执行多条指令流，无单核轮转等待。' },
    { match: '表面并发', title: '单核表面并发（Concurrency）', desc: '通过 OS 时间分片机制在单 CPU 上高速交替切换，宏观呈并行效果但带切换开销。' },
  ],
  kp12: [
    { match: '多进程模型', title: '多进程独立地址空间', desc: '各进程拥有独立页表、私有栈与全局变量副本，健壮性高但切换虚拟地址空间代价昂贵。' },
    { match: '线程 T1', title: '线程私有栈与指令指针', desc: '同一函数并发执行时局部变量各有一份私有副本，最核心私有状态是指令指针。' },
    { match: '共享区', title: '同进程线程共享区', desc: '共享代码段、堆、全局变量与文件描述符表，读写共享变量必须加互斥锁防止竞态。' },
  ],
  kp13: [
    { match: '父分支', title: 'fork() 父进程分支（pid > 0）', desc: '返回新建子进程 PID 以便管理与 waitpid 回收；父进程保留循环继续 accept 新连接。' },
    { match: '子分支', title: 'fork() 子进程分支（pid == 0）', desc: '继承调用前已打开的文件与套接字描述符引用，但拥有独立的全局变量逻辑副本。' },
    { match: 'exec 替换', title: 'exec 替换映像不改 PID', desc: '抛弃旧正文/数据/堆/栈载入全新可执行文件，PID 保持不变；成功永不返回，失败返 -1。' },
  ],
  kp15: [
    { match: '用户地址空间', title: '用户态应用与 API 库', desc: '应用程序通过 BSD Socket 或 Winsock 封装发起网络请求，无权直接访问内核协议结构。' },
    { match: '系统调用接口', title: '受控系统调用边界', desc: '只传递控制权并实施权限检查；BSD 采用混合方法，复用 6 个基本 I/O 并补充必要新调用。' },
    { match: '内核地址空间', title: '内核协议栈与网卡驱动', desc: 'TCP/UDP/IP 协议栈与套接字缓冲区均驻留内核，由 OS 统一调度与隔离保护。' },
  ],
  kp17: [
    { match: '普通文件', title: 'open() 返回普通文件描述符', desc: '指向内核文件表项，维护当前读写位置偏移量，支持 lseek() 随机定位。' },
    { match: '活动套接字', title: 'socket() 返回套接字描述符', desc: '与普通文件共用同一张进程描述符表，因此整数值绝不重复，且流式套接字不可 lseek。' },
    { match: '内核套接字数据结构', title: '按步填充的内核套接字结构', desc: '创建时仅填协议族与服务类型，本地/远端 IP 与端口由后续 bind/connect/accept 写入。' },
  ],
  kp18: [
    { match: 'sa_family', title: '通用 sockaddr 对齐头部', desc: '占前 2 字节存储地址族（如 AF_INET），与 sockaddr_in 首字段内存偏移严格吻合。' },
    { match: 'sin_port', title: 'sin_port（网络序 16 位）', desc: '存储端口时必须经 htons() 转为大端网络字节序（若来自 s_port 则已是网络序）。' },
    { match: 'sin_addr', title: 'sin_addr.s_addr（32 位 IPv4）', desc: '服务端多网卡常填 INADDR_ANY，客户端填 `inet_pton()` 或 `gethostbyname()` 解析出的二进制 IP。' },
    { match: 'sin_zero', title: 'sin_zero[8] 填充清零', desc: '凑足 16 字节与通用 struct sockaddr 等长，填充前务必先 memset(&sin, 0, sizeof(sin))。' },
  ],
  kp19: [
    { match: 'accept()', title: 'accept() 分离监听与连接套接字', desc: '从全连接队列取走已完成握手的连接并返回全新描述符 ssock，原 msock 继续监听。' },
    { match: 'connect()', title: 'connect() 主动建连四任务', desc: '校验有效未连 → 填远端地址 → 自动选临时端口与出口 IP → 触发三次握手。' },
    { match: 'recvfrom()', title: 'UDP recvfrom() 带回源地址', desc: '收报同时记录客户 IP 和端口到 from 参数，供服务器原路 sendto() 应答且保留报文边界。' },
  ],
  kp21: [
    { match: '大端', title: '大端（Big Endian 网络标准）', desc: '高有效字节存于低内存地址 A，所有 TCP/IP 协议首部多字节字段均须采用此顺序。' },
    { match: '小端', title: '小端（Little Endian 误读陷阱）', desc: 'x86 主机低有效字节存低地址；若接收 0x0002 后漏调 ntohs() 会误解为 0x0200 = 512。' },
    { match: '0x12345678', title: '32 位长整型转换对照', desc: 'IPv4 地址与 TIME 32 位秒数须成对调用 htonl()/ntohl()，确保跨架构字节顺序完全一致。' },
  ],
  kp47: [
    { match: '半连接队列', title: 'SYN 半连接队列（SYN-RCVD）', desc: '存放已收 SYN 并发出 SYN+ACK 的未完成握手连接；SYN Flood 攻击专攻打满该队列。' },
    { match: '全连接队列', title: 'Accept 全连接队列（ESTABLISHED）', desc: '存放已完成三次握手等待 accept() 取走的连接，实际容量取 listen backlog 与 somaxconn 最小值。' },
    { match: '服务器应用', title: 'accept() 消费全连接', desc: '每次调用从全连接队列头部摘取 1 条连接并分配新描述符 ssock 交付业务处理。' },
  ],
};
