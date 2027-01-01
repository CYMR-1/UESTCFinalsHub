import type { SvgDiagramItem, SvgNodeDetail } from '@/types/subject';
import { EXTRA_FLOW_SVGS } from './diagrams-extra-flow';
import { EXTRA_KP_SVGS } from './diagrams-extra-kp';
import { EXTRA_SVG_NODE_DETAILS } from './diagrams-extra-nodes';

/**
 * 16 张动态流程 SVG 图解（6 张核心 + 10 张深度扩充，严格引用 tokens.css 中定义的 --svg-* 语义变量，零硬编码色值）
 */
export const ANIMATED_FLOW_SVGS: Record<string, SvgDiagramItem> = {
  ...EXTRA_FLOW_SVGS,
  kp13: {
    title: '动态流程对照：TCP SYN Flood 半连接耗尽 vs SYN Cookie 无状态防御',
    note: '上层展示 SYN Flood 伪造源 IP 占满半连接队列（WinNT 等待退避达 189 秒）；下层展示 SYN Cookie 延迟分配资源，仅在核验 ACK = Cookie + 1 通过后才建连分配内存。',
    svg: `<svg viewBox="0 0 760 326" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-arr-r13" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-arr-g13" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
        <marker id="nsa-arr-b13" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
      </defs>
      <rect width="760" height="326" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-warn)">① SYN Flood 攻击：伪造源 IP 海量 SYN 耗尽半连接队列（SYN-RECEIVED）</text>

      <rect x="20" y="40" width="154" height="72" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="97" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-warn)">攻击者（伪造源 IP）</text>
      <text x="97" y="83" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">批量发送 SYN 洪水</text>
      <text x="97" y="100" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">netwox 76 · 永不回 ACK</text>

      <path d="M174 62 L272 62" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-r13)"/>
      <text x="223" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">海量伪造 SYN</text>
      <path d="M272 92 L174 92" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" stroke-dasharray="4 4"/>
      <text x="223" y="106" text-anchor="middle" font-size="9" fill="var(--svg-amber)">SYN/ACK 发往不存在 IP</text>

      <rect x="278" y="40" width="212" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-width="1.8" class="svg-pulse-node"/>
      <text x="384" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-warn)">服务器半连接队列（占满）</text>
      <text x="384" y="82" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">立即分配 TCB 缓冲区并超时重试</text>
      <text x="384" y="99" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">WinNT 退避：3+6+12+24+48+96=189s</text>

      <path d="M490 76 L548 76" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-r13)"/>

      <rect x="554" y="40" width="186" height="72" rx="8" fill="var(--svg-warn-solid)"/>
      <text x="647" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-on-solid)">合法用户被拒绝服务</text>
      <text x="647" y="83" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">半连接槽位枯竭</text>
      <text x="647" y="100" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">Connection timed out</text>

      <line x1="20" y1="132" x2="740" y2="132" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="156" font-size="12" font-weight="700" fill="var(--svg-ok)">② SYN Cookie 防御：无状态三次握手，延迟至合法 ACK 到达再分配内存</text>

      <rect x="20" y="172" width="136" height="82" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="88" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">合法客户端</text>
      <text x="88" y="218" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">① 发真实 SYN</text>
      <text x="88" y="236" text-anchor="middle" font-size="9.5" fill="var(--svg-ok)">③ 回 ACK=Cookie+1</text>

      <path d="M156 192 L248 192" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-b13)"/>
      <text x="202" y="185" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">1. SYN</text>
      <path d="M248 214 L156 214" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-g13)"/>
      <text x="202" y="209" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">2. SEQ=Cookie</text>
      <path d="M156 238 L248 238" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-g13)"/>
      <text x="202" y="250" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">3. ACK=Cookie+1</text>

      <rect x="254" y="172" width="236" height="82" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-pulse-node"/>
      <text x="372" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">SYN Cookie 无状态运算</text>
      <text x="372" y="216" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">收 SYN 时不分配缓冲区（零内存开销）</text>
      <text x="372" y="235" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">用连接信息算 Cookie 充当初始 SEQ</text>

      <path d="M490 213 L548 213" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-g13)"/>

      <rect x="554" y="172" width="186" height="82" rx="8" fill="var(--svg-ok-solid)"/>
      <text x="647" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-on-solid)">验算通过再建连</text>
      <text x="647" y="218" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">核对 ACK − 1 == Cookie</text>
      <text x="647" y="236" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">伪造包直接忽略不占资源</text>

      <rect x="20" y="274" width="720" height="36" rx="7" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="296" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-ink)">核心对比：传统握手“先分配资源后验身份”；SYN Cookie“先用哈希序列号验身份，收到有效 ACK 后再分配资源”</text>
    </svg>`,
  },
  kp26: {
    title: '动态流程演示：SQL 注入五步攻陷链路与参数化预编译拦截点',
    note: '展示攻击者从发现注入点、判库、二分猜解到写马提权的五步路径，以及参数化查询（Prepared Statements）在业务逻辑层彻底隔断代码与数据的防线位置。',
    svg: `<svg viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-arr-r26" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-arr-g26" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
      </defs>
      <rect width="760" height="286" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-warn)">SQL 注入五步渗透链（未净化动态字符串拼接）</text>

      <rect x="20" y="42" width="126" height="72" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="83" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">① 发现注入点</text>
      <text x="83" y="83" text-anchor="middle" font-size="9" fill="var(--svg-ink)">单引号报错测试</text>
      <text x="83" y="100" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">and 1=1 / and 1=2</text>

      <path d="M146 78 L168 78" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r26)"/>

      <rect x="172" y="42" width="126" height="72" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <text x="235" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">② 判断数据库</text>
      <text x="235" y="83" text-anchor="middle" font-size="9" fill="var(--svg-ink)">msysobjects / mysql</text>
      <text x="235" y="100" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">sysobjects 系统表</text>

      <path d="M298 78 L320 78" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r26)"/>

      <rect x="324" y="42" width="128" height="72" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="388" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">③ 二分猜口令</text>
      <text x="388" y="83" text-anchor="middle" font-size="9" fill="var(--svg-ink)">表名→列名→len()</text>
      <text x="388" y="100" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">asc(mid()) 二分逼近</text>

      <path d="M452 78 L474 78" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r26)"/>

      <rect x="478" y="42" width="122" height="72" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="539" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">④ 传后门/拖库</text>
      <text x="539" y="83" text-anchor="middle" font-size="9" fill="var(--svg-ink)">bcp 导出 ASP 木马</text>
      <text x="539" y="100" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">SQLMap --dump</text>

      <path d="M600 78 L620 78" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r26)"/>

      <rect x="624" y="42" width="116" height="72" rx="8" fill="var(--svg-warn-solid)"/>
      <text x="682" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">⑤ 提权控服</text>
      <text x="682" y="83" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">扩展存储过程执行</text>
      <text x="682" y="100" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">net user 建管理员</text>

      <line x1="20" y1="136" x2="740" y2="136" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="160" font-size="12" font-weight="700" fill="var(--svg-ok)">根治防线：参数化查询 / 预编译 SQL（代码与数据严格分离）</text>

      <rect x="20" y="176" width="196" height="66" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="118" y="199" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">外部不可信输入</text>
      <text x="118" y="218" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono,monospace" fill="var(--svg-warn)">huangrong' OR '1'='1</text>
      <text x="118" y="233" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">限制 / 拒绝 / 净化校验</text>

      <path d="M216 209 L264 209" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-g26)"/>

      <rect x="270" y="176" width="234" height="66" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-pulse-node"/>
      <text x="387" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">预编译 SQL 占位符绑定</text>
      <text x="387" y="217" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">WHERE username = ? AND pwd = ?</text>
      <text x="387" y="233" text-anchor="middle" font-size="9" fill="var(--svg-ok)">语法树已固化，输入仅作纯字面量</text>

      <path d="M504 209 L552 209" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-g26)"/>

      <rect x="558" y="176" width="182" height="66" rx="8" fill="var(--svg-ok-solid)"/>
      <text x="649" y="199" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">安全执行 + 最小权限</text>
      <text x="649" y="218" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">禁用 sa 账号与报错回显</text>
      <text x="649" y="234" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">注入载荷彻底失效</text>

      <rect x="20" y="252" width="720" height="24" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="268" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink)">要点：整型注入无需单引号，仅过滤引号无法根治，必须坚持预编译 SQL + 类型安全校验 + 最小权限</text>
    </svg>`,
  },
  kp27: {
    title: '动态流程对照：存储型 XSS（持久化落库）vs 反射型 XSS（社工链接触发）',
    note: '两类 XSS 最终均在受害者浏览器同源上下文中执行恶意 JavaScript 窃取 Cookie，区别在于载荷是否持久化写入服务端数据库。',
    svg: `<svg viewBox="0 0 760 318" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-arr-r27" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-arr-v27" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-violet-solid)"/></marker>
        <marker id="nsa-arr-b27" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
      </defs>
      <rect width="760" height="318" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-warn)">① 持久性（存储型）XSS：恶意脚本写入数据库，所有浏览者自动中招</text>

      <rect x="20" y="42" width="146" height="66" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="93" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">攻击者发帖/留言</text>
      <text x="93" y="84" text-anchor="middle" font-size="9" fill="var(--svg-ink)">提交含 script 载荷</text>
      <text x="93" y="99" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">无需逐个诱骗点击</text>

      <path d="M166 75 L234 75" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r27)"/>
      <text x="200" y="67" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">写入 DB</text>

      <rect x="240" y="42" width="210" height="66" rx="8" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-width="1.8" class="svg-pulse-node"/>
      <text x="345" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">存在漏洞的 Web 站点 + DB</text>
      <text x="345" y="83" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">未做 HTMLEncode() 输出编码</text>
      <text x="345" y="99" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">论坛 / 留言板 / 博客持久保存</text>

      <path d="M450 75 L524 75" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r27)"/>
      <text x="487" y="67" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">下发页面</text>

      <rect x="530" y="42" width="210" height="66" rx="8" fill="var(--svg-warn-solid)"/>
      <text x="635" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">所有浏览用户浏览器中招</text>
      <text x="635" y="83" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">窃取 document.cookie / XSS 蠕虫</text>
      <text x="635" y="99" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">回传攻击者服务器劫持会话</text>

      <line x1="20" y1="128" x2="740" y2="128" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="152" font-size="12" font-weight="700" fill="var(--svg-violet)">② 非持久性（反射型）XSS：恶意 URL 经社工诱导，服务端单次反射执行</text>

      <rect x="20" y="168" width="160" height="82" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.6"/>
      <text x="100" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">攻击者构造恶意 URL</text>
      <text x="100" y="210" text-anchor="middle" font-size="9" fill="var(--svg-ink)">邮件/私信发送给目标</text>
      <text x="100" y="228" text-anchor="middle" font-size="9" fill="var(--svg-warn)">接收盗取的会话令牌</text>

      <path d="M180 190 L272 190" fill="none" stroke="var(--svg-violet)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-v27)"/>
      <text x="226" y="182" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-violet)">1. 社工诱骗链接</text>

      <rect x="278" y="168" width="196" height="82" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="376" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">受害者浏览器</text>
      <text x="376" y="210" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">2. 点击链接请求站点</text>
      <text x="376" y="228" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">4. 执行反射脚本外传 Cookie</text>

      <path d="M474 190 L552 190" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-b27)"/>
      <text x="513" y="182" text-anchor="middle" font-size="9" fill="var(--svg-accent)">带脚本请求</text>
      <path d="M552 224 L474 224" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r27)"/>
      <text x="513" y="238" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">3. 反射回页面</text>

      <rect x="558" y="168" width="182" height="82" rx="8" fill="var(--svg-surface)" stroke="var(--svg-violet)" stroke-width="1.6"/>
      <text x="649" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">目标 Web 应用</text>
      <text x="649" y="213" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">不写入后台数据库</text>
      <text x="649" y="231" text-anchor="middle" font-size="9" fill="var(--svg-violet)">直接将参数拼入响应 HTML</text>

      <path d="M278 232 L180 232" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r27)"/>
      <text x="229" y="245" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">4. 外发 Cookie</text>

      <rect x="20" y="268" width="720" height="36" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="290" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">双端防御：服务端严格输入过滤 + 输出 HTMLEncode() 实体编码；会话 Cookie 强制设置 HttpOnly 禁止脚本读取</text>
    </svg>`,
  },
  kp41: {
    title: '动态流程演示：Off-Path IP 源地址欺骗盲攻击（DoS 压制 + ISN 猜测握手）',
    note: '复现米特尼克攻陷下村勉主机的经典盲攻模型：攻击者无法监听响应包，必须先对受信任主机 B 实施 DoS 阻断其回发 RST，同时采样预测服务器 C 的 ISN 完成盲握手。',
    svg: `<svg viewBox="0 0 760 282" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-arr-r41" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-arr-b41" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
        <marker id="nsa-arr-a41" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-amber-solid)"/></marker>
      </defs>
      <rect width="760" height="282" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">Off-Path IP 源地址欺骗盲攻击四步核心时序（Robert Morris 理论 / 1994 经典实战）</text>

      <rect x="24" y="48" width="184" height="72" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="116" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">受信任主机 B</text>
      <text x="116" y="90" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">遭 DoS 压制丧失响应能力</text>
      <text x="116" y="106" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">不会向 C 回发 RST 破坏建连</text>

      <rect x="286" y="138" width="188" height="78" rx="8" fill="var(--svg-warn-solid)" class="svg-pulse-node"/>
      <text x="380" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-on-solid)">攻击者 A（Off-Path）</text>
      <text x="380" y="184" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">冒充源 IP = IP(B) 发包</text>
      <text x="380" y="201" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">无法直接嗅探 C 的回包</text>

      <rect x="552" y="48" width="184" height="72" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.8"/>
      <text x="644" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">目标服务器 C</text>
      <text x="644" y="90" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">信任主机 B（r-services）</text>
      <text x="644" y="106" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">若 ISN 可预测则被盲握攻破</text>

      <path d="M286 164 L170 120" fill="none" stroke="var(--svg-amber)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-a41)"/>
      <text x="176" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">① 对 B 实施 DoS 压制</text>

      <path d="M474 162 L582 120" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-r41)"/>
      <text x="580" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">② 采样猜测 ISN + 伪源 B 发 SYN</text>

      <path d="M552 84 L214 84" fill="none" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="6 4" class="svg-flow-line" marker-end="url(#nsa-arr-b41)"/>
      <text x="380" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">③ C 向 B 回复 SYN+ACK（因 B 被 DoS 故无响应）</text>

      <path d="M474 190 L644 190 L644 126" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-r41)"/>
      <text x="564" y="206" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">④ 盲发伪源 B 的 ACK = 猜测 ISN + 1 建连</text>

      <rect x="20" y="232" width="720" height="36" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="254" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">根治防线：随机化 TCP ISN + 摒弃基于 IP 的信任策略 + 部署 IPsec/HTTPS + 路由器启用 Ingress/Egress 过滤</text>
    </svg>`,
  },
  kp42: {
    title: '动态流程演示：网关 ARP 欺骗双向投毒与局域网 MITM 流量劫持',
    note: '攻击机同时向受害主机与默认网关发送伪造 ARP 应答并开启 IP 转发，使原本直连网关的双向流量全部绕行攻击机，从而实施无感嗅探与篡改。',
    svg: `<svg viewBox="0 0 760 276" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-arr-r42" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-arr-b42" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
      </defs>
      <rect width="760" height="276" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">局域网网关 ARP 欺骗双向投毒与中间人（MITM）劫持路径</text>

      <rect x="24" y="48" width="190" height="76" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="119" y="71" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">受害主机 A</text>
      <text x="119" y="90" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">ARP 缓存被篡改：</text>
      <text x="119" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">网关 IP → 攻击机 MAC</text>

      <rect x="546" y="48" width="190" height="76" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="641" y="71" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">默认网关（路由器）</text>
      <text x="641" y="90" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">ARP 缓存被篡改：</text>
      <text x="641" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">主机 A IP → 攻击机 MAC</text>

      <line x1="214" y1="76" x2="546" y2="76" stroke="var(--svg-border)" stroke-width="1.5" stroke-dasharray="4 4"/>
      <text x="380" y="68" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">（原正常直连通信路径已被绕开）</text>

      <rect x="256" y="138" width="248" height="78" rx="9" fill="var(--svg-warn-solid)" class="svg-pulse-node"/>
      <text x="380" y="162" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-on-solid)">攻击机 M（开启 IP 转发）</text>
      <text x="380" y="182" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">双向发送伪造 ARP Reply（Opcode 0x2）</text>
      <text x="380" y="200" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">窃听明文口令 · 篡改数据 · 网页挂马</text>

      <path d="M119 124 L119 176 L250 176" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-r42)"/>
      <text x="176" y="168" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">劫持上行流量</text>

      <path d="M504 176 L641 176 L641 130" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-b42)"/>
      <text x="580" y="168" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-accent)">转发至真实网关</text>

      <rect x="20" y="228" width="720" height="36" rx="7" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="250" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-ink)">防御要点：关键主机静态绑定网关（arp -s IP MAC）+ ARP 防火墙 / 交换机 DAI + VLAN 分段 + 上层 HTTPS/SSH 加密</text>
    </svg>`,
  },
  kp45: {
    title: '动态流程演示：On-Path DNS 欺骗（竞赛法则）与有状态防火墙代理',
    note: '上层展示 On-Path DNS 欺骗借更短链路延迟抢先返回虚假解析结果；下层展示有状态防火墙通过代管三次握手与 NEW/GOOD/BAD 状态过滤抵御 SYN 泛洪。',
    svg: `<svg viewBox="0 0 760 314" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-arr-r45" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-arr-g45" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
        <marker id="nsa-arr-b45" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
      </defs>
      <rect width="760" height="314" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-warn)">① On-Path DNS 欺骗：竞赛法则（伪造应答比真实 DNS 更早抵达受害者）</text>

      <rect x="20" y="42" width="150" height="78" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="95" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">受害主机</text>
      <text x="95" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">发起 UDP 53 查询</text>
      <text x="95" y="102" text-anchor="middle" font-size="9" fill="var(--svg-warn)">采纳先到的伪造 IP</text>

      <rect x="268" y="42" width="212" height="78" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.8" class="svg-pulse-node"/>
      <text x="374" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">On-Path 攻击者（局域网/网关）</text>
      <text x="374" y="83" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">嗅探源端口 + QueryID + 域名</text>
      <text x="374" y="101" text-anchor="middle" font-size="9" fill="var(--svg-warn)">毫秒级抢先注入钓鱼 IP 应答</text>

      <rect x="576" y="42" width="164" height="78" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.5"/>
      <text x="658" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">真实权威 DNS</text>
      <text x="658" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">远端递归查询较慢</text>
      <text x="658" y="102" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">后到真应答被直接丢弃</text>

      <path d="M170 64 L262 64" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-b45)"/>
      <path d="M480 64 L570 64" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#nsa-arr-b45)"/>
      <path d="M268 98 L176 98" fill="none" stroke="var(--svg-warn)" stroke-width="2.4" class="svg-flow-line" marker-end="url(#nsa-arr-r45)"/>
      <text x="222" y="113" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">先到！抢答胜出</text>

      <line x1="20" y1="140" x2="740" y2="140" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="164" font-size="12" font-weight="700" fill="var(--svg-ok)">② 有状态防火墙（三次握手代理）抵御 SYN 泛洪与连接状态管控</text>

      <rect x="20" y="180" width="150" height="74" rx="8" fill="var(--svg-surface)" stroke="var(--svg-ink-muted)" stroke-width="1.5"/>
      <text x="95" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">外部客户端</text>
      <text x="95" y="223" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">发送 SYN 连接请求</text>
      <text x="95" y="240" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">正常方回 ACK 确认</text>

      <path d="M170 217 L246 217" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-b45)"/>

      <rect x="252" y="180" width="248" height="74" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.8" class="svg-pulse-node"/>
      <text x="376" y="203" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">有状态代理防火墙</text>
      <text x="376" y="222" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">代完成三次握手，维护状态表：</text>
      <text x="376" y="240" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">NEW → GOOD（放行） / BAD（拦截）</text>

      <path d="M500 217 L570 217" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" class="svg-flow-line" marker-end="url(#nsa-arr-g45)"/>

      <rect x="576" y="180" width="164" height="74" rx="8" fill="var(--svg-ok-solid)"/>
      <text x="658" y="205" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">后端真实服务器</text>
      <text x="658" y="224" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">仅接收 GOOD 合法会话</text>
      <text x="658" y="240" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">半连接队列免受耗尽</text>

      <rect x="20" y="268" width="720" height="32" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="288" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-ink)">协议栈防线：DNS 欺骗靠 DNSSEC 与加密解析；网络层靠 IPsec（ESP 保密+完整，AH 仅完整认证）；IPv6 已取消 ARP</text>
    </svg>`,
  },
};

