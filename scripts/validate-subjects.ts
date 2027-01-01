import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import { subjectMetaSchema, validateSubjectBundle } from '../src/schemas/subject';
import { SUBJECT_REGISTRY, getSubjectMeta } from '../src/subjects/registry';
import {
  isHexVariantAnnotation,
  type SubjectContentBundle,
  type SubjectMeta,
} from '../src/types/subject';
import {
  DATA_SECURITY_META,
  MODULES as DATA_SECURITY_MODULES,
  dataSecurityBundle,
} from '../src/subjects/data-security';
import {
  NETSEC_ATTACK_META,
  netsecAttackBundle,
} from '../src/subjects/netsec-attack';
import {
  NETWORK_PROGRAMMING_META,
  networkProgrammingBundle,
} from '../src/subjects/network-programming';
import {
  COMBINATORICS_META,
  combinatoricsBundle,
} from '../src/subjects/combinatorics';
import {
  XI_THOUGHT_META,
  xiThoughtBundle,
} from '../src/subjects/xi-thought';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const TOKENS_PATH = path.join(ROOT_DIR, 'src', 'styles', 'tokens.css');

/** 全部已上线活跃课程校验目标清单 */
interface ActiveSubjectValidationTarget {
  id: string;
  meta: SubjectMeta;
  bundle: SubjectContentBundle;
}

const ACTIVE_SUBJECT_TARGETS: readonly ActiveSubjectValidationTarget[] = [
  {
    id: 'data-security',
    meta: DATA_SECURITY_META,
    bundle: dataSecurityBundle,
  },
  {
    id: 'netsec-attack',
    meta: NETSEC_ATTACK_META,
    bundle: netsecAttackBundle,
  },
  {
    id: 'network-programming',
    meta: NETWORK_PROGRAMMING_META,
    bundle: networkProgrammingBundle,
  },
  {
    id: 'combinatorics',
    meta: COMBINATORICS_META,
    bundle: combinatoricsBundle,
  },
  {
    id: 'xi-thought',
    meta: XI_THOUGHT_META,
    bundle: xiThoughtBundle,
  },
];

/** data-security 历史基线最小条目数量（防回归门禁，允许后续扩充补齐） */
const DATA_SECURITY_EXPECTED_COUNTS = {
  modules: 6,
  chapterRoadmap: 6,
  knowledgePoints: 48,
  detailedLectures: 48,
  questions: 80,
  flashcards: 20,
  lectureTables: 23,
  hexAnnotations: 7,
  flowDiagrams: 20,
  kpDiagrams: 23,
  svgNodeDetails: 10,
} as const;

/**
 * 读取 src/styles/tokens.css 中定义的所有 --svg-* 变量集合
 */
function readDefinedSvgTokens(): Set<string> {
  const css = fs.readFileSync(TOKENS_PATH, 'utf8');
  const set = new Set<string>();
  for (const m of css.matchAll(/(--svg-[a-z0-9-]+)\s*:/gi)) {
    set.add(m[1]);
  }
  return set;
}

const HEX_COLOR_PATTERN =
  /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b/g;
