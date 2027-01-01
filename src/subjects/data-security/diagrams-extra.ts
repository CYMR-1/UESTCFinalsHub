import type { SvgDiagramItem, SvgNodeDetail } from '@/types/subject';

/**
 * 新增 4 张动态流程 SVG 图解（补全 kp09 / kp44 / kp51 / kp52）
 * 严格遵循 tokens.css --svg-* 语义变量（零硬编码色值，零裸露 ASCII 数学上下标）。
 */
export const EXTRA_FLOW_DIAGRAMS: Record<string, SvgDiagramItem> = {
  kp09: {
    title: '动态流程演示：字段口径变更沿血缘图向下游传导与双跑治理闭环',
    note: '口径变更≠数据错误：同名字段的计算规则或筛选范围变化会沿血缘图波及报表、告警与模型，必须通过更名/版本化、双跑对账与切换点标记保障历史可比。',
    svg: `<svg viewBox="0 0 760 236" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="arr-w09" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/></marker>
        <marker id="arr-g09" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
      </defs>
      <rect width="760" height="236" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="var(--svg-ink)">字段口径变更传导链与六步管控闭环</text>

      <rect x="20" y="46" width="150" height="66" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6" class="svg-pulse-warn"/>
      <text x="95" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">① 上游口径变更</text>
      <text x="95" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">SUM(score) → AVG</text>
      <text x="95" y="103" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">移除 register_date 筛选</text>

      <path d="M170 79 L208 79" fill="none" stroke="var(--svg-warn)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#arr-w09)"/>

      <rect x="214" y="46" width="156" height="66" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="292" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">② 血缘下游追踪</text>
      <text x="292" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">course_summary</text>
      <text x="292" y="103" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">定位依赖表/报表/API</text>

      <path d="M370 79 L408 79" fill="none" stroke="var(--svg-warn)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#arr-w09)"/>

      <rect x="414" y="46" width="156" height="66" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="492" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">③ 四类传导风险</text>
      <text x="492" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">数值跳变 · 排名反转</text>
      <text x="492" y="103" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">阈值失效 · 审计不可比</text>

      <path d="M570 79 L604 79" fill="none" stroke="var(--svg-ok)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#arr-g09)"/>

      <rect x="610" y="46" width="130" height="66" rx="8" fill="var(--svg-ok-solid)"/>
      <text x="675" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">④ 正确处置</text>
      <text x="675" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">新增 avg_score</text>
      <text x="675" y="103" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">保留旧口径版本</text>

      <rect x="20" y="140" width="222" height="58" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="131" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">双跑对账（Dual-run）</text>
      <text x="131" y="182" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">新旧并行跑批核验偏差范围</text>

      <rect x="268" y="140" width="224" height="58" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="380" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">历史回刷与切换点标注</text>
      <text x="380" y="182" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">严禁无标记直接拼接历史曲线</text>

      <rect x="518" y="140" width="222" height="58" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
      <text x="629" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">通知字典与阈值更新</text>
      <text x="629" y="182" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">同步元数据、告警线并留痕归档</text>

      <path d="M242 169 L264 169" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" marker-end="url(#arr-g09)"/>
      <path d="M492 169 L514 169" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" marker-end="url(#arr-g09)"/>
      <text x="380" y="220" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">原则：数据错误修源头数据值；口径变化管字段定义与版本演进</text>
    </svg>`,
  },

  kp44: {
    title: '动态流程演示：差分隐私串行组合（求和）、并行组合（取最大）与后处理零消耗',
    note: '是否叠加预算只看作用数据集的记录是否重叠，不看查询时间先后；后处理变换只要不再回查原始数据库，额外隐私预算消耗恒为 0。',
    svg: `<svg viewBox="0 0 760 278" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="arr-b44" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
        <marker id="arr-g44" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/></marker>
        <marker id="arr-v44" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-violet-solid)"/></marker>
      </defs>
      <rect width="760" height="278" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>

      <text x="20" y="24" font-size="11.5" font-weight="700" fill="var(--svg-warn)">① 串行组合（同一全集 D 多次查询 → 预算累加）</text>
      <rect x="20" y="36" width="110" height="46" rx="7" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="75" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">同一全集 D</text>
      <path d="M130 59 L170 59" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#arr-b44)"/>
      <rect x="176" y="36" width="102" height="46" rx="7" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="227" y="63" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">M<tspan dy="3" font-size="7.5">1</tspan><tspan dy="-3"> (ε = 0.3)</tspan></text>
      <path d="M278 59 L312 59" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#arr-b44)"/>
      <rect x="318" y="36" width="102" height="46" rx="7" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="369" y="63" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">M<tspan dy="3" font-size="7.5">2</tspan><tspan dy="-3"> (ε = 0.5)</tspan></text>
      <path d="M420 59 L454 59" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#arr-b44)"/>
      <rect x="460" y="36" width="102" height="46" rx="7" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="511" y="63" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">M<tspan dy="3" font-size="7.5">3</tspan><tspan dy="-3"> (ε = 0.2)</tspan></text>
      <path d="M562 59 L594 59" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#arr-b44)"/>
      <rect x="600" y="36" width="140" height="46" rx="7" fill="var(--svg-warn-solid)"/>
      <text x="670" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">总 ε = ∑ ε<tspan dy="3" font-size="7.5">i</tspan><tspan dy="-3"> = 1.0</tspan></text>
      <text x="670" y="73" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">重复查询持续耗尽预算</text>

      <line x1="20" y1="98" x2="740" y2="98" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

      <text x="20" y="120" font-size="11.5" font-weight="700" fill="var(--svg-ok)">② 并行组合（互不相交子集 D<tspan dy="3" font-size="8">1</tspan><tspan dy="-3"> ∩ D</tspan><tspan dy="3" font-size="8">2</tspan><tspan dy="-3"> ∩ D</tspan><tspan dy="3" font-size="8">3</tspan><tspan dy="-3"> = ∅ → 取最大值）</tspan></text>
      <rect x="20" y="134" width="120" height="58" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="80" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">D<tspan dy="3" font-size="7.5">1</tspan><tspan dy="-3"> (四川省)</tspan></text>
      <text x="80" y="176" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">ε<tspan dy="3" font-size="7">1</tspan><tspan dy="-3"> = 0.3</tspan></text>
      <rect x="160" y="134" width="120" height="58" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="220" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">D<tspan dy="3" font-size="7.5">2</tspan><tspan dy="-3"> (广东省)</tspan></text>
      <text x="220" y="176" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">ε<tspan dy="3" font-size="7">2</tspan><tspan dy="-3"> = 0.5</tspan></text>
      <rect x="300" y="134" width="120" height="58" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="360" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">D<tspan dy="3" font-size="7.5">3</tspan><tspan dy="-3"> (浙江省)</tspan></text>
      <text x="360" y="176" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">ε<tspan dy="3" font-size="7">3</tspan><tspan dy="-3"> = 0.2</tspan></text>
      <path d="M420 163 L488 163" fill="none" stroke="var(--svg-ok)" stroke-width="2" class="svg-flow-line" marker-end="url(#arr-g44)"/>
      <rect x="494" y="134" width="246" height="58" rx="7" fill="var(--svg-ok-solid)"/>
      <text x="617" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">总 ε = max(ε<tspan dy="3" font-size="7.5">1</tspan><tspan dy="-3">, ε</tspan><tspan dy="3" font-size="7.5">2</tspan><tspan dy="-3">, ε</tspan><tspan dy="3" font-size="7.5">3</tspan><tspan dy="-3">) = 0.5</tspan></text>
      <text x="617" y="177" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">每条个体记录最多只受 1 次机制影响</text>

      <line x1="20" y1="206" x2="740" y2="206" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>

      <text x="20" y="226" font-size="11.5" font-weight="700" fill="var(--svg-violet)">③ 后处理不变性（仅变换已加噪输出，严禁回查原数据 D）</text>
      <rect x="20" y="236" width="160" height="30" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="100" y="255" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">DP 输出 M(D) = 87.3</text>
      <path d="M180 251 L234 251" fill="none" stroke="var(--svg-violet)" stroke-width="2" class="svg-flow-line" marker-end="url(#arr-v44)"/>
      <rect x="240" y="236" width="250" height="30" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="365" y="255" text-anchor="middle" font-size="10" fill="var(--svg-violet)">g(·)：取整为 87 / 负值截 0 / 画图</text>
      <path d="M490 251 L544 251" fill="none" stroke="var(--svg-violet)" stroke-width="2" class="svg-flow-line" marker-end="url(#arr-v44)"/>
      <rect x="550" y="236" width="190" height="30" rx="6" fill="var(--svg-violet-solid)"/>
      <text x="645" y="255" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">仍满足 ε-DP（Δε = 0）</text>
    </svg>`,
  },

  kp51: {
    title: '动态流程演示：MBR → EBR 扩展分区链寻址（含相对基准区分与逻辑锁风险）',
    note: 'EBR 表项 1 偏移相对本 EBR 自身；表项 2 指向下一 EBR 的偏移相对主扩展分区起点！若表项 2 指针成环则形成“硬盘逻辑锁”导致死循环无法启动。',
    svg: `<svg viewBox="0 0 760 238" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="arr-b51" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
        <marker id="arr-a51" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-amber-solid)"/></marker>
      </defs>
      <rect width="760" height="238" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">MBR 与 EBR 扩展分区链表结构（课件实例：17 → 73,848 → 176,256）</text>

      <rect x="20" y="48" width="136" height="84" rx="8" fill="var(--svg-accent-solid)"/>
      <text x="88" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">MBR (LBA 0)</text>
      <text x="88" y="92" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">表项1: 主分区 @17</text>
      <text x="88" y="109" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">表项2(05): 扩展</text>
      <text x="88" y="124" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">起点 = 73,848</text>

      <path d="M156 90 L206 90" fill="none" stroke="var(--svg-accent)" stroke-width="2" class="svg-flow-line" marker-end="url(#arr-b51)"/>

      <rect x="212" y="48" width="196" height="84" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="310" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">EBR1 (@73,848 主扩展起点)</text>
      <text x="310" y="90" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">表项1: 相对本EBR +17</text>
      <text x="310" y="106" text-anchor="middle" font-size="9.5" fill="var(--svg-ok)">→ 逻辑1 DBR = 73,865</text>
      <text x="310" y="122" text-anchor="middle" font-size="9.5" fill="var(--svg-amber)">表项2: +102,408 (相对主扩展)</text>

      <path d="M408 112 L464 112" fill="none" stroke="var(--svg-amber)" stroke-width="2" class="svg-flow-line" marker-end="url(#arr-a51)"/>

      <rect x="470" y="48" width="188" height="84" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="564" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">EBR2 (@176,256)</text>
      <text x="564" y="90" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">表项1: 相对本EBR +17</text>
      <text x="564" y="106" text-anchor="middle" font-size="9.5" fill="var(--svg-ok)">→ 逻辑2 DBR = 176,273</text>
      <text x="564" y="122" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">表项2: 0（链结束）</text>

      <rect x="676" y="48" width="66" height="84" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-dasharray="4 3"/>
      <text x="709" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">若成环</text>
      <text x="709" y="100" text-anchor="middle" font-size="9" fill="var(--svg-warn)">逻辑锁</text>
      <text x="709" y="114" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">无法引导</text>

      <rect x="20" y="156" width="722" height="62" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="38" y="178" font-size="10.5" font-weight="700" fill="var(--svg-accent)">FAT32 目录项与 LFN（0x0F）磁盘排列示意</text>
      <rect x="38" y="186" width="170" height="24" rx="4" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="123" y="202" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">LFN#2 (0x42 末尾·0x0F)</text>
      <rect x="218" y="186" width="170" height="24" rx="4" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="303" y="202" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-violet)">LFN#1 (0x01 倒序·0x0F)</text>
      <rect x="398" y="186" width="180" height="24" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="488" y="202" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">8.3 短名项 (删首字节→E5)</text>
      <rect x="588" y="186" width="136" height="24" rx="4" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="656" y="202" text-anchor="middle" font-size="9" fill="var(--svg-ink)">S=(C−2)×P+B</text>
    </svg>`,
  },

  kp52: {
    title: '动态流程演示：JPEG 7 阶段有损压缩编码管线与字节填充（FF 00）机制',
    note: '量化是有损压缩造成信息损失的主要步骤；ZigZag 后 DC 用 DPCM 差分编码、AC 用 RLE 游程编码并配 EOB 终止，最终字节流遇 0xFF 强制插入 0x00。',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <defs>
        <marker id="arr-b52" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/></marker>
      </defs>
      <rect width="760" height="220" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">JPEG 压缩编码管线（RGB → YUV → DCT → 量化 → ZigZag → DPCM/RLE → Huffman）</text>

      <rect x="18" y="48" width="90" height="60" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.5"/>
      <text x="63" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">RGB</text>
      <text x="63" y="90" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">原始像素</text>
      <path d="M108 78 L124 78" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#arr-b52)"/>

      <rect x="128" y="48" width="96" height="60" rx="7" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="176" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">YUV 采样</text>
      <text x="176" y="90" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">亮/色分离 4:2:0</text>
      <path d="M224 78 L240 78" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#arr-b52)"/>

      <rect x="244" y="48" width="96" height="60" rx="7" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="292" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">8×8 DCT</text>
      <text x="292" y="90" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">F = C·f·C<tspan dy="-3" font-size="7">T</tspan><tspan dy="3"> 聚低频</tspan></text>
      <path d="M340 78 L356 78" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#arr-b52)"/>

      <rect x="360" y="48" width="92" height="60" rx="7" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.8" class="svg-pulse-warn"/>
      <text x="406" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">量化 ÷Q</text>
      <text x="406" y="90" text-anchor="middle" font-size="8.8" fill="var(--svg-warn)">有损主因!</text>
      <path d="M452 78 L468 78" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#arr-b52)"/>

      <rect x="472" y="48" width="88" height="60" rx="7" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="516" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">ZigZag</text>
      <text x="516" y="90" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">8×8 → 1×64</text>
      <path d="M560 78 L576 78" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" class="svg-flow-line" marker-end="url(#arr-b52)"/>

      <rect x="580" y="48" width="162" height="60" rx="7" fill="var(--svg-ok-solid)"/>
      <text x="661" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">DPCM / RLE + DHT</text>
      <text x="661" y="88" text-anchor="middle" font-size="8.8" fill="var(--svg-on-solid)">DC 差分 · AC 游程 · EOB</text>

      <rect x="18" y="130" width="350" height="70" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="34" y="152" font-size="10.5" font-weight="700" fill="var(--svg-accent)">课件示例编码拆解</text>
      <text x="34" y="170" font-size="9.5" fill="var(--svg-ink)">• DC: 12→15 (diff=3, 组2) → DHT(2) 011 + VLI 11</text>
      <text x="34" y="187" font-size="9.5" fill="var(--svg-ink)">• AC: 0,−2 → (1,2),−2 → 11011 + 反码 01；尾 0 → 1010</text>

      <rect x="386" y="130" width="356" height="70" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="402" y="152" font-size="10.5" font-weight="700" fill="var(--svg-amber)">SOS 后熵流字节填充（Byte Stuffing）</text>
      <text x="402" y="170" font-size="9.5" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">磁盘流：FC FF 00 E2 AF EF F3 15 7F</text>
      <text x="402" y="187" font-size="9.5" fill="var(--svg-ink)">遇数据 0xFF 必补 0x00，防止解码/雕刻误认标记段</text>
    </svg>`,
  },
};

/**
 * 新增 15 张语义化静态原理 SVG 图解（补全全部此前无图考点：kp02/04/05/06/16/18a/24/30/33/34/37/39/42/49/50）
 * 确保全部 52 个考点实现 100% 图示覆盖！
 */
export const EXTRA_KP_DIAGRAMS: Record<string, SvgDiagramItem> = {
  kp02: {
    title: '数据（符号载体）与信息（语境语义）转换模型（ISO/IEC 2382）',
    note: '同一串符号 36.5 经不同业务语境解释后得出截然不同的语义与敏感级别；机器自动生成的传感器/日志已成为当代数据主体。',
    svg: `<svg viewBox="0 0 760 206" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="206" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">ISO/IEC 2382：载体与语义分离 · 同一数据在不同语境下再阐述</text>

      <rect x="24" y="46" width="166" height="62" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="107" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">人类主动生产</text>
      <text x="107" y="90" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">文档 / 交易 / 表单输入</text>

      <rect x="24" y="122" width="166" height="62" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="107" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">机器自动生成（主体）</text>
      <text x="107" y="166" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">传感器 / 日志 / IoT 流</text>

      <rect x="244" y="72" width="184" height="86" rx="10" fill="var(--svg-accent-solid)"/>
      <text x="336" y="101" text-anchor="middle" font-size="15" font-weight="700" fill="var(--svg-on-solid)">"36.5"（数据）</text>
      <text x="336" y="123" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">可记录 · 可解释 · 可处理</text>
      <text x="336" y="140" text-anchor="middle" font-size="8.8" fill="var(--svg-on-solid)">不要求经人类意识加工</text>

      <line x1="190" y1="77" x2="244" y2="105" stroke="var(--svg-accent)" stroke-width="1.8"/>
      <line x1="190" y1="153" x2="244" y2="128" stroke="var(--svg-violet)" stroke-width="1.8"/>

      <rect x="484" y="44" width="252" height="44" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="610" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">医疗体检表语境 → 正常体温</text>
      <text x="610" y="79" text-anchor="middle" font-size="9" fill="var(--svg-ink)">属个人健康敏感信息（PIPL 28 条）</text>

      <rect x="484" y="96" width="252" height="44" rx="7" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="610" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">机房温控语境 → 高温告警</text>
      <text x="610" y="131" text-anchor="middle" font-size="9" fill="var(--svg-ink)">涉及基础设施运行安全</text>

      <rect x="484" y="148" width="252" height="40" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="610" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">气象公开站语境 → 一般公开数据</text>

      <line x1="428" y1="100" x2="484" y2="66" stroke="var(--svg-ok)" stroke-width="1.8"/>
      <line x1="428" y1="115" x2="484" y2="118" stroke="var(--svg-warn)" stroke-width="1.8"/>
      <line x1="428" y1="130" x2="484" y2="168" stroke="var(--svg-amber)" stroke-width="1.8"/>
    </svg>`,
  },

  kp04: {
    title: '数据治理（定规则）与数据管理（守规则）边界及五大决策域',
    note: 'CCF 强调技术+组织+规范三位一体，本质是决策权与问责机制；数据安全仅是治理七大职能之一，不可狭隘画等号。',
    svg: `<svg viewBox="0 0 760 222" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="222" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">数据治理框架：顶层决策权（治理） vs 日常执行（管理）</text>

      <rect x="20" y="42" width="720" height="82" rx="9" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="38" y="62" font-size="11" font-weight="700" fill="var(--svg-accent)">上层：数据治理（制订规则 · 决策权与问责机制 · 战略/合规/权责/平衡）</text>
      <rect x="38" y="72" width="126" height="40" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
      <text x="101" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">数据原则</text>
      <rect x="176" y="72" width="126" height="40" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
      <text x="239" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">数据质量</text>
      <rect x="314" y="72" width="126" height="40" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
      <text x="377" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">元数据</text>
      <rect x="452" y="72" width="132" height="40" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
      <text x="518" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">安全与访问决策</text>
      <rect x="596" y="72" width="126" height="40" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
      <text x="659" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">生命周期规则</text>

      <rect x="20" y="138" width="720" height="66" rx="9" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
      <text x="38" y="158" font-size="11" font-weight="700" fill="var(--svg-ok)">下层：数据管理执行（遵守规则） + 课程四大治理核心技术</text>
      <rect x="38" y="166" width="160" height="28" rx="5" fill="var(--svg-ok-solid)"/>
      <text x="118" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">① 数据最小化</text>
      <rect x="212" y="166" width="160" height="28" rx="5" fill="var(--svg-ok-solid)"/>
      <text x="292" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">② 减小攻击面</text>
      <rect x="386" y="166" width="160" height="28" rx="5" fill="var(--svg-ok-solid)"/>
      <text x="466" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">③ 数据血缘分析</text>
      <rect x="560" y="166" width="162" height="28" rx="5" fill="var(--svg-ok-solid)"/>
      <text x="641" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">④ 数据分类分级</text>
    </svg>`,
  },

  kp05: {
    title: '数据最小化四维控制模型与字段级最小权限访问视图',
    note: '最小化不是“不收集”，而是控制字段、权限、范围、时间四个维度（《网络安全法》第 41 条：合法、正当、必要）。',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="220" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">数据最小化四维收敛与字段级权限隔离（MGM 案反例警示）</text>

      <rect x="20" y="44" width="166" height="72" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="103" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">字段最小</text>
      <text x="103" y="90" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">不采非必需生日/护照</text>
      <text x="103" y="105" text-anchor="middle" font-size="8.8" fill="var(--svg-ink-muted)">只留业务直接相关列</text>

      <rect x="204" y="44" width="166" height="72" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="287" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">权限最小</text>
      <text x="287" y="90" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">列级视图 + 脱敏掩码</text>
      <text x="287" y="105" text-anchor="middle" font-size="8.8" fill="var(--svg-ink-muted)">敏感访问全量留痕</text>

      <rect x="388" y="44" width="166" height="72" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="471" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">范围最小</text>
      <text x="471" y="90" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">限目的/接口/共享方</text>
      <text x="471" y="105" text-anchor="middle" font-size="8.8" fill="var(--svg-ink-muted)">禁无边界流转导出</text>

      <rect x="572" y="44" width="168" height="72" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="656" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">时间最小</text>
      <text x="656" y="90" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">设定保留期限</text>
      <text x="656" y="105" text-anchor="middle" font-size="8.8" fill="var(--svg-ink-muted)">到期自动匿名/销毁</text>

      <rect x="20" y="136" width="720" height="66" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="38" y="158" font-size="10.5" font-weight="700" fill="var(--svg-warn)">线上商城角色隔离示意（开发运维默认禁访敏感列）</text>
      <rect x="38" y="168" width="150" height="24" rx="4" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="113" y="184" text-anchor="middle" font-size="9.5" fill="var(--svg-ok)">客服：脱敏手机/省市</text>
      <rect x="202" y="168" width="150" height="24" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="277" y="184" text-anchor="middle" font-size="9.5" fill="var(--svg-accent)">运营：ID + 注册时间</text>
      <rect x="366" y="168" width="150" height="24" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="441" y="184" text-anchor="middle" font-size="9.5" fill="var(--svg-amber)">财务：卡号脱敏核对</text>
      <rect x="530" y="168" width="190" height="24" rx="4" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="625" y="184" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">研发运维：全敏感禁止</text>
    </svg>`,
  },

  kp06: {
    title: '敏感数据攻击面四步收敛演化（课件 6 → 4 → 3 → 1 攻击点）',
    note: '合并会减少入口数量但增大单点爆破损失；加密仅在密钥与密文分离隔离时有效。',
    svg: `<svg viewBox="0 0 760 206" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="206" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">四大架构手段逐步压降明文敏感数据攻击面</text>

      <rect x="20" y="46" width="156" height="92" rx="9" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="98" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-warn)">基线：6 点</text>
      <text x="98" y="92" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">多处明文存储/处理</text>
      <text x="98" y="109" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">互联网攻击者可达</text>
      <text x="98" y="126" text-anchor="middle" font-size="8.8" fill="var(--svg-warn)">暴露面最大</text>

      <text x="190" y="96" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-ink-muted)">→</text>

      <rect x="204" y="46" width="156" height="92" rx="9" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="282" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-amber)">① 合并：4 点</text>
      <text x="282" y="92" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">Combine locations</text>
      <text x="282" y="109" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">少入口但单点损失↑</text>
      <text x="282" y="126" text-anchor="middle" font-size="8.8" fill="var(--svg-amber)">须分域强防护</text>

      <text x="374" y="96" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-ink-muted)">→</text>

      <rect x="388" y="46" width="156" height="92" rx="9" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="466" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">② 加密：3 点</text>
      <text x="466" y="92" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">Make SD useless</text>
      <text x="466" y="109" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">加密/匿名/脱敏</text>
      <text x="466" y="126" text-anchor="middle" font-size="8.8" fill="var(--svg-accent)">密钥须分离隔离!</text>

      <text x="558" y="96" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-ink-muted)">→</text>

      <rect x="572" y="46" width="168" height="92" rx="9" fill="var(--svg-ok-solid)"/>
      <text x="656" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">③ 隔离/移除：≤1 点</text>
      <text x="656" y="92" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">Deny / Remove</text>
      <text x="656" y="109" text-anchor="middle" font-size="9" fill="var(--svg-on-solid)">离线系统分析再汇总</text>
      <text x="656" y="126" text-anchor="middle" font-size="8.8" fill="var(--svg-on-solid)">非必需位置彻底移除</text>

      <rect x="20" y="156" width="720" height="34" rx="7" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="177" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-ink)">权衡铁律：过度合并集中度过高时，宁可保留多个“加密 + 相互隔离”的存储位置</text>
    </svg>`,
  },

  kp16: {
    title: 'NTFS 扇区 ↔ 簇（Cluster）↔ VCN / LCN ↔ 绝对 LBA 映射图',
    note: '文件实际字节数按簇大小向上取整分配整簇；末簇未用尾部为文件松弛空间；绝对 LBA = 分区隐含扇区 + LCN × 每簇扇区数。',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="220" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">簇（4,096 B = 8 扇区）与文件分配/松弛/绝对 LBA 换算示意</text>

      <rect x="20" y="46" width="120" height="60" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="80" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink-muted)">分区前保留</text>
      <text x="80" y="90" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">L<tspan dy="3" font-size="7.5">0</tspan><tspan dy="-3"> = 2,048 扇区</tspan></text>

      <rect x="148" y="46" width="184" height="60" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="240" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">VCN 0 → LCN 320</text>
      <text x="240" y="87" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">有效数据 4,096 B（8 扇区）</text>
      <text x="240" y="100" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">卷内扇区 2,560 · LBA 4,608</text>

      <rect x="340" y="46" width="184" height="60" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="432" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">VCN 1 → LCN 321</text>
      <text x="432" y="87" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">有效数据 4,096 B（8 扇区）</text>
      <text x="432" y="100" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">累计 8,192 B</text>

      <rect x="532" y="46" width="208" height="60" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <rect x="534" y="48" width="90" height="56" rx="4" fill="var(--svg-ok-soft)"/>
      <text x="579" y="73" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">有效 1,808 B</text>
      <text x="579" y="90" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">共 10,000 B</text>
      <rect x="626" y="48" width="112" height="56" rx="4" fill="var(--svg-warn-soft)"/>
      <text x="682" y="73" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">松弛 2,288 B</text>
      <text x="682" y="90" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">旧删残留区</text>

      <rect x="20" y="128" width="720" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="38" y="152" font-size="10.5" font-weight="700" fill="var(--svg-accent)">核心公式速记（每扇区 B<tspan dy="3" font-size="8">s</tspan><tspan dy="-3">，每簇扇区 S</tspan><tspan dy="3" font-size="8">c</tspan><tspan dy="-3">，文件 F）</tspan></text>
      <text x="38" y="172" font-size="10" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">C = B<tspan dy="3" font-size="7.5">s</tspan><tspan dy="-3">×S</tspan><tspan dy="3" font-size="7.5">c</tspan><tspan dy="-3"> = 4096B   |   N</tspan><tspan dy="3" font-size="7.5">c</tspan><tspan dy="-3"> = ⌈F/C⌉ = 3 簇   |   分配 = 12,288B   |   松弛 = 2,288B</tspan></text>
      <text x="38" y="189" font-size="10" font-family="JetBrains Mono,monospace" fill="var(--svg-ink-muted)">绝对 LBA = L<tspan dy="3" font-size="7.5">0</tspan><tspan dy="-3"> + LCN×S</tspan><tspan dy="3" font-size="7.5">c</tspan><tspan dy="-3"> = 2048 + 320×8 = 4608   |   卷偏移 = LCN×C = 0x140000</tspan></text>
    </svg>`,
  },

  kp18a: {
    title: '10H $STANDARD_INFORMATION 属性 MACE 时间演变与反篡改互证矩阵',
    note: '10H 时间极易被用户态工具修改（Timestomp）；取证必须结合 30H、$I30、$LogFile 与 $UsnJrnl 交叉验证，并核对注册表访问时间策略。',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="220" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">10H 时间戳（C / M / E / A）操作指纹速判（1601 纪元 · 100ns 计数）</text>

      <rect x="20" y="42" width="170" height="72" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="105" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">新建生成</text>
      <text x="105" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">C = M = E = A</text>
      <text x="105" y="102" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">从未修改或复制</text>

      <rect x="203" y="42" width="170" height="72" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="288" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">复制 / 跨卷移动</text>
      <text x="288" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">M &lt; C（C/A 为新）</text>
      <text x="288" y="102" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">宏远机械厂盗密铁证</text>

      <rect x="386" y="42" width="170" height="72" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="471" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">同卷移动 / 改属性</text>
      <text x="471" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">M、C 不变 · E/A 变</text>
      <text x="471" y="102" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">仅元数据更新</text>

      <rect x="569" y="42" width="171" height="72" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="654" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">编辑修改内容</text>
      <text x="654" y="84" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">C 保留 · M/E/A 变</text>
      <text x="654" y="102" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">30H 通常不随读写变</text>

      <rect x="20" y="132" width="720" height="70" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="38" y="154" font-size="10.5" font-weight="700" fill="var(--svg-violet)">Timestomping 反篡改交叉验证链</text>
      <rect x="38" y="164" width="150" height="26" rx="5" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="113" y="181" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">10H 时间（易改）</text>
      <text x="202" y="181" text-anchor="middle" font-size="11" fill="var(--svg-ink-muted)">⇄</text>
      <rect x="216" y="164" width="150" height="26" rx="5" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="291" y="181" text-anchor="middle" font-size="9.5" fill="var(--svg-ok)">30H 时间（内核控）</text>
      <text x="380" y="181" text-anchor="middle" font-size="11" fill="var(--svg-ink-muted)">⇄</text>
      <rect x="394" y="164" width="154" height="26" rx="5" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="471" y="181" text-anchor="middle" font-size="9.5" fill="var(--svg-accent)">$I30 索引项时间</text>
      <text x="562" y="181" text-anchor="middle" font-size="11" fill="var(--svg-ink-muted)">⇄</text>
      <rect x="576" y="164" width="146" height="26" rx="5" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="649" y="181" text-anchor="middle" font-size="9.5" fill="var(--svg-violet)">$LogFile / $UsnJrnl</text>
    </svg>`,
  },

  kp24: {
    title: '快速格式化 vs 完全格式化（Vista+）对磁盘各区域的破坏对照',
    note: '快速格式化重置 DBR 与元数据但保留数据区簇（可高比例恢复）；现代完全格式化额外逐扇区写零，基本不可恢复。',
    svg: `<svg viewBox="0 0 760 202" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="202" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">磁盘区域覆写对比：快速格式化 vs 完全格式化（Vista+）</text>

      <text x="24" y="64" font-size="10.5" font-weight="700" fill="var(--svg-ok)">快速格式化</text>
      <rect x="120" y="42" width="106" height="38" rx="5" fill="var(--svg-warn-solid)"/>
      <text x="173" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">DBR 重写</text>
      <rect x="232" y="42" width="150" height="38" rx="5" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="307" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">元数据重新初始化</text>
      <rect x="388" y="42" width="246" height="38" rx="5" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="511" y="65" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">数据区原样保留（可恢复!）</text>
      <rect x="640" y="42" width="100" height="38" rx="5" fill="var(--svg-warn-solid)"/>
      <text x="690" y="65" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--svg-on-solid)">备 DBR 重写</text>

      <text x="24" y="122" font-size="10.5" font-weight="700" fill="var(--svg-warn)">完全格式化</text>
      <rect x="120" y="100" width="106" height="38" rx="5" fill="var(--svg-warn-solid)"/>
      <text x="173" y="123" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">DBR 重写</text>
      <rect x="232" y="100" width="150" height="38" rx="5" fill="var(--svg-warn-solid)"/>
      <text x="307" y="123" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">元数据清空重建</text>
      <rect x="388" y="100" width="246" height="38" rx="5" fill="var(--svg-warn-solid)"/>
      <text x="511" y="123" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-on-solid)">逐扇区写 0x00（不可恢复）</text>
      <rect x="640" y="100" width="100" height="38" rx="5" fill="var(--svg-warn-solid)"/>
      <text x="690" y="123" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--svg-on-solid)">备 DBR 重写</text>

      <rect x="20" y="156" width="720" height="32" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="380" y="176" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--svg-amber)">易错提醒：若快格时改变簇大小（如 4KB→8KB），旧 FILE 记录中的 Data Run 须按旧簇大小换算！</text>
    </svg>`,
  },

  kp30: {
    title: 'JPEG SOF0 / SOF2 帧头 19 字节大端序字段布局（先高后宽！）',
    note: '改分辨率只改 +5..+8 共 4 个字节，绝不能改段长 00 11；大端序：高字节 × 256 + 低字节。',
    svg: `<svg viewBox="0 0 760 198" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="198" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">SOF0 / SOF2（3 组件 YCbCr · 总占 19 字节）字节级布局</text>

      <rect x="20" y="48" width="84" height="68" rx="6" fill="var(--svg-accent-solid)"/>
      <text x="62" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">FF C0</text>
      <text x="62" y="88" text-anchor="middle" font-size="8.8" fill="var(--svg-on-solid)">+0..+1 (2B)</text>
      <text x="62" y="104" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">帧开始标记</text>

      <rect x="110" y="48" width="84" height="68" rx="6" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
      <text x="152" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">00 11</text>
      <text x="152" y="88" text-anchor="middle" font-size="8.8" fill="var(--svg-ink-muted)">+2..+3 (2B)</text>
      <text x="152" y="104" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">段长=17(勿改)</text>

      <rect x="200" y="48" width="58" height="68" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="229" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">08</text>
      <text x="229" y="88" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">+4 (1B)</text>
      <text x="229" y="104" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">8 bit</text>

      <rect x="264" y="48" width="128" height="68" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="2"/>
      <text x="328" y="71" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-warn)">04 B0 (高度)</text>
      <text x="328" y="88" text-anchor="middle" font-size="9" fill="var(--svg-ink)">+5..+6 大端 2B</text>
      <text x="328" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-warn)">= 1,200 px</text>

      <rect x="398" y="48" width="128" height="68" rx="6" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="2"/>
      <text x="462" y="71" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-ok)">03 C0 (宽度)</text>
      <text x="462" y="88" text-anchor="middle" font-size="9" fill="var(--svg-ink)">+7..+8 大端 2B</text>
      <text x="462" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">= 960 px</text>

      <rect x="532" y="48" width="54" height="68" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="559" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">03</text>
      <text x="559" y="88" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">+9 (1B)</text>
      <text x="559" y="104" text-anchor="middle" font-size="8.2" fill="var(--svg-ink)">YCbCr</text>

      <rect x="592" y="48" width="148" height="68" rx="6" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="666" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-violet)">01 22 00 | 02 11 01 | 03 11 01</text>
      <text x="666" y="88" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">+10..+18 (每组件 3B)</text>
      <text x="666" y="104" text-anchor="middle" font-size="8.5" fill="var(--svg-violet)">4:2:0 采样因子与量化表</text>

      <rect x="20" y="136" width="720" height="44" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="380" y="155" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">口诀：先高后宽（偏移 +5 是高，非 +4），大端高位在前！</text>
      <text x="380" y="171" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">改 1280×720 → 高写 02 D0（720）、宽写 05 00（1280），误写成 00 05 会变成 5 像素宽！</text>
    </svg>`,
  },

  kp33: {
    title: 'JPEG 起始/结束边界判定与 APP1 内嵌缩略图假 EOI 避坑图',
    note: '绝不能遇首个 FF D9 就截断！必须按段长跳过 APP1 缩略图子头尾，直到 SOS（FF DA）熵流之后才搜索主图 EOI。',
    svg: `<svg viewBox="0 0 760 202" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="202" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">EXIF 照片内嵌缩略图假边界陷阱 vs 正确逐段跳至 SOS 定尾</text>

      <rect x="20" y="54" width="66" height="58" rx="6" fill="var(--svg-ok-solid)"/>
      <text x="53" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">FF D8</text>
      <text x="53" y="96" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">真 SOI</text>

      <rect x="92" y="54" width="212" height="58" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="198" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">APP1 (FF E1 · Exif)</text>
      <rect x="108" y="82" width="180" height="24" rx="4" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-dasharray="3 2"/>
      <text x="198" y="98" text-anchor="middle" font-size="8.8" fill="var(--svg-warn)">缩略图：假 FF D8 … 假 FF D9!</text>

      <rect x="310" y="54" width="136" height="58" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="378" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">DQT / SOF / DHT</text>
      <text x="378" y="96" text-anchor="middle" font-size="8.5" fill="var(--svg-ink)">逐段 +2+L 校验</text>

      <rect x="452" y="54" width="76" height="58" rx="6" fill="var(--svg-violet-solid)"/>
      <text x="490" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">FF DA</text>
      <text x="490" y="96" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">主 SOS</text>

      <rect x="534" y="54" width="134" height="58" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="601" y="79" text-anchor="middle" font-size="10" fill="var(--svg-ink)">主图熵流数据</text>
      <text x="601" y="96" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">跳过 FF 00 与 RST</text>

      <rect x="674" y="54" width="66" height="58" rx="6" fill="var(--svg-ok-solid)"/>
      <text x="707" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">FF D9</text>
      <text x="707" y="96" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">真 EOI</text>

      <path d="M53 114 L53 142 L288 142 L288 114" fill="none" stroke="var(--svg-warn)" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="170" y="156" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--svg-warn)">错误截断：只剩模糊缩略图</text>

      <path d="M92 44 C260 22, 390 22, 490 46" fill="none" stroke="var(--svg-ok)" stroke-width="1.8"/>
      <text x="291" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-ok)">按 APP1 段长直接跳过缩略图</text>

      <rect x="20" y="166" width="720" height="24" rx="5" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="182" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">四级完整性评定：完整（全段自洽） · 可修复（缺 EOI/宽高错） · 部分（熵截断） · 不可恢复（关键表丢失）</text>
    </svg>`,
  },

  kp34: {
    title: 'WinHex 按十六进制特征搜索与偏移调制（Offset Modulo）提取 SOP',
    note: '必须用 Find Hex Values（非文本搜索），兼顾 JFIF（FF D8 FF E0）与 Exif（FF D8 FF E1）；选块务必包含末尾 FF D9 两字节。',
    svg: `<svg viewBox="0 0 760 198" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="198" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">WinHex 手工雕刻 JPEG 六步标准作业流（异介质导出）</text>

      <rect x="18" y="48" width="112" height="72" rx="7" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="74" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">① 打开镜像</text>
      <text x="74" y="90" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">按物理盘只读</text>
      <text x="74" y="106" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">限未分配空间</text>

      <rect x="142" y="48" width="116" height="72" rx="7" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="200" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">② Find Hex</text>
      <text x="200" y="90" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">FF D8 FF E0/E1</text>
      <text x="200" y="106" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">勿用 Find Text</text>

      <rect x="270" y="48" width="112" height="72" rx="7" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="326" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-violet)">③ 偏移调制</text>
      <text x="326" y="90" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">Modulo = 512</text>
      <text x="326" y="106" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">或 4096 余数 0</text>

      <rect x="394" y="48" width="112" height="72" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="450" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">④ 跳段定尾</text>
      <text x="450" y="90" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">解析至 FF DA</text>
      <text x="450" y="106" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">后再搜 FF D9</text>

      <rect x="518" y="48" width="112" height="72" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="574" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">⑤ 选块导出</text>
      <text x="574" y="90" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">含 EOI 末 2B</text>
      <text x="574" y="106" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">Into New File</text>

      <rect x="642" y="48" width="100" height="72" rx="7" fill="var(--svg-ok-solid)"/>
      <text x="692" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">⑥ 验证归档</text>
      <text x="692" y="90" text-anchor="middle" font-size="8.8" fill="var(--svg-on-solid)">解码看图分类</text>
      <text x="692" y="106" text-anchor="middle" font-size="8.5" fill="var(--svg-on-solid)">记偏移与哈希</text>

      <rect x="18" y="138" width="724" height="42" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="163" text-anchor="middle" font-size="10" font-family="JetBrains Mono,monospace" fill="var(--svg-ink)">备选锚点：4A 46 49 46 00 ("JFIF\\0") → 真实 SOI (FF D8) 位于命中偏移 − 6 字节处</text>
    </svg>`,
  },

  kp37: {
    title: '数据属性四分类（直接标识 / QI / 敏感 / 非敏感）与等价类划分',
    note: '等价类（EC）严格按准标识符 QI 组合划分，绝不按敏感属性划分；漏选外部可知字段为 QI 将直接击穿 k-匿名防护。',
    svg: `<svg viewBox="0 0 760 206" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="206" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">微数据表四类属性映射与等价类（EC）划分规则</text>

      <rect x="20" y="44" width="166" height="90" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="103" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">直接标识符</text>
      <text x="103" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">姓名 / 身份证 / 手机号</text>
      <text x="103" y="106" text-anchor="middle" font-size="9" fill="var(--svg-warn)">处置：删除 / 抑制</text>
      <text x="103" y="122" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">换可逆编号≠匿名</text>

      <rect x="204" y="44" width="176" height="90" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="292" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">准标识符 QI</text>
      <text x="292" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">性别 + 年龄 + 邮编/职业</text>
      <text x="292" y="106" text-anchor="middle" font-size="9" fill="var(--svg-amber)">处置：泛化 / 抑制</text>
      <text x="292" y="122" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">按 QI 划分等价类 EC</text>

      <rect x="398" y="44" width="170" height="90" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.6"/>
      <text x="483" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">敏感属性 SA</text>
      <text x="483" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">疾病 / 薪酬 / 行踪</text>
      <text x="483" y="106" text-anchor="middle" font-size="9" fill="var(--svg-violet)">约束：l-多样化 / t-相近</text>
      <text x="483" y="122" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">保留分析价值防推断</text>

      <rect x="586" y="44" width="154" height="90" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="663" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink-muted)">非敏感属性</text>
      <text x="663" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">低风险辅助字段</text>
      <text x="663" y="106" text-anchor="middle" font-size="9" fill="var(--svg-ink-muted)">可保留发布</text>
      <text x="663" y="122" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">警惕组合升级为 QI</text>

      <rect x="20" y="152" width="720" height="36" rx="7" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="380" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">等价类 EC 定义：QI 取值完全相同的行集合 → 整表 k = min(|EC|) · 整表 l = min(EC 内不同敏感值数)</text>
    </svg>`,
  },

  kp39: {
    title: 't-相近总变差距离（TVD）分布对比与泛化达标示意（t = 0.08）',
    note: '逐类计算 TVD 并与 t 比较，哪怕只有 1 个等价类超标整表即不满足；将相邻 QI 上卷泛化合并后局部分布收敛逼近全局。',
    svg: `<svg viewBox="0 0 760 228" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="228" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">课件三分类算例（t = 0.08）：全局 vs 甲类（超标） vs 乙类（达标）</text>

      <!-- Legend -->
      <rect x="490" y="12" width="12" height="12" rx="2" fill="var(--svg-accent-solid)"/><text x="506" y="22" font-size="9.5" fill="var(--svg-ink)">流感</text>
      <rect x="546" y="12" width="12" height="12" rx="2" fill="var(--svg-amber-solid)"/><text x="562" y="22" font-size="9.5" fill="var(--svg-ink)">肺炎</text>
      <rect x="602" y="12" width="12" height="12" rx="2" fill="var(--svg-warn-solid)"/><text x="618" y="22" font-size="9.5" fill="var(--svg-ink)">冠心病</text>

      <!-- Global Bar -->
      <text x="26" y="68" font-size="10.5" font-weight="700" fill="var(--svg-ink)">全局分布 P</text>
      <rect x="120" y="48" width="240" height="30" rx="4" fill="var(--svg-accent-solid)"/>
      <text x="240" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">60%</text>
      <rect x="362" y="48" width="100" height="30" rx="4" fill="var(--svg-amber-solid)"/>
      <text x="412" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">25%</text>
      <rect x="464" y="48" width="60" height="30" rx="4" fill="var(--svg-warn-solid)"/>
      <text x="494" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">15%</text>
      <text x="542" y="67" font-size="10" fill="var(--svg-ink-muted)">基准分布</text>

      <!-- Class A Bar -->
      <text x="26" y="114" font-size="10.5" font-weight="700" fill="var(--svg-warn)">等价类甲</text>
      <rect x="120" y="94" width="200" height="30" rx="4" fill="var(--svg-accent-solid)"/>
      <text x="220" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">50%</text>
      <rect x="322" y="94" width="120" height="30" rx="4" fill="var(--svg-amber-solid)"/>
      <text x="382" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">30%</text>
      <rect x="444" y="94" width="80" height="30" rx="4" fill="var(--svg-warn-solid)"/>
      <text x="484" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">20%</text>
      <rect x="538" y="94" width="202" height="30" rx="5" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="639" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">TVD = 0.10 &gt; 0.08 ✕ 超标</text>

      <!-- Class B Bar -->
      <text x="26" y="160" font-size="10.5" font-weight="700" fill="var(--svg-ok)">等价类乙</text>
      <rect x="120" y="140" width="240" height="30" rx="4" fill="var(--svg-accent-solid)"/>
      <text x="240" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">60%</text>
      <rect x="362" y="140" width="80" height="30" rx="4" fill="var(--svg-amber-solid)"/>
      <text x="402" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">20%</text>
      <rect x="444" y="140" width="80" height="30" rx="4" fill="var(--svg-warn-solid)"/>
      <text x="484" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">20%</text>
      <rect x="538" y="140" width="202" height="30" rx="5" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="639" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">TVD = 0.05 ≤ 0.08 ✓ 满足</text>

      <rect x="20" y="186" width="720" height="28" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="380" y="204" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--svg-ink)">整表判定：不满足（禁用均值 0.075！）；缺失某敏感值须记 0 参与求和，再乘 1/2</text>
    </svg>`,
  },

  kp42: {
    title: '匿名化与扰动措施：隐私保护强度 vs 数据可用性权衡象限',
    note: '固定偏移量作差会被抵消；普通哈希可字典穷举；假名化仍可重识别——选措施必须同时说明对象、代价与残余风险。',
    svg: `<svg viewBox="0 0 760 222" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="222" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">隐私保护措施光谱（传统变形 / 随机扰动 / 易踩无效陷阱）</text>

      <rect x="20" y="44" width="228" height="122" rx="9" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="134" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">非交互脱敏（表格级）</text>
      <text x="36" y="88" font-size="9.5" fill="var(--svg-ink)">• 删除/抑制：偏差增大</text>
      <text x="36" y="106" font-size="9.5" fill="var(--svg-ink)">• 泛化上卷：粒度变粗</text>
      <text x="36" y="124" font-size="9.5" fill="var(--svg-ink)">• 数据交换：破坏相关性</text>
      <text x="36" y="142" font-size="9.5" fill="var(--svg-ink)">• 抽样/合成：仍含或记忆真值</text>

      <rect x="266" y="44" width="228" height="122" rx="9" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="380" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">随机扰动与量化隐私</text>
      <text x="282" y="88" font-size="9.5" fill="var(--svg-ink)">• Laplace 加噪：容忍误差</text>
      <text x="282" y="106" font-size="9.5" fill="var(--svg-ink)">• 随机应答 RR：只估群体比例</text>
      <text x="282" y="124" font-size="9.5" fill="var(--svg-ink)">• 截尾/顶码：控制灵敏度 Δf</text>
      <text x="282" y="142" font-size="9.5" fill="var(--svg-ink)">• 聚合+预算账本：防差分攻击</text>

      <rect x="512" y="44" width="228" height="122" rx="9" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="626" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">伪匿名陷阱（无效！）</text>
      <text x="528" y="88" font-size="9.5" fill="var(--svg-warn)">✕ 仅删姓名保留 QI 组合</text>
      <text x="528" y="106" font-size="9.5" fill="var(--svg-warn)">✕ 固定常数偏移（作差抵消）</text>
      <text x="528" y="124" font-size="9.5" fill="var(--svg-warn)">✕ 身份证普通哈希（可穷举）</text>
      <text x="528" y="142" font-size="9.5" fill="var(--svg-warn)">✕ 可逆假名化（≠匿名化）</text>

      <rect x="20" y="180" width="720" height="28" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="198" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--svg-ink)">医院应用模板：在线查询 = 交互式 + 禁排单人 + 加噪预算；离线明细 = 删直标 + 泛化 QI + 验 k/l/t</text>
    </svg>`,
  },

  kp49: {
    title: 'SF/T 0146—2023 质量模型与 SWGDE 18-Q-001 测试评价全景',
    note: '牢记检全率与检准率分母差异：同一文件被重复检出时，分子仅计 1 次，检准率分母须计多次！',
    svg: `<svg viewBox="0 0 760 226" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="226" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">文件恢复工具司法鉴定双标准：SF/T 0146—2023 与 SWGDE 18-Q-001 v2.1</text>

      <rect x="20" y="42" width="350" height="114" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="195" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">SF/T 0146—2023（司法部行业标准）</text>
      <text x="36" y="84" font-size="9.4" fill="var(--svg-ink)">• 7 类质量模型（GB/T 25000.10）+ 用户文档集</text>
      <text x="36" y="102" font-size="9.4" fill="var(--svg-ink)">• 13 项功能：解析 / 重构 / 修复 / 溯源 / 去重…</text>
      <text x="36" y="120" font-size="9.4" fill="var(--svg-ink)">• 样品：FSP-01~17 · FC-G/D/R/A/V-01~06</text>
      <text x="36" y="138" font-size="9.4" fill="var(--svg-warn)">• 禁选原检材作导出路径 · 镜像遵循 SF/T 0105</text>

      <rect x="390" y="42" width="350" height="114" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="565" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">SWGDE 18-Q-001 v2.1（2024 国际基线）</text>
      <text x="406" y="84" font-size="9.4" fill="var(--svg-ink)">• 6 类工具：关键保全采集 / OS / 分析 / 多媒体 / 自研</text>
      <text x="406" y="102" font-size="9.4" fill="var(--svg-ink)">• 3 大测试法：已知数据集 · 对比测试 · 经验测试</text>
      <text x="406" y="120" font-size="9.4" fill="var(--svg-ink)">• 射频隔离：法拉第笼 + 同步开飞行模式 / SIM 克隆</text>
      <text x="406" y="138" font-size="9.4" fill="var(--svg-ink)">• 报告源：NIST CFTT Federated Testing / DC3</text>

      <rect x="20" y="170" width="350" height="42" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="195" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">检全率 Recall = 唯一正确数 ÷ 应删总数</text>
      <text x="195" y="203" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">例：17 ÷ 20 = 85.0%（重复项分子计 1 次）</text>

      <rect x="390" y="170" width="350" height="42" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="565" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">检准率 Precision = 唯一正确数 ÷ 检出总数</text>
      <text x="565" y="203" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">例：17 ÷ 25 = 68.0%（重复项分母计多次）</text>
    </svg>`,
  },

  kp50: {
    title: 'NTFS $Secure 集中权限去重架构与高级文件特性总览',
    note: '文件 10H 仅存 SecID，运行时经 $SII 查 $SDS 偏移获取安全描述符；写入时经 $SDH 按哈希去重，避免重复存储 1000 份相同 ACL。',
    svg: `<svg viewBox="0 0 760 226" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans,Noto Sans SC,sans-serif">
      <rect width="760" height="226" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="20" y="25" font-size="12" font-weight="700" fill="var(--svg-ink)">$Secure（MFT #9）三重索引去重链 &amp; NTFS 高级特性</text>

      <rect x="20" y="46" width="144" height="68" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="92" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">文件 MFT 记录</text>
      <text x="92" y="88" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">10H 偏移 0x34</text>
      <text x="92" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">SecID</text>

      <text x="178" y="85" text-anchor="middle" font-size="13" fill="var(--svg-accent)">→</text>

      <rect x="192" y="46" width="160" height="68" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="272" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">$SII 索引（读权限）</text>
      <text x="272" y="88" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">SecID → $SDS 偏移</text>
      <text x="272" y="103" text-anchor="middle" font-size="8.6" fill="var(--svg-ink-muted)">90H / A0H / B0H</text>

      <text x="366" y="85" text-anchor="middle" font-size="13" fill="var(--svg-ok)">→</text>

      <rect x="380" y="46" width="176" height="68" rx="8" fill="var(--svg-ok-solid)"/>
      <text x="468" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">$SDS 流（80H 命名）</text>
      <text x="468" y="88" text-anchor="middle" font-size="9.2" fill="var(--svg-on-solid)">Owner / Group SID</text>
      <text x="468" y="103" text-anchor="middle" font-size="9.2" fill="var(--svg-on-solid)">DACL / SACL 去重库</text>

      <text x="570" y="85" text-anchor="middle" font-size="13" fill="var(--svg-violet)">←</text>

      <rect x="584" y="46" width="156" height="68" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="662" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-violet)">$SDH 索引（写去重）</text>
      <text x="662" y="88" text-anchor="middle" font-size="9.2" fill="var(--svg-ink)">SD 哈希 → $SDS 偏移</text>
      <text x="662" y="103" text-anchor="middle" font-size="8.6" fill="var(--svg-ink-muted)">复用已有安全描述符</text>

      <rect x="20" y="136" width="168" height="70" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="104" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">ADS 交换数据流</text>
      <text x="104" y="176" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">命名 80H 隐藏数据</text>
      <text x="104" y="192" text-anchor="middle" font-size="8.5" fill="var(--svg-warn)">W2K.Stream 搬运病毒</text>

      <rect x="204" y="136" width="168" height="70" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="288" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">稀疏文件 &amp; 配额</text>
      <text x="288" y="176" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">空洞偏移字节 = 0</text>
      <text x="288" y="192" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">$Quota：$O / $Q 索引</text>

      <rect x="388" y="136" width="168" height="70" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="472" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-violet)">重解析点 / 硬链接</text>
      <text x="472" y="176" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">/D 软链 · /J 联接</text>
      <text x="472" y="192" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">/H 共用同 MFT 记录</text>

      <rect x="572" y="136" width="168" height="70" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="656" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">动态多分区卷</text>
      <text x="656" y="176" text-anchor="middle" font-size="8.8" fill="var(--svg-ink)">跨区≤32 / RAID-0/1</text>
      <text x="656" y="192" text-anchor="middle" font-size="8.5" fill="var(--svg-ink-muted)">RAID-5 (≥3盘 XOR)</text>
    </svg>`,
  },
};

