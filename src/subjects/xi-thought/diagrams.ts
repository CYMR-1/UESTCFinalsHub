import type { SvgDiagramItem, SvgNodeDetail } from '@/types/subject';
import { EXTRA_KP_DIAGRAMS, EXTRA_SVG_NODE_DETAILS } from './diagrams-extra';

/**
 * 动态结构流程图（100% 使用 src/styles/tokens.css 中定义的 --svg-* 语义变量，零硬编码色值）
 */
export const ANIMATED_FLOW_SVGS: Record<string, SvgDiagramItem> = {
  kp03: {
    title: '习近平新时代中国特色社会主义思想科学体系逻辑总览',
    note: '核心考法：准确区分“十个明确”（主体内容与四梁八柱，起统摄作用）、“十四个坚持”（基本方略与实践路径）、“十三个方面成就”（实践成果与历史性变革）、“六个必须坚持”（世界观与方法论）。',
    svg: `<svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/>
        </marker>
        <marker id="xi-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="320" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">习近平新时代中国特色社会主义思想科学体系“四位一体”架构</text>

      <!-- 顶层：两个结合理论底座 -->
      <rect x="24" y="44" width="712" height="52" rx="9" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="380" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-warn)">理论根基：“两个结合”与三大重大时代课题</text>
      <text x="380" y="85" text-anchor="middle" font-size="10.5" fill="var(--svg-ink-muted)">马克思主义基本原理同中国具体实际相结合、同中华优秀传统文化相结合（魂脉 + 根脉）</text>

      <!-- 向下流动箭线 -->
      <path d="M120 96 L120 124" fill="none" stroke="var(--svg-warn)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#xi-arr-warn)"/>
      <path d="M294 96 L294 124" fill="none" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#xi-arr-acc)"/>
      <path d="M468 96 L468 124" fill="none" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#xi-arr-acc)"/>
      <path d="M642 96 L642 124" fill="none" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#xi-arr-acc)"/>

      <!-- 四大支柱 -->
      <rect x="24" y="130" width="166" height="114" rx="10" fill="var(--svg-warn-solid)"/>
      <text x="107" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-on-solid)">十个明确</text>
      <text x="107" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">四梁八柱 · 统摄作用</text>
      <text x="107" y="198" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">最核心、最重要内容</text>
      <text x="107" y="216" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">回答“是什么”</text>
      <text x="107" y="233" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">理论骨架与基本精神</text>

      <rect x="206" y="130" width="166" height="114" rx="10" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="289" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-accent)">十四个坚持</text>
      <text x="289" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">基本方略 · 实践要求</text>
      <text x="289" y="198" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">党的基本方略展开</text>
      <text x="289" y="216" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">回答“怎么办”</text>
      <text x="289" y="233" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">路线图与方法论落地</text>

      <rect x="388" y="130" width="166" height="114" rx="10" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="471" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-ok)">十三个方面成就</text>
      <text x="471" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">实践成果 · 全景总结</text>
      <text x="471" y="198" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">历史性成就与变革</text>
      <text x="471" y="216" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">验证理论科学性</text>
      <text x="471" y="233" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">十九届六中全会概括</text>

      <rect x="570" y="130" width="166" height="114" rx="10" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.6"/>
      <text x="653" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-violet)">六个必须坚持</text>
      <text x="653" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">世界观与方法论</text>
      <text x="653" y="198" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">人民至上 · 自信自立</text>
      <text x="653" y="216" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">守正创新 · 问题导向</text>
      <text x="653" y="233" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">系统观念 · 胸怀天下</text>

      <!-- 底层：红线总结 -->
      <rect x="24" y="262" width="712" height="40" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">贯穿全篇的一根红线：人民至上 ｜ 决定性意义：“两个确立”是应对一切不确定性的最大确定性</text>
    </svg>`,
  },

  kp15: {
    title: '中国式现代化百年探索四阶段与“两步走”战略路线图',
    note: '历年简答/材料高频：精准对应四个历史时期的四大贡献措辞，以及 2020–2035（基本实现，五强一健康建成，其余基本建成）与 2035–本世纪中叶（建成现代化强国）的时间节点。',
    svg: `<svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-arr-15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/>
        </marker>
        <marker id="xi-arr-ok15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="310" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">① 中国共产党领导探索中国式现代化的四个历史阶段</text>

      <rect x="24" y="44" width="160" height="92" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
      <text x="104" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">新民主主义革命</text>
      <text x="104" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">创造根本社会条件</text>
      <text x="104" y="108" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">推翻三座大山</text>
      <text x="104" y="124" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">实现民族独立解放</text>

      <path d="M184 90 L204 90" fill="none" stroke="var(--svg-warn)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#xi-arr-15)"/>

      <rect x="208" y="44" width="160" height="92" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
      <text x="288" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">社会主义革命建设</text>
      <text x="288" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">奠定根本政治前提</text>
      <text x="288" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">和制度基础</text>
      <text x="288" y="124" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">建立独立工业体系</text>

      <path d="M368 90 L388 90" fill="none" stroke="var(--svg-warn)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#xi-arr-15)"/>

      <rect x="392" y="44" width="160" height="92" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
      <text x="472" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">改革开放新时期</text>
      <text x="472" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">充满活力的体制保证</text>
      <text x="472" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">快速发展的物质条件</text>
      <text x="472" y="124" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">历史性伟大决策</text>

      <path d="M552 90 L572 90" fill="none" stroke="var(--svg-warn)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#xi-arr-15)"/>

      <rect x="576" y="44" width="160" height="92" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="656" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">中国特色社会主义新时代</text>
      <text x="656" y="87" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--svg-ink)">更完善的制度保证</text>
      <text x="656" y="104" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--svg-ink)">更坚实的物质基础</text>
      <text x="656" y="121" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--svg-ink)">更主动的精神力量</text>

      <line x1="24" y1="154" x2="736" y2="154" stroke="var(--svg-border-soft)" stroke-dasharray="4 4"/>
      <text x="24" y="176" font-size="13" font-weight="700" fill="var(--svg-ok)">② 全面建成社会主义现代化强国“两步走”战略安排</text>

      <rect x="24" y="192" width="332" height="98" rx="10" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="190" y="216" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-ok)">第一步：2020 年 → 2035 年（基本实现）</text>
      <text x="190" y="238" text-anchor="middle" font-size="10.2" fill="var(--svg-ink)">人均 GDP 达中等发达国家水平，跻身创新型国家前列</text>
      <text x="190" y="257" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-warn)">建成：教育/科技/人才/文化/体育强国、健康中国</text>
      <text x="190" y="276" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">口诀：五强一健康“建成”，法治/美丽中国等其余均“基本建成”</text>

      <path d="M356 241 L400 241" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" stroke-dasharray="6 4" class="svg-flow-dash" marker-end="url(#xi-arr-ok15)"/>

      <rect x="406" y="192" width="330" height="98" rx="10" fill="var(--svg-warn-solid)"/>
      <text x="571" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">第二步：2035 年 → 本世纪中叶（全面建成）</text>
      <text x="571" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">富强 · 民主 · 文明 · 和谐 · 美丽</text>
      <text x="571" y="264" text-anchor="middle" font-size="10.5" fill="var(--svg-on-solid)">社会主义现代化强国</text>
      <text x="571" y="281" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">综合国力和国际影响力领先，全体人民共同富裕基本实现</text>
    </svg>`,
  },

  kp40: {
    title: '新发展理念 → 高质量发展 → 新发展格局与新质生产力联动机制',
    note: '第6章经济主线一张图串联：新发展理念是指挥棒（必由之路），高质量发展是首要任务（鲜明主题），新发展格局是战略基点（最本质特征是高水平自立自强），实体经济是着力点，新质生产力是内在要求和重要着力点。',
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-arr-40" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/>
        </marker>
        <marker id="xi-arr-g40" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="285" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">新时代经济高质量发展核心链条（第 6 章高频联动）</text>

      <rect x="24" y="48" width="176" height="148" rx="10" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="112" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">新发展理念（先导）</text>
      <text x="112" y="96" text-anchor="middle" font-size="10.2" fill="var(--svg-ink)">创新 → 解决发展动力</text>
      <text x="112" y="116" text-anchor="middle" font-size="10.2" fill="var(--svg-ink)">协调 → 解决不平衡</text>
      <text x="112" y="136" text-anchor="middle" font-size="10.2" fill="var(--svg-ink)">绿色 → 人与自然和谐</text>
      <text x="112" y="156" text-anchor="middle" font-size="10.2" fill="var(--svg-ink)">开放 → 解决内外联动</text>
      <text x="112" y="176" text-anchor="middle" font-size="10.2" fill="var(--svg-ink)">共享 → 社会公平正义</text>

      <path d="M200 122 L242 122" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" stroke-dasharray="6 4" class="svg-flow-dash" marker-end="url(#xi-arr-40)"/>
      <text x="221" y="113" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">引领</text>

      <rect x="248" y="48" width="218" height="148" rx="10" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.8"/>
      <text x="357" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-ok)">高质量发展（首要任务）</text>
      <text x="357" y="94" text-anchor="middle" font-size="10" fill="var(--svg-ink)">主线：深化供给侧结构性改革</text>
      <text x="357" y="113" text-anchor="middle" font-size="10" fill="var(--svg-ink)">转变：从“有没有”转向“好不好”</text>
      <rect x="262" y="126" width="190" height="58" rx="7" fill="var(--svg-surface)" stroke="var(--svg-ok)" stroke-width="1.2"/>
      <text x="357" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">新质生产力（2026新大纲）</text>
      <text x="357" y="163" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">特点在创新 · 关键在质优</text>
      <text x="357" y="177" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">标志：全要素生产率大幅提升</text>

      <path d="M466 122 L508 122" fill="none" stroke="var(--svg-ok)" stroke-width="2.2" stroke-dasharray="6 4" class="svg-flow-dash" marker-end="url(#xi-arr-g40)"/>
      <text x="487" y="113" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-ok)">基点</text>

      <rect x="514" y="48" width="222" height="148" rx="10" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="625" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-amber)">新发展格局（双循环）</text>
      <text x="625" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">国内大循环为主体</text>
      <text x="625" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">国内国际双循环相互促进</text>
      <text x="625" y="138" text-anchor="middle" font-size="9.8" fill="var(--svg-warn)">最本质特征：高水平自立自强</text>
      <text x="625" y="157" text-anchor="middle" font-size="9.8" fill="var(--svg-ink-muted)">立足点：满足国内需求</text>
      <text x="625" y="176" text-anchor="middle" font-size="9.8" fill="var(--svg-ink-muted)">着力点：实体经济 + 产业体系</text>

      <rect x="24" y="214" width="712" height="54" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">制度支撑：社会主义基本经济制度（所有制 + 分配制度 + 社会主义市场经济体制）</text>
      <text x="380" y="255" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">关键：处理好政府和市场的关系 ｜ 根基：农业强国（乡村振兴） ｜ 两个毫不动摇：国企做强做优做大，民企做大做优做强</text>
    </svg>`,
  },

  kp81: {
    title: '全面从严治党体系与“以伟大自我革命引领伟大社会革命”闭环架构',
    note: '第17章高频考点全览：把党的政治建设摆在首位（统领），坚持纪律建设为治本之策，一体推进不敢腐（前提）、不能腐（关键）、不想腐（根本），以自我净化/完善/革新/提高跳出历史周期率。',
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-arr-81" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/>
        </marker>
        <marker id="xi-arr-v81" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-violet-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="285" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">全面从严治党体系与党的自我革命逻辑闭环（第 17 章）</text>

      <!-- 左：政治建设统领 -->
      <rect x="24" y="48" width="208" height="146" rx="10" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="128" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-warn)">政治建设摆在首位（统领）</text>
      <text x="128" y="96" text-anchor="middle" font-size="10" fill="var(--svg-ink)">政治建设首要：服从中央维护权威</text>
      <text x="128" y="117" text-anchor="middle" font-size="10" fill="var(--svg-ink)">党内政治生活首要：思想教育武装</text>
      <text x="128" y="138" text-anchor="middle" font-size="10" fill="var(--svg-ink)">组织路线重点：严密党的组织体系</text>
      <text x="128" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">治本之策：加强纪律建设</text>
      <text x="128" y="180" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">党性根本 · 党风表现 · 党纪保障</text>

      <path d="M232 121 L266 121" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" stroke-dasharray="6 4" class="svg-flow-dash" marker-end="url(#xi-arr-81)"/>

      <!-- 中：反腐败“三不腐” -->
      <rect x="272" y="48" width="210" height="146" rx="10" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="377" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">反腐败（最彻底的自我革命）</text>
      <text x="377" y="95" text-anchor="middle" font-size="10" fill="var(--svg-ink)">鲜明特征：标本兼治</text>
      <text x="377" y="115" text-anchor="middle" font-size="10" fill="var(--svg-ink)">反腐倡廉核心：制度制约监督权力</text>
      <rect x="286" y="128" width="182" height="54" rx="7" fill="var(--svg-surface)" stroke="var(--svg-accent)"/>
      <text x="377" y="148" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-accent)">“三不腐”一体推进</text>
      <text x="377" y="168" text-anchor="middle" font-size="9.8" fill="var(--svg-ink-muted)">不敢腐(前提)·不能腐(关键)·不想腐(根本)</text>

      <path d="M482 121 L516 121" fill="none" stroke="var(--svg-violet)" stroke-width="2.2" stroke-dasharray="6 4" class="svg-flow-dash" marker-end="url(#xi-arr-v81)"/>

      <!-- 右：跳出历史周期率与四个自我 -->
      <rect x="522" y="48" width="214" height="146" rx="10" fill="var(--svg-violet-solid)"/>
      <text x="629" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">跳出历史周期率两个答案</text>
      <text x="629" y="96" text-anchor="middle" font-size="10" fill="var(--svg-on-solid)">① 人民监督政府（延安窑洞）</text>
      <text x="629" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-on-solid)">② 勇于自我革命（新时代答案）</text>
      <text x="629" y="142" text-anchor="middle" font-size="10" fill="var(--svg-on-solid)">四个自我重要途径：</text>
      <text x="629" y="162" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-on-solid)">自我净化 · 自我完善</text>
      <text x="629" y="180" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-on-solid)">自我革新 · 自我提高</text>

      <!-- 底层：全面从严治党四全体系 + 三个务必 -->
      <rect x="24" y="212" width="712" height="56" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="235" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">全面从严治党体系：内容全涵盖 · 对象全覆盖 · 责任全链条 · 制度全贯通（核心在领导、基础在全面、关键在严、要害在治）</text>
      <text x="380" y="255" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">牢记“三个务必”：不忘初心牢记使命 · 谦虚谨慎艰苦奋斗 · 敢于斗争善于斗争 ｜ 以伟大自我革命引领伟大社会革命</text>
    </svg>`,
  },
};