const FN_COLOR_PATTERN = /\b(?:rgba?|hsla?)\s*\(/gi;
const SVG_PREAMBLE_PATTERN = /<\?xml\b|<!DOCTYPE\b/gi;
const SVG_G_TRANSLATE_PATTERN = /<g\b[^>]*\btransform\s*=\s*["'][^"']*translate/gi;

/**
 * 递归收集目录下符合条件的文件路径（按路径字典序排列，确保报告输出稳定）
 */
function collectFilesRecursively(
  dirPath: string,
  predicate: (fileName: string) => boolean,
): string[] {
  if (!fs.existsSync(dirPath)) return [];
  const results: string[] = [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursively(fullPath, predicate));
    } else if (entry.isFile() && predicate(entry.name)) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

/**
 * 断言数量匹配，不匹配则追加错误消息
 */
function checkCount(
  errors: string[],
  label: string,
  actual: number,
  expected: number,
): void {
  if (actual !== expected) {
    errors.push(`[count] ${label} 实际=${actual}，期望=${expected}`);
  }
}

/**
 * 断言数量不低于历史基线最小值（允许扩充，防止回归缺失）
 */
function checkMinCount(
  errors: string[],
  label: string,
  actual: number,
  minExpected: number,
): void {
  if (actual < minExpected) {
    errors.push(
      `[count-min] ${label} 实际=${actual}，低于基线最小值=${minExpected}`,
    );
  }
}

/**
 * 校验 SVG 文本零硬编码颜色与语义 Token 合法性
 */
function validateSvgColors(
  errors: string[],
  definedTokens: Set<string>,
  scopePrefix: string,
  diagrams: Record<string, { svg: string }>,
): { svgCount: number; tokenRefCount: number } {
  let svgCount = 0;
  let tokenRefCount = 0;
  const hexPattern =
    /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b/g;
  const fnColorPattern = /\b(?:rgba?|hsla?)\s*\(/gi;
  const varRefPattern = /var\((--svg-[a-z0-9-]+)\)/gi;

  for (const [kpId, item] of Object.entries(diagrams)) {
    svgCount += 1;
    const hexMatches = item.svg.match(hexPattern);
    if (hexMatches) {
      errors.push(
        `[svg-hex] ${scopePrefix}.${kpId} 检测到残留硬编码颜色 (${hexMatches.length} 处): ${[...new Set(hexMatches)].join(', ')}`,
      );
    }
    const fnMatches = item.svg.match(fnColorPattern);
    if (fnMatches) {
      errors.push(
        `[svg-color-fn] ${scopePrefix}.${kpId} 检测到残留函数色值 (${fnMatches.length} 处): ${[...new Set(fnMatches)].join(', ')}`,
      );
    }
    for (const m of item.svg.matchAll(varRefPattern)) {
      tokenRefCount += 1;
      if (!definedTokens.has(m[1])) {
        errors.push(
          `[svg-token] ${scopePrefix}.${kpId} 引用了未定义的变量: ${m[1]}`,
        );
      }
    }
  }
  return { svgCount, tokenRefCount };
}

/** 合法的非数学下划线标识符白名单（SQL 列名/表名、文件名、NTFS 属性及 C/POSIX/Socket 标识符） */
const NON_MATH_UNDERSCORE_WHITELIST = new Set([
  // 数据安全：SQL / 文件名 / NTFS 属性与时间戳
  'course_summary',
  'course_id',
  'course_name',
  'student_id',
  'student_count',
  'avg_score',
  'register_date',
  'dept_id',
  'dept_name',
  'total_score',
  'order_amount',
  'DSC_3101',
  'DSC_3101.jpg',
  'DSC_3101.JPG',
  'FILE_NAME',
  'STANDARD_INFORMATION',
  'INDEX_ROOT',
  'INDEX_ALLOCATION',
  'LOGGED_UTILITY_STREAM',
  'SECURITY_DESCRIPTOR',
  'ATTRIBUTE_LIST',
  'OBJECT_ID',
  'VOLUME_NAME',
  'EA_INFORMATION',
  'REPARSE_POINT',
  'FN_Mtime',
  'FN_Etime',
  'FN_Atime',
  'FN_Ctime',
  'SI_Mtime',
  'SI_Etime',
  'SI_Atime',
  'SI_Ctime',
  // 网络编程：合法 C / POSIX / Socket API 常量、结构体成员与函数名
  'AF_INET',
  'AF_UNIX',
  'FD_ADD',
  'FD_CHECK',
  'FD_CLR',
  'FD_DEL',
  'FD_INIT',
  'FD_ISSET',
  'FD_SET',
  'FD_SETSIZE',
  'FD_ZERO',
  'INADDR_ANY',
  'INADDR_NONE',
  'MSG_WAITALL',
  'O_RDWR',
  'PF_INET',
  'PTHREAD_CREATE_DETACHED',
  'SHUT_RD',
  'SHUT_RDWR',
  'SHUT_WR',
  'SOCK_DGRAM',
  'SOCK_STREAM',
  'SOL_SOCKET',
  'SO_KEEPALIVE',
  'SO_RCVTIMEO',
  'SO_REUSEADDR',
  'SO_SNDTIMEO',
  'TIME_WAIT',
  'buf_len',
  'data_len',
  'dest_addr',
  'epoll_create1',
  'epoll_ctl',
  'epoll_wait',
  'fd_set',
  'h_addr',
  'h_addr_list',
  'h_length',
  'in_addr',
  'inet_addr',
  'input_queue_size',
  'my_addr',
  'p_proto',
  'pid_t',
  'pthread_attr_init',
  'pthread_attr_setdetachstate',
  'pthread_create',
  'pthread_exit',
  'pthread_join',
  'pthread_mutex_init',
  'pthread_mutex_lock',
  'pthread_mutex_unlock',
  'remaddr_len',
  's_addr',
  's_port',
  'sa_data',
  'sa_family',
  'sa_len',
  'server_addr',
  'sin_addr',
  'sin_family',
  'sin_len',
  'sin_port',
  'sin_zero',
  'sockaddr_in',
  'sockaddr_len',
  'st_bytecount',
  'st_concount',
  'st_contotal',
  'st_mutex',
  'u_int16_t',
  'uh_dport',
  'uh_sport',
  'uh_sum',
  'uh_ulen',
  'va_end',
  'va_list',
  'va_start',
]);

/** 判断标识符是否属于白名单内的合法 SQL/NTFS/C/POSIX/文件名 */
function isWhitelistedIdentifier(raw: string): boolean {
  const cleaned = raw.replace(/^\$/, '');
  if (NON_MATH_UNDERSCORE_WHITELIST.has(cleaned)) return true;
  if (/^FN_[CMEA](?:\/[CMEA])+$/i.test(cleaned)) return true;
  if (/^SI_[CMEA](?:\/[CMEA])+$/i.test(cleaned)) return true;
  return false;
}

/** 匹配完整裸露下划线标识符（含 FN_C/M/E/A、(Aw)_i）或指数记法（含 2^(-值)、e^ε） */
const BARE_SUB_SUP_PATTERN =
  /(?:[A-Za-z0-9\u0370-\u03FF$]+(?:_[A-Za-z0-9]+)+(?:\/[A-Za-z0-9]+)*|\)\s*_[A-Za-z0-9]+|[A-Za-z0-9\u0370-\u03FF)]+\^(?:\([^)]+\)|[A-Za-z0-9\u0370-\u03FF+\-−]+))/g;