/** 新增 12 组 SVG 节点点击详情（支持鼠标交互查看深度解析） */
export const EXTRA_SVG_NODE_DETAILS: Record<string, SvgNodeDetail[]> = {
  kp09: [
    { match: '上游口径变更', title: '口径变更 ≠ 数据错误', desc: '字段同名但计算逻辑或筛选范围变更（如 SUM 改 AVG、移除时间过滤），必须做版本管理而非直接改写旧表。' },
    { match: '血缘下游追踪', title: '字段级 + 算子级血缘检索', desc: '必须沿血缘同时排查输出字段引用方以及受 WHERE / JOIN 变更影响的全部报表与 API。' },
    { match: '双跑对账', title: '双跑对账与切换点标记', desc: '严禁无标记直接把新旧口径数值拼接在同一条趋势图里，应保留旧列并双跑过渡对账。' },
  ],
  kp16: [
    { match: 'VCN 0 → LCN 320', title: 'VCN 与 LCN 区别', desc: 'VCN 是文件内虚拟簇编号（从 0 连续）；LCN 是相对整个卷起点的逻辑簇号，经 Data Run 映射。' },
    { match: '松弛 2,288 B', title: '文件松弛空间', desc: '末簇未被文件占满的 2,288 B 仍标为已占用（$Bitmap=1），但可能残留此前该簇已删文件片段。' },
  ],
  kp24: [
    { match: '数据区原样保留', title: '快速格式化主战场', desc: '仅重写 DBR 并重建空 $MFT/$Bitmap/$LogFile，用户数据簇内容几乎完好，立刻停写可高比例恢复。' },
    { match: '逐扇区写 0x00', title: 'Vista+ 完全格式化', desc: 'Windows Vista 及之后完全格式化会逐扇区写零，数据基本不可恢复（Vista 之前仅扫坏道不写零）。' },
  ],
  kp30: [
    { match: '04 B0 (高度)', title: 'SOF 高度字段（+5..+6）', desc: '3 组件 SOF 段长固定 17，+5..+6 为 2B 大端高度（非 +4！），0x04B0 = 4×256 + 176 = 1,200 px。' },
    { match: '03 C0 (宽度)', title: 'SOF 宽度字段（+7..+8）', desc: '+7..+8 为 2B 大端宽度，0x03C0 = 3×256 + 192 = 960 px；改 1280 写 05 00（勿错写小端 00 05）。' },
  ],
  kp33: [
    { match: '假 FF D9!', title: 'Exif 缩略图假 EOI', desc: 'APP1（FF E1）段常嵌缩略图子 JPEG；若未跳段直接搜首个 FF D9 截断，将丢失整张主图！' },
    { match: '真 EOI', title: 'SOS 之后定位主图结尾', desc: '必须按段长跳过头部段到达 FF DA（SOS）后，忽略 FF 00 与 RST 标记再定位主图 FF D9。' },
  ],
  kp39: [
    { match: '✕ 超标', title: '等价类甲超标判定', desc: '$$0.5 \\times (|0.60-0.50| + |0.25-0.30| + |0.15-0.20|) = 0.10 > 0.08$$，一类超标整表即不满足！' },
    { match: '0.05 ≤ 0.08', title: '等价类乙达标', desc: '$$0.5 \\times (0 + 0.05 + 0.05) = 0.05 \\le 0.08$$；但严禁用两类均值 0.075 宣称整表满足。' },
  ],
  kp42: [
    { match: '伪匿名陷阱', title: '常见无效隐私手段', desc: '固定偏移在差分查询中完全抵消；身份证普通 SHA-256 可穷举碰撞；可逆假名化仍属个人信息。' },
    { match: 'Laplace 加噪', title: '匹配全局灵敏度 Δf', desc: '加噪尺度 $$b = \\Delta f / \\varepsilon$$ 必须匹配查询类型与截断上限，否则无法兑现预期 $$\\varepsilon$$-DP 保护。' },
  ],
  kp44: [
    { match: '串行组合', title: '有记录重叠即相加', desc: '即使查询间隔数月，只要针对同一批人或有交集子集，总隐私预算必须累加 $$\\sum \\varepsilon_i$$。' },
    { match: '并行组合', title: '互不相交取最大', desc: '仅当各子集完全两两不相交（每人最多出现一次）时，总预算取 $$\\max(\\varepsilon_i)$$。' },
    { match: '后处理不变性', title: '零预算消耗边界', desc: '只处理已加噪输出（取整、截 0、画图）消耗 $$\\Delta\\varepsilon = 0$$；若再读取原始数据库则破坏边界。' },
  ],
  kp49: [
    { match: '检全率 Recall', title: '检全率计算口径', desc: '唯一正确恢复数 ÷ 样品应识别删除数；重复检出同一文件时分子只计 1 次。' },
    { match: '检准率 Precision', title: '检准率重复陷阱', desc: '唯一正确恢复数 ÷ 工具检出总数；重复项分子只计 1 次、分母计多次！' },
    { match: '法拉第笼', title: 'SWGDE 射频隔离要点', desc: '屏蔽箱部件会老化且强基站附近可能穿透，必须同步开启手机飞行模式。' },
  ],
  kp50: [
    { match: '$SII 索引', title: '权限校验读取路径', desc: '先读文件 10H 偏移 0x34 的 SecID，再查 $SII 索引定位 $SDS 流中安全描述符偏移。' },
    { match: '$SDH 索引', title: '权限写入哈希去重', desc: '新建/修改 ACL 时先算安全描述符哈希查 $SDH，若已存在直接复用同一 SecID。' },
  ],
  kp51: [
    { match: 'EBR1', title: '双基准偏移陷阱', desc: '表项 1 偏移相对本 EBR 扇区（73848+17=73865）；表项 2 偏移相对主扩展起点（73848+102408=176256）。' },
    { match: 'LFN#2', title: 'FAT32 长文件名 0x0F', desc: 'LFN 项属性字节为 0x0F，倒序排在短名项之前，每项 13 个 UTF-16LE 字符，bit6（0x40）标记末尾段。' },
  ],
  kp52: [
    { match: '量化 ÷Q', title: '有损压缩主要来源', desc: '标准量化表左上数值小保低频、右下数值大压缩高频，四舍五入后大量高频系数归零无法无损还原。' },
    { match: 'DPCM / RLE', title: 'DC/AC 分治编码', desc: 'DC 项只存与前块差值（DPCM）；AC 项用 (零个数, 组号) 行程编码并以 EOB=(0,0) 终止。' },
  ],
};
