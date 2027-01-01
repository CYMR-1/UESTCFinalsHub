import { memo, useMemo } from 'react';
import {
  escapeHtml,
  formatRichText,
  highlightInlineTokens,
  renderTexToHtml,
} from '@/lib/math';
import { cn } from '@/lib/cn';

interface RichTextProps {
  /** 原始文本（支持段落、项目符号、带圈数字、加粗、行内代码与 $$ KaTeX 公式） */
  content: string;
  /** inline 用于摘要/标题/表格；formula 用于核心公式卡（启用块级或 \displaystyle）；block 用于精讲正文 */
  mode?: 'block' | 'inline' | 'formula';
  className?: string;
}

/**
 * 富文本与本地 KaTeX 公式渲染组件
 * 复用 Wave 0 `src/lib/math.ts` 纯函数，输出全部引用语义 CSS Token。
 */
export const RichText = memo(function RichText({
  content,
  mode = 'block',
  className,
}: RichTextProps) {
  const html = useMemo(() => {
    if (!content) return '';
    if (mode === 'formula') {
      const trimmed = content.trim();
      const singleFormula = trimmed.match(/^\$\$([\s\S]+?)\$\$$/);
      // 纯单公式使用真实 displayMode，混排说明文字则透传 forceDisplayStyle 保持分式/求和号完整高度
      if (singleFormula && trimmed.match(/\$\$/g)?.length === 2) {
        return renderTexToHtml(escapeHtml(singleFormula[1]), true);
      }
      return highlightInlineTokens(escapeHtml(content), false, true);
    }
    if (mode === 'inline') {
      const trimmed = content.trim();
      const singleFormula = trimmed.match(/^\$\$([\s\S]+?)\$\$$/);
      if (singleFormula && trimmed.match(/\$\$/g)?.length === 2) {
        return renderTexToHtml(escapeHtml(singleFormula[1]), false);
      }
      return highlightInlineTokens(escapeHtml(content));
    }
    return formatRichText(content);
  }, [content, mode]);

  if (!html) return null;

  if (mode === 'formula') {
    return (
      <div
        className={cn('learn-formula-rich', className)}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  if (mode === 'inline') {
    return (
      <span
        className={cn('learn-inline-rich', className)}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <div
      className={cn(className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});