/** 典型未包裹 $$ 的公式表达式模式 */
const BARE_EXPR_PATTERN =
  /(?:Pr\[[^\]]*\]|Lap\([^)]*\)|TVD\s*=\s*\d|b\s*=\s*Δf\s*\/\s*ε|e\^ε)/g;

/** 明显的代码语法/语句关键字特征（仅用于行内反引号片段过滤） */
const INLINE_CODE_SYNTAX_HINT =
  /(?:->|::|==|!=|<=|>=|&&|\|\||;|\/\/|\/\*|\+=|-=|#include\b|#define\b|\b(?:SELECT|INSERT|UPDATE|DELETE|FROM|WHERE|CREATE|DROP|GRANT|UNION|struct|unsigned|const|def|import|curl|nmap|sqlmap|gcc|sudo|tcpdump)\s|--[a-z0-9][a-z0-9_-]*)/i;

/** 明显的带扩展名文件名或路径特征（仅用于行内反引号片段过滤） */
const INLINE_CODE_FILE_OR_PATH =
  /(?:[A-Za-z0-9_.-]+\.(?:csv|txt|c|cc|cpp|h|hpp|py|js|ts|sql|sh|php|jsp|asp|aspx|html|htm|xml|json|yaml|yml|ini|conf|cfg|log|jpg|jpeg|png|gif|exe|dll|so|elf|bin|sys|dat|doc|docx|pdf|ppt|pptx|zip|tar|gz|pcap|cap)\b|\/[A-Za-z0-9._-]+\/[A-Za-z0-9._/-]*)/i;

/** 判断单个下划线标识符是否为明显的代码变量/常量/函数调用 */
function isObviousCodeIdentifier(token: string): boolean {
  if (token.includes('^')) return false;
  // 含函数调用括号或结构成员访问
  if (/^[A-Za-z_][A-Za-z0-9_]*\([^)]*\)$/.test(token)) return true;
  // 全大写宏/协议常量（至少包含一段长度 >= 2 的片段，避免误放行 A_B）
  if (
    /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+$/.test(token) &&
    token.split('_').some((seg) => seg.length >= 2)
  ) {
    return true;
  }
  // 小写蛇形命名：首段 >= 2 个小写字母且次段 >= 2 个字母数字，或含 2 个及以上下划线
  if (/^[a-z_][a-z0-9_]*(?:_[a-z0-9]+)+$/.test(token)) {
    const parts = token.split('_').filter(Boolean);
    if (parts.length >= 3) return true;
    if (parts.length === 2 && /^[a-z]{2,}$/.test(parts[0]) && parts[1].length >= 2) {
      return true;
    }
  }
  return false;
}

