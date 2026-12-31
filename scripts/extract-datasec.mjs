import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import katex from 'katex';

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
 * 反引号内需脱壳转换为 KaTeX 的纯数学记法精确映射表
 * （严禁把 SQL 查询、NTFS 元文件属性或 WinHex 十六进制地址转换掉）
 */
const BACKTICK_MATH_MAP = new Map([
  ['2^n', '$$2^n$$'],
  ['2^10 = 1024 B', '$$2^{10} = 1024\\text{ B}$$'],
  ['S_start', '$$S_{\\text{start}}$$'],
  ['S_c', '$$S_c$$'],
  ['S_c = 8', '$$S_c = 8$$'],
  ['S_bmp', '$$S_{\\text{bmp}}$$'],
  [
    'S_start + ($MFT起始簇号 × 每簇扇区数)',
    '$$S_{\\text{start}} + (\\text{\\$MFT起始簇号} \\times \\text{每簇扇区数})$$',
  ],
  ['Δf = 1', '$$\\Delta f = 1$$'],
  ['Lap(0, b)', '$$\\operatorname{Lap}(0, b)$$'],
  ['b = Δf / ε', '$$b = \\Delta f / \\varepsilon$$'],
  ['e^ε', '$$e^{\\varepsilon}$$'],
  ['ε', '$$\\varepsilon$$'],
  [
    '记录大小 = 2^(-值) = 2^10 = 1,024 字节',
    '$$\\text{记录大小} = 2^{-\\text{值}} = 2^{10} = 1{,}024\\text{ 字节}$$',
  ],
]);

/**
 * Stage A：文本字段双阶段数学公式规范化（仅处理 $$...$$ 与非 SQL/NTFS 代码胶囊之外的区域）
 * 将反引号数学记法脱壳与裸露 ASCII 数学上下标/指数/公式统一转换为合法 $$...$$ LaTeX
 */