/**
 * 18 张静态原理架构 SVG 图解（4 张核心 + 14 张深度扩充，全课程合计 34 张语义化 SVG）
 */
export const KP_DIAGRAMS: Record<string, SvgDiagramItem> = {
  ...EXTRA_KP_SVGS,
  kp09: {
    title: '原理图解：Nmap 四大主流端口扫描响应特征与 Windows 兼容性对照',
    note: '对比全连接（-sT）、SYN 半开（-sS）、隐蔽标志位（-sF/-sN/-sX）与 UDP（-sU）在端口开放与关闭时的报文差异，重点警惕 Windows/Cisco 不适用 FIN/NULL/XMAS。',
    svg: `<svg viewBox="0 0 760 278" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="278" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">Nmap 核心端口扫描响应机制全景图（点击各模块查看考点细节）</text>

      <rect x="20" y="44" width="168" height="176" rx="9" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="104" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">TCP Connect (-sT)</text>
      <text x="104" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">完整三次握手 · 免 root</text>
      <rect x="32" y="102" width="144" height="44" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="104" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">开放：SYN→SYN/ACK→ACK</text>
      <text x="104" y="137" text-anchor="middle" font-size="9" fill="var(--svg-ink)">易留完整连接日志</text>
      <rect x="32" y="156" width="144" height="48" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="104" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink)">关闭：返回 RST</text>
      <text x="104" y="193" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">适用所有 OS</text>

      <rect x="204" y="44" width="168" height="176" rx="9" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="288" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">TCP SYN 半开 (-sS)</text>
      <text x="288" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">半开隐蔽 · 需 root</text>
      <rect x="216" y="102" width="144" height="44" rx="6" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
      <text x="288" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">开放：收 SYN/ACK 回 RST</text>
      <text x="288" y="137" text-anchor="middle" font-size="9" fill="var(--svg-ink)">不完成建连，较隐蔽</text>
      <rect x="216" y="156" width="144" height="48" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="288" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink)">关闭：返回 RST</text>
      <text x="288" y="193" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">Nmap 默认高效扫描</text>

      <rect x="388" y="44" width="176" height="176" rx="9" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.8"/>
      <text x="476" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">FIN / NULL / XMAS</text>
      <text x="476" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">-sF / -sN / -sX 隐蔽扫描</text>
      <rect x="400" y="102" width="152" height="44" rx="6" fill="var(--svg-surface)" stroke="var(--svg-warn)"/>
      <text x="476" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink)">开放：静默丢弃（无响应）</text>
      <text x="476" y="137" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">遵循 RFC 793（Linux/Unix）</text>
      <rect x="400" y="156" width="152" height="48" rx="6" fill="var(--svg-warn-solid)"/>
      <text x="476" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">关闭：返回 RST</text>
      <text x="476" y="193" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">对 Windows / Cisco 无效！</text>

      <rect x="580" y="44" width="160" height="176" rx="9" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.6"/>
      <text x="660" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-violet)">UDP / ACK 扫描</text>
      <text x="660" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">-sU（UDP）/ -sA（防火墙）</text>
      <rect x="592" y="102" width="136" height="44" rx="6" fill="var(--svg-surface)" stroke="var(--svg-violet)"/>
      <text x="660" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">UDP 关：ICMP 不可达</text>
      <text x="660" y="137" text-anchor="middle" font-size="9" fill="var(--svg-ink)">受 ICMP 限速，速度慢</text>
      <rect x="592" y="156" width="136" height="48" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="660" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ink)">ACK (-sA)：测过滤</text>
      <text x="660" y="193" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">未过滤回 RST</text>

      <rect x="20" y="234" width="720" height="30" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="253" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-ink)">防御部署：关闭非必要端口 + 边界防火墙 + Snort（portscan 插件）/ scanlogd / PortSentry 实时检测</text>
    </svg>`,
  },
  kp16: {
    title: '架构图解：DDoS 三层体系结构与 Botnet 控制链路',
    note: '牢记三层分工：攻击者下发命令 → 主控端（Master）仅中转分发命令、不直接发攻击包 → 代理端（Agent / 傀儡机）实际向受害者发射洪水流量。',
    svg: `<svg viewBox="0 0 760 264" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-arr-r16" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-arr-a16" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-amber-solid)"/></marker>
      </defs>
      <rect width="760" height="264" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">DDoS 三层控制体系结构（Attacker → Master → Agent → Victim）</text>

      <rect x="20" y="88" width="128" height="86" rx="9" fill="var(--svg-violet-solid)"/>
      <text x="84" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-on-solid)">第 1 层：攻击者</text>
      <text x="84" y="136" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">Attacker 总控台</text>
      <text x="84" y="155" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">下发控制命令</text>

      <path d="M148 118 L206 86" fill="none" stroke="var(--svg-amber)" stroke-width="2" marker-end="url(#nsa-arr-a16)"/>
      <path d="M148 144 L206 176" fill="none" stroke="var(--svg-amber)" stroke-width="2" marker-end="url(#nsa-arr-a16)"/>

      <rect x="212" y="48" width="150" height="68" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="287" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">第 2 层：主控端 Master</text>
      <text x="287" y="90" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">中转分发指令（C&amp;C）</text>
      <text x="287" y="106" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">不直接发攻击包！</text>

      <rect x="212" y="142" width="150" height="68" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="287" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">第 2 层：主控端 Master</text>
      <text x="287" y="184" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">管理海量受控代理端</text>
      <text x="287" y="200" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">不直接发攻击包！</text>

      <path d="M362 74 L418 64" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" marker-end="url(#nsa-arr-r16)"/>
      <path d="M362 94 L418 112" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" marker-end="url(#nsa-arr-r16)"/>
      <path d="M362 164 L418 158" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" marker-end="url(#nsa-arr-r16)"/>
      <path d="M362 188 L418 202" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" marker-end="url(#nsa-arr-r16)"/>

      <rect x="424" y="42" width="130" height="38" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="489" y="65" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">第 3 层：代理端 Agent 1</text>

      <rect x="424" y="92" width="130" height="38" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="489" y="115" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">第 3 层：代理端 Agent 2</text>

      <rect x="424" y="142" width="130" height="38" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="489" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">第 3 层：代理端 Agent 3</text>

      <rect x="424" y="190" width="130" height="38" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="489" y="213" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">傀儡机 Zombie ... N</text>

      <path d="M554 61 L608 112" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r16)"/>
      <path d="M554 111 L608 124" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r16)"/>
      <path d="M554 161 L608 140" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r16)"/>
      <path d="M554 209 L608 154" fill="none" stroke="var(--svg-warn)" stroke-width="2" class="svg-flow-line" marker-end="url(#nsa-arr-r16)"/>

      <rect x="614" y="88" width="126" height="86" rx="9" fill="var(--svg-warn-solid)"/>
      <text x="677" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-on-solid)">受害目标主机</text>
      <text x="677" y="135" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">带宽与队列耗尽</text>
      <text x="677" y="154" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">服务彻底瘫痪</text>

      <rect x="20" y="234" width="720" height="22" rx="5" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="249" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink)">检测与发现：IDS 监控同源端口扫不同目的端口 UDP 报文 + 行为监测 + 蜜罐捕获 Bot 样本与 C&amp;C 信道</text>
    </svg>`,
  },
  kp19: {
    title: '内存布局图解：x86 32 位函数调用栈帧、strcpy 溢出覆盖方向与 Canary 防护位',
    note: '栈向低地址增长，但数组与 strcpy 写入方向由低地址向高地址推进；超长输入依次覆盖 Canary（若开启）、保存的旧 EBP（4B）与返回地址（4B），执行 ret 即等价于 POP EIP 劫持控制流。',
    svg: `<svg viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-arr-r19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-arr-b19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
      </defs>
      <rect width="760" height="286" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">x86 32 位函数栈帧布局（低地址 → 高地址）与缓冲区溢出偏移示意</text>

      <text x="48" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">低地址 (ESP)</text>
      <text x="708" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink-muted)">高地址 (调用方栈)</text>

      <rect x="20" y="64" width="150" height="82" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="95" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">局部变量 buf[N]</text>
      <text x="95" y="108" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">buf[0] ... buf[N−1]</text>
      <text x="95" y="128" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">例：char buf[4] → 偏移 +0</text>

      <rect x="178" y="64" width="118" height="82" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="237" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">Stack Canary</text>
      <text x="237" y="108" text-anchor="middle" font-size="9" fill="var(--svg-ink)">（/GS 防护开启时）</text>
      <text x="237" y="128" text-anchor="middle" font-size="8.5" fill="var(--svg-ok)">ret 前校验防篡改</text>

      <rect x="304" y="64" width="132" height="82" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="370" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">保存的旧 EBP</text>
      <text x="370" y="108" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">占 4 字节（32 位）</text>
      <text x="370" y="128" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">buf[4] 例：偏移 +4</text>

      <rect x="444" y="64" width="156" height="82" rx="8" fill="var(--svg-warn-solid)" class="svg-pulse-node"/>
      <text x="522" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-on-solid)">返回地址 (RET)</text>
      <text x="522" y="108" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">占 4 字节 → 覆写为 exploit</text>
      <text x="522" y="128" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">buf[4] 例：偏移 +8！</text>

      <rect x="608" y="64" width="132" height="82" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.5"/>
      <text x="674" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">函数参数 src</text>
      <text x="674" y="108" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">调用方右→左压栈</text>
      <text x="674" y="128" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">高地址栈空间</text>

      <path d="M58 170 L534 170" fill="none" stroke="var(--svg-warn)" stroke-width="2.6" class="svg-flow-line" marker-end="url(#nsa-arr-r19)"/>
      <text x="296" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">strcpy(buf, src) 拷贝与溢出覆写方向（低地址 → 高地址，无边界检查）</text>

      <rect x="20" y="190" width="348" height="44" rx="7" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
      <text x="194" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">关键指令：ret 相当于 POP EIP</text>
      <text x="194" y="226" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">函数返回时弹出被篡改的返回地址装入 EIP，直接跳转恶意代码</text>

      <rect x="384" y="190" width="356" height="44" rx="7" fill="var(--svg-surface)" stroke="var(--svg-ok)"/>
      <text x="562" y="210" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">六层防线：人 / 编译器(Canary) / 语言 / Runtime / OS(PaX) / 硬件(NX)</text>
      <text x="562" y="226" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">无 Canary 时 32 位精确偏移：Offset = sizeof(buf) + 4（旧 EBP）</text>

      <rect x="20" y="246" width="720" height="26" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="263" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink)">小端序提示：x86 地址倒读（低字节存低地址），如 0x0040106D 内存字节序为 6D 10 40 00</text>
    </svg>`,
  },
  kp37: {
    title: '认证机制对照：Windows LM 7 字节分段缺陷 vs NTLM 质询-应答协议',
    note: 'LM 强制转大写、固定 14 字节并硬拆为两段 7 字节独立 DES 加密，使最大破解难度仅 7 字节；NTLM 保留大小写做 Unicode + MD4 散列，并在认证中通过 Challenge-Response 避免散列入网。',
    svg: `<svg viewBox="0 0 760 284" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="nsa-arr-r37" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="nsa-arr-g37" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
      </defs>
      <rect width="760" height="284" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-warn)">① LM（LAN Manager）处理流程：四大致命漏洞导致最大破解长度仅 7 字节</text>

      <rect x="20" y="40" width="132" height="66" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="86" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">原始明文口令</text>
      <text x="86" y="83" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">全部转大写字母</text>
      <text x="86" y="98" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">截断/补齐至 14B</text>

      <path d="M152 73 L184 73" fill="none" stroke="var(--svg-warn)" stroke-width="2" marker-end="url(#nsa-arr-r37)"/>

      <rect x="190" y="40" width="166" height="66" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="273" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">硬拆为两段 7 字节</text>
      <text x="273" y="81" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">前 7B 独立 | 后 7B 独立</text>
      <text x="273" y="97" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">可分开暴力/彩虹表秒破！</text>

      <path d="M356 73 L388 73" fill="none" stroke="var(--svg-warn)" stroke-width="2" marker-end="url(#nsa-arr-r37)"/>

      <rect x="394" y="40" width="174" height="66" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <text x="481" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">两路 DES 加密 Magic</text>
      <text x="481" y="82" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">各自作 Key 加密 64 位常量</text>
      <text x="481" y="98" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">合并得 128 位 LM 哈希</text>

      <path d="M568 73 L596 73" fill="none" stroke="var(--svg-warn)" stroke-width="2" marker-end="url(#nsa-arr-r37)"/>

      <rect x="602" y="40" width="138" height="66" rx="8" fill="var(--svg-warn-solid)"/>
      <text x="671" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">极不安全！</text>
      <text x="671" y="83" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">最大破解仅 7B</text>
      <text x="671" y="98" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">挑战值明文传输</text>

      <line x1="20" y1="124" x2="740" y2="124" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="20" y="148" font-size="12" font-weight="700" fill="var(--svg-ok)">② NTLM 协议：Unicode + MD4 整体散列 &amp; 质询-应答认证（散列不入网）</text>

      <rect x="20" y="164" width="180" height="72" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="110" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">客户端本地计算</text>
      <text x="110" y="205" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">口令 → Unicode → MD4(128b)</text>
      <text x="110" y="222" text-anchor="middle" font-size="9" fill="var(--svg-ok)">用散列加密随机 Challenge</text>

      <path d="M200 186 L282 186" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#nsa-arr-g37)"/>
      <text x="241" y="179" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--svg-ok)">Response 应答</text>
      <path d="M282 216 L200 216" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#nsa-arr-g37)"/>
      <text x="241" y="230" text-anchor="middle" font-size="8.5" fill="var(--svg-accent)">随机 Challenge</text>

      <rect x="288" y="164" width="176" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="376" y="187" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">应用服务器</text>
      <text x="376" y="206" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">下发随机 Challenge</text>
      <text x="376" y="223" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">转发三元组给域控</text>

      <path d="M464 200 L526 200" fill="none" stroke="var(--svg-ok)" stroke-width="2" marker-end="url(#nsa-arr-g37)"/>
      <text x="495" y="191" text-anchor="middle" font-size="8.5" fill="var(--svg-ok)">三元组</text>

      <rect x="532" y="164" width="208" height="72" rx="8" fill="var(--svg-ok-solid)"/>
      <text x="636" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">域控制器 / SAM 核验</text>
      <text x="636" y="205" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">查 SAM 取用户散列加密 Challenge</text>
      <text x="636" y="223" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">比对一致通过 · 散列全程不入网</text>

      <rect x="20" y="248" width="720" height="24" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="264" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-ink)">口令防护补充：加盐（Salt）瓦解彩虹表 + 复杂性（5 类取 3 类、至少 6 位）+ Win10 默认关闭 WDigest 明文缓存</text>
    </svg>`,
  },
};

