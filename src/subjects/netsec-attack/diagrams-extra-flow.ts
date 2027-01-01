import type { SvgDiagramItem } from '@/types/subject';

/**
 * 新增 10 张动态流程 SVG 图解（严格使用 tokens.css 中定义的 --svg-* 语义变量，零硬编码色值）
 * 覆盖：极光 APT/钓鱼攻击链、DNS 递归/迭代、反射放大 DoS、DOM XSS/CSRF、木马四类连接、
 * ICMP 重定向劫持、TCP 会话劫持与双向 RST、WEP RC4/IV 破解、Kaminsky DNS 投毒、WPA2 四次握手与 KRACK
 */
export const EXTRA_FLOW_SVGS: Record<string, SvgDiagramItem> = {
  kp04: {
    title: '动态流程：社会工程学钓鱼与“极光”APT 五步 Kill Chain 攻击链',
    note: '复盘课件第一章“极光”APT 经典五步链路：鱼叉邮件诱骗 → IE 0day 网页木马 → 加密 C&C 回连 → Man-in-the-Mailbox 横向扩散 → 窃取核心资产。',
    svg: `<svg viewBox="0 0 760 246" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ef-r04" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-ef-g04" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
      </defs>
      <rect width="760" height="246" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">“极光”APT 与钓鱼邮件融合攻击链（人 → 系统 → 网络三维突破）</text>

      <rect x="20" y="48" width="126" height="86" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="83" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">① 鱼叉钓鱼邮件</text>
      <text x="83" y="92" text-anchor="middle" font-size="9" fill="var(--svg-ink)">冒充权威/紧急通知</text>
      <text x="83" y="109" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">嵌入恶意 URL/附件</text>
      <text x="83" y="125" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-amber)">突破点：人的心理</text>

      <path d="M146 91 L168 91" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-r04)"/>

      <rect x="172" y="48" width="126" height="86" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="235" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">② 漏洞渗透植入</text>
      <text x="235" y="92" text-anchor="middle" font-size="9" fill="var(--svg-ink)">触发 IE 0day 溢出</text>
      <text x="235" y="109" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">静默释放木马载荷</text>
      <text x="235" y="125" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-warn)">突破点：系统漏洞</text>

      <path d="M298 91 L320 91" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-r04)"/>

      <rect x="324" y="48" width="126" height="86" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.6" class="svg-pulse-node"/>
      <text x="387" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">③ 加密 C&amp;C 回连</text>
      <text x="387" y="92" text-anchor="middle" font-size="9" fill="var(--svg-ink)">反弹外连控制端</text>
      <text x="387" y="109" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">接收远程渗透指令</text>
      <text x="387" y="125" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-violet)">隐蔽穿越防火墙</text>

      <path d="M450 91 L472 91" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-r04)"/>

      <rect x="476" y="48" width="126" height="86" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="539" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">④ 邮箱信任扩散</text>
      <text x="539" y="92" text-anchor="middle" font-size="9" fill="var(--svg-ink)">Man-in-the-Mailbox</text>
      <text x="539" y="109" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">冒充同事继续投毒</text>
      <text x="539" y="125" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-accent)">突破点：协议无认证</text>

      <path d="M602 91 L622 91" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-r04)"/>

      <rect x="626" y="48" width="114" height="86" rx="8" fill="var(--svg-warn-solid)"/>
      <text x="683" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">⑤ 窃密外传</text>
      <text x="683" y="94" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">源码/知识产权</text>
      <text x="683" y="111" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">分块加密回传</text>

      <rect x="20" y="156" width="720" height="70" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
      <text x="380" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">阻断杀伤链五层防线（任一环打断即可显著抬高攻击成本）</text>
      <text x="90" y="202" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">演练 + SPF/DKIM</text>
      <text x="235" y="202" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">补丁 + 浏览器沙箱</text>
      <text x="387" y="202" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">出站审计 + EDR</text>
      <text x="539" y="202" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">MFA + 硬件 U 盾</text>
      <text x="683" y="202" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">DLP 防泄露 + 分级</text>
      <path d="M83 136 L83 153" fill="none" stroke="var(--svg-ok)" stroke-width="1.6" marker-end="url(#nsa-ef-g04)"/>
      <path d="M235 136 L235 153" fill="none" stroke="var(--svg-ok)" stroke-width="1.6" marker-end="url(#nsa-ef-g04)"/>
      <path d="M387 136 L387 153" fill="none" stroke="var(--svg-ok)" stroke-width="1.6" marker-end="url(#nsa-ef-g04)"/>
      <path d="M539 136 L539 153" fill="none" stroke="var(--svg-ok)" stroke-width="1.6" marker-end="url(#nsa-ef-g04)"/>
      <path d="M683 136 L683 153" fill="none" stroke="var(--svg-ok)" stroke-width="1.6" marker-end="url(#nsa-ef-g04)"/>
    </svg>`,
  },

  kp06: {
    title: '动态流程：DNS 递归查询 vs 迭代查询完整时序与 3R 域名注册体系',
    note: '客户端向本地 DNS 发起一次递归查询；本地 DNS 未命中缓存时依次向根域、顶级域与权威域执行迭代查询，底部展示 Registrant → Registrar → Registry 三层管理链。',
    svg: `<svg viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ef-b06" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
        <marker id="nsa-ef-g06" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
        <marker id="nsa-ef-v06" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-violet-solid)"/></marker>
      </defs>
      <rect width="760" height="286" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">DNS 解析过程：递归查询（客户端↔本地）与迭代查询（本地↔根/TLD/权威）</text>

      <rect x="20" y="66" width="118" height="90" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="79" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">客户端主机</text>
      <text x="79" y="122" text-anchor="middle" font-size="9" fill="var(--svg-ink)">dig example.edu.cn</text>
      <text x="79" y="139" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">只发 1 次请求</text>

      <path d="M138 96 L232 96" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-b06)"/>
      <text x="185" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">1. 递归查询</text>
      <path d="M232 132 L138 132" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-g06)"/>
      <text x="185" y="147" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">8. 返回最终 IP</text>

      <rect x="238" y="66" width="152" height="90" rx="8" fill="var(--svg-surface)" stroke="var(--svg-violet)" stroke-width="1.8" class="svg-pulse-node"/>
      <text x="314" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-violet)">本地递归 DNS</text>
      <text x="314" y="118" text-anchor="middle" font-size="9" fill="var(--svg-ink)">查缓存，未命中则</text>
      <text x="314" y="135" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">代客逐级迭代询问</text>

      <rect x="520" y="42" width="220" height="36" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="630" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">根域名服务器 ( . )</text>

      <rect x="520" y="94" width="220" height="36" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="630" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">顶级域 TLD ( .cn / CNNIC )</text>

      <rect x="520" y="146" width="220" height="36" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
      <text x="630" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">权威 DNS ( example.edu.cn )</text>

      <path d="M390 80 L514 60" fill="none" stroke="var(--svg-violet)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#nsa-ef-v06)"/>
      <text x="454" y="60" text-anchor="middle" font-size="8.5" fill="var(--svg-violet)">2/3. 迭代 → .cn</text>

      <path d="M390 112 L514 112" fill="none" stroke="var(--svg-violet)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#nsa-ef-v06)"/>
      <text x="454" y="105" text-anchor="middle" font-size="8.5" fill="var(--svg-violet)">4/5. 迭代 → edu.cn</text>

      <path d="M390 144 L514 164" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-g06)"/>
      <text x="454" y="169" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">6/7. 迭代 → A 记录</text>

      <line x1="20" y1="200" x2="740" y2="200" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="222" font-size="11" font-weight="700" fill="var(--svg-ink)">3R 域名注册管理体系（Whois 踩点情报源：ARIN / APNIC / RIPE / CNNIC）</text>

      <rect x="20" y="232" width="208" height="38" rx="7" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="124" y="255" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">Registrant 注册人（拥有者）</text>
      <path d="M228 251 L268 251" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ef-b06)"/>
      <rect x="274" y="232" width="212" height="38" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="380" y="255" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">Registrar 注册商（商业受理）</text>
      <path d="M486 251 L526 251" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-ef-b06)"/>
      <rect x="532" y="232" width="208" height="38" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="636" y="255" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">Registry 注册局（顶级域库）</text>
    </svg>`,
  },

  kp15: {
    title: '动态流程：反射放大 DoS 流量模型（Smurf / Fraggle / DNS / NTP / Memcached）',
    note: '攻击者将请求包源 IP 伪造为受害者地址发往广播域或开放 UDP 服务；反射体向受害者回送放大数十至数万倍的响应洪流，防御核心为禁定向广播、禁放大命令与 BCP 38 过滤。',
    svg: `<svg viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ef-a15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-amber-solid)"/></marker>
        <marker id="nsa-ef-r15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
      </defs>
      <rect width="760" height="286" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">反射放大 DoS 流量模型：小包伪源 → 广播/开放 UDP 反射器 → 大包淹没受害者</text>

      <rect x="20" y="88" width="150" height="90" rx="9" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="95" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">攻击者主机</text>
      <text x="95" y="136" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">发送极小查询请求</text>
      <text x="95" y="154" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">Src IP = 受害者 IP</text>
      <text x="95" y="169" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">例：60 B / 10 Mbps</text>

      <path d="M170 112 L270 68" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#nsa-ef-a15)"/>
      <path d="M170 133 L270 133" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#nsa-ef-a15)"/>
      <path d="M170 154 L270 198" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#nsa-ef-a15)"/>
      <text x="218" y="82" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-amber)">小请求</text>

      <rect x="276" y="42" width="206" height="50" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.5"/>
      <text x="379" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">Smurf / Fraggle 广播域</text>
      <text x="379" y="81" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">ICMP Echo / UDP 7,19 → N 倍响应</text>

      <rect x="276" y="108" width="206" height="50" rx="8" fill="var(--svg-surface)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="379" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">开放 DNS / NTP 服务器</text>
      <text x="379" y="147" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">ANY (~50×) / monlist (~556×)</text>

      <rect x="276" y="174" width="206" height="50" rx="8" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="379" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">CLDAP / Memcached</text>
      <text x="379" y="213" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">CLDAP ~70× / UDP 11211 &gt;10000×</text>

      <path d="M482 67 L570 112" fill="none" stroke="var(--svg-warn)" stroke-width="3.2" class="svg-flow-line" marker-end="url(#nsa-ef-r15)"/>
      <path d="M482 133 L570 133" fill="none" stroke="var(--svg-warn)" stroke-width="3.6" class="svg-flow-line" marker-end="url(#nsa-ef-r15)"/>
      <path d="M482 199 L570 154" fill="none" stroke="var(--svg-warn)" stroke-width="4.2" class="svg-flow-line" marker-end="url(#nsa-ef-r15)"/>
      <text x="528" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">B × 放大洪流</text>

      <rect x="578" y="82" width="162" height="102" rx="9" fill="var(--svg-warn-solid)" class="svg-pulse-node"/>
      <text x="659" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">受害服务器</text>
      <text x="659" y="135" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">Dst IP = 受害者地址</text>
      <text x="659" y="153" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">入站带宽瞬间打满</text>
      <text x="659" y="171" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">例：500 Mbps–数百 Gbps</text>

      <rect x="20" y="238" width="720" height="34" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="259" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">切断链条：no ip directed-broadcast · 禁 monlist/ANY · Memcached -U 0 · 路由器启用 BCP 38 源地址过滤</text>
    </svg>`,
  },

  kp28: {
    title: '动态流程：DOM-based XSS 客户端渲染流 vs CSRF 跨站请求伪造时序',
    note: '上层 DOM XSS 无需后端拼入 HTML，由前端 JS 读取 Hash 并误用 innerHTML 触发；下层 CSRF 利用浏览器自动携带已登录站点 Cookie 从第三方页面代发敏感请求。',
    svg: `<svg viewBox="0 0 760 306" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ef-v28" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-violet-solid)"/></marker>
        <marker id="nsa-ef-r28" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-ef-b28" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
      </defs>
      <rect width="760" height="306" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-violet)">① DOM-based XSS：全程在浏览器端完成（Source → Sink）</text>

      <rect x="20" y="42" width="194" height="62" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="117" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">不可信输入 Source</text>
      <text x="117" y="85" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">location.hash / search</text>

      <path d="M214 73 L266 73" fill="none" stroke="var(--svg-violet)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-v28)"/>

      <rect x="272" y="42" width="212" height="62" rx="8" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="378" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">危险渲染 Sink</text>
      <text x="378" y="85" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">innerHTML / document.write</text>

      <path d="M484 73 L536 73" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-r28)"/>

      <rect x="542" y="42" width="198" height="62" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="641" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">根治替代方案</text>
      <text x="641" y="84" text-anchor="middle" font-size="9" fill="var(--svg-ink)">改用 textContent + 部署 CSP</text>

      <line x1="20" y1="124" x2="740" y2="124" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="148" font-size="12" font-weight="700" fill="var(--svg-warn)">② CSRF 跨站请求伪造：浏览器信任站点（自动携带已登录 Cookie）</text>

      <rect x="20" y="166" width="166" height="80" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="103" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">恶意站点 evil.com</text>
      <text x="103" y="210" text-anchor="middle" font-size="9" fill="var(--svg-ink)">隐藏自动提交 &lt;form&gt;</text>
      <text x="103" y="227" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">POST bank/transfer</text>

      <rect x="292" y="166" width="176" height="80" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6" class="svg-pulse-node"/>
      <text x="380" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">已登录受害者浏览器</text>
      <text x="380" y="209" text-anchor="middle" font-size="9" fill="var(--svg-ink)">持有银行有效 Cookie</text>
      <text x="380" y="227" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">跨站请求自动附带 Cookie!</text>

      <rect x="574" y="166" width="166" height="80" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.6"/>
      <text x="657" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">银行站点 bank.com</text>
      <text x="657" y="210" text-anchor="middle" font-size="9" fill="var(--svg-warn)">仅验 Cookie 误判合法</text>
      <text x="657" y="227" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">误执行转账操作</text>

      <path d="M186 196 L286 196" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-r28)"/>
      <text x="236" y="188" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-warn)">1. 诱访返回表单</text>
      <path d="M468 206 L568 206" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-ef-b28)"/>
      <text x="518" y="198" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-accent)">2. 带 Cookie 代发</text>

      <rect x="20" y="262" width="720" height="30" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="281" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">CSRF 防御三件套：随机 Anti-CSRF Token + Cookie SameSite=Lax/Strict + 服务端校验 Origin / Referer</text>
    </svg>`,
  },

  kp33: {
    title: '动态流程：特洛伊木马四类隐蔽连接架构对比',
    note: '对比正向监听（易被防火墙拦）、全反弹（穿透 NAT 但暴露控制者 IP）、半反弹（借肉鸡中转指令）及 ICMP 无端口隧道通信四类经典建链方式。',
    svg: `<svg viewBox="0 0 760 284" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ef-r33" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-ef-g33" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
        <marker id="nsa-ef-v33" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-violet-solid)"/></marker>
      </defs>
      <rect width="760" height="284" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">特洛伊木马连接建立架构演进（穿透防火墙与隐藏控制者）</text>

      <rect x="20" y="46" width="348" height="102" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="34" y="68" font-size="10.5" font-weight="700" fill="var(--svg-ink)">① 正向监听型（Mini 木马）— 易被 NAT 阻断</text>
      <rect x="34" y="84" width="96" height="44" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="82" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">控制端</text>
      <path d="M130 106 L220 106" fill="none" stroke="var(--svg-warn)" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#nsa-ef-r33)"/>
      <text x="175" y="99" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">入站易被拦</text>
      <rect x="226" y="84" width="126" height="44" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="289" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">被控端 Listen</text>
      <text x="289" y="119" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">开放高位端口</text>

      <rect x="392" y="46" width="348" height="102" rx="9" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="406" y="68" font-size="10.5" font-weight="700" fill="var(--svg-warn)">② 全反弹端口型 — 穿透 NAT/防火墙</text>
      <rect x="406" y="84" width="110" height="44" rx="6" fill="var(--svg-warn-solid)"/>
      <text x="461" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">控制端 Listen</text>
      <text x="461" y="119" text-anchor="middle" font-size="8" fill="var(--svg-on-solid)">常伪装 TCP 80/443</text>
      <path d="M604 106 L522 106" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-ef-r33)"/>
      <text x="562" y="98" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-warn)">主动出站回连</text>
      <rect x="610" y="84" width="116" height="44" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="668" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">内网被控端</text>

      <rect x="20" y="164" width="348" height="102" rx="9" fill="var(--svg-surface)" stroke="var(--svg-violet)"/>
      <text x="34" y="186" font-size="10.5" font-weight="700" fill="var(--svg-violet)">③ 半反弹 / 全反弹中转（引入肉鸡跳板）</text>
      <rect x="34" y="204" width="84" height="42" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="76" y="229" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-violet)">控制端</text>
      <rect x="152" y="204" width="84" height="42" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="194" y="229" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-amber)">肉鸡跳板</text>
      <rect x="270" y="204" width="84" height="42" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="312" y="229" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">被控端</text>
      <path d="M118 225 L148 225" fill="none" stroke="var(--svg-violet)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#nsa-ef-v33)"/>
      <path d="M270 225 L240 225" fill="none" stroke="var(--svg-violet)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#nsa-ef-v33)"/>

      <rect x="392" y="164" width="348" height="102" rx="9" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
      <text x="406" y="186" font-size="10.5" font-weight="700" fill="var(--svg-ok)">④ ICMP 无端口 / 合并端口通信</text>
      <rect x="406" y="204" width="102" height="42" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="457" y="229" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">控制端</text>
      <path d="M508 225 L604 225" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-g33)"/>
      <text x="556" y="216" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">ICMP Echo 载荷</text>
      <rect x="610" y="204" width="116" height="42" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="668" y="222" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">无新增端口</text>
      <text x="668" y="237" text-anchor="middle" font-size="8" fill="var(--svg-ink-muted)">netstat 难以察觉</text>
    </svg>`,
  },

  kp43: {
    title: '动态流程：ICMP 路由重定向攻击（netwox 86）篡改三层路由表',
    note: '对比 ARP 欺骗污染二层缓存表，ICMP 重定向冒充真网关 172.31.4.1 向受害主机注入虚假 /32 主机路由（Metric=1），迫使出站流量绕行攻击机 172.31.4.210。',
    svg: `<svg viewBox="0 0 760 266" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ef-r43" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-ef-b43" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
      </defs>
      <rect width="760" height="266" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">ICMP Redirect（Type 5）三层路由劫持时序（netwox 86 实验拓扑）</text>

      <rect x="24" y="48" width="194" height="72" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="121" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">受害主机 B (172.31.4.200)</text>
      <text x="121" y="91" text-anchor="middle" font-size="9" fill="var(--svg-ink)">路由表被写入：202.106.0.20/32</text>
      <text x="121" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">Gateway → 172.31.4.210 (M=1)</text>

      <rect x="542" y="48" width="194" height="72" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="639" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">合法网关 (172.31.4.1)</text>
      <text x="639" y="91" text-anchor="middle" font-size="9" fill="var(--svg-ink)">原默认路由下一跳</text>
      <text x="639" y="108" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">0.0.0.0/0 (Metric=30)</text>

      <rect x="256" y="136" width="248" height="70" rx="9" fill="var(--svg-warn-solid)" class="svg-pulse-node"/>
      <text x="380" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">攻击机 A (172.31.4.210)</text>
      <text x="380" y="179" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">冒充 172.31.4.1 发 ICMP Redirect</text>
      <text x="380" y="195" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">禁 send redirects 防回弹“谎言/真话”</text>

      <path d="M256 158 L142 124" fill="none" stroke="var(--svg-warn)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#nsa-ef-r43)"/>
      <text x="150" y="158" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-warn)">① 伪造 Redirect</text>

      <path d="M121 120 L121 178 L250 178" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-ef-r43)"/>
      <text x="176" y="193" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-warn)">② 外网包改走 A</text>

      <path d="M504 174 L639 174 L639 124" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-ef-b43)"/>
      <text x="582" y="166" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-accent)">③ 开启转发透传</text>

      <rect x="20" y="220" width="720" height="32" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="240" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">加固措施：sysctl accept redirects=0 · iptables 丢弃 Type 5 重定向 · 上层 IPsec/HTTPS 端到端加密</text>
    </svg>`,
  },

  kp44: {
    title: '动态流程：TCP 会话劫持与双向 On-Path RST 报文时序图',
    note: '掌握四元组与当前 SEQ/ACK 后，攻击者可双向发送伪造 RST（netwox 78）瞬间强拆连接，或在已认证会话中直接注入恶意数据载荷实施劫持。',
    svg: `<svg viewBox="0 0 760 288" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ef-r44" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-ef-b44" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
        <marker id="nsa-ef-v44" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-violet-solid)"/></marker>
      </defs>
      <rect width="760" height="288" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">TCP RST 双向阻断 vs 会话劫持（核心前提：四元组一致 + SEQ 落入窗口）</text>

      <rect x="44" y="44" width="120" height="32" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="104" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">客户端 A</text>
      <line x1="104" y1="76" x2="104" y2="232" stroke="var(--svg-accent)" stroke-dasharray="3 3"/>

      <rect x="310" y="44" width="140" height="32" rx="6" fill="var(--svg-warn-solid)"/>
      <text x="380" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">On-Path 攻击机 C</text>
      <line x1="380" y1="76" x2="380" y2="232" stroke="var(--svg-warn)" stroke-dasharray="3 3"/>

      <rect x="596" y="44" width="120" height="32" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="656" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">服务端 B</text>
      <line x1="656" y1="76" x2="656" y2="232" stroke="var(--svg-ok)" stroke-dasharray="3 3"/>

      <path d="M104 98 L650 98" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-b44)"/>
      <text x="380" y="92" text-anchor="middle" font-size="9" fill="var(--svg-ink)">① 正常已认证会话：SEQ = X，ACK = Y（C 嗅探获知四元组与序列号）</text>

      <path d="M380 134 L110 134" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-ef-r44)"/>
      <text x="242" y="126" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-warn)">② 伪造 Src=B, RST, SEQ=Y+1</text>

      <path d="M380 156 L650 156" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-ef-r44)"/>
      <text x="518" y="148" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-warn)">② 双向伪造 Src=A, RST, SEQ=X+2</text>

      <path d="M380 198 L650 198" fill="none" stroke="var(--svg-violet)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-ef-v44)"/>
      <text x="518" y="190" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-violet)">③ 或会话劫持注入：Data="whoami"</text>
      <text x="242" y="218" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">(若真 A 继续发旧 SEQ 则触发 ACK 风暴)</text>

      <rect x="20" y="242" width="720" height="32" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="262" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink)">复杂度对比：Off-Path 盲猜 2<tspan font-size="7" dy="-3">32</tspan><tspan dy="3"> SEQ × 2</tspan><tspan font-size="7" dy="-3">16</tspan><tspan dy="3"> 源端口 = 2</tspan><tspan font-size="7" dy="-3">48</tspan><tspan dy="3">（62.5 Kpps 需 142 年）</tspan></text>
    </svg>`,
  },

  kp49: {
    title: '动态流程：WEP RC4 流密码 24 位 IV 重复与 SNAP 0xAA 异或破解链',
    note: 'WEP 静态密钥加 24 位短明文 IV 必重复，配合 SNAP 首字节恒定 0xAA 与 aireplay-ng ARP 重放放大（-3），收集 4 万完整报文即可由 PTW 算法还原密钥。',
    svg: `<svg viewBox="0 0 760 256" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ef-r49" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-ef-b49" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
      </defs>
      <rect width="760" height="256" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">WEP 脆弱加密结构与 Aircrack-ng 统计学秒破流程</text>

      <rect x="20" y="48" width="166" height="78" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="103" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">24 位明文 IV + 静态密钥</text>
      <text x="103" y="92" text-anchor="middle" font-size="9" fill="var(--svg-ink)">空间仅 2<tspan font-size="7" dy="-3">24</tspan><tspan dy="3"> ≈ 1677 万</tspan></text>
      <text x="103" y="110" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">高流量必碰撞复用！</text>

      <path d="M186 87 L212 87" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-r49)"/>

      <rect x="218" y="48" width="166" height="78" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="301" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">aireplay-ng 主动注入</text>
      <text x="301" y="92" text-anchor="middle" font-size="9" fill="var(--svg-ink)">-0 Deauth / -1 FakeAuth</text>
      <text x="301" y="110" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-amber)">-3 ARP 重放激发流量</text>

      <path d="M384 87 L410 87" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-b49)"/>

      <rect x="416" y="48" width="166" height="78" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6" class="svg-pulse-node"/>
      <text x="499" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">已知明文 SNAP 0xAA</text>
      <text x="499" y="92" text-anchor="middle" font-size="9" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">K[0] = C[0] ⊕ 0xAA</text>
      <text x="499" y="110" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">异或恢复密钥流首字节</text>

      <path d="M582 87 L606 87" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-r49)"/>

      <rect x="612" y="48" width="128" height="78" rx="8" fill="var(--svg-warn-solid)"/>
      <text x="676" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">还原 WEP Key</text>
      <text x="676" y="94" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">PTW 约 4 万包</text>
      <text x="676" y="112" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">aircrack-ng 秒破</text>

      <rect x="20" y="150" width="720" height="84" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">WEP 50% 成功率所需抓包量算法演进（数量级断崖式下跌）</text>
      <rect x="44" y="188" width="220" height="32" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="154" y="208" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">FMS (2001)：600 万 IV</text>
      <rect x="280" y="188" width="190" height="32" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="375" y="208" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">KoreK (2004)：70 万 IV</text>
      <rect x="486" y="188" width="230" height="32" rx="6" fill="var(--svg-ok-solid)"/>
      <text x="601" y="208" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">PTW (2007)：仅约 4 万完整报文</text>
    </svg>`,
  },

  kp56: {
    title: '动态流程：Kaminsky Off-Path DNS 缓存投毒（随机子域 + Glue 劫持整域）',
    note: '连续查询不存在的随机子域强制递归 DNS 绕过缓存 TTL 外查，并发伪造带权威 NS Glue 记录的应答碰撞 TXID；仅 16 位 TXID 时按生日近似约 302 次即达 50% 命中。',
    svg: `<svg viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ef-r56" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-ef-b56" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
        <marker id="nsa-ef-g56" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
      </defs>
      <rect width="760" height="286" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">Kaminsky DNS 缓存投毒（2008）与生日悖论碰撞机制</text>

      <rect x="20" y="54" width="170" height="122" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="105" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">Off-Path 攻击者</text>
      <text x="105" y="100" text-anchor="middle" font-size="9" fill="var(--svg-ink)">① 高频查随机不存在子域</text>
      <text x="105" y="117" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono,monospace" fill="var(--svg-accent)">x8k2p.bank.com</text>
      <text x="105" y="140" text-anchor="middle" font-size="9" fill="var(--svg-warn)">② 并发灌入伪造 TXID 应答</text>
      <text x="105" y="158" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">偷渡主域 NS Glue 记录</text>

      <path d="M190 88 L292 88" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-ef-b56)"/>
      <text x="241" y="80" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-accent)">绕过 TTL 缓存</text>
      <path d="M190 142 L292 142" fill="none" stroke="var(--svg-warn)" stroke-width="2.4" class="svg-flow-line" marker-end="url(#nsa-ef-r56)"/>
      <text x="241" y="158" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-warn)">猜测 TXID 洪流</text>

      <rect x="298" y="54" width="212" height="122" rx="8" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-width="1.8" class="svg-pulse-node"/>
      <text x="404" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">目标递归 DNS 缓存</text>
      <text x="404" y="101" text-anchor="middle" font-size="9" fill="var(--svg-ink)">缓存未命中 → 向上游发查</text>
      <rect x="314" y="114" width="180" height="48" rx="6" fill="var(--svg-warn-solid)"/>
      <text x="404" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">命中后整个主域被污染！</text>
      <text x="404" y="151" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono,monospace" fill="var(--svg-on-solid)">bank.com NS → evil.ns</text>

      <path d="M510 92 L584 92" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#nsa-ef-b56)"/>
      <text x="547" y="84" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">真查询慢</text>

      <rect x="590" y="54" width="150" height="122" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="665" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">真实权威 DNS</text>
      <text x="665" y="118" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">正确返回 NXDOMAIN</text>
      <text x="665" y="136" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">但晚到一步遭丢弃</text>

      <rect x="20" y="196" width="720" height="72" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="218" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">概率对比与根治三板斧</text>
      <text x="380" y="238" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">仅 16 位 TXID（N = 2<tspan font-size="7" dy="-3">16</tspan><tspan dy="3">）：生日近似 k</tspan><tspan font-size="7" dy="2">50%</tspan><tspan dy="-2"> ≈ 1.177√N ≈ 302 次　｜　叠加 16 位随机源端口：空间扩至 2</tspan><tspan font-size="7" dy="-3">32</tspan><tspan dy="3">（提升 65,536 倍）</tspan></text>
      <text x="380" y="257" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">根治协议：DNSSEC 非对称数字签名校验（BIND9 dnssec-validation auto）+ DoH / DoT</text>
    </svg>`,
  },

  kp57: {
    title: '动态流程：WPA2 四次握手（PTK 派生）与 KRACK 第 3 消息重放重置攻击',
    note: 'KRACK 攻击（2017）无需知晓 WiFi 密码：中间人截断第 4 步 ACK 诱使 AP 重传 Msg 3，漏洞客户端重装临时密钥 TK 并把 AES-CCMP Nonce 归零，造成密钥流重用。',
    svg: `<svg viewBox="0 0 760 314" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-ef-b57" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
        <marker id="nsa-ef-g57" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
        <marker id="nsa-ef-r57" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
      </defs>
      <rect width="760" height="314" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">WPA2-PSK 四次握手时序与 KRACK 密钥重装攻击（2017）</text>

      <rect x="44" y="42" width="136" height="34" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="112" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">客户端 STA</text>
      <line x1="112" y1="76" x2="112" y2="256" stroke="var(--svg-accent)" stroke-dasharray="3 3"/>

      <rect x="312" y="42" width="136" height="34" rx="6" fill="var(--svg-warn-solid)"/>
      <text x="380" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">MITM 攻击者</text>
      <line x1="380" y1="76" x2="380" y2="256" stroke="var(--svg-warn)" stroke-dasharray="3 3"/>

      <rect x="580" y="42" width="136" height="34" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
      <text x="648" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">接入点 AP</text>
      <line x1="648" y1="76" x2="648" y2="256" stroke="var(--svg-ok)" stroke-dasharray="3 3"/>

      <path d="M648 96 L118 96" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#nsa-ef-g57)"/>
      <text x="380" y="90" text-anchor="middle" font-size="9" fill="var(--svg-ink)">Msg 1：下发 ANonce（双方已有 PMK）</text>

      <path d="M112 124 L642 124" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#nsa-ef-b57)"/>
      <text x="380" y="118" text-anchor="middle" font-size="9" fill="var(--svg-ink)">Msg 2：回传 SNonce + MIC（STA 本地派生 PTK/TK）</text>

      <path d="M648 154 L118 154" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#nsa-ef-g57)"/>
      <text x="380" y="148" text-anchor="middle" font-size="9" fill="var(--svg-ink)">Msg 3：下发 GTK + MIC（STA 首次安装 TK，Nonce=1）</text>

      <path d="M112 184 L374 184" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-ef-r57)"/>
      <text x="242" y="177" text-anchor="middle" font-size="8.8" font-weight="700" fill="var(--svg-warn)">Msg 4 ACK 被截断丢弃!</text>
      <text x="514" y="187" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">✕ AP 未收到 ACK</text>

      <path d="M648 216 L118 216" fill="none" stroke="var(--svg-warn)" stroke-width="2.4" class="svg-flow-line" marker-end="url(#nsa-ef-r57)"/>
      <text x="380" y="209" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">AP 超时重传 Msg 3 → 漏洞 STA 重装同一 TK 且 Nonce 归零重置!</text>

      <rect x="24" y="228" width="236" height="26" rx="5" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="142" y="245" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">密钥流重用 → 重放 / 解密 / 篡改注入</text>

      <rect x="20" y="266" width="720" height="32" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="286" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">修复方案：无需改密码！更新终端与 AP 固件补丁禁止重复安装 TK，或升级至 WPA3（SAE 蜻蜓握手）</text>
    </svg>`,
  },
};
