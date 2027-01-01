import type { SvgDiagramItem } from '@/types/subject';

/**
 * 新增 14 张静态原理架构 SVG 图解（严格使用 tokens.css 中定义的 --svg-* 语义变量，零硬编码色值）
 * 覆盖：Traceroute/TTL、三大畸形包 DoS、32 位内存布局、堆 UAF/整型溢出、格式化字符串、
 * SQL AST 变造、IDN/网页木马、Rootkit Hook、彩虹表链、Linux shadow 结构、移动蜜罐/Android、
 * 漏洞生命周期、嗅探 BPF/交换网、NOP Sled + ROP 绕过 DEP/NX
 */
export const EXTRA_KP_SVGS: Record<string, SvgDiagramItem> = {
  kp07: {
    title: '原理图解：Traceroute 逐跳递增 TTL 触发 ICMP 超时探测网络拓扑',
    note: 'Linux 默认发 UDP 高端口、Windows tracert 默认发 ICMP Echo；每经过一台三层路由器 TTL 减 1，归零时回发 ICMP Time Exceeded 暴露沿途节点 IP。',
    svg: `<svg viewBox="0 0 760 242" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ek-b07" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
        <marker id="nsa-ek-a07" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-amber-solid)"/></marker>
      </defs>
      <rect width="760" height="242" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">Traceroute / tracert 拓扑发现机理（TTL 逐跳归零）</text>

      <rect x="20" y="64" width="112" height="72" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="76" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">探测源主机</text>
      <text x="76" y="116" text-anchor="middle" font-size="9" fill="var(--svg-ink)">TTL=1, 2, 3</text>

      <rect x="196" y="64" width="114" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <text x="253" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">第 1 跳路由 R1</text>
      <text x="253" y="114" text-anchor="middle" font-size="9" fill="var(--svg-amber)">TTL: 1 → 0 丢包</text>

      <rect x="378" y="64" width="114" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <text x="435" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">第 2 跳路由 R2</text>
      <text x="435" y="114" text-anchor="middle" font-size="9" fill="var(--svg-amber)">TTL: 2→1→0 丢包</text>

      <rect x="560" y="64" width="178" height="72" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="649" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">目标主机 (TTL=3)</text>
      <text x="649" y="114" text-anchor="middle" font-size="9" fill="var(--svg-ink)">回 Port Unreachable / Reply</text>

      <path d="M132 82 L190 82" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ek-b07)"/>
      <text x="161" y="75" text-anchor="middle" font-size="8.5" fill="var(--svg-accent)">TTL=1</text>
      <path d="M196 116 L138 116" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#nsa-ek-a07)"/>
      <text x="167" y="148" text-anchor="middle" font-size="8.2" fill="var(--svg-amber)">ICMP Time Exceeded (R1)</text>

      <path d="M310 82 L372 82" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ek-b07)"/>
      <text x="341" y="75" text-anchor="middle" font-size="8.5" fill="var(--svg-accent)">TTL=2</text>
      <path d="M378 164 L106 164 L106 140" fill="none" stroke="var(--svg-amber)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#nsa-ek-a07)"/>
      <text x="276" y="177" text-anchor="middle" font-size="8.5" fill="var(--svg-amber)">ICMP Time Exceeded (R2 IP 暴露)</text>

      <path d="M492 82 L554 82" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ek-b07)"/>
      <text x="523" y="75" text-anchor="middle" font-size="8.5" fill="var(--svg-accent)">TTL=3</text>

      <rect x="20" y="192" width="720" height="34" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="213" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink)">穿透技巧：防火墙拦默认 UDP/ICMP 时改用 traceroute -S -p53 或 -T -p443 ｜ 防御：限 ICMP/UDP 响应、Snort、RotoRouter</text>
    </svg>`,
  },

  kp14: {
    title: '报文结构对照：三大畸形包 DoS（死 Ping / Teardrop / Land）',
    note: '一眼看穿三类畸形报文漏洞点：死 Ping 重组总长超 65535B；Teardrop 分片偏移重叠诱发负长度计算；Land 令源 IP = 目的 IP 形成自环空连接。',
    svg: `<svg viewBox="0 0 760 256" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="256" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">三大经典协议畸形 DoS 报文首部构造对照</text>

      <rect x="20" y="46" width="228" height="156" rx="9" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="134" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-warn)">① 死 Ping (Ping of Death)</text>
      <rect x="34" y="88" width="144" height="32" rx="5" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="106" y="108" text-anchor="middle" font-size="9" fill="var(--svg-ink)">分片 1..k (0 .. 65520 B)</text>
      <rect x="180" y="88" width="54" height="32" rx="5" fill="var(--svg-warn-solid)"/>
      <text x="207" y="108" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-on-solid)">+40 B</text>
      <text x="134" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">总长 65560 &gt; 65535 B!</text>
      <text x="134" y="164" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">超 IPv4 上限 (2<tspan font-size="6.5" dy="-2.5">16</tspan><tspan dy="2.5">−1)</tspan></text>
      <text x="134" y="183" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">早期缓冲区分配溢出崩溃</text>

      <rect x="266" y="46" width="228" height="156" rx="9" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="380" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">② 泪滴攻击 (Teardrop)</text>
      <rect x="282" y="88" width="194" height="24" rx="4" fill="var(--svg-surface)" stroke="var(--svg-amber)"/>
      <text x="379" y="104" text-anchor="middle" font-size="9" fill="var(--svg-ink)">分片 1：偏移 0 — 36 字节</text>
      <rect x="356" y="118" width="68" height="24" rx="4" fill="var(--svg-warn-solid)"/>
      <text x="390" y="134" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-on-solid)">24–27 重叠</text>
      <text x="380" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">重叠分片 → 负长度下溢</text>
      <text x="380" y="183" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">防御：打补丁 + 防火墙先重组</text>

      <rect x="512" y="46" width="228" height="156" rx="9" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.6"/>
      <text x="626" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-violet)">③ Land 攻击（自环 SYN）</text>
      <rect x="528" y="88" width="196" height="54" rx="6" fill="var(--svg-surface)" stroke="var(--svg-violet)"/>
      <text x="626" y="106" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-warn)">Src = VictimIP:80</text>
      <text x="626" y="122" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-warn)">Dst = VictimIP:80</text>
      <text x="626" y="136" text-anchor="middle" font-size="8.5" fill="var(--svg-violet)">TCP Flags = SYN</text>
      <text x="626" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">自己向自己发 SYN-ACK 死环</text>
      <text x="626" y="183" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">防御：丢弃源=目的异常包</text>

      <rect x="20" y="216" width="720" height="26" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="233" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">速记口诀：死 Ping 超 64K · 泪滴分片有重叠 · Land 源目同地址自己打自己</text>
    </svg>`,
  },

  kp17: {
    title: '内存布局图解：32 位 Windows 进程虚拟地址空间（堆↑ / 栈↓ / PEB / TEB）',
    note: '低地址依次为 Text、Data、BSS、向高地址生长的堆、系统 DLL、向低地址生长的栈、PEB/TEB（0x7FFFFFFF 以下）及内核空间（0x80000000 以上）。',
    svg: `<svg viewBox="0 0 760 278" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ek-g17" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
        <marker id="nsa-ek-r17" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
      </defs>
      <rect width="760" height="278" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">32 位进程 4 GB 虚拟内存映像分布（低地址 0x00000000 → 高地址 0xFFFFFFFF）</text>

      <rect x="20" y="54" width="76" height="122" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="58" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">代码段</text>
      <text x="58" y="124" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">.text</text>
      <text x="58" y="142" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">只读可执行</text>

      <rect x="100" y="54" width="84" height="122" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="142" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">数据/BSS</text>
      <text x="142" y="124" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">.data/.bss</text>
      <text x="142" y="142" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">全局变量</text>

      <rect x="188" y="54" width="122" height="122" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="249" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">堆 (Heap)</text>
      <text x="249" y="116" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">malloc / new[5]</text>
      <text x="249" y="133" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">进程共享·手释放</text>
      <path d="M210 156 L288 156" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#nsa-ek-g17)"/>
      <text x="249" y="170" text-anchor="middle" font-size="8" font-weight="700" fill="var(--svg-ok)">向高地址生长</text>

      <rect x="314" y="54" width="76" height="122" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)" stroke-dasharray="4 3"/>
      <text x="352" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink-muted)">共享库</text>
      <text x="352" y="126" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">DLL/libc</text>

      <rect x="394" y="54" width="122" height="122" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="455" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">栈 (Stack)</text>
      <text x="455" y="116" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">局部变量 / 指针 p</text>
      <text x="455" y="133" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">线程独享·自动管</text>
      <path d="M496 156 L418 156" fill="none" stroke="var(--svg-warn)" stroke-width="2" marker-end="url(#nsa-ek-r17)"/>
      <text x="455" y="170" text-anchor="middle" font-size="8" font-weight="700" fill="var(--svg-warn)">向低地址生长</text>

      <rect x="520" y="54" width="102" height="122" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <text x="571" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">PEB / TEB</text>
      <text x="571" y="116" text-anchor="middle" font-size="8" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">0x7FFDF000</text>
      <text x="571" y="132" text-anchor="middle" font-size="8" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">0x7FFDE000</text>
      <text x="571" y="150" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">&lt; 0x7FFFFFFF</text>

      <rect x="626" y="54" width="114" height="122" rx="6" fill="var(--svg-violet-solid)"/>
      <text x="683" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">内核空间</text>
      <text x="683" y="124" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono,monospace" fill="var(--svg-on-solid)">&gt;= 0x80000000</text>
      <text x="683" y="142" text-anchor="middle" font-size="8" fill="var(--svg-on-solid)">Ring 0 保护区</text>

      <text x="20" y="196" font-size="8.5" font-family="JetBrains Mono,monospace" fill="var(--svg-ink-muted)">0x00000000</text>
      <text x="615" y="196" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono,monospace" fill="var(--svg-ink-muted)">0x80000000 边界</text>
      <text x="740" y="196" text-anchor="end" font-size="8.5" font-family="JetBrains Mono,monospace" fill="var(--svg-ink-muted)">0xFFFFFFFF</text>

      <rect x="20" y="212" width="720" height="50" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="380" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">课件必考原题：void f() { int *p = new int[5]; }</text>
      <text x="380" y="250" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">指针变量 p 位于【栈空间】，5 个 int 动态数组位于【堆空间】→ 同时使用了栈与堆，释放必须用 delete[] p</text>
    </svg>`,
  },

  kp21: {
    title: '原理图解：堆 Use-After-Free（UAF）悬空指针复用 & 整型溢出回绕',
    note: '上层演示 free(o) 后指针未置 NULL，攻击者重新申请同尺寸堆块伪造函数指针实现劫持；下层演示 16 位 short 0x8000 × 2 溢出归零诱发 malloc(0)。',
    svg: `<svg viewBox="0 0 760 282" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ek-r21" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
      </defs>
      <rect width="760" height="282" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-warn)">① 堆 Use-After-Free（UAF）悬空指针复用劫持</text>

      <rect x="20" y="44" width="154" height="72" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="97" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">1. malloc(Obj)</text>
      <text x="97" y="88" text-anchor="middle" font-size="9" fill="var(--svg-ink)">指针 o 指向堆块 H</text>
      <text x="97" y="104" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">内含虚函数指针 fn</text>

      <path d="M174 80 L202 80" fill="none" stroke="var(--svg-warn)" stroke-width="2" marker-end="url(#nsa-ek-r21)"/>

      <rect x="208" y="44" width="156" height="72" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <text x="286" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">2. free(o) 未置 NULL</text>
      <text x="286" y="88" text-anchor="middle" font-size="9" fill="var(--svg-ink)">堆块 H 进入空闲链</text>
      <text x="286" y="104" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">o 成为悬空指针！</text>

      <path d="M364 80 L392 80" fill="none" stroke="var(--svg-warn)" stroke-width="2" marker-end="url(#nsa-ek-r21)"/>

      <rect x="398" y="44" width="166" height="72" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="481" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">3. 同尺寸堆占位</text>
      <text x="481" y="88" text-anchor="middle" font-size="9" fill="var(--svg-ink)">攻击者再申请拿回块 H</text>
      <text x="481" y="104" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">写入恶意 fn = exploit</text>

      <path d="M564 80 L592 80" fill="none" stroke="var(--svg-warn)" stroke-width="2" marker-end="url(#nsa-ek-r21)"/>

      <rect x="598" y="44" width="142" height="72" rx="8" fill="var(--svg-warn-solid)"/>
      <text x="669" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">4. o-&gt;fn() 触发</text>
      <text x="669" y="90" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">解引用被污染的块 H</text>
      <text x="669" y="106" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">直接劫持控制流</text>

      <line x1="20" y1="138" x2="740" y2="138" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="162" font-size="12" font-weight="700" fill="var(--svg-amber)">② 整型溢出三类代表例（定长补码截断 / 回绕 / 符号误解）</text>

      <rect x="20" y="178" width="228" height="82" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="134" y="200" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">宽度溢出（高位截断）</text>
      <text x="134" y="220" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-accent)">int a = 0x0079786c</text>
      <text x="134" y="240" text-anchor="middle" font-size="9" fill="var(--svg-warn)">short=0x786c · char=0x6c ("lxy")</text>

      <rect x="266" y="178" width="228" height="82" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="380" y="200" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">运算溢出（16 位取模回绕）</text>
      <text x="380" y="220" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">0x8000 × 2 = 0x10000</text>
      <text x="380" y="240" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">截断为 0x0000 → malloc(0)!</text>

      <rect x="512" y="178" width="228" height="82" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="626" y="200" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">符号溢出（有/无符号混用）</text>
      <text x="626" y="220" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">len = -1  (&lt;= 64 通过!)</text>
      <text x="626" y="240" text-anchor="middle" font-size="9" fill="var(--svg-warn)">转无符号变 0xFFFFFFFF 越界拷贝</text>
    </svg>`,
  },

  kp22: {
    title: '内存布局图解：格式化字符串漏洞（%p 栈窥探 & %n 任意地址写入）',
    note: 'printf 不核验占位符与实参数量匹配：多个 %p/%x 会沿着高地址持续读取栈内存（泄露 Canary/基址），%n 则把已打印字符数写入指针所指目标地址。',
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ek-r22" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
      </defs>
      <rect width="760" height="250" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">危险调用 printf("%.20x%n", 0x1234, &amp;bytesFormatted) 栈解析示意</text>

      <rect x="20" y="58" width="132" height="78" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="86" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">参数 1：format</text>
      <text x="86" y="104" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">"%.20x%n"</text>
      <text x="86" y="122" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">低地址栈顶</text>

      <rect x="166" y="58" width="128" height="78" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="230" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">参数 2：整数值</text>
      <text x="230" y="104" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">0x1234</text>
      <text x="230" y="122" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">输出补零至 20 字符</text>

      <rect x="308" y="58" width="160" height="78" rx="8" fill="var(--svg-warn-solid)"/>
      <text x="388" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">参数 3：%n 目标指针</text>
      <text x="388" y="104" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-on-solid)">&amp;bytesFormatted</text>
      <text x="388" y="122" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">直接写入数值 20!</text>

      <rect x="482" y="58" width="128" height="78" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-dasharray="4 3"/>
      <text x="546" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">额外栈数据</text>
      <text x="546" y="104" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">Canary / 旧 EBP</text>
      <text x="546" y="122" text-anchor="middle" font-size="8" fill="var(--svg-warn)">多写 %p 会越界泄露!</text>

      <rect x="624" y="58" width="116" height="78" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="682" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-violet)">返回地址</text>
      <text x="682" y="104" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">RET / GOT 表项</text>
      <text x="682" y="122" text-anchor="middle" font-size="8" fill="var(--svg-warn)">%n 可篡改靶点</text>

      <path d="M86 156 L682 156" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" marker-end="url(#nsa-ek-r22)"/>
      <text x="380" y="172" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">占位符驱动指针沿栈向高地址递增（无参数个数边界校验）</text>

      <rect x="20" y="192" width="720" height="40" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">唯一正确修复：严禁 printf(userInput)，永远使用显式固定格式串 printf("%s", userInput)</text>
    </svg>`,
  },

  kp25: {
    title: '原理图解：SQL 注入语法树（AST）变造 vs 预编译参数化固化',
    note: '动态字符串拼接允许单引号与 OR 关键字改写 SQL 抽象语法树结构使其恒真；PreparedStatement 预编译先锁死 AST，外部输入仅能填入叶子字面量节点。',
    svg: `<svg viewBox="0 0 760 278" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="278" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">SQL 注入本质对比：语法树（AST）结构被篡改 vs 预编译 AST 彻底固化</text>

      <rect x="20" y="46" width="228" height="176" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="134" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">① 正常查询 WHERE 子树</text>
      <rect x="102" y="88" width="64" height="28" rx="5" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="134" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">AND</text>
      <line x1="118" y1="116" x2="80" y2="148" stroke="var(--svg-border)"/>
      <line x1="150" y1="116" x2="188" y2="148" stroke="var(--svg-border)"/>
      <rect x="36" y="148" width="88" height="36" rx="5" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="80" y="170" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">user = 'alice'</text>
      <rect x="142" y="148" width="90" height="36" rx="5" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="187" y="170" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">passwd = '***'</text>
      <text x="134" y="206" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">必须同时满足用户名与密码</text>

      <rect x="266" y="46" width="228" height="176" rx="9" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="380" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">② 注入后 AST 变造（恒真!）</text>
      <rect x="348" y="88" width="64" height="28" rx="5" fill="var(--svg-warn-solid)"/>
      <text x="380" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">OR</text>
      <line x1="364" y1="116" x2="324" y2="148" stroke="var(--svg-warn)"/>
      <line x1="396" y1="116" x2="436" y2="148" stroke="var(--svg-warn)"/>
      <rect x="280" y="148" width="88" height="36" rx="5" fill="var(--svg-surface)" stroke="var(--svg-warn)"/>
      <text x="324" y="170" text-anchor="middle" font-size="8.2" fill="var(--svg-ink)">user='huang'</text>
      <rect x="386" y="148" width="96" height="36" rx="5" fill="var(--svg-warn-solid)"/>
      <text x="434" y="170" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-on-solid)">'1'='1' (永真)</text>
      <text x="380" y="206" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-warn)">密码校验被短路绕过！</text>

      <rect x="512" y="46" width="228" height="176" rx="9" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="626" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">③ 预编译参数化（锁死 AST）</text>
      <rect x="594" y="88" width="64" height="28" rx="5" fill="var(--svg-ok-solid)"/>
      <text x="626" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">AND</text>
      <line x1="610" y1="116" x2="572" y2="148" stroke="var(--svg-ok)"/>
      <line x1="642" y1="116" x2="680" y2="148" stroke="var(--svg-ok)"/>
      <rect x="524" y="148" width="96" height="36" rx="5" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
      <text x="572" y="164" text-anchor="middle" font-size="8" fill="var(--svg-ok)">user = ? 字面量</text>
      <text x="572" y="177" text-anchor="middle" font-size="7.5" fill="var(--svg-ink-muted)">"huang' OR '1'='1"</text>
      <rect x="634" y="148" width="94" height="36" rx="5" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
      <text x="681" y="170" text-anchor="middle" font-size="8.5" fill="var(--svg-ok)">passwd = ?</text>
      <text x="626" y="206" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">仅查无此用户名，注入失效</text>

      <rect x="20" y="236" width="720" height="28" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="254" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink)">核心原则：PreparedStatement 让“代码结构”先编译成型，“用户输入”永远只能当数据叶子绑定</text>
    </svg>`,
  },

  kp29: {
    title: '原理图解：IDN 同形异义 URL（Punycode）钓鱼与多层 iframe 网页挂马链',
    note: '上层对比视觉相同但 Unicode 码点不同的假域名（xn-- Punycode）；下层展示被攻陷门户通过多层零像素 iframe 静默加载浏览器 Exploit 释放木马。',
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ek-r29" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
      </defs>
      <rect width="760" height="250" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">① IDN 同形异义域名欺骗（RFC 3492 Punycode 编码原理）</text>

      <rect x="20" y="42" width="228" height="60" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="134" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">真实官方域名（拉丁字母 a）</text>
      <text x="134" y="88" text-anchor="middle" font-size="10" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">paypal.com (U+0061)</text>

      <rect x="266" y="42" width="228" height="60" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="380" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">视觉假冒域名（西里尔字母 а）</text>
      <text x="380" y="88" text-anchor="middle" font-size="10" font-family="JetBrains Mono,monospace" fill="var(--svg-warn)">pаypal.com (U+0430)</text>

      <rect x="512" y="42" width="228" height="60" rx="8" fill="var(--svg-warn-solid)"/>
      <text x="626" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">真实 Punycode DNS 解析</text>
      <text x="626" y="88" text-anchor="middle" font-size="10" font-family="JetBrains Mono,monospace" fill="var(--svg-on-solid)">xn--pypal-4ve.com</text>

      <line x1="20" y1="120" x2="740" y2="120" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="144" font-size="12" font-weight="700" fill="var(--svg-amber)">② 网页木马（Drive-by Download）多层隐藏 iframe 感染链</text>

      <rect x="20" y="160" width="160" height="66" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="100" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">受害者正常浏览器</text>
      <text x="100" y="206" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">无下载确认·直接浏览</text>

      <path d="M180 193 L206 193" fill="none" stroke="var(--svg-warn)" stroke-width="2" marker-end="url(#nsa-ek-r29)"/>

      <rect x="212" y="160" width="160" height="66" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="292" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">被黑门户站挂马</text>
      <text x="292" y="206" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">0×0 隐藏 &lt;iframe&gt;</text>

      <path d="M372 193 L398 193" fill="none" stroke="var(--svg-warn)" stroke-width="2" marker-end="url(#nsa-ek-r29)"/>

      <rect x="404" y="160" width="160" height="66" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="484" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">网马漏洞分发页</text>
      <text x="484" y="206" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">MS06-014 / MS07-017</text>

      <path d="M564 193 L590 193" fill="none" stroke="var(--svg-warn)" stroke-width="2" marker-end="url(#nsa-ek-r29)"/>

      <rect x="596" y="160" width="144" height="66" rx="8" fill="var(--svg-warn-solid)"/>
      <text x="668" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">静默落地木马</text>
      <text x="668" y="206" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">靠沙箱/补丁阻断</text>
    </svg>`,
  },

  kp34: {
    title: '架构图解：Rootkit 三大层级与内核 Hook 拦截链示意图',
    note: 'Hook 本质相当于调用路径上的中间人；涵盖应用级工具替换、内核级 Inline/SSDT/IDT Hook（过滤 getdents64 隐藏文件、摘除模块链表）与硬件级 BIOS Bootkit。',
    svg: `<svg viewBox="0 0 760 282" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ek-r34" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-ek-g34" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
      </defs>
      <rect width="760" height="282" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">Rootkit 三大驻留层级与系统调用 Hook 拦截路径（Ring 3 → Ring 0 → BIOS）</text>

      <rect x="20" y="46" width="228" height="72" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="134" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">① 应用级 Rootkit (Ring 3)</text>
      <text x="134" y="90" text-anchor="middle" font-size="9" fill="var(--svg-ink)">替换 ls / ps / netstat / login</text>
      <text x="134" y="106" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">完整性校验 (sfc / rpm -V) 可发现</text>

      <rect x="266" y="46" width="228" height="72" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="380" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">② 内核级 Rootkit (Ring 0)</text>
      <text x="380" y="90" text-anchor="middle" font-size="9" fill="var(--svg-ink)">LKM 模块 / 非 LKM 写 /dev/kmem</text>
      <text x="380" y="106" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">Hook 系统调用 + 摘模块链表</text>

      <rect x="512" y="46" width="228" height="72" rx="8" fill="var(--svg-violet-solid)"/>
      <text x="626" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">③ 硬件级 Bootkit</text>
      <text x="626" y="90" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">篡改 MBR / BIOS / UEFI</text>
      <text x="626" y="106" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">先于 OS 启动夺取最高权</text>

      <line x1="20" y1="138" x2="740" y2="138" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="162" font-size="11.5" font-weight="700" fill="var(--svg-ink)">Hook 钩子“中间人”拦截链（以 Linux ls 查询隐藏文件为例）</text>

      <rect x="20" y="180" width="128" height="54" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="84" y="203" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">用户态命令 ls</text>
      <text x="84" y="221" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">只看到被过滤结果</text>

      <path d="M148 207 L194 207" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ek-r34)"/>

      <rect x="200" y="180" width="154" height="54" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="277" y="203" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">系统调用表 SSDT / IDT</text>
      <text x="277" y="221" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">表项指针被劫持篡改!</text>

      <path d="M354 207 L398 207" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" marker-end="url(#nsa-ek-r34)"/>

      <rect x="404" y="180" width="168" height="54" rx="7" fill="var(--svg-warn-solid)"/>
      <text x="488" y="203" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">恶意 Hook 函数</text>
      <text x="488" y="221" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">抹除 hide 前缀目录项</text>

      <path d="M572 207 L612 207" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#nsa-ek-g34)"/>

      <rect x="618" y="180" width="122" height="54" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="679" y="203" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">原 getdents64</text>
      <text x="679" y="221" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">读取真实磁盘目录</text>

      <text x="380" y="262" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink-muted)">Hook 分支：Inline-Hook（改函数入口指令） · 表修改型（导入表/虚表/SSDT/IDT） · DR 调试寄存器断点 (int 0x1)</text>
    </svg>`,
  },

  kp36: {
    title: '原理图解：彩虹表（H / R 交替压缩链）时空权衡 vs 加盐彻底阻断',
    note: '彩虹表通过哈希函数 H 与归约函数 R 交替迭代，磁盘仅存链首明文与链尾哈希极大节省空间；为每个用户加入独立随机盐值 Salt 后，预计算表全部失效。',
    svg: `<svg viewBox="0 0 760 256" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ek-b36" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
        <marker id="nsa-ek-g36" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
      </defs>
      <rect width="760" height="256" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">① 未加盐彩虹表链（空间换时间：仅将绿色【链首 p0】与【链尾 pk】存入硬盘）</text>

      <rect x="24" y="48" width="96" height="44" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.8"/>
      <text x="72" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">链首 p0</text>
      <text x="72" y="84" text-anchor="middle" font-size="8" fill="var(--svg-ink)">落盘存储 ✓</text>

      <path d="M120 70 L160 70" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ek-b36)"/>
      <text x="140" y="62" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">H</text>

      <rect x="166" y="48" width="84" height="44" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-dasharray="3 3"/>
      <text x="208" y="74" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">h0 (丢弃)</text>

      <path d="M250 70 L290 70" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ek-b36)"/>
      <text x="270" y="62" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-violet)">R1</text>

      <rect x="296" y="48" width="84" height="44" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-dasharray="3 3"/>
      <text x="338" y="74" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">p1 (丢弃)</text>

      <path d="M380 70 L422 70" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ek-b36)"/>
      <text x="401" y="62" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">H</text>

      <rect x="428" y="48" width="84" height="44" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-dasharray="3 3"/>
      <text x="470" y="74" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">... Rk ...</text>

      <path d="M512 70 L554 70" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ek-b36)"/>
      <text x="533" y="62" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-violet)">Rk</text>

      <rect x="560" y="48" width="176" height="44" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.8"/>
      <text x="648" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">链尾 pk（落盘存储 ✓）</text>
      <text x="648" y="84" text-anchor="middle" font-size="8" fill="var(--svg-ink)">Ophcrack / .rt / .rti</text>

      <line x1="20" y1="116" x2="740" y2="116" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="140" font-size="12" font-weight="700" fill="var(--svg-ok)">② 克星：每用户独立随机盐值 Salt + 慢哈希 / 内存硬化算法</text>

      <rect x="24" y="158" width="212" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
      <text x="130" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">用户 A: "123456" + Salt A</text>
      <text x="130" y="204" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-ok)">Argon2id → digestA 9a8c...</text>
      <text x="130" y="220" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">哈希完全不同</text>

      <rect x="274" y="158" width="212" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
      <text x="380" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">用户 B: "123456" + Salt B</text>
      <text x="380" y="204" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-ok)">Argon2id → digestB 3e7b...</text>
      <text x="380" y="220" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">无法复用同一彩虹表</text>

      <rect x="524" y="158" width="212" height="72" rx="8" fill="var(--svg-ok-solid)"/>
      <text x="630" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">双重防御效果</text>
      <text x="630" y="204" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">Salt 瓦解预计算彩虹表</text>
      <text x="630" y="220" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">慢哈希压制 GPU 爆破速度</text>
    </svg>`,
  },

  kp38: {
    title: '数据结构图解：Linux /etc/shadow 九个冒号分隔字段与 $6$ 哈希剖析',
    note: 'Linux 将口令哈希与生命周期策略保存在仅 root 可读的 /etc/shadow 中；字段 2 由 $算法ID$随机盐值$最终摘要 三段构成（$6$ 代表 SHA-512）。',
    svg: `<svg viewBox="0 0 760 226" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="226" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">Linux /etc/shadow 单条记录 9 字段解剖图（权限 0640 / 0000，仅 root 可读写）</text>

      <rect x="20" y="48" width="62" height="62" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="51" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">1. alice</text>
      <text x="51" y="94" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">用户名</text>

      <rect x="86" y="48" width="246" height="62" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.8"/>
      <text x="209" y="70" text-anchor="middle" font-size="9.5" font-weight="700" font-family="JetBrains Mono,monospace" fill="var(--svg-warn)">2. $6$sAlt9xK2$mV8qZ3pT...</text>
      <text x="209" y="94" text-anchor="middle" font-size="8.2" fill="var(--svg-ink)">算法($6$=SHA-512) ｜ 随机盐 ｜ 摘要</text>

      <rect x="336" y="48" width="66" height="62" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="369" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ink)">3. 19500</text>
      <text x="369" y="94" text-anchor="middle" font-size="7.8" fill="var(--svg-ink-muted)">上次改密</text>

      <rect x="406" y="48" width="52" height="62" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="432" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ink)">4. 7</text>
      <text x="432" y="94" text-anchor="middle" font-size="7.8" fill="var(--svg-ink-muted)">最短天</text>

      <rect x="462" y="48" width="54" height="62" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="489" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ink)">5. 90</text>
      <text x="489" y="94" text-anchor="middle" font-size="7.8" fill="var(--svg-ink-muted)">最长天</text>

      <rect x="520" y="48" width="52" height="62" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="546" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ink)">6. 7</text>
      <text x="546" y="94" text-anchor="middle" font-size="7.8" fill="var(--svg-ink-muted)">警告天</text>

      <rect x="576" y="48" width="54" height="62" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="603" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ink)">7. 14</text>
      <text x="603" y="94" text-anchor="middle" font-size="7.8" fill="var(--svg-ink-muted)">宽限天</text>

      <rect x="634" y="48" width="52" height="62" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="660" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ink-muted)">8. 空</text>
      <text x="660" y="94" text-anchor="middle" font-size="7.8" fill="var(--svg-ink-muted)">失效日</text>

      <rect x="690" y="48" width="50" height="62" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="715" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ink-muted)">9. 空</text>
      <text x="715" y="94" text-anchor="middle" font-size="7.8" fill="var(--svg-ink-muted)">保留</text>

      <rect x="20" y="132" width="720" height="72" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">常用算法前缀速查（第 2 字段首部标识，! 或 * 表示账号锁定禁用口令登录）</text>
      <text x="112" y="184" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">$1$ = MD5（淘汰）</text>
      <text x="278" y="184" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">$2a$/$2b$ = bcrypt</text>
      <text x="448" y="184" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">$5$ = SHA-256</text>
      <text x="620" y="184" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">$6$ = SHA-512 · $y$ = yescrypt</text>
    </svg>`,
  },

  kp50: {
    title: '架构图解：移动终端恶意代码“蜜罐收集→分析中心→终端检测”闭环框架',
    note: '复现课件 9-1（p14–18）教育部项目三层框架，兼顾移动终端算力与电量受限约束，并标注 AndroidManifest 高危权限审计与 xHelper/XcodeGhost/Mirai 案例。',
    svg: `<svg viewBox="0 0 760 282" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ek-b50" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
        <marker id="nsa-ek-g50" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
      </defs>
      <rect width="760" height="282" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">移动终端及 IoT 恶意代码“收集—分析—检测”协同闭环框架</text>

      <rect x="20" y="48" width="204" height="128" rx="9" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="122" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">① 现场收集层</text>
      <rect x="34" y="86" width="176" height="34" rx="6" fill="var(--svg-surface)" stroke="var(--svg-amber)"/>
      <text x="122" y="107" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">低交互式移动蜜罐（蓝牙/WiFi）</text>
      <rect x="34" y="128" width="176" height="34" rx="6" fill="var(--svg-surface)" stroke="var(--svg-amber)"/>
      <text x="122" y="149" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">高交互式移动蜜罐（诱捕新样本）</text>

      <path d="M224 112 L268 112" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ek-b50)"/>
      <text x="246" y="103" text-anchor="middle" font-size="8" fill="var(--svg-accent)">提交样本</text>

      <rect x="274" y="48" width="214" height="128" rx="9" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="381" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">② 分析中心层</text>
      <rect x="288" y="86" width="186" height="24" rx="5" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
      <text x="381" y="102" text-anchor="middle" font-size="9" fill="var(--svg-ink)">动静结合分析 + Manifest 审计</text>
      <rect x="288" y="116" width="186" height="24" rx="5" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
      <text x="381" y="132" text-anchor="middle" font-size="9" fill="var(--svg-ink)">特征码自动提取 → 特征码库</text>
      <rect x="288" y="146" width="186" height="22" rx="5" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
      <text x="381" y="161" text-anchor="middle" font-size="9" fill="var(--svg-ink)">模型检验 → 抽象行为特征库</text>

      <path d="M488 112 L532 112" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#nsa-ek-g50)"/>
      <text x="510" y="103" text-anchor="middle" font-size="8" fill="var(--svg-ok)">特征分发</text>

      <rect x="538" y="48" width="202" height="128" rx="9" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="639" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">③ 移动终端检测层</text>
      <rect x="552" y="86" width="174" height="34" rx="6" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
      <text x="639" y="107" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">轻量化多模式特征码匹配</text>
      <rect x="552" y="128" width="174" height="34" rx="6" fill="var(--svg-ok-solid)"/>
      <text x="639" y="149" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--svg-on-solid)">API Hooking 实时行为监控</text>

      <rect x="20" y="196" width="228" height="66" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="134" y="219" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">Android: xHelper / O 泡果奶</text>
      <text x="134" y="239" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">NDK + Dirty COW (CVE-2016-5195)</text>
      <text x="134" y="253" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">提权改写系统分区顽固保活</text>

      <rect x="266" y="196" width="228" height="66" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="380" y="219" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-violet)">iOS: XcodeGhost</text>
      <text x="380" y="239" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">非官方编译器供应链/水坑污染</text>
      <text x="380" y="253" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">Top 5000 中 76 款受染 · 超 1 亿人</text>

      <rect x="512" y="196" width="228" height="66" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="626" y="219" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">IoT: Mirai 僵尸网络</text>
      <text x="626" y="239" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">默认 Telnet/SSH 弱口令扫描</text>
      <text x="626" y="253" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">2020 全球 18 万+ IoT 样本主力</text>
    </svg>`,
  },

  kp51: {
    title: '演进图解：软件安全漏洞七阶段生命周期（0day → 披露补丁 → 1day → 消亡）',
    note: '复现课件第一章（p93）时间线：Patch 发布前为 0day 隐秘期；发布后针对未及时修复主机的攻击进入 1day 高发期（如 2017 WannaCry）。',
    svg: `<svg viewBox="0 0 760 226" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ek-r51" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
      </defs>
      <rect width="760" height="226" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">软件安全漏洞生命周期时间轴（风险与补丁博弈）</text>

      <rect x="20" y="54" width="320" height="24" rx="5" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="180" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">◀──── 0day 隐秘期（官方尚无补丁） ────▶</text>

      <rect x="348" y="54" width="278" height="24" rx="5" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="487" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">◀── 1day 爆发期（补丁已发未修） ──▶</text>

      <rect x="634" y="54" width="106" height="24" rx="5" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="687" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">收敛消亡</text>

      <rect x="20" y="96" width="94" height="58" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="67" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink)">① 漏洞挖掘</text>
      <text x="67" y="138" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">研究发现缺陷</text>
      <path d="M114 125 L122 125" stroke="var(--svg-warn)" stroke-width="1.6" marker-end="url(#nsa-ek-r51)"/>

      <rect x="126" y="96" width="94" height="58" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="173" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink)">② 利用开发</text>
      <text x="173" y="138" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">编写 Exploit</text>
      <path d="M220 125 L228 125" stroke="var(--svg-warn)" stroke-width="1.6" marker-end="url(#nsa-ek-r51)"/>

      <rect x="232" y="96" width="94" height="58" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="279" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">③ 封闭持有</text>
      <text x="279" y="138" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">APT 定向武器</text>
      <path d="M326 125 L334 125" stroke="var(--svg-warn)" stroke-width="1.6" marker-end="url(#nsa-ek-r51)"/>

      <line x1="344" y1="48" x2="344" y2="170" stroke="var(--svg-ok)" stroke-width="2.2" stroke-dasharray="4 3"/>
      <text x="344" y="185" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">揭露与 Patch 发布</text>

      <rect x="348" y="96" width="90" height="58" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="393" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">④ 开始扩散</text>
      <text x="393" y="138" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">公开 PoC 出现</text>
      <path d="M438 125 L446 125" stroke="var(--svg-warn)" stroke-width="1.6" marker-end="url(#nsa-ek-r51)"/>

      <rect x="450" y="96" width="90" height="58" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="495" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">⑤ 工具化</text>
      <text x="495" y="138" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">蠕虫自动扩散</text>
      <path d="M540 125 L548 125" stroke="var(--svg-warn)" stroke-width="1.6" marker-end="url(#nsa-ek-r51)"/>

      <rect x="552" y="96" width="76" height="58" rx="6" fill="var(--svg-warn-solid)"/>
      <text x="590" y="120" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--svg-on-solid)">⑥ 大爆发</text>
      <text x="590" y="138" text-anchor="middle" font-size="8" fill="var(--svg-on-solid)">全网重灾</text>
      <path d="M628 125 L634 125" stroke="var(--svg-warn)" stroke-width="1.6" marker-end="url(#nsa-ek-r51)"/>

      <rect x="638" y="96" width="102" height="58" rx="6" fill="var(--svg-ok-solid)"/>
      <text x="689" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">⑦ 逐渐消亡</text>
      <text x="689" y="138" text-anchor="middle" font-size="8" fill="var(--svg-on-solid)">补丁广泛普及</text>

      <text x="380" y="210" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">案例印证：WannaCry 距微软 MS17-010 补丁发布（2017.3.14）已近两月，属于典型未及时打补丁引发的 1day 惨案</text>
    </svg>`,
  },

  kp52: {
    title: '架构图解：共享/交换网络嗅探机制与 BPF / libpcap 抓包过滤栈',
    note: '对比集线器全广播与交换机单播隔离；展示 SPAN/MAC 洪泛/ARP 欺骗突破隔离路径，以及内核态 BPF 捕获过滤器与用户态 Wireshark 显示过滤器的分层位置。',
    svg: `<svg viewBox="0 0 760 264" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ek-b52" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
      </defs>
      <rect width="760" height="264" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">网络嗅探底层捕获栈：交换网突破 → 混杂网卡 → BPF/NPF → Wireshark</text>

      <rect x="20" y="48" width="218" height="148" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="129" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">交换式网络（MAC-端口表）</text>
      <rect x="36" y="88" width="186" height="28" rx="5" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="129" y="106" text-anchor="middle" font-size="9" fill="var(--svg-accent)">SPAN 镜像口（合规镜像）</text>
      <rect x="36" y="122" width="186" height="28" rx="5" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="129" y="140" text-anchor="middle" font-size="9" fill="var(--svg-amber)">MAC 地址洪泛（CAM 表溢）</text>
      <rect x="36" y="156" width="186" height="28" rx="5" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="129" y="174" text-anchor="middle" font-size="9" fill="var(--svg-warn)">ARP / MAC 欺骗劫持</text>

      <path d="M238 122 L272 122" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ek-b52)"/>

      <rect x="278" y="48" width="144" height="148" rx="9" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="350" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">混杂模式网卡</text>
      <text x="350" y="108" text-anchor="middle" font-size="9" fill="var(--svg-ink)">跳过目的 MAC 过滤</text>
      <text x="350" y="128" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">接收全部链路帧</text>
      <text x="350" y="154" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-warn)">检测：畸形MAC回包</text>
      <text x="350" y="170" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">/ RTT 升高 / DNS反查</text>

      <path d="M422 122 L456 122" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ek-b52)"/>

      <rect x="462" y="48" width="278" height="68" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
      <text x="601" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">内核态：BPF/libpcap (Win: NPF/Npcap)</text>
      <text x="601" y="94" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">捕获过滤器: tcp port 80（省磁盘）</text>

      <rect x="462" y="128" width="278" height="68" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="601" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">用户态：Wireshark / tcpdump / NetFlow</text>
      <text x="601" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">显示过滤器: http.request.method=="POST"</text>

      <rect x="20" y="212" width="720" height="34" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="233" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">根本防范：划分 VLAN + 静态 ARP/MAC 绑定 + 弃用 Telnet/HTTP/FTP 明文协议全面改用 SSH / HTTPS / IPsec</text>
    </svg>`,
  },

  kp53: {
    title: '内存布局图解：NOP Sled 滑行区 vs ROP Gadget 链绕过 DEP/NX',
    note: '传统栈注入用 0x90 NOP 滑行区容错跳转但被 DEP/NX 硬件位直接封死；ROP 改为在栈上摆放已有可执行段 .text 中的 Gadget 地址，借连续 ret 指令绕过 NX。',
    svg: `<svg viewBox="0 0 760 282" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ek-r53" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-ek-v53" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-violet-solid)"/></marker>
      </defs>
      <rect width="760" height="282" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">① 无 DEP/NX 时代：NOP Sled（0x90 滑行区）容错直跳栈上 Shellcode</text>

      <rect x="20" y="42" width="160" height="54" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="100" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink)">填充 buf + 旧 EBP</text>
      <text x="100" y="83" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">低地址</text>

      <rect x="186" y="42" width="132" height="54" rx="7" fill="var(--svg-warn-solid)"/>
      <text x="252" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">RET → 滑行区中部</text>
      <text x="252" y="83" text-anchor="middle" font-size="8" fill="var(--svg-on-solid)">jmp esp / 估算地址</text>

      <rect x="324" y="42" width="218" height="54" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <text x="433" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">0x90 0x90 0x90 ... NOP Sled</text>
      <text x="433" y="83" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">落入任意处皆顺滑执行至载荷</text>

      <rect x="548" y="42" width="192" height="54" rx="7" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="644" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">Shellcode（机器码）</text>
      <text x="644" y="83" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">DEP/NX 开启后直接异常！</text>

      <line x1="20" y1="116" x2="740" y2="116" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="140" font-size="12" font-weight="700" fill="var(--svg-violet)">② DEP/NX 开启后：ROP 链（栈上只放地址与参数，执行程序自身 .text 代码）</text>

      <rect x="20" y="158" width="220" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-violet)" stroke-width="1.6"/>
      <text x="130" y="177" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">伪造栈帧（仅数据，无需可执行）</text>
      <text x="130" y="194" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">[G1 addr] → [11] → [G2 addr]</text>
      <text x="130" y="210" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">→ ["/bin/sh"] → [int 0x80]</text>
      <text x="130" y="224" text-anchor="middle" font-size="7.8" fill="var(--svg-ink-muted)">每步 ret 自动弹出下一个 Gadget</text>

      <path d="M240 176 L296 176" fill="none" stroke="var(--svg-violet)" stroke-width="2" marker-end="url(#nsa-ek-v53)"/>
      <path d="M240 208 L466 208" fill="none" stroke="var(--svg-violet)" stroke-width="1.6" stroke-dasharray="3 3" marker-end="url(#nsa-ek-v53)"/>

      <rect x="302" y="158" width="136" height="44" rx="7" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="370" y="176" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">G1 (.text 可执行)</text>
      <text x="370" y="192" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">pop eax; ret</text>

      <path d="M438 180 L466 180" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" marker-end="url(#nsa-ek-r53)"/>

      <rect x="472" y="158" width="136" height="44" rx="7" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="540" y="176" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">G2 (.text 可执行)</text>
      <text x="540" y="192" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">pop ebx; ret</text>

      <path d="M608 180 L632 180" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" marker-end="url(#nsa-ek-r53)"/>

      <rect x="638" y="158" width="102" height="44" rx="7" fill="var(--svg-warn-solid)"/>
      <text x="689" y="176" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-on-solid)">G3 系统调用</text>
      <text x="689" y="192" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono,monospace" fill="var(--svg-on-solid)">int 0x80</text>

      <rect x="20" y="242" width="720" height="28" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="260" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">叠加防御：ASLR 随机化基址防硬编码 Gadget 地址 + Stack Canary 阻断覆写 RET + PIE + Full RELRO</text>
    </svg>`,
  },
};