/** 交互式 SVG 节点点击详解字典（覆盖全部 34 张 SVG 图解） */
export const SVG_NODE_DETAILS: Record<string, SvgNodeDetail[]> = {
  ...EXTRA_SVG_NODE_DETAILS,
  kp09: [
    {
      match: 'Connect',
      title: 'TCP Connect 全连接扫描（nmap -sT）',
      desc: '直接调用操作系统 `connect()` 完成完整三次握手。优点是无需 root 特权且结果准确；缺点是在服务端日志中留下完整建连记录，隐蔽性最差。',
    },
    {
      match: 'SYN 半开',
      title: 'TCP SYN 半开扫描（nmap -sS）',
      desc: '收到开放端口的 `SYN/ACK` 后立即发送 `RST` 中止握手，不进入应用层连接队列，隐蔽且高效，但需要 root 权限操作原始套接字。',
    },
    {
      match: ['FIN', 'NULL', 'XMAS'],
      title: '隐蔽标志位扫描（-sF / -sN / -sX）',
      desc: '依据 RFC 793：开放端口静默丢弃异常标志包，关闭端口回 `RST`。**必考陷阱**：Windows 与 Cisco 协议栈不论端口开闭均回 `RST`，因此这三种扫描对其无效！',
    },
    {
      match: ['UDP', 'ACK'],
      title: 'UDP 扫描（-sU）与 ACK 防火墙探测（-sA）',
      desc: 'UDP 端口关闭时返回 `ICMP Port Unreachable`（因内核限速扫描很慢）；ACK 扫描不用于判开闭，而是判断端口是否被防火墙过滤（未过滤回 `RST`）。',
    },
  ],
  kp13: [
    {
      match: '攻击者',
      title: '伪造源 IP 的 SYN 洪流',
      desc: '攻击者借助 `netwox 76` 等工具伪造大量不存在或不可达源 IP 发送 TCP SYN，令服务端发出的 `SYN/ACK` 永远等不到第三次握手 ACK。',
    },
    {
      match: '半连接队列',
      title: '服务器半连接队列（SYN-RECEIVED）耗尽',
      desc: '传统协议栈在收到首个 SYN 即分配 TCB 缓冲区并指数退避重传（如 WinNT 重试 5 次共占坑 189 秒），队列满后合法用户连接请求全部超时失败。',
    },
    {
      match: 'SYN Cookie',
      title: 'SYN Cookie 无状态运算机制',
      desc: '收到 SYN 时**零内存分配**，根据四元组与密钥计算 Cookie 充当 `SYN/ACK` 的初始序列号；只有收到合法客户端回传的 $$\\text{ACK} = \\text{Cookie} + 1$$ 并验算通过后，才真正建连分配资源。',
    },
  ],
  kp16: [
    {
      match: '攻击者',
      title: '第 1 层：攻击者（Attacker）',
      desc: '幕后总控台（可为任意便携机或主机），仅负责向主控端下发攻击目标与开关命令，自身高度隐匿。',
    },
    {
      match: '主控端',
      title: '第 2 层：主控端（Master / C&C）',
      desc: '被攻陷的中间控制节点，负责汇聚并向大批代理端转发指令。**常考细节**：主控端只发控制命令，**不直接向受害者发送攻击包**。',
    },
    {
      match: ['代理端', '傀儡机'],
      title: '第 3 层：代理端（Agent / Zombie）',
      desc: '运行攻击程序的大批肉鸡，真正向受害者服务器倾泻海量 UDP/SYN/反射放大洪水流量的执行层。',
    },
  ],
  kp19: [
    {
      match: 'buf',
      title: '局部缓冲区 buf[N]（低地址）',
      desc: '函数局部变量位于栈帧低地址端；`strcpy` 拷贝从 `buf[0]` 向高地址线性推进，缺乏边界检查时将冲出缓冲区。',
    },
    {
      match: 'Canary',
      title: '编译器 Stack Canary（/GS 金丝雀保护）',
      desc: '函数入口在局部缓冲区与旧 EBP/返回地址之间埋入动态随机值；执行 `ret` 前重算核对，若被溢出覆写立即抛异常终止程序。',
    },
    {
      match: 'EBP',
      title: '保存的旧 EBP（4 字节）',
      desc: '被调函数入口 `PUSH EBP` 保存的调用方栈帧基址，紧邻局部缓冲区高地址端（在 `char buf[4]` 示例中位于 `buf + 4`）。',
    },
    {
      match: '返回地址',
      title: '返回地址 RET（劫持 EIP 的关键靶点）',
      desc: '由 `CALL` 指令自动压栈（32 位占 4 字节，在 `char buf[4]` 示例中位于 `buf + 8`）。覆写为恶意地址后，函数末尾 `ret`（等价于 `POP EIP`）即完成执行流劫持。',
    },
  ],
  kp26: [
    {
      match: '发现注入点',
      title: '第 1 步：探测 SQL 注入点',
      desc: '整型参数测单引号、`and 1=1` 与 `and 1=2`；字符型测单引号、`\' and \'1\'=\'1` 与 `\' and \'1\'=\'2`，观察报错或页面差异。',
    },
    {
      match: '判断数据库',
      title: '第 2 步：识别后台数据库类型',
      desc: '利用特有系统表与变量精准定库：ACCESS 查 `msysobjects`，MS SQL Server 查 `sysobjects` / $$\\texttt{db\\_name()}$$，MySQL 查 `mysql` / `basedir`。',
    },
    {
      match: '二分猜口令',
      title: '第 3 步：二分法盲注猜解账密',
      desc: '依次猜解表名、列名、用 `len()` 猜长度，再用 `asc(mid(字段, N, 1))` 二分逼近逐位还原每个字符的 ASCII 码。',
    },
    {
      match: '预编译',
      title: '参数化查询 / 预编译 SQL（根治防线）',
      desc: '先编译固定 SQL 语法树并留占位符 `?`，再将外部输入作为纯字面量参数绑定，彻底隔离代码与数据，同时抵御字符型与整型注入。',
    },
  ],
  kp27: [
    {
      match: '存在漏洞',
      title: '存储型 XSS：持久化落库危害最大',
      desc: '攻击脚本被写入论坛/留言板数据库，后端渲染输出未调用 `HTMLEncode()` 转义，导致所有访问该页面的无辜用户浏览器自动中招。',
    },
    {
      match: '构造恶意 URL',
      title: '反射型 XSS：结合社工诱导单次触发',
      desc: '脚本不写入数据库，而是藏在特制 URL 参数中，需通过钓鱼邮件或消息诱骗目标点击，服务端原样反射至响应 HTML 触发。',
    },
  ],
  kp37: [
    {
      match: '硬拆为两段',
      title: 'LM 协议核心缺陷：7 字节分段独立加密',
      desc: '口令先全转大写、截断/补零至 14 字节再拆成两个 7 字节分别做 DES 加密，导致无论口令多长，实际最大破解长度仅为 7 字节！',
    },
    {
      match: '客户端本地计算',
      title: 'NTLM 改进：Unicode + MD4 质询-应答',
      desc: '保留大小写与完整长度做 Unicode 编码与 MD4 散列；认证时仅用散列加密服务器发来的随机 Challenge 回传 Response，口令散列全程不在网络传输。',
    },
  ],
  kp41: [
    {
      match: '受信任主机 B',
      title: '条件一：必须对受信任主机 B 实施 DoS 压制',
      desc: '若不压制主机 B，当目标服务器 C 向 B 回复 `SYN+ACK` 时，未曾发起连接的 B 会立即回发 `RST` 直接撕毁攻击者伪造的半连接！',
    },
    {
      match: '目标服务器 C',
      title: '条件二：采样并预测服务器 C 的 ISN',
      desc: '因处于 Off-Path 看不到 C 发给 B 的 `SYN+ACK`，攻击者必须先预测出 C 的初始序列号 ISN，才能盲发 `ACK = 猜测 ISN + 1` 完成握手。',
    },
  ],
  kp42: [
    {
      match: '攻击机 M',
      title: '双向投毒 + 开启 IP 转发 = 无感 MITM',
      desc: '向受害机冒充网关 MAC、向网关冒充受害机 MAC；必须开启攻击机自身的 IP 路由转发功能，才能在不断网的前提下双向截获并篡改流量。',
    },
    {
      match: '受害主机 A',
      title: 'ARP 动态缓存无状态投毒缺陷',
      desc: 'ARP 协议无身份校验且允许未发请求直接接受主动 ARP 应答刷新缓存；关键主机应使用 `arp -s IP MAC` 静态绑定网关防御。',
    },
  ],
  kp45: [
    {
      match: 'On-Path 攻击者',
      title: 'On-Path DNS 欺骗与“竞赛法则”',
      desc: '攻击者截获查询包拿到源端口、QueryID 与域名后抢先注入虚假应答；由于攻击者离受害者更近，伪造包先抵达被采纳，后到的真实应答反被丢弃。',
    },
    {
      match: '有状态代理防火墙',
      title: '有状态防火墙三次握手代理',
      desc: '代后端服务器与外部客户端完成完整三次握手，按连接合法性维护 NEW / GOOD / BAD 状态表，仅放行 GOOD 会话至真实业务服务器。',
    },
  ],
};
