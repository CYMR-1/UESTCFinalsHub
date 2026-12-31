import { memo, useMemo } from 'react';
import { escapeHtml, formatRichText, highlightInlineTokens } from '@/lib/math';
import { cn } from '@/lib/cn';

interface RichTextProps {
  /** 原始文本（支持段落、项目符号、带圈数字、加粗、行内代码与 $$ KaTeX 公式） */
  content: string;
  /** inline 模式用于摘要/标题/表格单元格；block 模式用于精讲正文与例题 */
  mode?: 'block' | 'inline';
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
    return mode === 'inline'
      ? highlightInlineTokens(escapeHtml(content))
      : formatRichText(content);
  }, [content, mode]);

  if (!html) return null;

  if (mode === 'inline') {
    return (
      <span
        className={className}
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