/**
 * 仅剥离行内反引号代码段中明显的代码标识符与代码片段，
 * 若片段含裸露数学记法（如 `S_c`、`e^ε`、`2^10`、`Pr[...]`）则原样保留供门禁拦截。
 */
function stripObviousInlineCodeIdentifiers(text: string): string {
  return text.replace(/`([^`\n]+)`/g, (full, inner: string) => {
    const trimmed = inner.trim();
    if (!trimmed) return full;
    // 若包含典型公式表达式，绝不放行
    if (new RegExp(BARE_EXPR_PATTERN.source).test(trimmed)) return full;
    // 明显的多词代码语句/命令行/选项或带扩展名文件名
    if (
      INLINE_CODE_SYNTAX_HINT.test(trimmed) ||
      INLINE_CODE_FILE_OR_PATH.test(trimmed)
    ) {
      return ' ';
    }
    // 函数调用形式如 `recv_from(fd, buf)`
    if (/^[A-Za-z_][A-Za-z0-9_]*\([^)]*\)$/.test(trimmed)) {
      return ' ';
    }
    // 结构体/对象成员访问如 `iph.ip_ttl`、`sock.sin_port`
    if (/^[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)+$/.test(trimmed)) {
      return ' ';
    }
    // 逐词剔除明显代码变量/常量标识符，保留任何疑似数学上下标/指数
    const cleaned = trimmed.replace(
      /[A-Za-z_][A-Za-z0-9_]*(?:\([^)]*\))?(?!\^)/g,
      (tok) => (isObviousCodeIdentifier(tok) ? ' ' : tok),
    );
    return `\`${cleaned}\``;
  });
}

/**
 * 扫描并校验全部文本字段中的 $$...$$（KaTeX 严格解析）与裸露数学上下标/指数
 */
function validateTextMath(
  errors: string[],
  scope: string,
  value: unknown,
  stats: { katexBlocks: number; bareMathHits: number },
): void {
  if (typeof value === 'string') {
    // 0. 优先剥离三反引号多行围栏代码块（代码内 $$、下划线与指数均不按公式解析）
    const outsideFences = value.replace(/```[\s\S]*?```/g, ' ');

    // 1. 仅在围栏代码块外严格解析每一处 $$...$$ LaTeX 公式
    for (const m of outsideFences.matchAll(/\$\$([\s\S]+?)\$\$/g)) {
      const tex = m[1].trim();
      stats.katexBlocks += 1;
      if (!tex) {
        errors.push(`[katex] ${scope} 存在空的 $$...$$ 公式块`);
        continue;
      }
      try {
        katex.renderToString(tex, { throwOnError: true, strict: 'ignore' });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        errors.push(`[katex] ${scope} 解析失败: $$${tex}$$ -> ${msg}`);
      }
    }

    // 2. 剥离已渲染的 $$...$$，再过滤行内反引号中明显的代码标识符；正文叙述保持 100% 严格
    const outsideMath = outsideFences.replace(/\$\$([\s\S]+?)\$\$/g, ' ');
    const scanText = stripObviousInlineCodeIdentifiers(outsideMath);
    for (const m of scanText.matchAll(BARE_SUB_SUP_PATTERN)) {
      const tok = m[0];
      if (isWhitelistedIdentifier(tok)) continue;
      stats.bareMathHits += 1;
      errors.push(`[bare-math] ${scope} 检测到裸露上下标/指数: "${tok}"`);
    }

    // 3. 额外检查未包裹 $$ 的典型公式关键词（e^ε、Lap(、Pr[、TVD =、b = Δf）
    for (const m of scanText.matchAll(BARE_EXPR_PATTERN)) {
      stats.bareMathHits += 1;
      errors.push(`[bare-math] ${scope} 检测到未用 $$ 包裹的数学公式: "${m[0]}"`);
    }
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((it, idx) =>
      validateTextMath(errors, `${scope}[${idx}]`, it, stats),
    );
    return;
  }

  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (k === 'svg') continue;
      validateTextMath(errors, `${scope}.${k}`, v, stats);
    }
  }
}

