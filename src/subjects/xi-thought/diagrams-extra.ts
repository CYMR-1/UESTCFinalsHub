import type { SvgDiagramItem, SvgNodeDetail } from '@/types/subject';

/**
 * 补齐《习思想》第 3、4、5、7、9、10、11、12、14、16 章的 10 张交互式语义 SVG 知识结构图
 * 与原有 8 张图示合计 18 张，实现导论至第十七章 100% 全章配图覆盖。
 * 严格使用 src/styles/tokens.css 中定义的 --svg-* 变量，零硬编码色值。
 */
export const EXTRA_KP_DIAGRAMS: Record<string, SvgDiagramItem> = {
  // 第3章：坚持党的全面领导
  kp24: {
    title: '党的全面领导制度体系与运行逻辑架构图',
    note: '点击各节点查看教材定位：区分“最高原则”（党中央集中统一领导）、“主体内容”（党的全面领导制度）及“请示报告制度”等关键机制。',
    svg: `<svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-ex-24" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="320" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">第3章 · 党的全面领导制度体系（我国的根本领导制度）</text>

      <rect x="24" y="46" width="712" height="48" rx="9" fill="var(--svg-warn-solid)"/>
      <text x="380" y="67" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-on-solid)">最高原则：维护党中央权威和集中统一领导</text>
      <text x="380" y="84" text-anchor="middle" font-size="10" fill="var(--svg-on-solid)">党的领导是全面的、系统的、整体的 · 健全党中央对重大工作的领导体制（请示报告 + 督查落实）</text>

      <path d="M140 94 L140 120 M380 94 L380 120 M620 94 L620 120" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" stroke-dasharray="4 3" class="svg-flow-dash" marker-end="url(#xi-ex-24)"/>

      <rect x="24" y="124" width="224" height="68" rx="9" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
      <text x="136" y="149" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">不忘初心、牢记使命制度</text>
      <text x="136" y="170" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">形成长效机制 · 奠定坚实基础</text>

      <rect x="268" y="124" width="224" height="68" rx="9" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.4"/>
      <text x="380" y="149" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-warn)">党的全面领导制度</text>
      <text x="380" y="170" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">制度体系的主体内容 · 各领域全覆盖</text>

      <rect x="512" y="124" width="224" height="68" rx="9" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
      <text x="624" y="149" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">为人民执政、靠人民执政</text>
      <text x="624" y="170" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">反映制度体系的价值追求</text>

      <rect x="24" y="206" width="348" height="58" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
      <text x="198" y="231" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ink)">提高执政能力和领导水平制度</text>
      <text x="198" y="250" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">实践要求 · 政治领导力（首位）与群众组织力（根基）</text>

      <rect x="388" y="206" width="348" height="58" rx="9" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.4"/>
      <text x="562" y="231" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-violet)">全面从严治党制度</text>
      <text x="562" y="250" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">为坚持和完善根本领导制度提供坚强保证</text>

      <rect x="24" y="276" width="712" height="28" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border-soft)"/>
      <text x="380" y="294" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-ink)">易混提醒：根本领导制度 = 党的领导制度 ｜ 根本政治制度 = 人民代表大会制度</text>
    </svg>`,
  },

  // 第4章：坚持以人民为中心
  kp25: {
    title: '坚持以人民为中心与全体人民共同富裕逻辑架构图',
    note: '点击节点梳理教材第4章三节脉络：人民立场（根本政治立场）→ 坚持人民至上（三目递进）→ 落实发展思想（群众路线 + 办好实事 + 共同富裕）。',
    svg: `<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-ex-25" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="300" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">第4章 · 坚持以人民为中心“立场 → 理念 → 落实”三维架构</text>

      <rect x="24" y="54" width="210" height="176" rx="10" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.6"/>
      <text x="129" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-warn)">江山就是人民</text>
      <text x="129" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">人民立场：根本政治立场</text>
      <text x="129" y="130" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">时代是出卷人</text>
      <text x="129" y="150" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">我们是答卷人</text>
      <text x="129" y="170" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">人民是阅卷人</text>
      <text x="129" y="204" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">打江山守江山守的是人民的心</text>

      <path d="M234 142 L268 142" fill="none" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#xi-ex-25)"/>

      <rect x="274" y="54" width="210" height="176" rx="10" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
      <text x="379" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">坚持人民至上</text>
      <text x="379" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">① 美好生活向往</text>
      <text x="379" y="124" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">党的奋斗目标（为了谁）</text>
      <text x="379" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">② 依靠人民伟业</text>
      <text x="379" y="166" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">尊重首创精神（依靠谁）</text>
      <text x="379" y="192" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">③ 最终评判者</text>
      <text x="379" y="208" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">检验成效根本标准（谁评判）</text>

      <path d="M484 142 L518 142" fill="none" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="5 3" class="svg-flow-dash" marker-end="url(#xi-ex-25)"/>

      <rect x="524" y="54" width="212" height="176" rx="10" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.6"/>
      <text x="630" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-ok)">全面落实发展思想</text>
      <text x="630" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">① 党的群众路线</text>
      <text x="630" y="124" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">知是基础前提 · 行是重点关键</text>
      <text x="630" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">② 造福实事办好办实</text>
      <text x="630" y="166" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">正确政绩观 · 解急难愁盼</text>
      <text x="630" y="192" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-ink)">③ 全体人民共同富裕</text>
      <text x="630" y="208" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">物质精神都富裕 · 非同步富裕</text>

      <rect x="24" y="246" width="712" height="36" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="268" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-ink)">贯穿红线：一切为了人民、一切依靠人民 · 现代化的最终目标是实现人自由而全面的发展</text>
    </svg>`,
  },

  // 第5章：全面深化改革开放
  kp30: {
    title: '全面深化改革开放总目标与科学方法论结构图',
    note: '2024秋与2026春真题高频：看清“总目标两句话”的有机统一关系、正确方向与“六个紧紧围绕”落地抓手。',
    svg: `<svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-ex-30" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="310" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">第5章 · 全面深化改革开放“总目标 · 方向方法 · 开放”架构</text>

      <rect x="24" y="48" width="346" height="78" rx="9" fill="var(--svg-accent-solid)"/>
      <text x="197" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">总目标第一句（根本方向）</text>
      <text x="197" y="96" text-anchor="middle" font-size="10.5" fill="var(--svg-on-solid)">完善和发展中国特色社会主义制度</text>
      <text x="197" y="114" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">决定改什么、不改什么 · 稳固制度根基</text>

      <rect x="390" y="48" width="346" height="78" rx="9" fill="var(--svg-ok-solid)"/>
      <text x="563" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">总目标第二句（鲜明指向）</text>
      <text x="563" y="96" text-anchor="middle" font-size="10.5" fill="var(--svg-on-solid)">推进国家治理体系和治理能力现代化</text>
      <text x="563" y="114" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">把制度优势更好转化为国家治理效能</text>

      <path d="M197 126 L197 154 M563 126 L563 154" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" stroke-dasharray="4 3" class="svg-flow-dash" marker-end="url(#xi-ex-30)"/>

      <rect x="24" y="158" width="224" height="80" rx="9" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
      <text x="136" y="183" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">坚持正确方向</text>
      <text x="136" y="204" text-anchor="middle" font-size="10" fill="var(--svg-ink)">不走老路 · 不走邪路</text>
      <text x="136" y="222" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">有方向、有立场、有原则</text>

      <rect x="268" y="158" width="224" height="80" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
      <text x="380" y="183" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ink)">改革科学方法论</text>
      <text x="380" y="204" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">顶层设计 + 摸着石头过河</text>
      <text x="380" y="222" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">胆子要大、步子要稳</text>

      <rect x="512" y="158" width="224" height="80" rx="9" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.4"/>
      <text x="624" y="183" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-violet)">高水平对外开放</text>
      <text x="624" y="204" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">改革开放永无止境</text>
      <text x="624" y="222" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">制度型开放 · 互利共赢</text>

      <rect x="24" y="254" width="712" height="38" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="277" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-ink)">正确处理改革发展稳定关系：改革是动力 · 发展是关键 · 稳定是前提（三个进一步解放协同推进）</text>
    </svg>`,
  },

  // 第7章：社会主义现代化建设的教育、科技、人才战略
  kp41: {
    title: '教育、科技、人才“三位一体”战略协同架构图',
    note: '对应教材第7章四节全貌：教育优先发展（立德树人）、科技自立自强（关键核心技术）、人才引领驱动（党管人才）协同支撑现代化强国建设。',
    svg: `<svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-ex-41" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="310" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">第7章 · 教育、科技、人才基础性战略性支撑协同图</text>

      <rect x="24" y="46" width="712" height="44" rx="9" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="380" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">三大战略：科教兴国战略 · 人才强国战略 · 创新驱动发展战略（一体推进）</text>

      <path d="M136 90 L136 118 M380 90 L380 118 M624 90 L624 118" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" stroke-dasharray="4 3" class="svg-flow-dash" marker-end="url(#xi-ex-41)"/>

      <rect x="24" y="122" width="224" height="122" rx="10" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
      <text x="136" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-ok)">教育强国（基础）</text>
      <text x="136" y="172" text-anchor="middle" font-size="10" fill="var(--svg-ink)">根本任务：立德树人</text>
      <text x="136" y="191" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">根本尺度：人民满意</text>
      <text x="136" y="210" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">职普融通 · 产教融合 · 科教融汇</text>
      <text x="136" y="229" text-anchor="middle" font-size="9.5" fill="var(--svg-ok)">破除“五唯”顽瘴痼疾</text>

      <rect x="268" y="122" width="224" height="122" rx="10" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="380" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-warn)">科技强国（关键）</text>
      <text x="380" y="172" text-anchor="middle" font-size="10" fill="var(--svg-ink)">科技创新的源头：基础研究</text>
      <text x="380" y="191" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">科技创新主体：企业</text>
      <text x="380" y="210" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">打赢关键核心技术攻坚战</text>
      <text x="380" y="229" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">健全新型举国体制</text>

      <rect x="512" y="122" width="224" height="122" rx="10" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="624" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-violet)">人才强国（引擎）</text>
      <text x="624" y="172" text-anchor="middle" font-size="10" fill="var(--svg-ink)">根本原则：党管人才</text>
      <text x="624" y="191" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">德才兼备 · 以德为先</text>
      <text x="624" y="210" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">北京 · 上海 · 粤港澳人才高地</text>
      <text x="624" y="229" text-anchor="middle" font-size="9.5" fill="var(--svg-violet)">集聚各方面优秀人才</text>

      <rect x="24" y="260" width="712" height="34" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="281" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-ink)">共同导向“四个面向”：世界科技前沿 · 经济主战场 · 国家重大需求 · 人民生命健康</text>
    </svg>`,
  },

  // 第9章：全面依法治国
  kp51: {
    title: '全面依法治国总体框架与中国特色社会主义法治五大体系图',
    note: '2025秋与2026春高频：区分“总目标”“总抓手（五大子体系）”“主体工程（法治政府）”与工作布局。',
    svg: `<svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-ex-51" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="320" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">第9章 · 全面依法治国“道路 → 五大体系 → 法治中国”</text>

      <rect x="24" y="46" width="712" height="46" rx="9" fill="var(--svg-accent-solid)"/>
      <text x="380" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">总目标：建设中国特色社会主义法治体系、建设社会主义法治国家</text>
      <text x="380" y="83" text-anchor="middle" font-size="10" fill="var(--svg-on-solid)">法治道路核心要义：坚持党的领导 + 坚持中特制度 + 贯彻中特法治理论（五项原则）</text>

      <path d="M95 92 L95 118 M237 92 L237 118 M380 92 L380 118 M522 92 L522 118 M665 92 L665 118" fill="none" stroke="var(--svg-accent)" stroke-width="1.6" stroke-dasharray="4 3" class="svg-flow-dash" marker-end="url(#xi-ex-51)"/>

      <rect x="24" y="122" width="134" height="92" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.4"/>
      <text x="91" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">完备的</text>
      <text x="91" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">法律规范体系</text>
      <text x="91" y="192" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">前提和基础</text>

      <rect x="168" y="122" width="134" height="92" rx="8" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="235" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-warn)">高效的</text>
      <text x="235" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">法治实施体系</text>
      <text x="235" y="192" text-anchor="middle" font-size="9.5" fill="var(--svg-warn)">重点和关键</text>

      <rect x="313" y="122" width="134" height="92" rx="8" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
      <text x="380" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ok)">严密的</text>
      <text x="380" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">法治监督体系</text>
      <text x="380" y="192" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">重要保障</text>

      <rect x="458" y="122" width="134" height="92" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
      <text x="525" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">有力的</text>
      <text x="525" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">法治保障体系</text>
      <text x="525" y="192" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">重要支撑</text>

      <rect x="602" y="122" width="134" height="92" rx="8" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.4"/>
      <text x="669" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-violet)">完善的</text>
      <text x="669" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">党内法规体系</text>
      <text x="669" y="192" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">显著特征</text>

      <rect x="24" y="232" width="712" height="68" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="255" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">法治中国建设一体推进：法治国家（目标） · 法治政府（主体工程） · 法治社会（基础）</text>
      <text x="380" y="278" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">工作布局：科学立法 · 严格执法 · 公正司法 · 全民守法 ｜ 国家治理的一场深刻革命（良法是善治前提）</text>
    </svg>`,
  },

  // 第10章：建设社会主义文化强国
  kp53: {
    title: '建设社会主义文化强国“四梁八柱”架构图',
    note: '对应教材第10章四节：文化自信与道路、意识形态与三大体系、核心价值观与文明程度、中华文明五大特性与文化事业产业。',
    svg: `<svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <rect width="760" height="310" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">第10章 · 建设社会主义文化强国四大板块架构</text>

      <rect x="24" y="48" width="168" height="190" rx="10" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.5"/>
      <text x="108" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-warn)">文化自信与道路</text>
      <text x="108" y="106" text-anchor="middle" font-size="10" fill="var(--svg-ink)">民族生存发展重要力量</text>
      <text x="108" y="130" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">更基础 · 更广泛 · 更深厚</text>
      <text x="108" y="152" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">最基本 · 最深沉 · 最持久</text>
      <text x="108" y="186" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-warn)">四重必然要求</text>
      <text x="108" y="210" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">中特文化发展道路</text>

      <rect x="205" y="48" width="168" height="190" rx="10" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="289" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">意识形态与理论</text>
      <text x="289" y="106" text-anchor="middle" font-size="10" fill="var(--svg-ink)">马克思主义指导地位</text>
      <text x="289" y="124" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">意识形态领域根本制度</text>
      <text x="289" y="156" text-anchor="middle" font-size="10" fill="var(--svg-ink)">哲学社会科学三大体系</text>
      <text x="289" y="176" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">学科 · 学术 · 话语</text>
      <text x="289" y="208" text-anchor="middle" font-size="9.5" fill="var(--svg-accent)">塑造主流舆论新格局</text>

      <rect x="387" y="48" width="168" height="190" rx="10" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
      <text x="471" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">核心价值观引领</text>
      <text x="471" y="106" text-anchor="middle" font-size="10" fill="var(--svg-ink)">培育践行核心价值观</text>
      <text x="471" y="132" text-anchor="middle" font-size="10" fill="var(--svg-ink)">伟大建党精神谱系</text>
      <text x="471" y="152" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">中国共产党的精神之源</text>
      <text x="471" y="186" text-anchor="middle" font-size="10" fill="var(--svg-ink)">提高全社会文明程度</text>
      <text x="471" y="208" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">德法并举 · 清朗网络</text>

      <rect x="568" y="48" width="168" height="190" rx="10" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="652" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-violet)">铸就文化新辉煌</text>
      <text x="652" y="106" text-anchor="middle" font-size="10" fill="var(--svg-ink)">中华文明五突出特性</text>
      <text x="652" y="126" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">连续·创新·统一·包容·和平</text>
      <text x="652" y="156" text-anchor="middle" font-size="10" fill="var(--svg-ink)">“两创”方针</text>
      <text x="652" y="186" text-anchor="middle" font-size="10" fill="var(--svg-ink)">文化事业与文化产业</text>
      <text x="652" y="208" text-anchor="middle" font-size="9.5" fill="var(--svg-violet)">社会效益放在首位</text>

      <rect x="24" y="254" width="712" height="38" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="277" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-ink)">国际传播与软实力：展现可信、可爱、可敬的中国形象，提升中华文化影响力</text>
    </svg>`,
  },

  // 第11章：以保障和改善民生为重点加强社会建设
  kp58: {
    title: '保障和改善民生与社会治理现代化协同图',
    note: '2024秋与2026春真题重点：串联民生“三感/三性”、生活品质四大着力点以及共建共治共享基层治理。',
    svg: `<svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-ex-58" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="310" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">第11章 · 民生保障四大着力点与社会治理现代化协同图</text>

      <rect x="24" y="46" width="712" height="46" rx="9" fill="var(--svg-ok-solid)"/>
      <text x="380" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">增进民生福祉：发展的根本目的 · 人民幸福是“国之大者”</text>
      <text x="380" y="83" text-anchor="middle" font-size="10" fill="var(--svg-on-solid)">“三感”更充实更有保障更可持续 ｜ 普惠性 · 基础性 · 兜底性（做大并分好“蛋糕”）</text>

      <path d="M110 92 L110 118 M290 92 L290 118 M470 92 L470 118 M650 92 L650 118" fill="none" stroke="var(--svg-ok)" stroke-width="1.6" stroke-dasharray="4 3" class="svg-flow-dash" marker-end="url(#xi-ex-58)"/>

      <rect x="24" y="122" width="168" height="82" rx="9" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
      <text x="108" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">完善分配制度</text>
      <text x="108" y="169" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">民生之源 · 共享直接方式</text>
      <text x="108" y="187" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">初次 · 再分配 · 第三次</text>

      <rect x="205" y="122" width="168" height="82" rx="9" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
      <text x="289" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">就业优先战略</text>
      <text x="289" y="169" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">最基本的民生</text>
      <text x="289" y="187" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">劳动者生存发展基础</text>

      <rect x="387" y="122" width="168" height="82" rx="9" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
      <text x="471" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">健全社保体系</text>
      <text x="471" y="169" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">社会建设重要着力点</text>
      <text x="471" y="187" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">多层次 · 可持续</text>

      <rect x="568" y="122" width="168" height="82" rx="9" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.4"/>
      <text x="652" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-warn)">健康中国建设</text>
      <text x="652" y="169" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">优先发展战略位置</text>
      <text x="652" y="187" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">深化医药卫生体制改革</text>

      <rect x="24" y="222" width="712" height="70" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="246" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ink)">社会治理现代化：共建（基础） · 共治（关键） · 共享（目标）</text>
      <text x="380" y="268" text-anchor="middle" font-size="10" fill="var(--svg-ink-muted)">系统治理 · 依法治理 · 综合治理 · 源头治理 ｜ 城乡社区治理（最基本单元 / 最后一公里）</text>
    </svg>`,
  },

  // 第12章：建设社会主义生态文明
  kp62: {
    title: '建设美丽中国与生态文明制度体系全景图',
    note: '区分两条易混“三线”：国土空间“三条控制线”与环保“三条红线”，牢记绿色低碳是治本之策。',
    svg: `<svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-ex-62" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-ok-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="310" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">第12章 · 建设社会主义生态文明与美丽中国架构</text>

      <rect x="24" y="48" width="224" height="82" rx="9" fill="var(--svg-ok-solid)"/>
      <text x="136" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-on-solid)">人与自然和谐共生</text>
      <text x="136" y="96" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">生态兴则文明兴 · 天人合一</text>
      <text x="136" y="114" text-anchor="middle" font-size="9.5" fill="var(--svg-on-solid)">摆在全局工作突出位置</text>

      <path d="M248 89 L264 89" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" stroke-dasharray="4 3" class="svg-flow-dash" marker-end="url(#xi-ex-62)"/>

      <rect x="268" y="48" width="224" height="82" rx="9" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
      <text x="380" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">“两山”理念与治本之策</text>
      <text x="380" y="96" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">保护生态 = 保护生产力</text>
      <text x="380" y="114" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">绿色低碳发展（治本之策）</text>

      <path d="M492 89 L508 89" fill="none" stroke="var(--svg-ok)" stroke-width="1.8" stroke-dasharray="4 3" class="svg-flow-dash" marker-end="url(#xi-ex-62)"/>

      <rect x="512" y="48" width="224" height="82" rx="9" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="624" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">美丽中国三大重点</text>
      <text x="624" y="96" text-anchor="middle" font-size="9.5" fill="var(--svg-ink)">山水林田湖草沙一体化</text>
      <text x="624" y="114" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">蓝天 · 碧水 · 净土保卫战</text>

      <rect x="24" y="150" width="348" height="88" rx="9" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
      <text x="198" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">易混辨析：两条“三线”</text>
      <text x="198" y="199" text-anchor="middle" font-size="9.8" fill="var(--svg-ink)">三条控制线：生态红线 · 永久基本农田 · 城镇边界</text>
      <text x="198" y="219" text-anchor="middle" font-size="9.8" fill="var(--svg-ink-muted)">环保三条红线：生态红线 · 环境底线 · 资源上线</text>

      <rect x="388" y="150" width="348" height="88" rx="9" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.4"/>
      <text x="562" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-violet)">最严格制度与最严密法治</text>
      <text x="562" y="199" text-anchor="middle" font-size="9.8" fill="var(--svg-ink)">产权清晰 · 多元参与 · 激励约束并重 · 系统完整</text>
      <text x="562" y="219" text-anchor="middle" font-size="9.8" fill="var(--svg-ink-muted)">国家公园为主体的自然保护地体系</text>

      <rect x="24" y="254" width="712" height="38" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="277" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-ink)">全球生态治理三原则：共同但有区别的责任原则 · 公平原则 · 各自能力原则（共建清洁美丽世界）</text>
    </svg>`,
  },

  // 第14章：建设巩固国防和强大人民军队
  kp67: {
    title: '新时代强军思想、新“三步走”与五大方略全景图',
    note: '后五章客观题高频考点：精准区分“四个战略支撑”“新三步走时间表”与“军委主席负责制”。',
    svg: `<svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-ex-67" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-warn-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="310" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">第14章 · 强军目标、国防新“三步走”与五大建军治军方略</text>

      <rect x="24" y="46" width="712" height="44" rx="9" fill="var(--svg-warn-solid)"/>
      <text x="380" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">新时代强军目标：听党指挥（灵魂） · 能打胜仗（核心） · 作风优良（保证）</text>

      <!-- 新三步走 -->
      <rect x="24" y="108" width="218" height="74" rx="9" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
      <text x="133" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">2027 年</text>
      <text x="133" y="153" text-anchor="middle" font-size="10" fill="var(--svg-ink)">实现建军一百年奋斗目标</text>
      <text x="133" y="170" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">机械化信息化智能化融合</text>

      <path d="M242 145 L265 145" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" stroke-dasharray="4 3" class="svg-flow-dash" marker-end="url(#xi-ex-67)"/>

      <rect x="271" y="108" width="218" height="74" rx="9" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
      <text x="380" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">2035 年</text>
      <text x="380" y="153" text-anchor="middle" font-size="10" fill="var(--svg-ink)">基本实现国防和军队现代化</text>
      <text x="380" y="170" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">军事理论/组织/人员/武器</text>

      <path d="M489 145 L512 145" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" stroke-dasharray="4 3" class="svg-flow-dash" marker-end="url(#xi-ex-67)"/>

      <rect x="518" y="108" width="218" height="74" rx="9" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.4"/>
      <text x="627" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">本世纪中叶</text>
      <text x="627" y="153" text-anchor="middle" font-size="10" fill="var(--svg-ink)">全面建成世界一流军队</text>
      <text x="627" y="170" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">接续奋斗实现强军梦</text>

      <rect x="24" y="198" width="712" height="52" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-ink)">五大方略：政治建军 · 改革强军 · 科技强军（关键） · 人才强军 · 依法治军</text>
      <text x="380" y="238" text-anchor="middle" font-size="9.8" fill="var(--svg-ink-muted)">根本制度和根本实现形式：军委主席负责制 ｜ 聚焦点和着力点：能打仗、打胜仗</text>

      <rect x="24" y="262" width="712" height="34" rx="7" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)"/>
      <text x="380" y="283" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-violet)">四大战略支撑：党和制度 · 主权统一领土完整 · 海外利益 · 世界和平与发展</text>
    </svg>`,
  },

  // 第16章：中国特色大国外交和推动构建人类命运共同体
  kp75: {
    title: '中国特色大国外交与构建人类命运共同体架构图',
    note: '精准区分：主线（命运共同体）、外交原则（新型国际关系）、国际“三力”及“一带一路”原则/理念/目标。',
    svg: `<svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter,PingFang SC,Microsoft YaHei,sans-serif">
      <defs>
        <marker id="xi-ex-75" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-accent-solid)"/>
        </marker>
      </defs>
      <rect width="760" height="320" rx="14" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>
      <text x="24" y="28" font-size="13" font-weight="700" fill="var(--svg-ink)">第16章 · 中国特色大国外交与人类命运共同体全景架构</text>

      <rect x="24" y="46" width="712" height="46" rx="9" fill="var(--svg-accent-solid)"/>
      <text x="380" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-on-solid)">主线：推动构建人类命运共同体 ｜ 和平发展道路 · 外交为民</text>
      <text x="380" y="83" text-anchor="middle" font-size="10" fill="var(--svg-on-solid)">国际“三力”显著提升：影响力 · 感召力 · 塑造力 ｜ 坚决维护国家主权、安全、发展利益</text>

      <path d="M136 92 L136 118 M380 92 L380 118 M624 92 L624 118" fill="none" stroke="var(--svg-accent)" stroke-width="1.6" stroke-dasharray="4 3" class="svg-flow-dash" marker-end="url(#xi-ex-75)"/>

      <rect x="24" y="122" width="224" height="106" rx="9" fill="var(--svg-ok-soft)" stroke="var(--svg-ok)" stroke-width="1.5"/>
      <text x="136" y="147" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-ok)">新型国际关系</text>
      <text x="136" y="170" text-anchor="middle" font-size="10" fill="var(--svg-ink)">相互尊重 · 公平正义 · 合作共赢</text>
      <text x="136" y="191" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">周边外交：亲诚惠容</text>
      <text x="136" y="210" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">对非合作：真实亲诚</text>

      <rect x="268" y="122" width="224" height="106" rx="9" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <text x="380" y="147" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">价值依托与三大倡议</text>
      <text x="380" y="170" text-anchor="middle" font-size="10" fill="var(--svg-ink)">全人类共同价值</text>
      <text x="380" y="191" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">和平发展 · 公平正义 · 民主自由</text>
      <text x="380" y="210" text-anchor="middle" font-size="9.5" fill="var(--svg-amber)">全球发展 / 安全 / 文明倡议</text>

      <rect x="512" y="122" width="224" height="106" rx="9" fill="var(--svg-violet-soft)" stroke="var(--svg-violet)" stroke-width="1.5"/>
      <text x="624" y="147" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-violet)">高质量共建“一带一路”</text>
      <text x="624" y="170" text-anchor="middle" font-size="10" fill="var(--svg-ink)">原则：共商共建共享</text>
      <text x="624" y="191" text-anchor="middle" font-size="9.5" fill="var(--svg-ink-muted)">理念：开放 · 绿色 · 廉洁</text>
      <text x="624" y="210" text-anchor="middle" font-size="9.5" fill="var(--svg-violet)">目标：高标准 · 惠民生 · 可持续</text>

      <rect x="24" y="246" width="712" height="54" rx="9" fill="var(--svg-surface)" stroke="var(--svg-border)"/>
      <text x="380" y="269" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-ink)">全球治理体系改革和建设：践行真正的多边主义 · 秉持共商共建共享的全球治理观</text>
      <text x="380" y="288" text-anchor="middle" font-size="9.8" fill="var(--svg-ink-muted)">三个坚定维护：联合国为核心的国际体系 · 国际法为基础的国际秩序 · 联合国宪章宗旨和原则</text>
    </svg>`,
  },
};

