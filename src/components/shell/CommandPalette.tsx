import { useCallback, useEffect, useMemo } from 'react';
import { Command } from 'cmdk';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Database,
  FlaskConical,
  House,
  Layers,
  Monitor,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import type { SubjectContentBundle } from '@/types/subject';
import type { SubjectLabDef } from '@/types/plugins';
import { SUBJECT_REGISTRY } from '@/subjects/registry';
import { useTheme } from '@/lib/theme';
import { DURATION_FAST, EASE_ENTER } from '@/lib/motion';
import { escapeHtml, highlightInlineTokens, renderTexToHtml } from '@/lib/math';
import { cn } from '@/lib/cn';
import { Badge, KnowledgeLevelBadge } from '@/components/ui';

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** 当前科目内容包（在首页时可为空） */
  bundle?: SubjectContentBundle | null;
  currentSubjectId?: string;
  /** 当前科目插件中的演练台定义 */
  labs?: SubjectLabDef[];
  onNavigateHome: () => void;
  onSelectSubject: (subjectId: string) => void;
  onSelectKp?: (kpId: string) => void;
  onSelectModule?: (moduleId: string) => void;
  onSelectLab?: (labId: string) => void;
  onOpenWrongQuestions?: () => void;
  onOpenBackup?: () => void;
}

/** 将单个纯公式或混排文本渲染为紧凑行内 HTML，避免命令项内出现居中大块公式框 */
function renderCompactRichHtml(raw: string): string {
  const trimmed = raw.trim();
  const singleMath = trimmed.match(/^\$\$([\s\S]+?)\$\$$/);
  if (singleMath && singleMath[1] && !singleMath[1].includes('$$')) {
    return renderTexToHtml(escapeHtml(singleMath[1]), false);
  }
  return highlightInlineTokens(escapeHtml(raw));
}