/**
 * 扫描全部 SVG 的 <text>/<tspan> 文本，拦截任何残留裸露数学上下标/指数
 */
function validateSvgTextMath(
  errors: string[],
  scopePrefix: string,
  diagrams: Record<string, { svg: string }>,
): { checkedNodes: number; bareSvgHits: number } {
  let checkedNodes = 0;
  let bareSvgHits = 0;

  for (const [kpId, item] of Object.entries(diagrams)) {
    for (const tm of item.svg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/gi)) {
      checkedNodes += 1;
      // 保留完整文本节点语义，剔除已转换的 <tspan> 标签后检查是否仍有原始 `_` 或 `^`
      const plain = tm[1].replace(/<[^>]+>/g, '');
      for (const m of plain.matchAll(BARE_SUB_SUP_PATTERN)) {
        const tok = m[0];
        if (isWhitelistedIdentifier(tok)) continue;
        bareSvgHits += 1;
        errors.push(
          `[svg-math] ${scopePrefix}.${kpId} <text> 残留裸露数学记法: "${tok}"`,
        );
      }
      if (/e\^ε/.test(plain)) {
        bareSvgHits += 1;
        errors.push(`[svg-math] ${scopePrefix}.${kpId} <text> 残留裸露指数: "e^ε"`);
      }
    }
  }
  return { checkedNodes, bareSvgHits };
}

/** 单门课程校验摘要 */
interface SubjectReportSummary {
  modules: number;
  knowledgePoints: number;
  detailedLectures: number;
  lectureTables: number;
  hexAnnotations: number;
  questions: number;
  flashcards: number;
  flowDiagrams: number;
  kpDiagrams: number;
  totalSvgs: number;
  svgNodeDetails: number;
  svgTokenRefs: number;
  katexBlocks: number;
  svgTextNodesChecked: number;
  residualHexColors: number;
  residualBareMath: number;
}

/**
 * 执行单门活跃课程的全量内容、SVG 与公式门禁校验
 */
