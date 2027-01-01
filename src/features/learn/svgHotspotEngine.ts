import type { SubjectContentBundle } from '@/types/subject';

/** SVG 节点点击解析结果 */
export interface SvgNodeExplanation {
  title: string;
  desc: string;
  label: string;
}

/** 通用高频停用词（避免兜底打分被“核心/考点/阶段”等泛词干扰） */
const FALLBACK_STOPWORDS = new Set([
  '核心',
  '考点',
  '重点',
  '难点',
  '高频',
  '阶段',
  '内容',
  '关系',
  '架构',
  '总览',
  '要点',
  '作用',
  '问题',
  '说明',
  '定义',
  '定位',
  '特点',
  '主要',
  '基本',
  '重要',
]);

/** 从节点文本中提取用于兜底匹配的关键词 */
function extractMatchTokens(cleanLabel: string): string[] {
  const raw = cleanLabel
    .split(/[\s：:（）()·/→,，、｜|]+/)
    .map((t) => t.replace(/[“”"'`「」【】]/g, '').trim())
    .filter((t) => t.length >= 2 && !FALLBACK_STOPWORDS.has(t));
  return [...new Set(raw)];
}

/** 将长段落拆分为精炼原子句段（单行 / 项目符号 / 带圈序号项 / 分号句号子句），杜绝整段照搬 */
function splitAtomicSnippets(rawText: string): string[] {
  const noFence = rawText.replace(/```[\s\S]*?```/g, ' ');
  const results: string[] = [];

  for (const rawLine of noFence.split(/\n+/)) {
    const line = rawLine.trim().replace(/^[•\-*]\s*/, '');
    if (!line) continue;

    // 优先按带圈序号 ①–⑧ 拆开，确保每个兄弟节点只命中对应那 1 条
    const circledMatches = [...line.matchAll(/[①②③④⑤⑥⑦⑧]/g)];
    if (circledMatches.length >= 2) {
      const intro = line.slice(0, circledMatches[0].index ?? 0).trim();
      if (intro.length >= 8) results.push(intro);
      for (let i = 0; i < circledMatches.length; i++) {
        const start = circledMatches[i].index ?? 0;
        const end =
          i + 1 < circledMatches.length
            ? (circledMatches[i + 1].index ?? line.length)
            : line.length;
        const chunk = line
          .slice(start, end)
          .trim()
          .replace(/[；;]+$/, '');
        if (chunk.length >= 6) results.push(chunk);
      }
      continue;
    }

    // 超过 90 字的单行继续按句号/分号细分，仅取最相关的 1–2 句
    if (line.length > 90) {
      const parts = line
        .split(/(?<=[；;。])/)
        .map((p) => p.trim())
        .filter((p) => p.length >= 8);
      if (parts.length >= 2) {
        results.push(...parts);
        continue;
      }
    }

    if (line.length >= 6) {
      results.push(line);
    }
  }

  return results;
}

/** 计算候选文本与节点关键词的匹配权重 */
function scoreCandidate(text: string, tokens: string[]): number {
  const hay = text.toUpperCase();
  let score = 0;
  for (const tk of tokens) {
    const upper = tk.toUpperCase();
    if (hay.includes(upper)) {
      score += tk.length * 2;
      // 命中行首引导词（冒号前）额外加权
      const leadEnd = text.search(/[：:]/);
      if (leadEnd > 0 && text.slice(0, leadEnd).toUpperCase().includes(upper)) {
        score += 3;
      }
    }
  }
  return score;
}

/**
 * 智能解析 SVG 节点详情：
 * 1. 优先匹配 svgNodeDetails[kpId]（按命中词条长度取最特异匹配）；
 * 2. 未命中时从 knowledgePoints.details、lectureTables[kpId] 行及 detailedLectures 拆分出的原子句段中择优返回 1–2 句；
 * 3. 仍无高分命中时仅截取最相关的单句读图要点，严禁将整段 ①–⑥ 照搬给多个兄弟节点。
 */
export function findSvgNodeExplanation(
  kpId: string,
  rawLabel: string,
  fallbackNote: string,
  bundle: SubjectContentBundle,
): SvgNodeExplanation {
  const clean = (rawLabel || '').replace(/\s+/g, ' ').trim();
  const curated = bundle.svgNodeDetails[kpId] ?? [];
  const cleanUpper = clean.toUpperCase();

  // 按匹配关键字最长长度选取最特异的策展词条，防止短词误吞长节点
  let bestCurated: { title: string; desc: string; len: number } | null = null;
  for (const item of curated) {
    const patterns = Array.isArray(item.match) ? item.match : [item.match];
    for (const p of patterns) {
      const pat = String(p || '').trim();
      if (!pat) continue;
      if (cleanUpper.includes(pat.toUpperCase())) {
        if (!bestCurated || pat.length > bestCurated.len) {
          bestCurated = {
            title: item.title,
            desc: item.desc || '',
            len: pat.length,
          };
        }
      }
    }
  }
  if (bestCurated) {
    return {
      title: bestCurated.title,
      desc: bestCurated.desc,
      label: clean,
    };
  }

  const tokens = extractMatchTokens(clean);
  if (tokens.length > 0) {
    const candidates: Array<{ text: string; priority: number }> = [];

    // 来源 1：knowledgePoints.details 单条拆分
    const kp = bundle.knowledgePoints.find((item) => item.id === kpId);
    if (kp?.details) {
      const detailParts = Array.isArray(kp.details) ? kp.details : [kp.details];
      for (const part of detailParts) {
        if (typeof part !== 'string') continue;
        for (const snippet of splitAtomicSnippets(part)) {
          candidates.push({ text: snippet, priority: 2 });
        }
      }
    }

    // 来源 2：lectureTables[kpId] 表格单行语义拼接
    const tables = bundle.lectureTables[kpId] ?? [];
    for (const table of tables) {
      for (const row of table.rows) {
        const joined = row
          .map((cell, idx) => {
            const val = String(cell ?? '').trim();
            if (!val) return '';
            const head = String(table.headers[idx] ?? '').trim();
            return head ? `${head}：${val}` : val;
          })
          .filter(Boolean)
          .join('；');
        if (joined.length >= 6) {
          candidates.push({ text: joined, priority: 3 });
        }
      }
    }

    // 来源 3：detailedLectures[kpId].sections 拆分为单行/带圈单项/单句
    const lecture = bundle.detailedLectures[kpId];
    if (lecture && Array.isArray(lecture.sections)) {
      for (const [, secBody] of lecture.sections) {
        for (const snippet of splitAtomicSnippets(secBody)) {
          candidates.push({ text: snippet, priority: 1 });
        }
      }
    }

    // 选取最高分且精炼的单个原子要点（拒绝整段拼接）
    let bestText = '';
    let bestScore = 0;
    let bestPriority = 0;
    for (const cand of candidates) {
      const score = scoreCandidate(cand.text, tokens);
      if (score <= 0) continue;
      if (
        score > bestScore ||
        (score === bestScore && cand.priority > bestPriority)
      ) {
        bestScore = score;
        bestPriority = cand.priority;
        bestText = cand.text;
      }
    }

    if (bestText && bestScore >= 4) {
      const clipped =
        bestText.length > 160 ? `${bestText.slice(0, 158)}…` : bestText;
      return {
        title: clean || '图示节点详解',
        desc: clipped,
        label: clean,
      };
    }
  }

  // 终极兜底：从 fallbackNote 中仅选取与当前节点最匹配的 1 句
  if (fallbackNote) {
    const noteSentences = splitAtomicSnippets(fallbackNote);
    if (tokens.length > 0 && noteSentences.length > 1) {
      let bestNote = '';
      let bestNoteScore = 0;
      for (const s of noteSentences) {
        const sc = scoreCandidate(s, tokens);
        if (sc > bestNoteScore) {
          bestNoteScore = sc;
          bestNote = s;
        }
      }
      if (bestNote && bestNoteScore >= 4) {
        return {
          title: clean || '图示节点详解',
          desc: bestNote,
          label: clean,
        };
      }
    }
    const first = noteSentences[0] ?? fallbackNote;
    return {
      title: clean || '图示节点详解',
      desc: first.length > 160 ? `${first.slice(0, 158)}…` : first,
      label: clean,
    };
  }

  return {
    title: clean || '图示节点详解',
    desc: '可对照上方本节精讲核验该节点定位与考点区分。',
    label: clean,
  };
}

/** 匹配出的 SVG 交互热点元信息（供 GSAP 顺序扫光高亮复用） */
export interface SvgHotspotMeta {
  element: SVGGraphicsElement;
  label: string;
}

export interface BindSvgHotspotsOptions {
  kpId: string;
  fallbackNote: string;
  bundle: SubjectContentBundle;
  /** 传入 null 表示再次点击当前已激活节点以取消高亮并收起详情面板 */
  onSelect: (info: SvgNodeExplanation | null) => void;
}

/**
 * 自动识别 SVG 内包含文字的 <rect> / <circle> 模块，绑定点击、二次点击收起、
 * 键盘 Enter/Space 与高亮状态，返回热点清单、清除高亮方法与完整卸载清理函数。
 */
export function bindSvgHotspots(
  svg: SVGSVGElement,
  options: BindSvgHotspotsOptions,
): {
  hotspots: SvgHotspotMeta[];
  clearActive: () => void;
  cleanup: () => void;
} {
  const { kpId, fallbackNote, bundle, onSelect } = options;

  const texts = Array.from(svg.querySelectorAll('text'))
    .map((el) => ({
      el,
      x: parseFloat(el.getAttribute('x') || '0'),
      y: parseFloat(el.getAttribute('y') || '0'),
      txt: (el.textContent || '').trim(),
    }))
    .filter((t) => t.txt.length > 0);

  const candidates = Array.from(svg.querySelectorAll<SVGGraphicsElement>('rect, circle'));
  const hotspots: SvgHotspotMeta[] = [];
  const listeners: Array<() => void> = [];
  const touchedTexts = new Set<SVGTextElement>();

  const clearActive = () => {
    for (const h of hotspots) {
      h.element.classList.remove('svg-hotspot-active');
      h.element.removeAttribute('data-active');
    }
  };

  for (const shape of candidates) {
    if (shape.classList.contains('svg-scan-beam')) continue;

    let bx = 0;
    let by = 0;
    let bw = 0;
    let bh = 0;

    if (shape.tagName.toLowerCase() === 'rect') {
      bx = parseFloat(shape.getAttribute('x') || '0');
      by = parseFloat(shape.getAttribute('y') || '0');
      bw = parseFloat(shape.getAttribute('width') || '0');
      bh = parseFloat(shape.getAttribute('height') || '0');
      // 排除画布背景大矩形与过小装饰条
      if ((bw >= 650 && bh >= 120) || bw < 32 || bh < 18) continue;
    } else {
      const cx = parseFloat(shape.getAttribute('cx') || '0');
      const cy = parseFloat(shape.getAttribute('cy') || '0');
      const r = parseFloat(shape.getAttribute('r') || '0');
      if (r < 12) continue;
      bx = cx - r;
      by = cy - r;
      bw = r * 2;
      bh = r * 2;
    }

    const insideTexts = texts.filter(
      (t) =>
        t.x >= bx - 6 &&
        t.x <= bx + bw + 6 &&
        t.y >= by - 4 &&
        t.y <= by + bh + 6,
    );
    if (insideTexts.length === 0) continue;

    const combinedLabel = insideTexts.map((t) => t.txt).join(' · ');
    shape.classList.add('svg-hotspot');
    shape.setAttribute('tabindex', '0');
    shape.setAttribute('role', 'button');
    shape.setAttribute('aria-label', combinedLabel);

    for (const t of insideTexts) {
      t.el.style.pointerEvents = 'none';
      touchedTexts.add(t.el);
    }

    const activate = (ev: Event) => {
      ev.stopPropagation();
      // 再次点击当前已高亮节点：取消高亮并收起详情面板
      if (shape.classList.contains('svg-hotspot-active')) {
        clearActive();
        onSelect(null);
        return;
      }
      clearActive();
      shape.classList.add('svg-hotspot-active');
      shape.setAttribute('data-active', 'true');
      const info = findSvgNodeExplanation(kpId, combinedLabel, fallbackNote, bundle);
      onSelect(info);
    };

    const handleClick = (ev: MouseEvent) => activate(ev);
    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        activate(ev);
      }
    };

    shape.addEventListener('click', handleClick);
    shape.addEventListener('keydown', handleKeyDown);
    listeners.push(() => {
      shape.removeEventListener('click', handleClick);
      shape.removeEventListener('keydown', handleKeyDown);
      shape.classList.remove('svg-hotspot', 'svg-hotspot-active');
      shape.removeAttribute('data-active');
      shape.removeAttribute('tabindex');
      shape.removeAttribute('role');
      shape.removeAttribute('aria-label');
    });

    hotspots.push({ element: shape, label: combinedLabel });
  }

  const cleanup = () => {
    for (const fn of listeners) fn();
    for (const tEl of touchedTexts) {
      tEl.style.pointerEvents = '';
    }
  };

  return { hotspots, clearActive, cleanup };
}