/** 从含 LaTeX 的文本中提取去除 $$、反斜杠与花括号后的纯文本检索别名 */
function extractSearchAliases(raw: string): string[] {
  if (!raw) return [];
  const aliases = new Set<string>();
  const plain = raw
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) => {
      const normalized = tex
        .replace(/\\(?:text|mathrm|operatorname|mathbf|mathit)\{([^{}]*)\}/g, '$1')
        .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
        .replace(/\\lambda/g, 'lambda λ')
        .replace(/\\varepsilon|\\epsilon/g, 'epsilon ε')
        .replace(/\\Delta/g, 'Delta Δ')
        .replace(/\\cdot/g, '·')
        .replace(/\\times/g, '×')
        .replace(/\\leq|\\le/g, '≤')
        .replace(/\\geq|\\ge/g, '≥')
        .replace(/\\sum/g, 'sum ∑')
        .replace(/\\prod/g, 'prod ∏')
        .replace(/\\in/g, '∈')
        .replace(/\\[a-zA-Z]+/g, ' ')
        .replace(/[{}]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (normalized) {
        aliases.add(normalized);
        // 拆分出不含空格的独立数学符号别名（如 S_c、w_m、lambda_max）
        const compactTex = tex
          .replace(/\\(?:text|mathrm|operatorname)\{([^{}]*)\}/g, '$1')
          .replace(/\\([a-zA-Z]+)/g, '$1')
          .replace(/[{}]/g, '')
          .replace(/\s+/g, ' ')
          .trim();
        if (compactTex) {
          aliases.add(compactTex);
          for (const token of compactTex.split(/[\s,;:()[\]=+*/·×≤≥-]+/)) {
            if (token.length >= 2) aliases.add(token);
          }
        }
      }
      return ` ${normalized} `;
    })
    .replace(/[`*]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (plain) aliases.add(plain);
  return Array.from(aliases);
}

const COMPACT_RICH_TEXT_CLASS =
  '[&_.math-inline]:mx-0.5 [&_.math-inline]:align-baseline [&_.math-inline]:text-inherit [&_.math-inline_.katex]:text-[0.92em] ' +
  '[&_.math-block]:m-0 [&_.math-block]:inline [&_.math-block]:border-0 [&_.math-block]:bg-transparent [&_.math-block]:p-0 [&_.math-block]:text-inherit ' +
  '[&_.lecture-code-pill]:px-1 [&_.lecture-code-pill]:py-0 [&_.lecture-code-pill]:text-[11px]';

/** 中文友好的命令匹配函数（大小写不敏感子串评分） */
function chineseCommandFilter(
  value: string,
  search: string,
  keywords?: string[],
): number {
  const q = search.trim().toLowerCase();
  if (!q) return 1;
  const normalizedValue = value.toLowerCase();
  if (normalizedValue === q) return 1;
  if (normalizedValue.includes(q)) return 0.92;

  if (keywords && keywords.length > 0) {
    for (let i = 0; i < keywords.length; i += 1) {
      const kw = keywords[i]?.toLowerCase() ?? '';
      if (!kw) continue;
      if (kw.startsWith(q)) return 0.88 - i * 0.02;
      if (kw.includes(q)) return 0.72 - Math.min(i, 6) * 0.03;
    }
  }

  return 0;
}

const ITEM_CLASS =
  'flex min-h-[42px] max-sm:min-h-[46px] cursor-pointer items-center gap-3 rounded-[var(--p-radius-md)] ' +
  'px-3 py-2 text-sm text-[var(--ink-primary)] outline-none ' +
  'data-[selected=true]:bg-[var(--subject-accent-soft)] data-[selected=true]:text-[var(--subject-accent)] ' +
  'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-45';

const GROUP_HEADING_CLASS =
  '[&_[cmdk-group-heading]]:mono [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-2 ' +
  '[&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase ' +
  '[&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--ink-muted)]';

/**
 * 全局命令面板（Cmd/Ctrl + K）
 * 基于 cmdk + Radix Dialog，支持中文检索科目、全部考点（标题/摘要/易错提示）、模块、演练台与快捷操作。
 */
export function CommandPalette({
  open,
  onOpenChange,
  bundle,
  currentSubjectId,
  labs = [],
  onNavigateHome,
  onSelectSubject,
  onSelectKp,
  onSelectModule,
  onSelectLab,
  onOpenWrongQuestions,
  onOpenBackup,
}: CommandPaletteProps) {
  const { setTheme } = useTheme();

  // 全局监听 Cmd/Ctrl + K
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const runAndClose = useCallback(
    (fn: () => void) => {
      onOpenChange(false);
      fn();
    },
    [onOpenChange],
  );

  const moduleMap = useMemo(() => {
    const map = new Map<string, string>();
    if (bundle) {
      for (const mod of bundle.modules) {
        map.set(mod.id, mod.short || mod.name);
      }
    }
    return map;
  }, [bundle]);

  // 预计算演练台与考点的 KaTeX 行内 HTML 和纯文本检索别名，避免打开时重复解析
  const labEntries = useMemo(
    () =>
      labs.map((lab) => ({
        lab,
        subtitleHtml: renderCompactRichHtml(lab.subtitle),
        keywords: [
          lab.title,
          lab.subtitle,
          lab.id,
          ...extractSearchAliases(lab.title),
          ...extractSearchAliases(lab.subtitle),
          ...(lab.kpIds ?? []),
        ],
      })),
    [labs],
  );

  const kpEntries = useMemo(
    () =>
      (bundle?.knowledgePoints ?? []).map((kp) => {
        const modShort = moduleMap.get(kp.module) ?? kp.module;
        return {
          kp,
          titleHtml: renderCompactRichHtml(kp.title),
          summaryHtml: renderCompactRichHtml(kp.summary),
          keywords: [
            kp.title,
            kp.id,
            kp.summary,
            kp.examTip,
            kp.level,
            modShort,
            ...extractSearchAliases(kp.title),
            ...extractSearchAliases(kp.summary),
            ...extractSearchAliases(kp.examTip),
            ...(kp.formula ? extractSearchAliases(kp.formula) : []),
          ],
        };
      }),
    [bundle, moduleMap],
  );

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open ? (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
                className="fixed inset-0 z-50 bg-[var(--backdrop-scrim)] backdrop-blur-[2px]"
              />
            </DialogPrimitive.Overlay>
            <div className="pointer-events-none fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh] sm:p-6 sm:pt-[12vh]">
              <DialogPrimitive.Content asChild forceMount>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: -6 }}
                  transition={{ duration: DURATION_FAST, ease: EASE_ENTER }}
                  className="pointer-events-auto flex max-h-[76vh] w-full max-w-2xl flex-col overflow-hidden rounded-[var(--p-radius-xl)] border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-[var(--shadow-lg)]"
                >
                  <DialogPrimitive.Title className="sr-only">
                    全局检索与快捷指令
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Description className="sr-only">
                    输入关键词搜索课程、考点标题、摘要、易错提示、演练台或快捷操作
                  </DialogPrimitive.Description>

                  <Command
                    label="全局检索命令面板"
                    filter={chineseCommandFilter}
                    className="flex min-h-0 flex-1 flex-col"
                  >
                    <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
                      <Search
                        className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                        aria-hidden="true"
                      />
                      <Command.Input
                        autoFocus
                        placeholder={
                          bundle
                            ? '搜索考点标题、摘要、易错提示、模块、演练台或指令…'
                            : '搜索课程名称、标签或快捷操作…'
                        }
                        className="w-full bg-transparent text-sm text-[var(--ink-primary)] outline-none placeholder:text-[var(--ink-muted)]"
                      />
                      <kbd className="mono hidden shrink-0 rounded-[var(--p-radius-sm)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--ink-muted)] sm:inline-block">
                        Esc
                      </kbd>
                    </div>

                    <Command.List className="min-h-0 flex-1 overflow-y-auto p-2">
                      <Command.Empty className="py-10 text-center text-sm text-[var(--ink-muted)]">
                        未找到匹配项，请尝试其他关键词或考点编号（如 kp18）。
                      </Command.Empty>

                      {/* 快捷操作 */}
                      <Command.Group heading="快捷操作" className={GROUP_HEADING_CLASS}>
                        <Command.Item
                          value="action-home"
                          keywords={['返回首页', '课程大厅', '门户', 'home']}
                          onSelect={() => runAndClose(onNavigateHome)}
                          className={ITEM_CLASS}
                        >
                          <House className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                          <span className="flex-1">返回课程大厅</span>
                          <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                        </Command.Item>

                        {onOpenWrongQuestions ? (
                          <Command.Item
                            value="action-wrong"
                            keywords={['错题本', '待攻克', '重练', 'wrong']}
                            onSelect={() => runAndClose(onOpenWrongQuestions)}
                            className={ITEM_CLASS}
                          >
                            <ClipboardCheck
                              className="h-4 w-4 shrink-0 text-[var(--status-warn)]"
                              aria-hidden="true"
                            />
                            <span className="flex-1">跳转当前科目错题本</span>
                            <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                          </Command.Item>
                        ) : null}

                        {onOpenBackup ? (
                          <Command.Item
                            value="action-backup"
                            keywords={['备份', '导出', '导入', '恢复', 'json', 'backup']}
                            onSelect={() => runAndClose(onOpenBackup)}
                            className={ITEM_CLASS}
                          >
                            <Database
                              className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                              aria-hidden="true"
                            />
                            <span className="flex-1">打开数据备份与恢复</span>
                          </Command.Item>
                        ) : null}

                        <Command.Item
                          value="action-theme-light"
                          keywords={['亮色主题', '浅色', '日间', 'light', '主题']}
                          onSelect={() => runAndClose(() => setTheme('light'))}
                          className={ITEM_CLASS}
                        >
                          <Sun className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                          <span className="flex-1">切换为亮色模式</span>
                        </Command.Item>

                        <Command.Item
                          value="action-theme-dark"
                          keywords={['暗色主题', '深色', '夜间', '护眼', 'dark', '主题']}
                          onSelect={() => runAndClose(() => setTheme('dark'))}
                          className={ITEM_CLASS}
                        >
                          <Moon className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                          <span className="flex-1">切换为暗色模式</span>
                        </Command.Item>

                        <Command.Item
                          value="action-theme-system"
                          keywords={['跟随系统', '自动主题', 'system', '主题']}
                          onSelect={() => runAndClose(() => setTheme('system'))}
                          className={ITEM_CLASS}
                        >
                          <Monitor className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                          <span className="flex-1">主题跟随系统设置</span>
                        </Command.Item>
                      </Command.Group>

                      {/* 所有科目 */}
                      <Command.Separator className="my-1.5 h-px bg-[var(--border-hairline)]" />
                      <Command.Group heading="课程列表" className={GROUP_HEADING_CLASS}>
                        {SUBJECT_REGISTRY.map((subject) => {
                          const isActive = subject.status === 'active';
                          const isCurrent = subject.id === currentSubjectId;
                          return (
                            <Command.Item
                              key={subject.id}
                              value={`subject-${subject.id}`}
                              keywords={[
                                subject.name,
                                subject.shortName,
                                subject.code,
                                subject.description,
                                ...(subject.tags ?? []),
                              ]}
                              disabled={!isActive}
                              onSelect={() =>
                                runAndClose(() => onSelectSubject(subject.id))
                              }
                              className={ITEM_CLASS}
                            >
                              <BookOpen
                                className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                                aria-hidden="true"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="truncate font-medium">
                                    {subject.name}
                                  </span>
                                  <span className="mono text-[11px] text-[var(--ink-muted)]">
                                    {subject.code}
                                  </span>
                                </div>
                              </div>
                              {isCurrent ? (
                                <Badge tone="subject" size="sm">
                                  当前
                                </Badge>
                              ) : isActive ? (
                                <Badge tone="ok" size="sm">
                                  进入
                                </Badge>
                              ) : (
                                <Badge tone="neutral" size="sm">
                                  筹备中
                                </Badge>
                              )}
                            </Command.Item>
                          );
                        })}
                      </Command.Group>

                      {/* 模块专题 */}
                      {bundle && bundle.modules.length > 0 && onSelectModule ? (
                        <>
                          <Command.Separator className="my-1.5 h-px bg-[var(--border-hairline)]" />
                          <Command.Group heading="模块专题" className={GROUP_HEADING_CLASS}>
                            {bundle.modules.map((mod) => (
                              <Command.Item
                                key={mod.id}
                                value={`mod-${mod.id}`}
                                keywords={[mod.name, mod.short, mod.chapter, mod.id]}
                                onSelect={() =>
                                  runAndClose(() => onSelectModule(mod.id))
                                }
                                className={ITEM_CLASS}
                              >
                                <Layers
                                  className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                                  aria-hidden="true"
                                />
                                <div className="min-w-0 flex-1 truncate">
                                  <span>{mod.name}</span>
                                </div>
                                <span className="mono shrink-0 text-[11px] text-[var(--ink-muted)]">
                                  {mod.chapter}
                                </span>
                              </Command.Item>
                            ))}
                          </Command.Group>
                        </>
                      ) : null}

                      {/* 计算演练台 */}
                      {labEntries.length > 0 && onSelectLab ? (
                        <>
                          <Command.Separator className="my-1.5 h-px bg-[var(--border-hairline)]" />
                          <Command.Group heading="计算演练台" className={GROUP_HEADING_CLASS}>
                            {labEntries.map(({ lab, subtitleHtml, keywords }) => (
                              <Command.Item
                                key={lab.id}
                                value={`lab-${lab.id}`}
                                keywords={keywords}
                                onSelect={() =>
                                  runAndClose(() => onSelectLab(lab.id))
                                }
                                className={ITEM_CLASS}
                              >
                                <FlaskConical
                                  className="h-4 w-4 shrink-0 text-[var(--status-amber)]"
                                  aria-hidden="true"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate font-medium">{lab.title}</p>
                                  <p
                                    className={cn(
                                      'truncate text-xs text-[var(--ink-muted)]',
                                      COMPACT_RICH_TEXT_CLASS,
                                    )}
                                    dangerouslySetInnerHTML={{
                                      __html: subtitleHtml,
                                    }}
                                  />
                                </div>
                              </Command.Item>
                            ))}
                          </Command.Group>
                        </>
                      ) : null}

                      {/* 当前科目全部考点 */}
                      {kpEntries.length > 0 && onSelectKp ? (
                        <>
                          <Command.Separator className="my-1.5 h-px bg-[var(--border-hairline)]" />
                          <Command.Group
                            heading={`全部考点（${kpEntries.length}）`}
                            className={cn(GROUP_HEADING_CLASS)}
                          >
                            {kpEntries.map(({ kp, titleHtml, summaryHtml, keywords }) => (
                              <Command.Item
                                key={kp.id}
                                value={`kp-${kp.id}`}
                                keywords={keywords}
                                onSelect={() => runAndClose(() => onSelectKp(kp.id))}
                                className={ITEM_CLASS}
                              >
                                <span className="mono w-12 shrink-0 text-[11px] font-semibold uppercase text-[var(--ink-muted)]">
                                  {kp.id}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={cn(
                                        'truncate font-medium',
                                        COMPACT_RICH_TEXT_CLASS,
                                      )}
                                      dangerouslySetInnerHTML={{
                                        __html: titleHtml,
                                      }}
                                    />
                                  </div>
                                  <p
                                    className={cn(
                                      'mt-0.5 truncate text-xs text-[var(--ink-muted)]',
                                      COMPACT_RICH_TEXT_CLASS,
                                    )}
                                    dangerouslySetInnerHTML={{
                                      __html: summaryHtml,
                                    }}
                                  />
                                </div>
                                <KnowledgeLevelBadge level={kp.level} size="sm" />
                              </Command.Item>
                            ))}
                          </Command.Group>
                        </>
                      ) : null}
                    </Command.List>

                    <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-4 py-2 text-[11px] text-[var(--ink-muted)]">
                      <div className="flex items-center gap-3">
                        <span>↑↓ 选择</span>
                        <span>↵ 跳转</span>
                        <span>Esc 关闭</span>
                      </div>
                      <span className="mono hidden sm:inline">⌘K / Ctrl+K</span>
                    </div>
                  </Command>
                </motion.div>
              </DialogPrimitive.Content>
            </div>
          </DialogPrimitive.Portal>
        ) : null}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