function validateActiveSubject(
  errors: string[],
  definedTokens: Set<string>,
  target: ActiveSubjectValidationTarget,
): SubjectReportSummary {
  const { id, meta, bundle } = target;
  const beforeErrorCount = errors.length;

  // 1. Zod Schema 与基础外键完整性校验
  const baseResult = validateSubjectBundle(bundle);
  if (!baseResult.valid) {
    for (const err of baseResult.errors) {
      errors.push(`[${id}] ${err}`);
    }
  }

  // 2. 元信息与 registry.ts 一致性校验，以及 stats 与实际内容包条目数对齐校验
  const registryMeta = getSubjectMeta(id);
  if (!registryMeta) {
    errors.push(`[meta] src/subjects/registry.ts 中未找到 ${id} 元信息`);
  } else if (JSON.stringify(meta) !== JSON.stringify(registryMeta)) {
    errors.push(`[meta] ${id} 的导出元信息与 src/subjects/registry.ts 定义不一致`);
  }

  checkCount(errors, `${id}.stats.modules`, bundle.modules.length, meta.stats.modules);
  checkCount(
    errors,
    `${id}.stats.knowledgePoints`,
    bundle.knowledgePoints.length,
    meta.stats.knowledgePoints,
  );
  checkCount(
    errors,
    `${id}.stats.questions`,
    bundle.questions.length,
    meta.stats.questions,
  );
  checkCount(
    errors,
    `${id}.stats.flashcards`,
    bundle.flashcards.length,
    meta.stats.flashcards,
  );

  // 3. 知识点 100% 精讲覆盖与 svgNodeDetails 图示归属校验
  for (const kp of bundle.knowledgePoints) {
    if (!(kp.id in bundle.detailedLectures)) {
      errors.push(`[fk] ${id} 知识点 ${kp.id} 缺少对应 detailedLectures 条目`);
    }
  }
  for (const key of Object.keys(bundle.svgNodeDetails)) {
    const inFlow = key in bundle.flowDiagrams;
    const inDiag = key in bundle.kpDiagrams;
    if (!inFlow && !inDiag) {
      errors.push(
        `[fk] ${id}.svgNodeDetails.${key} 未关联任何 flowDiagrams 或 kpDiagrams`,
      );
    }
  }

  // 4. SVG 零残留色值与语义 Token 合法性扫描
  const flowScan = validateSvgColors(
    errors,
    definedTokens,
    `${id}.flowDiagrams`,
    bundle.flowDiagrams,
  );
  const diagScan = validateSvgColors(
    errors,
    definedTokens,
    `${id}.kpDiagrams`,
    bundle.kpDiagrams,
  );
  const totalSvgs = flowScan.svgCount + diagScan.svgCount;
  const totalTokenRefs = flowScan.tokenRefCount + diagScan.tokenRefCount;

  // 5. 双轨源文件全量正则兜底扫描（diagrams*.ts 与 diagrams/**/*.svg）
  const subjectDir = path.join(ROOT_DIR, 'src', 'subjects', id);
  const toRelPath = (absPath: string) =>
    path.relative(path.join(ROOT_DIR, 'src', 'subjects'), absPath).replace(/\\/g, '/');

  // 轨道 A：递归扫描全部 diagrams*.ts 文件（覆盖主文件与拆分文件），拦截硬编码色值
  const diagramTsFiles = collectFilesRecursively(subjectDir, (name) =>
    /^diagrams.*\.ts$/.test(name),
  );
  for (const filePath of diagramTsFiles) {
    const rawSource = fs.readFileSync(filePath, 'utf8');
    const relPath = toRelPath(filePath);
    const rawHexMatches = rawSource.match(HEX_COLOR_PATTERN);
    if (rawHexMatches) {
      errors.push(
        `[file-hex] ${relPath} 源文件检测到残留硬编码 hex (${rawHexMatches.length} 处): ${[...new Set(rawHexMatches)].join(', ')}`,
      );
    }
    const rawFnMatches = rawSource.match(FN_COLOR_PATTERN);
    if (rawFnMatches) {
      errors.push(
        `[file-color-fn] ${relPath} 源文件检测到残留函数色值 (${rawFnMatches.length} 处): ${[...new Set(rawFnMatches)].join(', ')}`,
      );
    }
  }

  // 轨道 B：若存在 diagrams/ 子目录，递归扫描全部 *.svg 文件（零硬编码色值、无前导声明、禁 <g> translate）
  const diagramsAssetDir = path.join(subjectDir, 'diagrams');
  const svgAssetFiles = collectFilesRecursively(diagramsAssetDir, (name) =>
    /\.svg$/i.test(name),
  );
  for (const filePath of svgAssetFiles) {
    const rawSvg = fs.readFileSync(filePath, 'utf8');
    const relPath = toRelPath(filePath);
    const hexMatches = rawSvg.match(HEX_COLOR_PATTERN);
    if (hexMatches) {
      errors.push(
        `[svg-file-hex] ${relPath} 检测到残留硬编码 hex (${hexMatches.length} 处): ${[...new Set(hexMatches)].join(', ')}`,
      );
    }
    const fnMatches = rawSvg.match(FN_COLOR_PATTERN);
    if (fnMatches) {
      errors.push(
        `[svg-file-color-fn] ${relPath} 检测到残留函数色值 (${fnMatches.length} 处): ${[...new Set(fnMatches)].join(', ')}`,
      );
    }
    const preambleMatches = rawSvg.match(SVG_PREAMBLE_PATTERN);
    if (preambleMatches) {
      errors.push(
        `[svg-file-preamble] ${relPath} 禁止包含 XML/DOCTYPE 前导声明: ${[...new Set(preambleMatches)].join(', ')}`,
      );
    }
    const gTranslateMatches = rawSvg.match(SVG_G_TRANSLATE_PATTERN);
    if (gTranslateMatches) {
      errors.push(
        `[svg-file-g-translate] ${relPath} 检测到 <g transform="...translate..."> (${gTranslateMatches.length} 处)，请改用绝对坐标`,
      );
    }
  }

  // 6. KaTeX 公式严格解析与裸露 ASCII 数学记法零残留门禁（含 SVG <text>/<tspan>）
  const mathStats = { katexBlocks: 0, bareMathHits: 0 };
  validateTextMath(errors, `${id}.modules`, bundle.modules, mathStats);
  validateTextMath(
    errors,
    `${id}.chapterRoadmap`,
    bundle.chapterRoadmap,
    mathStats,
  );
  validateTextMath(
    errors,
    `${id}.knowledgePoints`,
    bundle.knowledgePoints,
    mathStats,
  );
  validateTextMath(
    errors,
    `${id}.detailedLectures`,
    bundle.detailedLectures,
    mathStats,
  );
  validateTextMath(
    errors,
    `${id}.lectureTables`,
    bundle.lectureTables,
    mathStats,
  );
  validateTextMath(
    errors,
    `${id}.hexAnnotations`,
    bundle.hexAnnotations,
    mathStats,
  );
  validateTextMath(errors, `${id}.flowDiagrams`, bundle.flowDiagrams, mathStats);
  validateTextMath(errors, `${id}.kpDiagrams`, bundle.kpDiagrams, mathStats);
  validateTextMath(
    errors,
    `${id}.svgNodeDetails`,
    bundle.svgNodeDetails,
    mathStats,
  );
  validateTextMath(errors, `${id}.questions`, bundle.questions, mathStats);
  validateTextMath(errors, `${id}.flashcards`, bundle.flashcards, mathStats);

  const flowMath = validateSvgTextMath(
    errors,
    `${id}.flowDiagrams`,
    bundle.flowDiagrams,
  );
  const diagMath = validateSvgTextMath(
    errors,
    `${id}.kpDiagrams`,
    bundle.kpDiagrams,
  );
  const totalBareMath =
    mathStats.bareMathHits + flowMath.bareSvgHits + diagMath.bareSvgHits;
  const residualHexColors = errors
    .slice(beforeErrorCount)
    .filter(
      (e) =>
        e.startsWith('[svg-hex]') ||
        e.startsWith('[file-hex]') ||
        e.startsWith('[svg-file-hex]'),
    ).length;

  return {
    modules: bundle.modules.length,
    knowledgePoints: bundle.knowledgePoints.length,
    detailedLectures: Object.keys(bundle.detailedLectures).length,
    lectureTables: Object.keys(bundle.lectureTables).length,
    hexAnnotations: Object.keys(bundle.hexAnnotations).length,
    questions: bundle.questions.length,
    flashcards: bundle.flashcards.length,
    flowDiagrams: flowScan.svgCount,
    kpDiagrams: diagScan.svgCount,
    totalSvgs,
    svgNodeDetails: Object.keys(bundle.svgNodeDetails).length,
    svgTokenRefs: totalTokenRefs,
    katexBlocks: mathStats.katexBlocks,
    svgTextNodesChecked: flowMath.checkedNodes + diagMath.checkedNodes,
    residualHexColors,
    residualBareMath: totalBareMath,
  };
}