export const EXTRA_SVG_NODE_DETAILS: Record<string, SvgNodeDetail[]> = {
  kp24: [
    {
      match: '最高原则',
      title: '党中央集中统一领导（最高原则）',
      desc: '维护党中央权威和集中统一领导是党的领导的最高原则；通过请示报告制度、决策议事协调机构与督查问责机制保障政令畅通。',
    },
    {
      match: '不忘初心、牢记使命',
      title: '不忘初心、牢记使命制度',
      desc: '在党的领导制度体系中形成长效机制，为坚持和完善党的领导奠定坚实基础。',
    },
    {
      match: '党的全面领导制度',
      title: '党的全面领导制度（主体内容）',
      desc: '把党的领导贯彻到人大、政府、政协、司法机关、武装力量、企事业单位与基层自治各领域。',
    },
    {
      match: '为人民执政',
      title: '为人民执政、靠人民执政制度',
      desc: '反映党的领导制度体系的价值追求，确保权力始终用来为人民谋利益。',
    },
    {
      match: '提高执政能力',
      title: '提高执政能力和领导水平制度',
      desc: '政治领导力是马克思主义政党第一位能力；群众组织力是党坚如磐石的力量根基。',
    },
    {
      match: '全面从严治党制度',
      title: '全面从严治党制度（坚强保证）',
      desc: '通过严明纪律和制度治党，确保根本领导制度刚性执行。',
    },
  ],
  kp25: [
    {
      match: '江山就是人民',
      title: '人民立场（根本政治立场）',
      desc: '时代是出卷人，我们是答卷人，人民是阅卷人；打江山、守江山，守的是人民的心。',
    },
    {
      match: '坚持人民至上',
      title: '坚持人民至上（三目递进）',
      desc: '美好生活向往回答“为了谁”，依靠人民伟业回答“依靠谁”，人民是最终评判者回答“谁评判”。',
    },
    {
      match: '全面落实发展思想',
      title: '全面落实以人民为中心的发展思想',
      desc: '包括群众路线（知是基础前提、行是重点关键）、把造福实事办好办实、扎实推进全体人民共同富裕三大抓手。',
    },
  ],
  kp30: [
    {
      match: '总目标第一句',
      title: '总目标第一句（根本方向）',
      desc: '完善和发展中国特色社会主义制度，明确改什么、不改什么，不能犯颠覆性错误。',
    },
    {
      match: '总目标第二句',
      title: '总目标第二句（鲜明指向）',
      desc: '推进国家治理体系和治理能力现代化，把制度优势转化为治理效能。',
    },
    {
      match: '坚持正确方向',
      title: '坚持全面深化改革开放正确方向',
      desc: '既不走封闭僵化的老路，也不走改旗易帜的邪路，始终有方向、有立场、有原则。',
    },
    {
      match: '改革科学方法论',
      title: '改革科学方法论',
      desc: '加强顶层设计和摸着石头过河相结合，胆子要大、步子要稳，处理好整体推进与重点突破。',
    },
    {
      match: '高水平对外开放',
      title: '坚定不移扩大高水平对外开放',
      desc: '改革开放永无止境，稳步扩大规则、规制、管理、标准等制度型开放。',
    },
  ],
  kp41: [
    {
      match: '三大战略',
      title: '科教兴国 · 人才强国 · 创新驱动',
      desc: '教育、科技、人才是全面建设社会主义现代化国家的基础性、战略性支撑，必须一体推进。',
    },
    {
      match: '教育强国',
      title: '加快建设教育强国（基础）',
      desc: '根本任务是立德树人，根本尺度是人民满意，推进职普融通、产教融合、科教融汇并破除“五唯”。',
    },
    {
      match: '科技强国',
      title: '实现高水平科技自立自强（关键）',
      desc: '基础研究是科技创新的源头，企业是科技创新主体，通过新型举国体制打赢关键核心技术攻坚战。',
    },
    {
      match: '人才强国',
      title: '加快建设人才强国（引擎）',
      desc: '坚持党管人才原则、德才兼备以德为先，在北京、上海、粤港澳大湾区建设高水平人才高地。',
    },
  ],
  kp51: [
    {
      match: '总目标',
      title: '全面依法治国总目标与核心要义',
      desc: '建设中国特色社会主义法治体系、建设社会主义法治国家；总抓手是建设中国特色社会主义法治体系。',
    },
    {
      match: '法律规范体系',
      title: '完备的法律规范体系（前提）',
      desc: '法律是治国之重器，良法是善治之前提，完善以宪法为核心的法律规范体系。',
    },
    {
      match: '法治实施体系',
      title: '高效的法治实施体系（重点）',
      desc: '五大体系中的重点和关键，统筹严格执法、公正司法、全民守法。',
    },
    {
      match: '法治监督体系',
      title: '严密的法治监督体系（保障）',
      desc: '构建贯通协调的监督体系，确保权力在阳光下规范运行。',
    },
    {
      match: '法治保障体系',
      title: '有力的法治保障体系（支撑）',
      desc: '建强法治专门队伍与法律服务队伍，夯实制度与科技支撑。',
    },
    {
      match: '党内法规体系',
      title: '完善的党内法规体系（显著特征）',
      desc: '坚持依法治国与依规治党有机统一，形成国法党规互补格局。',
    },
  ],
  kp53: [
    {
      match: '文化自信与道路',
      title: '坚定文化自信与中特文化发展道路',
      desc: '文化自信是更基础、更广泛、更深厚的自信，是最基本、最深沉、最持久的力量。',
    },
    {
      match: '意识形态与理论',
      title: '意识形态根本制度与哲学社会科学三大体系',
      desc: '坚持马克思主义在意识形态领域指导地位的根本制度，加快构建学科体系、学术体系、话语体系。',
    },
    {
      match: '核心价值观引领',
      title: '核心价值观 · 建党精神 · 文明程度',
      desc: '伟大建党精神是中国共产党的精神之源，全面推进公民道德建设和网络空间治理。',
    },
    {
      match: '铸就文化新辉煌',
      title: '五大突出特性、“两创”与文化事业产业',
      desc: '无论是公益性文化事业还是市场化文化产业，都必须把社会效益放在首位，展现可信可爱可敬的中国形象。',
    },
  ],
  kp58: [
    {
      match: '增进民生福祉',
      title: '人民幸福是“国之大者”',
      desc: '抓好普惠性、基础性、兜底性民生建设，使人民获得感、幸福感、安全感更加充实、更有保障、更可持续。',
    },
    {
      match: '完善分配制度',
      title: '完善分配制度（民生之源）',
      desc: '收入分配是实现发展成果共享最重要最直接的方式，构建初次、再分配与第三次分配协调配套制度。',
    },
    {
      match: '就业优先战略',
      title: '实施就业优先战略（最基本民生）',
      desc: '就业是劳动者赖以生存和发展的基础，是共享经济发展成果的基本条件。',
    },
    {
      match: '健全社保体系',
      title: '健全社会保障体系（重要着力点）',
      desc: '建成覆盖全民、统筹城乡、公平统一、安全规范、可持续的多层次社会保障体系。',
    },
    {
      match: '健康中国建设',
      title: '推进健康中国建设',
      desc: '把保障人民健康放在优先发展的战略位置，持续深化医药卫生体制改革。',
    },
    {
      match: '社会治理现代化',
      title: '共建共治共享与城乡社区基层治理',
      desc: '共建是基础、共治是关键、共享是目标；城乡社区是最基本单元和“最后一公里”。',
    },
  ],
  kp62: [
    {
      match: '人与自然和谐共生',
      title: '人与自然和谐共生（突出位置）',
      desc: '生态兴则文明兴，把生态文明建设摆在全局工作的突出位置，深入打好蓝天碧水净土保卫战。',
    },
    {
      match: '“两山”理念',
      title: '“两山”理念与绿色低碳发展',
      desc: '生态环境问题归根到底是发展方式和生活方式问题，绿色低碳发展是治本之策。',
    },
    {
      match: '美丽中国三大重点',
      title: '山水林田湖草沙一体化保护',
      desc: '坚持山水林田湖草沙是生命共同体，统筹系统治理与污染防治攻坚战。',
    },
    {
      match: '两条“三线”',
      title: '三条控制线 vs 环保三条红线',
      desc: '国土空间三条控制线为生态保护红线、永久基本农田、城镇开发边界；环保三条红线含环境质量底线与资源利用上线。',
    },
    {
      match: '最严格制度',
      title: '生态文明制度体系四关键词',
      desc: '把制度建设作为重中之重，构建产权清晰、多元参与、激励约束并重、系统完整的生态文明制度体系。',
    },
  ],
  kp67: [
    {
      match: '新时代强军目标',
      title: '新时代强军目标（三词定位）',
      desc: '听党指挥是灵魂，决定军队建设的政治方向；能打胜仗是核心，反映军队的根本职能；作风优良是保证，关系军队性质宗旨。',
    },
    {
      match: '2027 年',
      title: '2027 年：建军一百年奋斗目标',
      desc: '加快机械化信息化智能化融合发展，确保如期实现建军一百年奋斗目标。',
    },
    {
      match: '2035 年',
      title: '2035 年：基本实现国防和军队现代化',
      desc: '同步推进军事理论现代化、军队组织形态现代化、军事人员现代化、武器装备现代化。',
    },
    {
      match: '本世纪中叶',
      title: '本世纪中叶：全面建成世界一流军队',
      desc: '建设强大人民军队是接续奋斗的伟大事业。',
    },
    {
      match: '五大方略',
      title: '五大建军治军方略与军委主席负责制',
      desc: '科技强军是赢得未来战争主动的关键；军委主席负责制是党对人民军队绝对领导的根本制度和根本实现形式。',
    },
  ],
  kp75: [
    {
      match: '主线：推动构建',
      title: '中国特色大国外交主线与国际“三力”',
      desc: '牢牢把握推动构建人类命运共同体主线，新时代我国国际影响力、感召力、塑造力显著提升，始终坚持外交为民。',
    },
    {
      match: '新型国际关系',
      title: '新型国际关系与周边/对非外交理念',
      desc: '秉持相互尊重、公平正义、合作共赢；周边外交坚持亲诚惠容，对非合作坚持真实亲诚。',
    },
    {
      match: '三大倡议',
      title: '全人类共同价值与三大全球倡议',
      desc: '和平与发展是共同事业、公平正义是共同理想、民主自由是共同追求；携手落实全球发展、安全、文明倡议。',
    },
    {
      match: '一带一路',
      title: '高质量共建“一带一路”',
      desc: '坚持共商共建共享原则、开放绿色廉洁理念、高标准惠民生可持续目标，深化“五通”合作。',
    },
    {
      match: '全球治理体系',
      title: '全球治理观与“三个坚定维护”',
      desc: '坚定维护以联合国为核心的国际体系、以国际法为基础的国际秩序、以联合国宪章宗旨和原则为基础的国际关系基本准则。',
    },
  ],
};