function normalizeTextMath(raw, stats) {
  if (!raw || typeof raw !== 'string') return raw;

  const mathProtected = [];
  const codeProtected = [];

  // 0. 保护已有的 $$...$$ 公式块，避免二次包裹
  let out = raw.replace(/\$\$([\s\S]+?)\$\$/g, (full) => {
    const idx = mathProtected.length;
    mathProtected.push(full);
    return `\uE010M${idx}\uE011`;
  });

  // 1. 反引号数学记法脱壳转为 $$...$$，其余反引号（SQL/NTFS/Hex/文件名）原样保护
  out = out.replace(/`([^`\n]+)`/g, (full, inner) => {
    const trimmed = inner.trim();
    const mapped = BACKTICK_MATH_MAP.get(trimmed);
    if (mapped) {
      stats.backtickMathConverted += 1;
      const idx = mathProtected.length;
      mathProtected.push(mapped);
      return `\uE010M${idx}\uE011`;
    }
    const idx = codeProtected.length;
    codeProtected.push(full);
    return `\uE010C${idx}\uE011`;
  });

  const pushMath = (tex) => {
    stats.bareMathConverted += 1;
    const idx = mathProtected.length;
    mathProtected.push(`$$${tex}$$`);
    return `\uE010M${idx}\uE011`;
  };

  // 2. 长复合公式优先替换，保持完整方程排版自然且避免被短规则拆碎
  const compoundRules = [
    // DFD 攻击面公式
    [/N\s*=\s*w_m\s*[·*]\s*m\s*\+\s*w_n\s*[·*]\s*n\s*\+\s*w_k\s*[·*]\s*k/g, () => pushMath('N = w_m \\cdot m + w_n \\cdot n + w_k \\cdot k')],
    [/w_m\s*=\s*1/g, () => pushMath('w_m = 1')],
    [/w_n\s*=\s*2/g, () => pushMath('w_n = 2')],
    [/w_k\s*=\s*1/g, () => pushMath('w_k = 1')],

    // AHP 几何平均、一致性指标与层次总排序
    [
      /M_i\s*=\s*\(∏\s*a_ij\)\^\(1\/n\)/g,
      () => pushMath('M_i = \\left(\\prod a_{ij}\\right)^{1/n}'),
    ],
    [
      /M_1\s*=\s*\(1\s*×\s*3\s*×\s*9\)\^\(1\/3\)\s*=\s*27\^\(1\/3\)\s*=\s*3/g,
      () => pushMath('M_1 = (1 \\times 3 \\times 9)^{1/3} = 27^{1/3} = 3'),
    ],
    [/w_i\s*=\s*M_i\s*\/\s*Σ\s*M_k/g, () => pushMath('w_i = M_i / \\sum M_k')],
    [
      /λ_max\s*=\s*\(1\/n\)\s*Σ\s*\[\(Aw\)_i\s*\/\s*w_i\]/g,
      () => pushMath('\\lambda_{\\max} = \\frac{1}{n} \\sum \\frac{(Aw)_i}{w_i}'),
    ],
    [
      /CI\s*=\s*\(λ_max\s*-\s*n\)\s*\/\s*\(n\s*-\s*1\)\s*=\s*\(3\.065\s*-\s*3\)\s*\/\s*\(3\s*-\s*1\)\s*=\s*0\.0325/g,
      () => pushMath('CI = \\frac{\\lambda_{\\max} - n}{n - 1} = \\frac{3.065 - 3}{3 - 1} = 0.0325'),
    ],
    [
      /CI\s*=\s*\(λ_max\s*-\s*n\)\s*\/\s*\(n\s*-\s*1\)/g,
      () => pushMath('CI = \\frac{\\lambda_{\\max} - n}{n - 1}'),
    ],
    [/CR\s*=\s*CI\s*\/\s*RI/g, () => pushMath('CR = CI / RI')],
    [/a_ji\s*=\s*1\s*\/\s*a_ij/g, () => pushMath('a_{ji} = 1 / a_{ij}')],
    [/a_ij\s*=\s*1\s*\/\s*a_ji/g, () => pushMath('a_{ij} = 1 / a_{ji}')],
    [/a_ij\s*=\s*w_i\s*\/\s*w_j/g, () => pushMath('a_{ij} = w_i / w_j')],
    [/a_ij\s*>\s*0/g, () => pushMath('a_{ij} > 0')],
    [/a_ii\s*=\s*1/g, () => pushMath('a_{ii} = 1')],
    [/λ_max\s*=\s*3\.065/g, () => pushMath('\\lambda_{\\max} = 3.065')],
    [/λ_max\s*=\s*4\.16/g, () => pushMath('\\lambda_{\\max} = 4.16')],

    // 差分隐私不等式、拉普拉斯机制与组合性
    [
      /Pr\[M\(D1\)∈S\]\s*≤\s*e\^ε\s*·\s*Pr\[M\(D2\)∈S\]/g,
      () => pushMath('\\Pr[M(D_1) \\in S] \\le e^{\\varepsilon} \\cdot \\Pr[M(D_2) \\in S]'),
    ],
    [
      /Pr\[M\(D\)∈S\]\s*≤\s*e\^ε\s*·\s*Pr\[M\(D'\)∈S\]/g,
      () => pushMath("\\Pr[M(D) \\in S] \\le e^{\\varepsilon} \\cdot \\Pr[M(D') \\in S]"),
    ],
    [
      /M\(D\)\s*=\s*f\(D\)\s*\+\s*Lap\(b\)/g,
      () => pushMath('M(D) = f(D) + \\operatorname{Lap}(b)'),
    ],
    [/b\s*=\s*Δf\s*\/\s*ε/g, () => pushMath('b = \\Delta f / \\varepsilon')],
    [/Lap\(Δf\/ε\)/g, () => pushMath('\\operatorname{Lap}(\\Delta f / \\varepsilon)')],
    [/Lap\(1\/ε\)/g, () => pushMath('\\operatorname{Lap}(1 / \\varepsilon)')],
    [/Lap\(b\)/g, () => pushMath('\\operatorname{Lap}(b)')],
    [/Lap\(2\)/g, () => pushMath('\\operatorname{Lap}(2)')],
    [/ε_1,\s*ε_2,\s*\.\.\.,\s*ε_n/g, () => pushMath('\\varepsilon_1, \\varepsilon_2, \\ldots, \\varepsilon_n')],
    [
      /ε_total\s*=\s*0\.2\s*\+\s*0\.3\s*\+\s*0\.5\s*=\s*1\.0/g,
      () => pushMath('\\varepsilon_{\\text{total}} = 0.2 + 0.3 + 0.5 = 1.0'),
    ],
    [
      /ε_total\s*=\s*max\(0\.2,\s*0\.3,\s*0\.5\)\s*=\s*0\.5/g,
      () => pushMath('\\varepsilon_{\\text{total}} = \\max(0.2, 0.3, 0.5) = 0.5'),
    ],
    [
      /ε_total\s*=\s*5\s*×\s*0\.2\s*=\s*1\.0/g,
      () => pushMath('\\varepsilon_{\\text{total}} = 5 \\times 0.2 = 1.0'),
    ],
    [/ε_total\s*=\s*Σ\s*ε_i/g, () => pushMath('\\varepsilon_{\\text{total}} = \\sum \\varepsilon_i')],
    [/ε_total\s*=\s*max\(ε_i\)/g, () => pushMath('\\varepsilon_{\\text{total}} = \\max(\\varepsilon_i)')],
    [/\(Σ\s*ε_i\)/g, () => pushMath('\\left(\\sum \\varepsilon_i\\right)')],
    [/\(max\s*ε_i\)/g, () => pushMath('\\left(\\max \\varepsilon_i\\right)')],

    // TVD 公式
    [
      /TVD\s*=\s*0\.5\s*×\s*Σ\s*\|P\(x\)\s*-\s*Q\(x\)\|/g,
      () => pushMath('\\mathrm{TVD} = 0.5 \\times \\sum |P(x) - Q(x)|'),
    ],
    [
      /TVD\s*=\s*0\.5\s*×\s*\(\|0\.90\s*-\s*0\.40\|\s*\+\s*\|0\.10\s*-\s*0\.60\|\)\s*=\s*0\.5\s*×\s*\(0\.50\s*\+\s*0\.50\)\s*=\s*0\.50/g,
      () =>
        pushMath(
          '\\mathrm{TVD} = 0.5 \\times (|0.90 - 0.40| + |0.10 - 0.60|) = 0.5 \\times (0.50 + 0.50) = 0.50',
        ),
    ],
    [
      /TVD\s*=\s*0\.5×\(\|0\.9-0\.88\|\+\|0\.1-0\.12\|\)\s*=\s*0\.02/g,
      () =>
        pushMath(
          '\\mathrm{TVD} = 0.5 \\times (|0.9 - 0.88| + |0.1 - 0.12|) = 0.02',
        ),
    ],
    [
      /TVD\s*=\s*0\.5×\(0\.5\+0\.5\)\s*=\s*0\.5/g,
      () => pushMath('\\mathrm{TVD} = 0.5 \\times (0.5 + 0.5) = 0.5'),
    ],
    [
      /TVD\s*=\s*0\.5\s*×\s*\(\|0\.60\s*-\s*0\.50\|\s*\+\s*\|0\.30\s*-\s*0\.35\|\s*\+\s*\|0\.10\s*-\s*0\.15\|\)\s*=\s*0\.5\s*×\s*\(0\.10\s*\+\s*0\.05\s*\+\s*0\.05\)\s*=\s*0\.10/g,
      () =>
        pushMath(
          '\\mathrm{TVD} = 0.5 \\times (|0.60 - 0.50| + |0.30 - 0.35| + |0.10 - 0.15|) = 0.5 \\times (0.10 + 0.05 + 0.05) = 0.10',
        ),
    ],
    [/TVD\s*=\s*(\d+(?:\.\d+)?)/g, (_, val) => pushMath(`\\mathrm{TVD} = ${val}`)],

    // NTFS 簇与扇区公式
    [
      /S_start\s*\+\s*LCN\s*×\s*每簇扇区数/g,
      () => pushMath('S_{\\text{start}} + \\text{LCN} \\times \\text{每簇扇区数}'),
    ],
    [/S_start\s*=\s*2048/g, () => pushMath('S_{\\text{start}} = 2048')],
    [
      /S_bmp\s*\+\s*⌊LCN\s*÷\s*4096⌋/g,
      () => pushMath('S_{\\text{bmp}} + \\lfloor \\text{LCN} \\div 4096 \\rfloor'),
    ],
    [/2\^10\s*=\s*1024B/g, () => pushMath('2^{10} = 1024\\text{ B}')],
    [/2\^12\s*=\s*4096B/g, () => pushMath('2^{12} = 4096\\text{ B}')],
    [/2\^10\s*=\s*1024/g, () => pushMath('2^{10} = 1024')],
    [/2\^12\s*=\s*4096/g, () => pushMath('2^{12} = 4096')],

    // 单个裸露符号与指数
    [/\bS_start\b/g, () => pushMath('S_{\\text{start}}')],
    [/\bS_bmp\b/g, () => pushMath('S_{\\text{bmp}}')],
    [/\bS_c\b/g, () => pushMath('S_c')],
    [/\bw_m\b/g, () => pushMath('w_m')],
    [/\bw_n\b/g, () => pushMath('w_n')],
    [/\bw_k\b/g, () => pushMath('w_k')],
    [/\bw_i\b/g, () => pushMath('w_i')],
    [/\bw_j\b/g, () => pushMath('w_j')],
    [/\bW_k\b/g, () => pushMath('W_k')],
    [/\bM_1\b/g, () => pushMath('M_1')],
    [/\bM_i\b/g, () => pushMath('M_i')],
    [/\ba_ij\b/g, () => pushMath('a_{ij}')],
    [/\ba_ji\b/g, () => pushMath('a_{ji}')],
    [/\ba_ii\b/g, () => pushMath('a_{ii}')],
    [/λ_max/g, () => pushMath('\\lambda_{\\max}')],
    [/ε_total/g, () => pushMath('\\varepsilon_{\\text{total}}')],
    [/ε_i/g, () => pushMath('\\varepsilon_i')],
    [/e\^ε/g, () => pushMath('e^{\\varepsilon}')],
    [/2\^\(-值\)/g, () => pushMath('2^{-\\text{值}}')],
    [/2\^\(-n\)/g, () => pushMath('2^{-n}')],
    [/2\^10/g, () => pushMath('2^{10}')],
    [/2\^12/g, () => pushMath('2^{12}')],
    [/2\^n/g, () => pushMath('2^n')],
    [/10\^7/g, () => pushMath('10^7')],
  ];

  for (const [pattern, replacer] of compoundRules) {
    out = out.replace(pattern, replacer);
  }

  // 3. 还原受保护的代码胶囊与数学公式
  out = out.replace(/\uE010C(\d+)\uE011/g, (_, idx) => codeProtected[Number(idx)]);
  out = out.replace(/\uE010M(\d+)\uE011/g, (_, idx) => mathProtected[Number(idx)]);
  return out;
}

/**
 * 递归规范化数据对象中的所有文本字段（跳过 svg 字段，由 Stage B 专门处理）
 */
function normalizeObjectMath(value, stats) {
  if (typeof value === 'string') {
    return normalizeTextMath(value, stats);
  }
  if (Array.isArray(value)) {
    return value.map((item) => normalizeObjectMath(item, stats));
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (k === 'svg') {
        out[k] = v;
      } else {
        out[k] = normalizeObjectMath(v, stats);
      }
    }
    return out;
  }
  return value;
}

/**
 * Stage B：将 43 张 SVG 的 <text>/<tspan> 内部裸露数学上下标/指数替换为带基线恢复的 <tspan>
 */
const SVG_MATH_REPLACEMENTS = [
  {
    key: 'flow.kp22',
    from: '再 ÷ 512 得 S_c (如 8)',
    to: '再 ÷ 512 得 S<tspan dy="2.5" font-size="7.5">c</tspan><tspan dy="-2.5"> (如 8)</tspan>',
  },
  {
    key: 'flow.kp22',
    from: '相对扇区 ÷ S_c = MFT簇',
    to: '相对扇区 ÷ S<tspan dy="2.5" font-size="7.5">c</tspan><tspan dy="-2.5"> = MFT簇</tspan>',
  },
  {
    key: 'flow.kp43',
    from: 'Pr[M(D1)=y] ≤ e^ε · Pr[M(D2)=y]',
    to: 'Pr[M(D<tspan dy="2.5" font-size="7.5">1</tspan><tspan dy="-2.5">)=y] ≤ e</tspan><tspan dy="-3.5" font-size="7.5">ε</tspan><tspan dy="3.5"> · Pr[M(D</tspan><tspan dy="2.5" font-size="7.5">2</tspan><tspan dy="-2.5">)=y]</tspan>',
  },
  {
    key: 'flow.kp43',
    from: '真实查询 f(D2) = 99 (Δf=1)',
    to: '真实查询 f(D<tspan dy="2.5" font-size="7.5">2</tspan><tspan dy="-2.5">) = 99 (Δf=1)</tspan>',
  },
  {
    key: 'diag.kp11',
    from: 'Mᵢ = (∏aᵢⱼ)^(1/n)，归一化得 Wᵢ',
    to: 'Mᵢ = (∏aᵢⱼ)<tspan dy="-4" font-size="8.5">1/n</tspan><tspan dy="4">，归一化得 Wᵢ</tspan>',
  },
  {
    key: 'diag.kp11',
    from: 'λ_max = (1/n) ∑[(AW)ᵢ / Wᵢ]',
    to: 'λ<tspan dy="2.5" font-size="8.5">max</tspan><tspan dy="-2.5"> = (1/n) ∑[(AW)ᵢ / Wᵢ]</tspan>',
  },
  {
    key: 'diag.kp11',
    from: 'CI=(λ_max-n)/(n-1)，CR=CI/RI &lt; 0.1 通过',
    to: 'CI=(λ<tspan dy="2.5" font-size="8.5">max</tspan><tspan dy="-2.5">-n)/(n-1)，CR=CI/RI &lt; 0.1 通过</tspan>',
  },
];

function normalizeSvgTextMath(diagramKey, svg, stats) {
  let out = svg;
  for (const rule of SVG_MATH_REPLACEMENTS) {
    if (rule.key !== diagramKey) continue;
    if (!out.includes(rule.from)) {
      throw new Error(`SVG 数学排版规则未命中: ${diagramKey} -> ${rule.from}`);
    }
    out = out.replace(rule.from, rule.to);
    stats.svgTspanReplaced += 1;
  }
  return out;
}

/**
 * 递归校验导出内容中所有 $$...$$ 块均可通过 KaTeX 严格解析
 */
function assertAllKatexValid(scope, value, stats) {
  if (typeof value === 'string') {
    for (const m of value.matchAll(/\$\$([\s\S]+?)\$\$/g)) {
      const tex = m[1].trim();
      if (!tex) {
        throw new Error(`空 KaTeX 公式块: ${scope}`);
      }
      try {
        katex.renderToString(tex, { throwOnError: true, strict: 'ignore' });
        stats.katexBlocks += 1;
      } catch (err) {
        throw new Error(`KaTeX 解析失败 (${scope}): $$${tex}$$ -> ${err.message}`);
      }
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((it, i) => assertAllKatexValid(`${scope}[${i}]`, it, stats));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (k === 'svg') continue;
      assertAllKatexValid(`${scope}.${k}`, v, stats);
    }
  }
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
  const knowledgePointsRaw = extractConst(html, 'KNOWLEDGE_POINTS');
  const detailedLecturesRaw = extractConst(html, 'DETAILED_LECTURE');
  const questionsRaw = extractConst(html, 'QUESTIONS');
  const flashcardsRaw = extractConst(html, 'FLASHCARDS');
  const lectureTablesRaw = extractConst(html, 'LECTURE_TABLES');
  const hexAnnotations = extractConst(html, 'HEX_ANNOTATIONS');
  const flowSvgsRaw = extractConst(html, 'ANIMATED_FLOW_SVGS');
  const kpDiagramsRaw = extractConst(html, 'KP_DIAGRAMS');
  const chapterRoadmap = extractConst(html, 'CHAPTER_ROADMAP');
  const svgNodeDetailsRaw = extractConst(html, 'SVG_NODE_DETAILS');

  // Stage A：全量文本字段数学公式规范化
  const mathStats = {
    backtickMathConverted: 0,
    bareMathConverted: 0,
    svgTspanReplaced: 0,
    katexBlocks: 0,
  };
  const knowledgePoints = normalizeObjectMath(knowledgePointsRaw, mathStats);
  const detailedLectures = normalizeObjectMath(detailedLecturesRaw, mathStats);
  const lectureTables = normalizeObjectMath(lectureTablesRaw, mathStats);
  const questions = normalizeObjectMath(questionsRaw, mathStats);
  const flashcards = normalizeObjectMath(flashcardsRaw, mathStats);
  const svgNodeDetails = normalizeObjectMath(svgNodeDetailsRaw, mathStats);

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
      const diagramKey = `${prefix}.${key}`;
      const tokenized = tokenizeSvg(diagramKey, item.svg, validSvgTokens, svgStats);
      const residual = tokenized.match(/#[0-9a-fA-F]{3,8}\b/g);
      if (residual) {
        svgStats.residualHex += residual.length;
        throw new Error(`${diagramKey} 仍存在残留硬编码 hex: ${residual.join(', ')}`);
      }
      if (/rgba?\(/i.test(tokenized)) {
        throw new Error(`${diagramKey} 仍存在残留 rgb/rgba 颜色`);
      }
      // Stage B：SVG <text>/<tspan> 数学上下标排版规范化
      const mathNormalizedSvg = normalizeSvgTextMath(diagramKey, tokenized, mathStats);
      svgStats.diagrams += 1;
      out[key] = {
        ...item,
        title: normalizeTextMath(item.title, mathStats),
        note: normalizeTextMath(item.note, mathStats),
        svg: mathNormalizedSvg,
      };
    }
    return out;
  };

  const animatedFlowSvgs = tokenizeGroup('flow', flowSvgsRaw);
  const kpDiagrams = tokenizeGroup('diag', kpDiagramsRaw);

  // 生成前强制 KaTeX 严格解析自检
  assertAllKatexValid('knowledgePoints', knowledgePoints, mathStats);
  assertAllKatexValid('detailedLectures', detailedLectures, mathStats);
  assertAllKatexValid('lectureTables', lectureTables, mathStats);
  assertAllKatexValid('questions', questions, mathStats);
  assertAllKatexValid('flashcards', flashcards, mathStats);
  assertAllKatexValid('animatedFlowSvgs', animatedFlowSvgs, mathStats);
  assertAllKatexValid('kpDiagrams', kpDiagrams, mathStats);
  assertAllKatexValid('svgNodeDetails', svgNodeDetails, mathStats);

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
        mathStats,
      },
      null,
      2,
    ),
  );
}

main();
