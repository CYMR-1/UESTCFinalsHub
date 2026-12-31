import type { HTMLAttributes } from 'react';
import type { KnowledgeLevel } from '@/types/subject';
import { cn } from '@/lib/cn';

/** 徽章语义色调 */
export type BadgeTone =
  | 'neutral'
  | 'subject'
  | 'accent'
  | 'ok'
  | 'warn'
  | 'amber'
  | 'violet';

/** 徽章尺寸 */
export type BadgeSize = 'sm' | 'md';

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral:
    'border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)]',
  subject:
    'border-transparent bg-[var(--subject-accent-soft)] text-[var(--subject-accent)]',
  accent:
    'border-transparent bg-[var(--accent-soft)] text-[var(--accent-primary)]',
  ok: 'border-transparent bg-[var(--status-ok-soft)] text-[var(--status-ok)]',
  warn: 'border-transparent bg-[var(--status-warn-soft)] text-[var(--status-warn)]',
  amber:
    'border-transparent bg-[var(--status-amber-soft)] text-[var(--status-amber)]',
  violet:
    'border-transparent bg-[var(--status-violet-soft)] text-[var(--status-violet)]',
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[11px] leading-4',
  md: 'px-2.5 py-1 text-xs leading-4',
};

/** 6 级认知考查要求的语义色调与说明映射 */
export interface KnowledgeLevelMeta {
  level: KnowledgeLevel;
  tone: BadgeTone;
  hint: string;
}

export const KNOWLEDGE_LEVEL_META: Record<KnowledgeLevel, KnowledgeLevelMeta> = {
  熟记: {
    level: '熟记',
    tone: 'neutral',
    hint: '概念定义、特征参数与基础条目记忆',
  },
  理解: {
    level: '理解',
    tone: 'accent',
    hint: '核心原理、流程机制与因果逻辑掌握',
  },
  应用: {
    level: '应用',
    tone: 'ok',
    hint: '结合工具、字段结构与工程场景落地',
  },
  计算: {
    level: '计算',
    tone: 'amber',
    hint: '公式推演、字节偏移与数值定量求解',
  },
  分析: {
    level: '分析',
    tone: 'violet',
    hint: '综合风险判断、结构还原与异常排查',
  },
  辨析: {
    level: '辨析',
    tone: 'warn',
    hint: '易混概念对比与典型陷阱甄别',
  },
};

/** 根据认知等级获取语义色调 */
export function getKnowledgeLevelTone(level: KnowledgeLevel): BadgeTone {
  return KNOWLEDGE_LEVEL_META[level].tone;
}

/** 根据认知等级获取完整元信息 */
export function getKnowledgeLevelMeta(level: KnowledgeLevel): KnowledgeLevelMeta {
  return KNOWLEDGE_LEVEL_META[level];
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** 语义色调 */
  tone?: BadgeTone;
  /** 尺寸规格 */
  size?: BadgeSize;
}

/** 语义状态徽章（禁止折行，适配亮暗双模式） */
export function Badge({
  className,
  tone = 'neutral',
  size = 'sm',
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-[var(--p-radius-sm)] border font-semibold',
        TONE_CLASSES[tone],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}

export interface KnowledgeLevelBadgeProps
  extends Omit<BadgeProps, 'tone' | 'children'> {
  /** 6 级认知考查标签 */
  level: KnowledgeLevel;
}

/** 知识点 6 级认知标签徽章 */
export function KnowledgeLevelBadge({
  level,
  title,
  ...props
}: KnowledgeLevelBadgeProps) {
  const meta = getKnowledgeLevelMeta(level);
  return (
    <Badge tone={meta.tone} title={title ?? meta.hint} {...props}>
      {level}
    </Badge>
  );
}