/**
 * 静态核心原理图解（100% 使用 tokens.css --svg-* 语义变量）
 */
export const KP_DIAGRAMS: Record<string, SvgDiagramItem> = {
  kp12: {
    title: '“五位一体”总体布局与“四个全面”战略布局协同结构图',
    note: '高频辨析：“五位一体”回答全面建设社会主义现代化国家的具体领域布局；“四个全面”中全面建设社会主义现代化国家居于引领地位（战略目标），其余三个全面是战略举措。',
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <rect width="760" height="280" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>

      <rect x="22" y="20" width="348" height="240" rx="10" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <rect x="22" y="20" width="348" height="36" rx="10" fill="var(--svg-accent-solid)"/>
      <text x="196" y="43" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">“五位一体”总体布局（全面推进）</text>

      <rect x="40" y="70" width="148" height="44" rx="7" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="114" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">经济建设（根本）</text>
      <text x="114" y="106" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">高质量发展 · 富强</text>

      <rect x="204" y="70" width="148" height="44" rx="7" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="278" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">政治建设（保障）</text>
      <text x="278" y="106" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">全过程人民民主 · 民主</text>

      <rect x="40" y="128" width="148" height="44" rx="7" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="114" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">文化建设（灵魂）</text>
      <text x="114" y="164" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">文化自信强国 · 文明</text>

      <rect x="204" y="128" width="148" height="44" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="278" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">社会建设（条件）</text>
      <text x="278" y="164" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">民生福祉治理 · 和谐</text>

      <rect x="96" y="188" width="200" height="48" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="196" y="209" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">生态文明建设（基础）</text>
      <text x="196" y="226" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">人与自然和谐共生 · 美丽中国</text>

      <rect x="390" y="20" width="348" height="240" rx="10" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <rect x="390" y="20" width="348" height="36" rx="10" fill="var(--svg-warn-solid)"/>
      <text x="564" y="43" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">“四个全面”战略布局（战略抉择）</text>

      <rect x="412" y="72" width="304" height="52" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.8"/>
      <text x="564" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-warn)">战略目标（引领地位）</text>
      <text x="564" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">全面建设社会主义现代化国家</text>

      <rect x="412" y="140" width="94" height="98" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="459" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">全面深化</text>
      <text x="459" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">改革</text>
      <text x="459" y="210" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">根本动力</text>
      <text x="459" y="226" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">战略举措</text>

      <rect x="517" y="140" width="94" height="98" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="564" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">全面</text>
      <text x="564" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">依法治国</text>
      <text x="564" y="210" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">基本方式</text>
      <text x="564" y="226" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">法治保障</text>

      <rect x="622" y="140" width="94" height="98" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="669" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">全面</text>
      <text x="669" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">从严治党</text>
      <text x="669" y="210" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">政治保证</text>
      <text x="669" y="226" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">自我革命</text>
    </svg>`,
  },

  kp46: {
    title: '全过程人民民主：“四统一 · 三全 · 三最”与制度载体架构图',
    note: '第8章必背结构：全过程人民民主是社会主义民主政治的本质属性，通过人民代表大会制度（重要制度载体）、协商民主（重要形式）、基层民主（重要体现）落地生根。',
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <rect width="760" height="270" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">全过程人民民主核心内涵与人民当家作主制度载体</text>

      <rect x="24" y="46" width="234" height="142" rx="9" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="141" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">四个相统一</text>
      <text x="141" y="96" text-anchor="middle" font-size="10.2" fill="var(--svg-ink)">① 过程民主和成果民主相统一</text>
      <text x="141" y="120" text-anchor="middle" font-size="10.2" fill="var(--svg-ink)">② 程序民主和实质民主相统一</text>
      <text x="141" y="144" text-anchor="middle" font-size="10.2" fill="var(--svg-ink)">③ 直接民主和间接民主相统一</text>
      <text x="141" y="168" text-anchor="middle" font-size="10.2" fill="var(--svg-ink)">④ 人民民主和国家意志相统一</text>

      <rect x="274" y="46" width="212" height="66" rx="9" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="380" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-warn)">“三全”鲜明特色</text>
      <text x="380" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">全链条 · 全方位 · 全覆盖</text>

      <rect x="274" y="122" width="212" height="66" rx="9" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
      <text x="380" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">“三最”显著优势</text>
      <text x="380" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">最广泛 · 最真实 · 最管用</text>

      <rect x="502" y="46" width="234" height="142" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.5"/>
      <text x="619" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ink)">实践制度载体</text>
      <text x="619" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">人民代表大会制度</text>
      <text x="619" y="112" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">重要制度载体（根本政治制度）</text>
      <text x="619" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-violet)">社会主义协商民主</text>
      <text x="619" y="152" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">重要形式 · 独特独有独到</text>
      <text x="619" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">基层民主（重要体现）</text>

      <rect x="24" y="206" width="712" height="46" rx="8" fill="var(--svg-accent-solid)"/>
      <text x="380" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-on-solid)">中国特色社会主义政治发展道路核心：党的领导（根本保证）+ 人民当家作主（本质特征）+ 依法治国（基本方式）有机统一</text>
      <text x="380" y="244" text-anchor="middle" font-size="9.8" fill="var(--svg-on-solid)">走中国特色社会主义政治发展道路，最根本的是坚持党的领导</text>
    </svg>`,
  },

  kp64: {
    title: '总体国家安全观核心定位与“三位一体”统筹架构图',
    note: '第13章客观题高频考点：牢记“人民安全为宗旨、政治安全为根本、经济安全为基础、军事科技文化社会安全为保障、促进国际安全为依托”，以及人民安全居于中心地位。',
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <rect width="760" height="270" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">总体国家安全观“五大要素”与三者有机统一</text>

      <rect x="24" y="48" width="132" height="90" rx="8" fill="var(--svg-warn-solid)"/>
      <text x="90" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">人民安全</text>
      <text x="90" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-on-solid)">宗旨 · 中心地位</text>
      <text x="90" y="118" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">一切为了人民</text>

      <rect x="168" y="48" width="132" height="90" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="234" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">政治安全</text>
      <text x="234" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">根本 · 首要任务</text>
      <text x="234" y="118" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">政权/制度/意识形态</text>

      <rect x="312" y="48" width="132" height="90" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="378" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-ok)">经济安全</text>
      <text x="378" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">基础</text>
      <text x="378" y="118" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">守住安全发展底线</text>

      <rect x="456" y="48" width="136" height="90" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="524" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">军事科技文化社会</text>
      <text x="524" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">保障</text>
      <text x="524" y="118" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">重点领域主阵地</text>

      <rect x="604" y="48" width="132" height="90" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.6"/>
      <text x="670" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-violet)">促进国际安全</text>
      <text x="670" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">依托</text>
      <text x="670" y="118" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">全球安全倡议</text>

      <rect x="24" y="158" width="348" height="92" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="198" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ink)">统筹发展和安全（一体之两翼 · 驱动之双轮）</text>
      <text x="198" y="206" text-anchor="middle" font-size="10" fill="var(--svg-ok)">发展解决动力问题：是解决安全问题的总钥匙</text>
      <text x="198" y="226" text-anchor="middle" font-size="10" fill="var(--svg-warn)">安全解决保障问题：确保国家和民族行稳致远</text>

      <rect x="388" y="158" width="348" height="92" rx="9" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="562" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ink)">核心高频考点速查</text>
      <text x="562" y="204" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">关键在于“总体” ｜ 根基：国家安全（民族复兴）</text>
      <text x="562" y="223" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">前提：社会稳定（国家强盛） ｜ 治本之策：健全国家安全体系</text>
      <text x="562" y="241" text-anchor="middle" font-size="10" fill="var(--svg-warn)">原则要求：国家利益至上（实现政治与人民安全的要求）</text>
    </svg>`,
  },

  kp72: {
    title: '“一国两制”宪制架构与新时代党解决台湾问题总体方略全景图',
    note: '第15章核心速览：厘清“一国”是根与本、“两制”从属派生于“一国”，以及新时代党解决台湾问题总体方略的十项定位。',
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <rect width="760" height="280" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>

      <!-- 左侧：一国两制 -->
      <rect x="22" y="20" width="314" height="240" rx="10" fill="var(--svg-surface)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <rect x="22" y="20" width="314" height="36" rx="10" fill="var(--svg-warn-solid)"/>
      <text x="179" y="43" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">“一国两制”核心宪制逻辑</text>

      <rect x="38" y="68" width="282" height="44" rx="7" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="179" y="87" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-warn)">最高原则：维护国家主权、安全、发展利益</text>
      <text x="179" y="103" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">根本宗旨：维护主权安全发展利益 + 港澳长期繁荣稳定</text>

      <rect x="38" y="122" width="282" height="58" rx="7" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)"/>
      <text x="179" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">“一国”是根和本 · “两制”从属派生</text>
      <text x="179" y="160" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">中央全面管治权（源/本）→ 特区高度自治权（流/末）</text>
      <text x="179" y="174" text-anchor="middle" font-size="9.2" fill="var(--svg-ink-muted)">不存在“剩余权力” ｜ 宪制基础：宪法 + 基本法</text>

      <rect x="38" y="190" width="282" height="54" rx="7" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)"/>
      <text x="179" y="211" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ok)">落实“爱国者治港”“爱国者治澳”</text>
      <text x="179" y="231" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">香港国安法：中央负根本责任 · 特区负宪制责任</text>

      <!-- 右侧：解决台湾问题总体方略核心要点 -->
      <rect x="354" y="20" width="384" height="240" rx="10" fill="var(--svg-surface)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <rect x="354" y="20" width="384" height="36" rx="10" fill="var(--svg-accent-solid)"/>
      <text x="546" y="43" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">新时代党解决台湾问题总体方略（高频定位）</text>

      <rect x="370" y="68" width="170" height="40" rx="6" fill="var(--svg-accent-soft)"/>
      <text x="455" y="85" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">党中央集中统一领导</text>
      <text x="455" y="100" text-anchor="middle" font-size="9.2" fill="var(--svg-ink-muted)">统一的根本保证</text>

      <rect x="552" y="68" width="170" height="40" rx="6" fill="var(--svg-warn-soft)"/>
      <text x="637" y="85" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">民族复兴进程中推进</text>
      <text x="637" y="100" text-anchor="middle" font-size="9.2" fill="var(--svg-ink-muted)">统一的历史方位</text>

      <rect x="370" y="116" width="170" height="40" rx="6" fill="var(--svg-ok-soft)"/>
      <text x="455" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ok)">一中原则与九二共识</text>
      <text x="455" y="148" text-anchor="middle" font-size="9.2" fill="var(--svg-ink-muted)">统一的政治基础</text>

      <rect x="552" y="116" width="170" height="40" rx="6" fill="var(--svg-amber-soft)"/>
      <text x="637" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">和平发展与融合发展</text>
      <text x="637" y="148" text-anchor="middle" font-size="9.2" fill="var(--svg-ink-muted)">统一的实践途径</text>

      <rect x="370" y="164" width="170" height="40" rx="6" fill="var(--svg-violet-soft)"/>
      <text x="455" y="181" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-violet)">粉碎“台独”分裂图谋</text>
      <text x="455" y="196" text-anchor="middle" font-size="9.2" fill="var(--svg-ink-muted)">统一的必然要求</text>

      <rect x="552" y="164" width="170" height="40" rx="6" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)"/>
      <text x="637" y="181" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-warn)">决不承诺放弃使用武力</text>
      <text x="637" y="196" text-anchor="middle" font-size="9.2" fill="var(--svg-ink-muted)">统一的战略支撑</text>

      <rect x="370" y="212" width="352" height="34" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-border)"/>
      <text x="546" y="233" text-anchor="middle" font-size="9.6" font-weight="700" fill="var(--svg-ink)">大政方针：和平统一、一国两制 ｜ 根本动力：团结台胞争取民心</text>
    </svg>`,
  },
  ...EXTRA_KP_DIAGRAMS,
};