/**
 * 保留 data-security 历史基线最小数量回归门禁（含 kp18c/kp18d WinHex 变体与模块 roadmap 一致性）
 */
function validateDataSecurityRegression(errors: string[]): void {
  checkMinCount(
    errors,
    'data-security.modules',
    dataSecurityBundle.modules.length,
    DATA_SECURITY_EXPECTED_COUNTS.modules,
  );
  checkMinCount(
    errors,
    'data-security.chapterRoadmap',
    Object.keys(dataSecurityBundle.chapterRoadmap).length,
    DATA_SECURITY_EXPECTED_COUNTS.chapterRoadmap,
  );
  checkMinCount(
    errors,
    'data-security.knowledgePoints',
    dataSecurityBundle.knowledgePoints.length,
    DATA_SECURITY_EXPECTED_COUNTS.knowledgePoints,
  );
  checkMinCount(
    errors,
    'data-security.detailedLectures',
    Object.keys(dataSecurityBundle.detailedLectures).length,
    DATA_SECURITY_EXPECTED_COUNTS.detailedLectures,
  );
  checkMinCount(
    errors,
    'data-security.questions',
    dataSecurityBundle.questions.length,
    DATA_SECURITY_EXPECTED_COUNTS.questions,
  );
  checkMinCount(
    errors,
    'data-security.flashcards',
    dataSecurityBundle.flashcards.length,
    DATA_SECURITY_EXPECTED_COUNTS.flashcards,
  );
  checkMinCount(
    errors,
    'data-security.lectureTables',
    Object.keys(dataSecurityBundle.lectureTables).length,
    DATA_SECURITY_EXPECTED_COUNTS.lectureTables,
  );
  checkMinCount(
    errors,
    'data-security.hexAnnotations',
    Object.keys(dataSecurityBundle.hexAnnotations).length,
    DATA_SECURITY_EXPECTED_COUNTS.hexAnnotations,
  );
  checkMinCount(
    errors,
    'data-security.flowDiagrams',
    Object.keys(dataSecurityBundle.flowDiagrams).length,
    DATA_SECURITY_EXPECTED_COUNTS.flowDiagrams,
  );
  checkMinCount(
    errors,
    'data-security.kpDiagrams',
    Object.keys(dataSecurityBundle.kpDiagrams).length,
    DATA_SECURITY_EXPECTED_COUNTS.kpDiagrams,
  );
  checkMinCount(
    errors,
    'data-security.svgNodeDetails',
    Object.keys(dataSecurityBundle.svgNodeDetails).length,
    DATA_SECURITY_EXPECTED_COUNTS.svgNodeDetails,
  );

  for (const mod of DATA_SECURITY_MODULES) {
    if (!mod.roadmap || mod.roadmap !== dataSecurityBundle.chapterRoadmap[mod.id]) {
      errors.push(
        `[roadmap] data-security 模块 ${mod.id} 的 roadmap 字段与 chapterRoadmap 不一致`,
      );
    }
  }

  const kp18c = dataSecurityBundle.hexAnnotations.kp18c;
  if (!kp18c || !isHexVariantAnnotation(kp18c)) {
    errors.push('[hex] data-security.kp18c 必须是多变体结构');
  } else {
    for (const v of ['resident', 'nonresident']) {
      if (!(v in kp18c.variants)) {
        errors.push(`[hex] data-security.kp18c 缺少变体: ${v}`);
      }
    }
  }

  const kp18d = dataSecurityBundle.hexAnnotations.kp18d;
  if (!kp18d || !isHexVariantAnnotation(kp18d)) {
    errors.push('[hex] data-security.kp18d 必须是多变体结构');
  } else {
    for (const v of ['attr90', 'attrA0', 'attrB0Res', 'attrB0NonRes']) {
      if (!(v in kp18d.variants)) {
        errors.push(`[hex] data-security.kp18d 缺少变体: ${v}`);
      }
    }
  }
}

