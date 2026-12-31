import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DEFAULT_ARTIFACT_PATH = 'C:/Users/cymr1/Desktop/UESTCFinalsHub/code_artifact.html';
const ARTIFACT_PATH = process.env.ARTIFACT_PATH || DEFAULT_ARTIFACT_PATH;
const OUT_DIR = path.join(ROOT_DIR, 'src', 'subjects', 'data-security');
const TOKENS_PATH = path.join(ROOT_DIR, 'src', 'styles', 'tokens.css');

/**
 * 词法级匹配数组或对象字面量的结束索引，跳过注释、单双引号字符串与模板字符串插值
 */
function findLiteralEnd(src, openIdx) {
  const openCh = src[openIdx];
  const closeCh = openCh === '[' ? ']' : '}';
  let depth = 0;
  let i = openIdx;
  while (i < src.length) {
    const ch = src[i];
    const next = src[i + 1];
    if (ch === '/' && next === '/') {
      const nl = src.indexOf('\n', i);
      if (nl === -1) return src.length;
      i = nl;
      continue;
    }
    if (ch === '/' && next === '*') {
      const end = src.indexOf('*/', i + 2);
      if (end === -1) throw new Error(`未闭合的块注释（起始位置 ${i}）`);
      i = end + 2;
      continue;
    }
    if (ch === "'" || ch === '"') {
      const quote = ch;
      i += 1;
      while (i < src.length) {
        if (src[i] === '\\') {
          i += 2;
          continue;
        }
        if (src[i] === quote) {
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }
    if (ch === '`') {
      i += 1;
      while (i < src.length) {
        if (src[i] === '\\') {
          i += 2;
          continue;
        }
        if (src[i] === '$' && src[i + 1] === '{') {
          i = findLiteralEnd(src, i + 1) + 1;
          continue;
        }
        if (src[i] === '`') {
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }
    if (ch === openCh) depth += 1;
    else if (ch === closeCh) {
      depth -= 1;
      if (depth === 0) return i;
    }
    i += 1;
  }
  throw new Error(`未闭合的字面量（起始位置 ${openIdx}）`);
}

/**
 * 从只读基线 HTML 中提取顶级 const 常量并安全求值
 */
function extractConst(src, name) {
  const re = new RegExp(`^[ \\t]*const\\s+${name}\\s*=\\s*([\\[{])`, 'm');
  const match = re.exec(src);
  if (!match) {
    throw new Error(`基线文件中未找到常量声明: ${name}`);
  }
  const openIdx = match.index + match[0].length - 1;
  const endIdx = findLiteralEnd(src, openIdx);
  const literalCode = src.slice(openIdx, endIdx + 1);
  return vm.runInNewContext(`(${literalCode})`, Object.create(null), {
    filename: `code_artifact.html:${name}`,
  });
}

/**
 * 读取 src/styles/tokens.css 中所有已声明的 --svg-* 语义变量名，用于防止生成未知 Token
 */
function loadValidSvgTokens() {
  const css = fs.readFileSync(TOKENS_PATH, 'utf8');
  const tokens = new Set();
  for (const m of css.matchAll(/(--svg-[a-z0-9-]+)\s*:/gi)) {
    tokens.add(m[1]);
  }
  if (tokens.size === 0) {
    throw new Error('未在 src/styles/tokens.css 中读取到任何 --svg-* 语义变量');
  }
  return tokens;
}

/**
 * 归一化 hex 颜色为大写 6 位形式（#RGB -> #RRGGBB；8 位保持原样大写）
 */
function normalizeHex(raw) {
  const upper = raw.toUpperCase();
  if (/^#[0-9A-F]{3}$/.test(upper)) {
    return `#${upper[1]}${upper[1]}${upper[2]}${upper[2]}${upper[3]}${upper[3]}`;
  }
  if (/^#[0-9A-F]{4}$/.test(upper)) {
    return `#${upper[1]}${upper[1]}${upper[2]}${upper[2]}${upper[3]}${upper[3]}${upper[4]}${upper[4]}`;
  }
  return upper;
}

/** <text>/<tspan> 文本填充色语义映射 */
const TEXT_FILL_MAP = new Map([
  // 白色与深色实心块上的浅色/高对比辅助文字，统一映射到 --svg-on-solid
  ['#FFFFFF', 'var(--svg-on-solid)'],
  ['#F4D06F', 'var(--svg-on-solid)'],
  ['#FBBF24', 'var(--svg-on-solid)'],
  ['#FCD34D', 'var(--svg-on-solid)'],
  ['#FDE68A', 'var(--svg-on-solid)'],
  ['#CBD5E1', 'var(--svg-on-solid)'],
  ['#E2E8F0', 'var(--svg-on-solid)'],
  ['#D1D5DB', 'var(--svg-on-solid)'],
  ['#BFDBFE', 'var(--svg-on-solid)'],
  ['#DBEAFE', 'var(--svg-on-solid)'],
  ['#93C5FD', 'var(--svg-on-solid)'],
  ['#A7F3D0', 'var(--svg-on-solid)'],
  ['#D1FAE5', 'var(--svg-on-solid)'],
  ['#6EE7B7', 'var(--svg-on-solid)'],
  ['#34D399', 'var(--svg-on-solid)'],
  ['#CCFBF1', 'var(--svg-on-solid)'],
  ['#99F6E4', 'var(--svg-on-solid)'],
  ['#E0E7FF', 'var(--svg-on-solid)'],
  ['#C7D2FE', 'var(--svg-on-solid)'],
  ['#FEE2E2', 'var(--svg-on-solid)'],
  ['#FECACA', 'var(--svg-on-solid)'],
  ['#FFE4E6', 'var(--svg-on-solid)'],
  ['#FECDD3', 'var(--svg-on-solid)'],
  ['#FEF3C7', 'var(--svg-on-solid)'],
  ['#FFEDD5', 'var(--svg-on-solid)'],
  ['#FED7AA', 'var(--svg-on-solid)'],
  ['#9CA3AF', 'var(--svg-on-solid)'],

  // 主墨与次墨
  ['#14181F', 'var(--svg-ink)'],
  ['#1E293B', 'var(--svg-ink)'],
  ['#334155', 'var(--svg-ink)'],
  ['#374151', 'var(--svg-ink)'],
  ['#475569', 'var(--svg-ink-muted)'],
  ['#4E5563', 'var(--svg-ink-muted)'],
  ['#64748B', 'var(--svg-ink-muted)'],
  ['#94A3B8', 'var(--svg-ink-muted)'],

  // 强调蓝/海蓝/天蓝
  ['#1B4965', 'var(--svg-accent)'],
  ['#1D4ED8', 'var(--svg-accent)'],
  ['#1E3A8A', 'var(--svg-accent)'],
  ['#1E40AF', 'var(--svg-accent)'],
  ['#2563EB', 'var(--svg-accent)'],
  ['#0284C7', 'var(--svg-accent)'],
  ['#0369A1', 'var(--svg-accent)'],

  // 紫罗兰/靛蓝
  ['#312E81', 'var(--svg-violet)'],
  ['#3730A3', 'var(--svg-violet)'],
  ['#4338CA', 'var(--svg-violet)'],
  ['#4C1D95', 'var(--svg-violet)'],
  ['#4F46E5', 'var(--svg-violet)'],
  ['#5B21B6', 'var(--svg-violet)'],
  ['#6366F1', 'var(--svg-violet)'],
  ['#6D28D9', 'var(--svg-violet)'],
  ['#7C3AED', 'var(--svg-violet)'],
  ['#831843', 'var(--svg-violet)'],

  // 正确绿/青绿
  ['#047857', 'var(--svg-ok)'],
  ['#059669', 'var(--svg-ok)'],
  ['#065F46', 'var(--svg-ok)'],
  ['#14532D', 'var(--svg-ok)'],
  ['#15803D', 'var(--svg-ok)'],
  ['#166534', 'var(--svg-ok)'],
  ['#1F6F5B', 'var(--svg-ok)'],

  // 警示红/珊瑚/玫红
  ['#4A1C12', 'var(--svg-warn)'],
  ['#7F1D1D', 'var(--svg-warn)'],
  ['#881337', 'var(--svg-warn)'],
  ['#991B1B', 'var(--svg-warn)'],
  ['#B91C1C', 'var(--svg-warn)'],
  ['#BE123C', 'var(--svg-warn)'],
  ['#BE185D', 'var(--svg-warn)'],
  ['#C84B31', 'var(--svg-warn)'],
  ['#DB2777', 'var(--svg-warn)'],
  ['#DC2626', 'var(--svg-warn)'],

  // 琥珀黄/橙/棕
  ['#78350F', 'var(--svg-amber)'],
  ['#854D0E', 'var(--svg-amber)'],
  ['#92400E', 'var(--svg-amber)'],
  ['#9A3412', 'var(--svg-amber)'],
  ['#A16207', 'var(--svg-amber)'],
  ['#B45309', 'var(--svg-amber)'],
  ['#C2410C', 'var(--svg-amber)'],
  ['#D97706', 'var(--svg-amber)'],
]);

/** 图形元素（rect/circle/ellipse/polygon/path 等）fill 语义映射 */
const SHAPE_FILL_MAP = new Map([
  // 卡片表面、画布背景与中性次表面
  ['#FFFFFF', 'var(--svg-surface)'],
  ['#FAF9F6', 'var(--svg-bg)'],
  ['#F8FAFC', 'var(--svg-bg)'],
  ['#F1F5F9', 'var(--svg-surface-alt)'],
  ['#E2E8F0', 'var(--svg-surface-alt)'],
  ['#CBD5E1', 'var(--svg-surface-alt)'],
  ['#64748B', 'var(--svg-ink-muted)'],

  // 浅色语义底色（soft）
  ['#EBF1F5', 'var(--svg-accent-soft)'],
  ['#EFF6FF', 'var(--svg-accent-soft)'],
  ['#DBEAFE', 'var(--svg-accent-soft)'],
  ['#EEF2FF', 'var(--svg-violet-soft)'],
  ['#EDE9FE', 'var(--svg-violet-soft)'],
  ['#F5F3FF', 'var(--svg-violet-soft)'],
  ['#FDF2F8', 'var(--svg-violet-soft)'],
  ['#FCE7F3', 'var(--svg-violet-soft)'],
  ['#ECFDF5', 'var(--svg-ok-soft)'],
  ['#F0FDF4', 'var(--svg-ok-soft)'],
  ['#D1FAE5', 'var(--svg-ok-soft)'],
  ['#DCFCE7', 'var(--svg-ok-soft)'],
  ['#FDF2F0', 'var(--svg-warn-soft)'],
  ['#FEF2F2', 'var(--svg-warn-soft)'],
  ['#FEE2E2', 'var(--svg-warn-soft)'],
  ['#FFF1F2', 'var(--svg-warn-soft)'],
  ['#FEF3C7', 'var(--svg-amber-soft)'],
  ['#FEFCE8', 'var(--svg-amber-soft)'],
  ['#FFF7ED', 'var(--svg-amber-soft)'],
  ['#FFFBEB', 'var(--svg-amber-soft)'],

  // 深色实心块与语义徽章（solid）：亮暗双模式均保持高对比度，配合 --svg-on-solid 文字
  ['#14181F', 'var(--svg-accent-solid)'],
  ['#1E293B', 'var(--svg-accent-solid)'],
  ['#374151', 'var(--svg-violet-solid)'],
  ['#1B4965', 'var(--svg-accent-solid)'],
  ['#2563EB', 'var(--svg-accent-solid)'],
  ['#0284C7', 'var(--svg-accent-solid)'],
  ['#4F46E5', 'var(--svg-violet-solid)'],
  ['#7C3AED', 'var(--svg-violet-solid)'],
  ['#059669', 'var(--svg-ok-solid)'],
  ['#0D9488', 'var(--svg-ok-solid)'],
  ['#1F6F5B', 'var(--svg-ok-solid)'],
  ['#BE123C', 'var(--svg-warn-solid)'],
  ['#C84B31', 'var(--svg-warn-solid)'],
  ['#DC2626', 'var(--svg-warn-solid)'],
  ['#E11D48', 'var(--svg-warn-solid)'],
  ['#FB7185', 'var(--svg-warn-solid)'],
  ['#78350F', 'var(--svg-amber-solid)'],
  ['#CA8A04', 'var(--svg-amber-solid)'],
  ['#D97706', 'var(--svg-amber-solid)'],
  ['#EA580C', 'var(--svg-amber-solid)'],
  ['#F59E0B', 'var(--svg-amber-solid)'],
]);

/** 描边色（stroke）语义映射 */
const STROKE_MAP = new Map([
  ['#E2E8F0', 'var(--svg-border-soft)'],
  ['#D8D4C8', 'var(--svg-border-soft)'],
  ['#CBD5E1', 'var(--svg-border)'],
  ['#94A3B8', 'var(--svg-border)'],
  ['#9CA3AF', 'var(--svg-border)'],
  ['#1E293B', 'var(--svg-ink-muted)'],
  ['#334155', 'var(--svg-ink-muted)'],
  ['#64748B', 'var(--svg-ink-muted)'],

  ['#0284C7', 'var(--svg-accent)'],
  ['#1B4965', 'var(--svg-accent)'],
  ['#2563EB', 'var(--svg-accent)'],
  ['#3B82F6', 'var(--svg-accent)'],
  ['#60A5FA', 'var(--svg-accent)'],
  ['#93C5FD', 'var(--svg-accent)'],
  ['#BFDBFE', 'var(--svg-accent)'],

  ['#4F46E5', 'var(--svg-violet)'],
  ['#6366F1', 'var(--svg-violet)'],
  ['#7C3AED', 'var(--svg-violet)'],
  ['#818CF8', 'var(--svg-violet)'],
  ['#8B5CF6', 'var(--svg-violet)'],
  ['#A5B4FC', 'var(--svg-violet)'],
  ['#EC4899', 'var(--svg-violet)'],
  ['#F9A8D4', 'var(--svg-violet)'],

  ['#059669', 'var(--svg-ok)'],
  ['#0D9488', 'var(--svg-ok)'],
  ['#10B981', 'var(--svg-ok)'],
  ['#16A34A', 'var(--svg-ok)'],
  ['#1F6F5B', 'var(--svg-ok)'],
  ['#22C55E', 'var(--svg-ok)'],
  ['#34D399', 'var(--svg-ok)'],
  ['#86EFAC', 'var(--svg-ok)'],
  ['#A7F3D0', 'var(--svg-ok)'],
  ['#BBF7D0', 'var(--svg-ok)'],

  ['#BE123C', 'var(--svg-warn)'],
  ['#C84B31', 'var(--svg-warn)'],
  ['#DC2626', 'var(--svg-warn)'],
  ['#E11D48', 'var(--svg-warn)'],
  ['#EF4444', 'var(--svg-warn)'],
  ['#F43F5E', 'var(--svg-warn)'],
  ['#F87171', 'var(--svg-warn)'],
  ['#FB7185', 'var(--svg-warn)'],
  ['#FCA5A5', 'var(--svg-warn)'],
  ['#FECACA', 'var(--svg-warn)'],
  ['#FECDD3', 'var(--svg-warn)'],

  ['#CA8A04', 'var(--svg-amber)'],
  ['#D97706', 'var(--svg-amber)'],
  ['#EA580C', 'var(--svg-amber)'],
  ['#EAB308', 'var(--svg-amber)'],
  ['#F59E0B', 'var(--svg-amber)'],
  ['#F97316', 'var(--svg-amber)'],
  ['#FDBA74', 'var(--svg-amber)'],
  ['#FDE047', 'var(--svg-amber)'],
  ['#FED7AA', 'var(--svg-amber)'],
]);

/** rgba(...) 填充色语义映射（转为 var(--svg-*) + fill-opacity） */
const RGBA_FILL_MAP = new Map([
  ['rgba(37,99,235,0.10)', { token: 'var(--svg-accent-solid)', opacity: '0.12' }],
  ['rgba(16,185,129,0.10)', { token: 'var(--svg-ok-solid)', opacity: '0.12' }],
  ['rgba(225,29,72,0.10)', { token: 'var(--svg-warn-solid)', opacity: '0.12' }],
]);

/**
 * 解析并校验某颜色值对应的 --svg-* 语义变量
 */
function mapHexColor(tag, prop, rawHex, diagramKey, validTokens) {
  const norm = normalizeHex(rawHex);
  const isText = tag === 'text' || tag === 'tspan';
  let mapped;

  if (prop === 'stroke') {
    mapped = STROKE_MAP.get(norm);
  } else if (prop === 'fill' || prop === 'stop-color' || prop === 'flood-color' || prop === 'color') {
    if (isText) {
      // kp18c 底部 LCN 坐标条将改用浅/深自适应的 --svg-surface-alt，故其上的 #9CA3AF 应映射为 --svg-ink-muted
      if (diagramKey === 'flow.kp18c' && norm === '#9CA3AF') {
        mapped = 'var(--svg-ink-muted)';
      } else {
        mapped = TEXT_FILL_MAP.get(norm);
      }
    } else {
      mapped = SHAPE_FILL_MAP.get(norm);
    }
  }

  if (!mapped) {
    throw new Error(`未映射的 SVG 颜色: ${diagramKey} <${tag} ${prop}="${rawHex}"> (归一化: ${norm})`);
  }
  const varNameMatch = mapped.match(/^var\((--svg-[a-z0-9-]+)\)$/);
  if (!varNameMatch || !validTokens.has(varNameMatch[1])) {
    throw new Error(`映射目标并非 tokens.css 中已定义的 SVG Token: ${mapped}`);
  }
  return mapped;
}

/**
 * 将单张 SVG 中的所有硬编码 hex / rgba 颜色按元素与属性上下文转换为语义 Token
 */
function tokenizeSvg(diagramKey, svg, validTokens, stats) {
  const tagRe = /<([a-zA-Z][\w:-]*)(\s[^>]*?)?(\s*\/?)>/g;
  return svg.replace(tagRe, (full, rawTag, rawAttrs = '', selfClose = '') => {
    const tag = rawTag.toLowerCase();
    let attrs = rawAttrs;
    let extraAttrs = '';

    // 针对两张流程图中宽度占满的暗色槽位底板（kp32 字节流底槽、kp18c 簇号坐标轴），
    // 改用 --svg-surface-alt + 细边框，避免与内部实色块融为一体且兼容亮暗双模式。
    const isContainerStrip =
      tag === 'rect' &&
      (diagramKey === 'flow.kp32' || diagramKey === 'flow.kp18c') &&
      /\bwidth="716"/.test(attrs) &&
      /\bfill="#14181F"/i.test(attrs);

    if (isContainerStrip) {
      attrs = attrs.replace(/\bfill="#14181F"/i, 'fill="var(--svg-surface-alt)"');
      if (!/\bstroke\s*=/.test(attrs)) {
        extraAttrs += ' stroke="var(--svg-border)"';
      }
      stats.hexReplaced += 1;
      stats.specialStrips += 1;
    }

    attrs = attrs.replace(
      /\b(fill|stroke|stop-color|flood-color|color|style)\s*=\s*(["'])([\s\S]*?)\2/gi,
      (attrFull, rawAttr, quote, value) => {
        const attr = rawAttr.toLowerCase();
        if (attr === 'style') {
          const nextStyle = value.replace(
            /([a-z-]+)\s*:\s*([^;]+)/gi,
            (declFull, rawProp, rawVal) => {
              const prop = rawProp.toLowerCase();
              let nextVal = rawVal.replace(/#[0-9a-fA-F]{3,8}\b/g, (hex) => {
                stats.hexReplaced += 1;
                return mapHexColor(tag, prop, hex, diagramKey, validTokens);
              });
              nextVal = nextVal.replace(/rgba?\([^)]+\)/gi, (rgba) => {
                const compact = rgba.replace(/\s+/g, '').toLowerCase();
                const entry = RGBA_FILL_MAP.get(compact);
                if (!entry) {
                  throw new Error(`未映射的内联 style rgba: ${diagramKey} <${tag} style="${value}">`);
                }
                stats.rgbaReplaced += 1;
                if (prop === 'fill' && !/fill-opacity/i.test(value)) {
                  return `${entry.token};fill-opacity:${entry.opacity}`;
                }
                return entry.token;
              });
              return `${rawProp}:${nextVal}`;
            },
          );
          return `${rawAttr}=${quote}${nextStyle}${quote}`;
        }

        const trimmed = value.trim();
        if (
          trimmed === '' ||
          trimmed.startsWith('none') ||
          trimmed.startsWith('url(') ||
          trimmed.startsWith('var(') ||
          trimmed === 'currentColor' ||
          trimmed === 'transparent'
        ) {
          return attrFull;
        }

        if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed)) {
          const token = mapHexColor(tag, attr, trimmed, diagramKey, validTokens);
          stats.hexReplaced += 1;
          if (tag === 'text' || tag === 'tspan') stats.textMapped += 1;
          return `${rawAttr}=${quote}${token}${quote}`;
        }

        if (/^rgba?\(/i.test(trimmed)) {
          const compact = trimmed.replace(/\s+/g, '').toLowerCase();
          const entry = RGBA_FILL_MAP.get(compact);
          if (!entry) {
            throw new Error(`未映射的 rgba 颜色: ${diagramKey} <${tag} ${attr}="${value}">`);
          }
          stats.rgbaReplaced += 1;
          if (attr === 'fill' && !/\bfill-opacity\s*=/.test(rawAttrs)) {
            extraAttrs += ` fill-opacity="${entry.opacity}"`;
          }
          return `${rawAttr}=${quote}${entry.token}${quote}`;
        }

        throw new Error(`发现未识别的颜色属性值: ${diagramKey} <${tag} ${attr}="${value}">`);
      },
    );

    const rebuilt = `<${rawTag}${attrs}${extraAttrs}${selfClose}>`;
    return rebuilt;
  });
}

/**
 * 格式化并写出 TypeScript 文件（统一 LF 换行）
 */
function writeTsFile(filename, content) {
  const fullPath = path.join(OUT_DIR, filename);
  const normalized = content.replace(/\r\n/g, '\n');
  fs.writeFileSync(fullPath, normalized, 'utf8');
}

function main() {
  if (!fs.existsSync(ARTIFACT_PATH)) {
    throw new Error(`找不到基线文件: ${ARTIFACT_PATH}`);
  }
  const html = fs.readFileSync(ARTIFACT_PATH, 'utf8');
  const validSvgTokens = loadValidSvgTokens();

  const modulesRaw = extractConst(html, 'MODULES');
  const knowledgePoints = extractConst(html, 'KNOWLEDGE_POINTS');
  const detailedLectures = extractConst(html, 'DETAILED_LECTURE');
  const questions = extractConst(html, 'QUESTIONS');
  const flashcards = extractConst(html, 'FLASHCARDS');
  const lectureTables = extractConst(html, 'LECTURE_TABLES');
  const hexAnnotations = extractConst(html, 'HEX_ANNOTATIONS');
  const flowSvgsRaw = extractConst(html, 'ANIMATED_FLOW_SVGS');
  const kpDiagramsRaw = extractConst(html, 'KP_DIAGRAMS');
  const chapterRoadmap = extractConst(html, 'CHAPTER_ROADMAP');
  const svgNodeDetails = extractConst(html, 'SVG_NODE_DETAILS');

  // 校验 kp18c / kp18d 关键变体结构
  const kp18c = hexAnnotations.kp18c;
  if (!kp18c?.variants?.resident || !kp18c?.variants?.nonresident) {
    throw new Error('HEX_ANNOTATIONS.kp18c 缺少 resident 或 nonresident 变体');
  }
  const kp18d = hexAnnotations.kp18d;
  for (const variantKey of ['attr90', 'attrA0', 'attrB0Res', 'attrB0NonRes']) {
    if (!kp18d?.variants?.[variantKey]) {
      throw new Error(`HEX_ANNOTATIONS.kp18d 缺少必需变体: ${variantKey}`);
    }
  }

  // 合并 CHAPTER_ROADMAP 到 MODULES.roadmap
  const modulesWithRoadmap = modulesRaw.map((mod) => {
    const roadmap = chapterRoadmap[mod.id];
    if (!roadmap) {
      throw new Error(`CHAPTER_ROADMAP 缺少模块 ${mod.id} 的导读`);
    }
    return { ...mod, roadmap };
  });

  // 对全部 43 张 SVG 执行元素感知型语义 Token 化
  const svgStats = {
    diagrams: 0,
    hexReplaced: 0,
    rgbaReplaced: 0,
    textMapped: 0,
    specialStrips: 0,
    residualHex: 0,
  };

  const tokenizeGroup = (prefix, map) => {
    const out = {};
    for (const [key, item] of Object.entries(map)) {
      const tokenized = tokenizeSvg(`${prefix}.${key}`, item.svg, validSvgTokens, svgStats);
      const residual = tokenized.match(/#[0-9a-fA-F]{3,8}\b/g);
      if (residual) {
        svgStats.residualHex += residual.length;
        throw new Error(`${prefix}.${key} 仍存在残留硬编码 hex: ${residual.join(', ')}`);
      }
      if (/rgba?\(/i.test(tokenized)) {
        throw new Error(`${prefix}.${key} 仍存在残留 rgb/rgba 颜色`);
      }
      svgStats.diagrams += 1;
      out[key] = { ...item, svg: tokenized };
    }
    return out;
  };

  const animatedFlowSvgs = tokenizeGroup('flow', flowSvgsRaw);
  const kpDiagrams = tokenizeGroup('diag', kpDiagramsRaw);

  fs.mkdirSync(OUT_DIR, { recursive: true });

  // 1. meta.ts（与 src/subjects/registry.ts 保持完全一致）
  writeTsFile(
    'meta.ts',
    `import type { SubjectMeta } from '@/types/subject';

/**
 * 《数据安全导论》课程元信息（与 src/subjects/registry.ts 中的注册项严格一致）
 * 由 scripts/extract-datasec.mjs 确定性生成。
 */
export const DATA_SECURITY_META: SubjectMeta = {
  id: 'data-security',
  code: 'UESTC-DS',
  name: '数据安全导论',
  shortName: '数据安全',
  term: '2025–2026 期末复习',
  description:
    '覆盖数据治理与 DFD 攻击面、分类分级与 AHP 量化、NTFS/WinHex 结构剖析、分区与文件恢复、JPEG 雕刻及差分隐私。',
  status: 'active',
  icon: 'ShieldCheck',
  theme: {
    accentLight: '#1E3A5F',
    accentSoftLight: '#EBF1F6',
    onAccentLight: '#FFFFFF',
    accentDark: '#60A5FA',
    accentSoftDark: '#172554',
    onAccentDark: '#0B1120',
  },
  stats: {
    modules: ${modulesWithRoadmap.length},
    knowledgePoints: ${knowledgePoints.length},
    questions: ${questions.length},
    flashcards: ${flashcards.length},
    labs: 5,
  },
  tags: ['治理与DFD', 'NTFS/WinHex', 'JPEG雕刻', '差分隐私'],
};
`,
  );

  // 2. modules.ts（保留 CHAPTER_ROADMAP，并合并到每个模块的 roadmap 字段）
  writeTsFile(
    'modules.ts',
    `import type { ModuleItem } from '@/types/subject';

/** 含章节学习导读的模块条目（兼容 ModuleItem 结构） */
export interface DataSecurityModuleItem extends ModuleItem {
  roadmap: string;
}

/** 各模块复习路线导读字典（对应 SubjectContentBundle.chapterRoadmap） */
export const CHAPTER_ROADMAP: Record<string, string> = ${JSON.stringify(chapterRoadmap, null, 2)};

/** 6 大核心复习模块（已合并对应章节导读至 roadmap 字段） */
export const MODULES: DataSecurityModuleItem[] = ${JSON.stringify(modulesWithRoadmap, null, 2)};
`,
  );

  // 3. knowledge.ts
  writeTsFile(
    'knowledge.ts',
    `import type {
  DetailedLecture,
  KnowledgePoint,
  LectureTable,
} from '@/types/subject';

/** 48 个核心考点基础定义 */
export const KNOWLEDGE_POINTS: KnowledgePoint[] = ${JSON.stringify(knowledgePoints, null, 2)};

/** 48 份考点深度精讲内容 */
export const DETAILED_LECTURES: Record<string, DetailedLecture> = ${JSON.stringify(detailedLectures, null, 2)};

/** 23 组精讲对照表格 */
export const LECTURE_TABLES: Record<string, LectureTable[]> = ${JSON.stringify(lectureTables, null, 2)};
`,
  );

  // 4. hex.ts
  writeTsFile(
    'hex.ts',
    `import type { HexAnnotation } from '@/types/subject';

/** 7 组 WinHex 逐字节标注数据（含 kp18c 常驻/非常驻与 kp18d 多属性变体） */
export const HEX_ANNOTATIONS: Record<string, HexAnnotation> = ${JSON.stringify(hexAnnotations, null, 2)};
`,
  );

  // 5. diagrams.ts（零残留硬编码 hex 与 rgba，全部使用 tokens.css 中的 SVG 语义变量）
  const diagramsContent = `import type { SvgDiagramItem, SvgNodeDetail } from '@/types/subject';

/** 20 张动态流程 SVG 图解（已按元素语义映射为 tokens.css 变量） */
export const ANIMATED_FLOW_SVGS: Record<string, SvgDiagramItem> = ${JSON.stringify(animatedFlowSvgs, null, 2)};

/** 23 张静态原理 SVG 图解（已按元素语义映射为 tokens.css 变量） */
export const KP_DIAGRAMS: Record<string, SvgDiagramItem> = ${JSON.stringify(kpDiagrams, null, 2)};

/** 10 组 SVG 热点节点点击详情词典 */
export const SVG_NODE_DETAILS: Record<string, SvgNodeDetail[]> = ${JSON.stringify(svgNodeDetails, null, 2)};
`;
  if (/#[0-9a-fA-F]{3,8}\b/.test(diagramsContent)) {
    throw new Error('生成的 diagrams.ts 仍检测到硬编码 hex 颜色');
  }
  writeTsFile('diagrams.ts', diagramsContent);

  // 6. questions.ts
  writeTsFile(
    'questions.ts',
    `import type { PracticeQuestion } from '@/types/subject';

/** 80 道期末模拟练习题 */
export const QUESTIONS: PracticeQuestion[] = ${JSON.stringify(questions, null, 2)};
`,
  );

  // 7. flashcards.ts
  writeTsFile(
    'flashcards.ts',
    `import type { FlashcardItem } from '@/types/subject';

/** 20 张核心概念记忆闪卡 */
export const FLASHCARDS: FlashcardItem[] = ${JSON.stringify(flashcards, null, 2)};
`,
  );

  // 8. index.ts
  writeTsFile(
    'index.ts',
    `import type { SubjectContentBundle } from '@/types/subject';
import { DATA_SECURITY_META } from './meta';
import { CHAPTER_ROADMAP, MODULES } from './modules';
import { DETAILED_LECTURES, KNOWLEDGE_POINTS, LECTURE_TABLES } from './knowledge';
import { HEX_ANNOTATIONS } from './hex';
import { ANIMATED_FLOW_SVGS, KP_DIAGRAMS, SVG_NODE_DETAILS } from './diagrams';
import { QUESTIONS } from './questions';
import { FLASHCARDS } from './flashcards';

/** 《数据安全导论》完整课程内容包 */
export const dataSecurityBundle: SubjectContentBundle = {
  subjectId: DATA_SECURITY_META.id,
  modules: MODULES,
  chapterRoadmap: CHAPTER_ROADMAP,
  knowledgePoints: KNOWLEDGE_POINTS,
  detailedLectures: DETAILED_LECTURES,
  lectureTables: LECTURE_TABLES,
  hexAnnotations: HEX_ANNOTATIONS,
  flowDiagrams: ANIMATED_FLOW_SVGS,
  kpDiagrams: KP_DIAGRAMS,
  svgNodeDetails: SVG_NODE_DETAILS,
  questions: QUESTIONS,
  flashcards: FLASHCARDS,
};

export {
  DATA_SECURITY_META,
  MODULES,
  CHAPTER_ROADMAP,
  KNOWLEDGE_POINTS,
  DETAILED_LECTURES,
  LECTURE_TABLES,
  HEX_ANNOTATIONS,
  ANIMATED_FLOW_SVGS,
  KP_DIAGRAMS,
  SVG_NODE_DETAILS,
  QUESTIONS,
  FLASHCARDS,
};
export type { DataSecurityModuleItem } from './modules';
`,
  );

  console.log('[extract-datasec] 提取完成：');
  console.log(
    JSON.stringify(
      {
        modules: modulesWithRoadmap.length,
        chapterRoadmap: Object.keys(chapterRoadmap).length,
        knowledgePoints: knowledgePoints.length,
        detailedLectures: Object.keys(detailedLectures).length,
        questions: questions.length,
        flashcards: flashcards.length,
        lectureTables: Object.keys(lectureTables).length,
        hexAnnotations: Object.keys(hexAnnotations).length,
        animatedFlowSvgs: Object.keys(animatedFlowSvgs).length,
        kpDiagrams: Object.keys(kpDiagrams).length,
        svgNodeDetails: Object.keys(svgNodeDetails).length,
        svgStats,
      },
      null,
      2,
    ),
  );
}

main();