/** SVG 交互热点节点详情映射（覆盖全部 18 张 SVG 的每个可点击节点，词条互不雷同） */
export const SVG_NODE_DETAILS: Record<string, SvgNodeDetail[]> = {
  kp03: [
    {
      match: ['理论根基', '两个结合'],
      title: '“两个结合”理论底座（魂脉 + 根脉）',
      desc: '把马克思主义基本原理同中国具体实际相结合、同中华优秀传统文化相结合；马克思主义是魂脉，中华优秀传统文化是根脉，二者缺一不可。',
    },
    {
      match: '十个明确',
      title: '十个明确（主体内容与四梁八柱）',
      desc: '习近平新时代中国特色社会主义思想最重要、最核心的内容，起统摄作用，集中回答新时代坚持和发展什么样的中国特色社会主义等重大理论问题。',
    },
    {
      match: '十四个坚持',
      title: '十四个坚持（基本方略）',
      desc: '新时代坚持和发展中国特色社会主义的基本方略，侧重实践层面“怎么办”，是落实“十个明确”的行动纲领和路线图。',
    },
    {
      match: '十三个方面成就',
      title: '十三个方面成就（实践全景）',
      desc: '党的十九届六中全会从十三个方面全景式概括新时代的历史性成就和历史性变革，直接印证这一思想的科学性与真理性。',
    },
    {
      match: '六个必须坚持',
      title: '六个必须坚持（世界观与方法论）',
      desc: '人民至上是根本价值立场，自信自立是内在精神特质，守正创新是鲜明理论品格，问题导向是重要实践要求，系统观念是基本思想方法，胸怀天下是境界格局。',
    },
    {
      match: ['贯穿全篇的一根红线', '两个确立'],
      title: '根本红线与“两个确立”决定性意义',
      desc: '人民至上是贯穿全篇的一根红线；“两个确立”是党在新时代取得的重大政治成果，是应对一切不确定性的最大确定性。',
    },
  ],
  kp12: [
    {
      match: '经济建设',
      title: '经济建设（“五位一体”之根本）',
      desc: '围绕高质量发展推动经济持续健康发展，对应社会主义现代化强国“富强”目标，是其他建设发展的物质基础。',
    },
    {
      match: '政治建设',
      title: '政治建设（“五位一体”之保障）',
      desc: '坚持党的领导、人民当家作主、依法治国有机统一，发展全过程人民民主，对应“民主”目标。',
    },
    {
      match: '文化建设',
      title: '文化建设（“五位一体”之灵魂）',
      desc: '坚定文化自信，培育和践行社会主义核心价值观，铸就社会主义文化新辉煌，对应“文明”目标。',
    },
    {
      match: '社会建设',
      title: '社会建设（“五位一体”之条件）',
      desc: '在发展中保障和改善民生，完善共建共治共享的社会治理制度，扎扎实实推进共同富裕，对应“和谐”目标。',
    },
    {
      match: '生态文明建设',
      title: '生态文明建设（“五位一体”之基础）',
      desc: '践行绿水青山就是金山银山理念，促进人与自然和谐共生，建设美丽中国，对应“美丽”目标。',
    },
    {
      match: ['战略目标', '全面建设社会主义现代化国家'],
      title: '全面建设社会主义现代化国家（战略目标）',
      desc: '在“四个全面”战略布局中居于引领地位，是统领全局的战略目标；其余三个“全面”均为保障目标实现的战略举措。',
    },
    {
      match: ['全面深化', '根本动力'],
      title: '全面深化改革（根本动力）',
      desc: '以推进国家治理体系和治理能力现代化为总目标，着力破除深层次体制机制障碍，为现代化注入持续动力。',
    },
    {
      match: '依法治国',
      title: '全面依法治国（基本方式与法治保障）',
      desc: '坚持中国特色社会主义法治道路，统筹法治国家、法治政府、法治社会一体建设，为现代化提供稳定制度预期。',
    },
    {
      match: '从严治党',
      title: '全面从严治党（政治保证）',
      desc: '以党的政治建设为统领、以伟大自我革命引领伟大社会革命，确保党始终成为中国特色社会主义事业的坚强领导核心。',
    },
  ],
  kp15: [
    {
      match: '新民主主义革命',
      title: '新民主主义革命时期（根本社会条件）',
      desc: '推翻帝国主义、封建主义、官僚资本主义“三座大山”，实现民族独立与人民解放，为中国式现代化创造根本社会条件。',
    },
    {
      match: '社会主义革命建设',
      title: '社会主义革命和建设时期（政治前提与制度基础）',
      desc: '完成社会主义改造并建立独立比较完整的工业体系与国民经济体系，为现代化奠定根本政治前提和制度基础。',
    },
    {
      match: '改革开放新时期',
      title: '改革开放和社会主义现代化建设新时期',
      desc: '作出改革开放的历史性决策，为中国式现代化提供充满新的活力的体制保证和快速发展的物质条件。',
    },
    {
      match: '中国特色社会主义新时代',
      title: '新时代（三项“更为”）',
      desc: '推动党和国家事业取得历史性成就，为中国式现代化提供更为完善的制度保证、更为坚实的物质基础、更为主动的精神力量。',
    },
    {
      match: ['2035', '五强一健康'],
      title: '2035 年基本实现社会主义现代化辨析',
      desc: '口诀：教育/科技/人才/文化/体育强国与健康中国表述为“建成”；法治国家、美丽中国等其余目标均表述为“基本建成”或“基本实现”。',
    },
    {
      match: '本世纪中叶',
      title: '本世纪中叶全面建成现代化强国',
      desc: '建成富强民主文明和谐美丽的社会主义现代化强国，综合国力和国际影响力领先，全体人民共同富裕基本实现。',
    },
  ],
  kp40: [
    {
      match: '新发展理念',
      title: '新发展理念（发展指挥棒与先导）',
      desc: '创新解决动力问题，协调解决不平衡问题，绿色解决人与自然和谐问题，开放解决内外联动问题，共享解决社会公平正义问题。',
    },
    {
      match: '高质量发展',
      title: '高质量发展（首要任务与鲜明主题）',
      desc: '以深化供给侧结构性改革为主线，实现经济从“有没有”转向“好不好”，是全面建设社会主义现代化国家的首要任务。',
    },
    {
      match: '新质生产力',
      title: '新质生产力（2026 新大纲新增重点）',
      desc: '创新起主导作用，以全要素生产率大幅提升为核心标志；特点是创新，关键在质优，本质是先进生产力。',
    },
    {
      match: '新发展格局',
      title: '加快构建新发展格局（战略基点）',
      desc: '以国内大循环为主体、国内国际双循环相互促进；最本质特征是高水平自立自强，基本立足点是满足国内需求，着力点在实体经济。',
    },
    {
      match: '社会主义基本经济制度',
      title: '社会主义基本经济制度与“两个毫不动摇”',
      desc: '统筹所有制、分配制度与社会主义市场经济体制，关键是处理好政府和市场的关系，兼顾国企做强做优做大与民企健康发展。',
    },
  ],
  kp46: [
    {
      match: '四个相统一',
      title: '全过程人民民主的“四个相统一”',
      desc: '实现了过程民主和成果民主、程序民主和实质民主、直接民主和间接民主、人民民主和国家意志的有机统一。',
    },
    {
      match: '三全',
      title: '“三全”鲜明特色',
      desc: '全链条覆盖选举、协商、决策、管理、监督各环节，全方位贯穿政治经济社会文化各领域，全覆盖面向全体人民。',
    },
    {
      match: '三最',
      title: '“三最”显著优势',
      desc: '最广泛保障主体参与，最真实把人民意愿转化为治理效能，最管用避免空转内耗与形式主义选举。',
    },
    {
      match: ['实践制度载体', '人民代表大会制度'],
      title: '人民当家作主三大制度载体辨析',
      desc: '人民代表大会制度是重要制度载体（根本政治制度），社会主义协商民主是重要形式（独特独有独到），基层民主是重要体现。',
    },
    {
      match: '政治发展道路',
      title: '中国特色社会主义政治发展道路',
      desc: '关键在于坚持党的领导（根本保证）、人民当家作主（本质特征）、依法治国（基本方式）有机统一，最根本的是坚持党的领导。',
    },
  ],
  kp64: [
    {
      match: '人民安全',
      title: '人民安全（宗旨与中心地位）',
      desc: '在政治安全、人民安全、国家利益至上有机统一中居于中心地位，坚持国家安全一切为了人民、一切依靠人民。',
    },
    {
      match: '政治安全',
      title: '政治安全（国家安全的根本）',
      desc: '应对各领域安全风险挑战的首要任务，核心是维护政权安全、制度安全与意识形态安全。',
    },
    {
      match: '经济安全',
      title: '经济安全（国家安全的基础）',
      desc: '聚焦粮食、能源资源、重要产业链供应链和金融安全，守住不发生系统性风险的发展底线。',
    },
    {
      match: '军事科技文化社会',
      title: '军事科技文化社会安全（重要保障）',
      desc: '分别夯实国防安全、关键核心技术自主可控、文化与意识形态安全以及公共社会治理稳定阵地。',
    },
    {
      match: '促进国际安全',
      title: '促进国际安全（外部依托）',
      desc: '践行全球安全倡议，把自身安全同各国共同安全紧密结合，营造有利的外部和平发展环境。',
    },
    {
      match: '统筹发展和安全',
      title: '统筹发展和安全（两翼与双轮）',
      desc: '发展是解决安全问题的总钥匙（解决动力问题），安全是发展的前提保障（确保行稳致远），必须同步谋划部署。',
    },
    {
      match: '核心高频考点速查',
      title: '总体国家安全观高频定位辨析',
      desc: '关键在于“总体”；国家安全是民族复兴的根基，社会稳定是国家强盛的前提，健全国家安全体系是治本之策。',
    },
  ],
  kp72: [
    {
      match: '一国两制”核心宪制逻辑',
      title: '“一国两制”宪制逻辑总纲',
      desc: '宪法和基本法共同构成特别行政区宪制基础，“一国”是实行“两制”的前提和基础，必须坚持中央全面管治权和保障特区高度自治权相统一。',
    },
    {
      match: '解决台湾问题总体方略（高频定位）',
      title: '新时代党解决台湾问题总体方略（十个坚持）',
      desc: '从领导保证、历史方位、政治基础、实践途径、反“独”拒外、战略支撑等十个维度系统部署，是新时代对台工作的根本遵循。',
    },
    {
      match: '最高原则',
      title: '“一国两制”的最高原则与根本宗旨',
      desc: '维护国家主权、安全、发展利益是最高原则；根本宗旨还包括保持香港、澳门长期繁荣稳定。',
    },
    {
      match: ['从属派生', '剩余权力'],
      title: '“一国”与“两制”的源流本末关系',
      desc: '“一国”是实行“两制”的前提和基础，中央全面管治权是特区高度自治权之源，不存在所谓“剩余权力”。',
    },
    {
      match: '爱国者治港',
      title: '“爱国者治港”“爱国者治澳”与国安法责任',
      desc: '香港国安法明确中央对特区国家安全事务负根本责任，特区负宪制责任，牢牢把特区管治权掌握在爱国者手中。',
    },
    {
      match: '党中央集中统一领导',
      title: '党中央集中统一领导（根本保证）',
      desc: '在总体方略“十个坚持”中居首位，是把握两岸关系正确方向、推进祖国完全统一的根本保证。',
    },
    {
      match: '民族复兴进程中推进',
      title: '民族复兴进程中推进统一（历史方位）',
      desc: '台湾问题因民族弱乱而产生，必将随着民族复兴而解决，明确了推进祖国统一的历史大势。',
    },
    {
      match: '一中原则与九二共识',
      title: '一中原则与“九二共识”（政治基础）',
      desc: '体现一个中国原则的“九二共识”是两岸关系和平发展的政治基础，核心是双方均认同两岸同属一个中国。',
    },
    {
      match: '和平发展与融合发展',
      title: '和平发展与融合发展（实践途径）',
      desc: '深化两岸各领域融合发展，增进同胞亲情福祉，厚植祖国和平统一的民意与经济基础。',
    },
    {
      match: ['粉碎', '台独'],
      title: '坚决粉碎“台独”分裂图谋（必然要求）',
      desc: '绝不允许任何人在任何时候、以任何形式把台湾从中国分裂出去，同时坚决反对外部势力干涉中国内政。',
    },
    {
      match: '决不承诺放弃使用武力',
      title: '决不承诺放弃使用武力（战略支撑）',
      desc: '以最大诚意尽最大努力争取和平统一前景，保留采取一切必要措施的选项，针对的是极少数“台独”分裂分子及外部干涉。',
    },
    {
      match: '大政方针',
      title: '基本大政方针与根本动力',
      desc: '“和平统一、一国两制”是解决台湾问题的基本方针；团结台湾同胞、争取民心是推动统一的根本动力。',
    },
  ],
  kp81: [
    {
      match: '政治建设摆在首位',
      title: '以党的政治建设为统领',
      desc: '政治建设首要任务是保证全党服从中央、维护党中央权威和集中统一领导；加强纪律建设是全面从严治党的治本之策。',
    },
    {
      match: '三不腐',
      title: '不敢腐、不能腐、不想腐一体推进',
      desc: '“不敢”是前提（严惩震慑）、“不能”是关键（制度监督制约权力）、“不想”是根本（理想信念教育），三者协同发力。',
    },
    {
      match: '反腐败',
      title: '反腐败是最彻底的自我革命',
      desc: '标本兼治是新时代推进反腐败斗争的鲜明特征，反腐倡廉的核心在于通过制度制约和监督权力。',
    },
    {
      match: '跳出历史周期率',
      title: '跳出历史周期率的两个答案',
      desc: '第一个答案是延安窑洞提出的“让人民来监督政府”；第二个答案是新时代给出的“勇于自我革命”，途径为自我净化/完善/革新/提高。',
    },
    {
      match: ['全面从严治党体系', '三个务必'],
      title: '全面从严治党“四全”体系与“三个务必”',
      desc: '体系涵盖内容全涵盖、对象全覆盖、责任全链条、制度全贯通（核心在领导、基础在全面、关键在严、要害在治）。',
    },
  ],
  ...EXTRA_SVG_NODE_DETAILS,
};
