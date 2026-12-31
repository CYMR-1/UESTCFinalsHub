import type { SubjectContentBundle } from '@/types/subject';

/** SVG 节点点击解析结果 */
export interface SvgNodeExplanation {
  title: string;
  desc: string;
  label: string;
}

/**
 * 复刻基线 code_artifact.html 第 9907–9942 行：
 * 优先匹配 svgNodeDetails[kpId] 词典；未命中时检索精讲段落关键词智能兜底。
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

  for (const item of curated) {
    const patterns = Array.isArray(item.match) ? item.match : [item.match];
    if (patterns.some((p) => p && cleanUpper.includes(String(p).toUpperCase()))) {
      return {
        title: item.title,
        desc: item.desc || '',
        label: clean,
      };
    }
  }

  // 智能兜底：检索对应考点精讲段落中的最高权重匹配
  const lecture = bundle.detailedLectures[kpId];
  if (lecture && Array.isArray(lecture.sections)) {
    const tokens = clean
      .split(/[\s：:（）()·/→,，]+/)
      .filter((t) => t.length >= 2);
    let bestSec: [string, string] | null = null;
    let bestScore = 0;

    for (const [secTitle, secBody] of lecture.sections) {
      const hay = `${secTitle} ${secBody}`.toUpperCase();
      let score = 0;
      for (const tk of tokens) {
        if (hay.includes(tk.toUpperCase())) {
          score += tk.length;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestSec = [secTitle, secBody];
      }
    }

    if (bestSec && bestScore >= 2) {
      const flattened = bestSec[1].replace(/\n+/g, ' ');
      const snippet = flattened.slice(0, 240);
      return {
        title: clean || bestSec[0].replace(/^\d+\.\s*/, ''),
        desc: snippet + (flattened.length > 240 ? '…' : ''),
        label: clean,
      };
    }
  }

  return {
    title: clean || '图示节点详解',
    desc:
      fallbackNote ||
      '点击图中不同功能模块，可对照核心精讲逐步核验各字段与步骤的作用。',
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
  onSelect: (info: SvgNodeExplanation) => void;
}

/**
 * 复刻基线 code_artifact.html 第 9944–10045 行：
 * 自动识别 SVG 内包含文字的 <rect> / <circle> 模块，绑定点击、键盘 Enter/Space 与高亮状态，
 * 返回匹配热点清单与完整卸载清理函数（避免 StrictMode 重复监听）。
 */
export function bindSvgHotspots(
  svg: SVGSVGElement,
  options: BindSvgHotspotsOptions,
): { hotspots: SvgHotspotMeta[]; cleanup: () => void } {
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

  return { hotspots, cleanup };
}