function main(): void {
  const errors: string[] = [];

  // 1. 全站 SUBJECT_REGISTRY 元信息 Schema 与 ID 唯一性校验
  const registryIds = new Set<string>();
  const activeRegistryIds: string[] = [];
  for (const [idx, item] of SUBJECT_REGISTRY.entries()) {
    const metaParsed = subjectMetaSchema.safeParse(item);
    if (!metaParsed.success) {
      for (const issue of metaParsed.error.issues) {
        errors.push(
          `[registry] SUBJECT_REGISTRY[${idx}].${issue.path.join('.') || '<root>'}: ${issue.message}`,
        );
      }
    }
    if (registryIds.has(item.id)) {
      errors.push(`[registry] 重复的课程 ID: ${item.id}`);
    }
    registryIds.add(item.id);
    if (item.status === 'active') {
      activeRegistryIds.push(item.id);
    }
  }

  // 确认所有 active 课程均已纳入本校验脚本
  const targetIdSet = new Set(ACTIVE_SUBJECT_TARGETS.map((t) => t.id));
  for (const activeId of activeRegistryIds) {
    if (!targetIdSet.has(activeId)) {
      errors.push(
        `[registry] 已上线课程 ${activeId} 尚未接入 scripts/validate-subjects.ts 全量校验清单`,
      );
    }
  }

  // 2. 逐门执行活跃课程全量内容、SVG 与公式校验
  const definedTokens = readDefinedSvgTokens();
  const reports: Record<string, SubjectReportSummary> = {};
  for (const target of ACTIVE_SUBJECT_TARGETS) {
    reports[target.id] = validateActiveSubject(errors, definedTokens, target);
  }

  // 3. data-security 基线回归计数与 WinHex 变体专项校验
  validateDataSecurityRegression(errors);

  if (errors.length > 0) {
    console.error(`[verify:content] 校验失败，共 ${errors.length} 项错误：`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `[verify:content] 全站 ${SUBJECT_REGISTRY.length} 门注册课程（${ACTIVE_SUBJECT_TARGETS.length} 门活跃内容包）校验全部通过：`,
  );
  console.log(
    JSON.stringify(
      {
        registrySubjects: SUBJECT_REGISTRY.length,
        activeSubjects: ACTIVE_SUBJECT_TARGETS.length,
        subjects: reports,
      },
      null,
      2,
    ),
  );
}

main();
