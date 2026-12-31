import katex from 'katex';

/** HTML 特殊字符转义（防 XSS 与标签碰撞） */
export function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** 还原被 HTML 转义的数学实体字符 */
export function unescapeMathEntities(s: string): string {
  return String(s)
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

/**
 * 本地同步渲染 KaTeX 公式（零外网 CDN 依赖）
 */
export function renderTexToHtml(rawTex: string, displayMode = false): string {
  const tex = unescapeMathEntities(rawTex).trim();
  if (!tex) return '';
  try {
    const rendered = katex.renderToString(tex, {
      displayMode: !!displayMode,
      throwOnError: false,
      strict: 'ignore',
    });
    return displayMode
      ? `<span class="math-block">${rendered}</span>`
      : `<span class="math-inline">${rendered}</span>`;
  } catch {
    return `<span class="math-pending ${displayMode ? 'math-block' : 'math-inline'}" data-tex="${escapeHtml(tex)}" data-display="${displayMode ? '1' : '0'}">$$${escapeHtml(tex)}$$</span>`;
  }
}

/**
 * 行内富文本高亮：与基线 `code_artifact.html` 等价，顺序处理公式、反引号代码、加粗与 NTFS/Hex 标记
 * @param allowBlock 为 false 时即使整段仅含一条 `$$...$$` 也强制按行内 KaTeX 渲染
 */
export function highlightInlineTokens(
  safeText: string,
  allowBlock = true,
): string {
  if (!safeText) return '';
  const mathBlocks: string[] = [];
  const codeBlocks: string[] = [];
  const trimmedWhole = safeText.trim();

  // 0. 优先提取并渲染 $$ ... $$ LaTeX 公式（避免与 NTFS $MFT/$Bitmap 规则冲突）
  let out = safeText.replace(/\$\$([\s\S]+?)\$\$/g, (full, inner: string) => {
    const idx = mathBlocks.length;
    const isBlock = allowBlock && trimmedWhole === full.trim();
    mathBlocks.push(renderTexToHtml(inner, isBlock));
    return `\uE000MATH${idx}\uE001`;
  });

  // 1. 转换行内反引号 `...` 为代码胶囊并保护，避免二次包裹
  out = out.replace(/`([^`\n]+)`/g, (_, inner: string) => {
    const idx = codeBlocks.length;
    codeBlocks.push(`<code class="lecture-code-pill">${inner}</code>`);
    return `\uE000CODE${idx}\uE001`;
  });

  // 2. 转换 Markdown 加粗 **...** 为语义 <strong>
  out = out.replace(
    /\*\*([^*\n]+?)\*\*/g,
    '<strong class="lecture-strong">$1</strong>',
  );

  // 3. 自动高亮裸露的十六进制字节、NTFS 元文件与关键标志位
  out = out.replace(
    /(\$MFTMirr|\$MFT|\$LogFile|\$Bitmap|\$EFS|\$Secure|\$Recycle\.Bin|\$DATA|\$I30|\$I|\$R|0x[0-9A-Fa-f]{2,8}\b|\b(?:FFD8|FFD9|FFE0|FFE1|FFDB|FFC0|FFC2|FFC4|FFDA|FF00|55AA|F8FFFF|10H|30H|80H|90H|A0H|B0H)\b)/g,
    '<code class="lecture-code-pill">$1</code>',
  );

  // 4. 还原受保护的代码胶囊与数学公式
  out = out.replace(/\uE000CODE(\d+)\uE001/g, (_, idx: string) => codeBlocks[Number(idx)] ?? '');
  out = out.replace(/\uE000MATH(\d+)\uE001/g, (_, idx: string) => mathBlocks[Number(idx)] ?? '');
  return out;
}

/**
 * 自动加粗行首简短引导标签（第一个冒号前 2–34 字，跳过含 $$ 公式的标签）
 */
export function formatLeadIn(safeText: string): string {
  const m = safeText.match(/^([^：:]{2,34})([：:])([\s\S]*)$/);
  if (m && !m[1].includes('$$')) {
    const lead = m[1].replace(/^\*\*(.*)\*\*$/, '$1');
    return `<strong class="lecture-strong">${highlightInlineTokens(lead)}${m[2]}</strong>${highlightInlineTokens(m[3])}`;
  }
  return highlightInlineTokens(safeText);
}

/** 拆分包含 3 个及以上带圈数字（①②③...）的密集段落 */
export interface CircledSplitResult {
  intro: string;
  items: { marker: string; body: string }[];
}

export function splitCircledItems(line: string): CircledSplitResult | null {
  const matches = [...line.matchAll(/[①②③④⑤⑥⑦⑧]/g)];
  if (matches.length < 3) return null;
  const intro = line.slice(0, matches[0].index ?? 0).trim();
  const items: { marker: string; body: string }[] = [];
  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index ?? 0;
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? line.length) : line.length;
    const chunk = line
      .slice(start, end)
      .trim()
      .replace(/[；;。]+$/, (p) => (p === '。' ? '。' : ''));
    items.push({
      marker: chunk[0],
      body: chunk.slice(1).trim(),
    });
  }
  return { intro, items };
}

function renderCircledGroup(items: { marker: string; body: string }[]): string {
  return `
    <div class="lecture-circled-group space-y-2.5 my-2.5">
      ${items
        .map(
          (it) => `
        <div class="flex items-start gap-2 text-sm sm:text-[15px] leading-[1.85]" style="color: var(--ink-secondary)">
          <span class="font-bold shrink-0 mt-0.5" style="color: var(--subject-accent)">${it.marker}</span>
          <div class="flex-1">${formatLeadIn(escapeHtml(it.body))}</div>
        </div>
      `,
        )
        .join('')}
    </div>
  `;
}

/**
 * 格式化精讲/解析富文本为兼容亮暗双模式的语义 HTML
 */
export function formatRichText(raw: string): string {
  if (!raw) return '';
  const lines = raw
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);
  const htmlParts: string[] = [];
  let bulletBuffer: string[] = [];

  const flushBullets = () => {
    if (bulletBuffer.length === 0) return;
    htmlParts.push(`
      <ul class="space-y-2.5 my-2.5">
        ${bulletBuffer
          .map(
            (b) => `
          <li class="flex items-start gap-2.5 text-sm sm:text-[15px] leading-[1.85]" style="color: var(--ink-secondary)">
            <span class="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0" style="background-color: var(--subject-accent)"></span>
            <div class="flex-1">${formatLeadIn(escapeHtml(b))}</div>
          </li>
        `,
          )
          .join('')}
      </ul>
    `);
    bulletBuffer = [];
  };

  for (const line of lines) {
    if (/^[•\-]\s*/.test(line)) {
      bulletBuffer.push(line.replace(/^[•\-]\s*/, ''));
      continue;
    }
    flushBullets();

    // 处理【课件场景辨析】类方括号小标题
    const titleMatch = line.match(/^【([^】]+)】(.*)$/);
    if (titleMatch) {
      htmlParts.push(`<div class="lecture-badge mb-1.5">${escapeHtml(titleMatch[1])}</div>`);
      const rest = titleMatch[2].trim();
      if (rest) {
        const circled = splitCircledItems(rest);
        if (circled) {
          if (circled.intro) {
            htmlParts.push(
              `<p class="text-sm sm:text-[15px] leading-[1.85] mb-2" style="color: var(--ink-secondary)">${highlightInlineTokens(escapeHtml(circled.intro))}</p>`,
            );
          }
          htmlParts.push(renderCircledGroup(circled.items));
        } else {
          htmlParts.push(
            `<p class="text-sm sm:text-[15px] leading-[1.85]" style="color: var(--ink-secondary)">${formatLeadIn(escapeHtml(rest))}</p>`,
          );
        }
      }
      continue;
    }

    // 处理含 3 个及以上带圈编号的密集段落
    const circled = splitCircledItems(line);
    if (circled) {
      if (circled.intro) {
        htmlParts.push(
          `<p class="text-sm sm:text-[15px] leading-[1.85] mb-2.5" style="color: var(--ink-secondary)">${highlightInlineTokens(escapeHtml(circled.intro))}</p>`,
        );
      }
      htmlParts.push(renderCircledGroup(circled.items));
      continue;
    }

    htmlParts.push(
      `<p class="text-sm sm:text-[15px] leading-[1.85]" style="color: var(--ink-secondary)">${formatLeadIn(escapeHtml(line))}</p>`,
    );
  }
  flushBullets();
  return `<div class="lecture-prose space-y-2.5">${htmlParts.join('')}</div>`;
}
