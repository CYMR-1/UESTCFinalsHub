import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import { validateSubjectBundle } from '../src/schemas/subject';
import { getSubjectMeta } from '../src/subjects/registry';
import { isHexVariantAnnotation } from '../src/types/subject';
import {
  DATA_SECURITY_META,
  MODULES,
  dataSecurityBundle,
} from '../src/subjects/data-security';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const TOKENS_PATH = path.join(ROOT_DIR, 'src', 'styles', 'tokens.css');

/** data-security 期望的精确条目数量 */
const EXPECTED_COUNTS = {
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
 * 校验 SVG 文本零硬编码颜色与语义 Token 合法性
 */
function validateSvgColors(
  errors: string[],
  definedTokens: Set<string>,
  group: string,
  diagrams: Record<string, { svg: string }>,
): { svgCount: number; tokenRefCount: number } {
  let svgCount = 0;
  let tokenRefCount = 0;
  const hexPattern = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b/g;
  const fnColorPattern = /\b(?:rgba?|hsla?)\s*\(/gi;
  const varRefPattern = /var\((--svg-[a-z0-9-]+)\)/gi;

  for (const [kpId, item] of Object.entries(diagrams)) {
    svgCount += 1;
    const hexMatches = item.svg.match(hexPattern);
    if (hexMatches) {
      errors.push(
        `[svg-hex] ${group}.${kpId} 检测到残留硬编码颜色 (${hexMatches.length} 处): ${[...new Set(hexMatches)].join(', ')}`,
      );
    }
    const fnMatches = item.svg.match(fnColorPattern);
    if (fnMatches) {
      errors.push(
        `[svg-color-fn] ${group}.${kpId} 检测到残留函数色值 (${fnMatches.length} 处): ${[...new Set(fnMatches)].join(', ')}`,
      );
    }
    for (const m of item.svg.matchAll(varRefPattern)) {
      tokenRefCount += 1;
      if (!definedTokens.has(m[1])) {
        errors.push(`[svg-token] ${group}.${kpId} 引用了未定义的变量: ${m[1]}`);
      }
    }
  }
  return { svgCount, tokenRefCount };
}

/** 合法的非数学下划线标识符白名单（SQL 列名/表名、文件名、NTFS 属性与时间戳字段） */
const NON_MATH_UNDERSCORE_WHITELIST = new Set([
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
]);

/** 判断标识符是否属于白名单内的合法 SQL/NTFS/文件名 */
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
    // 1. 严格解析每一处 $$...$$ LaTeX 公式
    for (const m of value.matchAll(/\$\$([\s\S]+?)\$\$/g)) {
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

    // 2. 剥离已渲染的 $$...$$ 后检查是否残留裸露 ASCII 数学记法（含反引号包裹的数学符号）
    const outsideMath = value.replace(/\$\$([\s\S]+?)\$\$/g, ' ');
    for (const m of outsideMath.matchAll(BARE_SUB_SUP_PATTERN)) {
      const tok = m[0];
      if (isWhitelistedIdentifier(tok)) continue;
      stats.bareMathHits += 1;
      errors.push(`[bare-math] ${scope} 检测到裸露上下标/指数: "${tok}"`);
    }

    // 3. 额外检查未包裹 $$ 的典型公式关键词（e^ε、Lap(、Pr[、TVD =、b = Δf）
    const bareExprPattern =
      /(?:Pr\[[^\]]*\]|Lap\([^)]*\)|TVD\s*=\s*\d|b\s*=\s*Δf\s*\/\s*ε|e\^ε)/g;
    for (const m of outsideMath.matchAll(bareExprPattern)) {
      stats.bareMathHits += 1;
      errors.push(`[bare-math] ${scope} 检测到未用 $$ 包裹的数学公式: "${m[0]}"`);
    }
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((it, idx) => validateTextMath(errors, `${scope}[${idx}]`, it, stats));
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
 * 扫描全部 43 张 SVG 的 <text>/<tspan> 文本，拦截任何残留裸露数学上下标/指数
 */
function validateSvgTextMath(
  errors: string[],
  group: string,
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
        errors.push(`[svg-math] ${group}.${kpId} <text> 残留裸露数学记法: "${tok}"`);
      }
      if (/e\^ε/.test(plain)) {
        bareSvgHits += 1;
        errors.push(`[svg-math] ${group}.${kpId} <text> 残留裸露指数: "e^ε"`);
      }
    }
  }
  return { checkedNodes, bareSvgHits };
}

function main(): void {
  const errors: string[] = [];

  // 1. Zod Schema 与基础外键完整性校验
  const baseResult = validateSubjectBundle(dataSecurityBundle);
  if (!baseResult.valid) {
    errors.push(...baseResult.errors);
  }

  // 2. 元信息与 registry.ts 一致性校验
  const registryMeta = getSubjectMeta('data-security');
  if (!registryMeta) {
    errors.push('[meta] src/subjects/registry.ts 中未找到 data-security 元信息');
  } else if (JSON.stringify(DATA_SECURITY_META) !== JSON.stringify(registryMeta)) {
    errors.push('[meta] DATA_SECURITY_META 与 src/subjects/registry.ts 定义不一致');
  }

  // 3. 精确数量校验
  checkCount(errors, 'modules', dataSecurityBundle.modules.length, EXPECTED_COUNTS.modules);
  checkCount(
    errors,
    'chapterRoadmap',
    Object.keys(dataSecurityBundle.chapterRoadmap).length,
    EXPECTED_COUNTS.chapterRoadmap,
  );
  checkCount(
    errors,
    'knowledgePoints',
    dataSecurityBundle.knowledgePoints.length,
    EXPECTED_COUNTS.knowledgePoints,
  );
  checkCount(
    errors,
    'detailedLectures',
    Object.keys(dataSecurityBundle.detailedLectures).length,
    EXPECTED_COUNTS.detailedLectures,
  );
  checkCount(errors, 'questions', dataSecurityBundle.questions.length, EXPECTED_COUNTS.questions);
  checkCount(errors, 'flashcards', dataSecurityBundle.flashcards.length, EXPECTED_COUNTS.flashcards);
  checkCount(
    errors,
    'lectureTables',
    Object.keys(dataSecurityBundle.lectureTables).length,
    EXPECTED_COUNTS.lectureTables,
  );
  checkCount(
    errors,
    'hexAnnotations',
    Object.keys(dataSecurityBundle.hexAnnotations).length,
    EXPECTED_COUNTS.hexAnnotations,
  );
  checkCount(
    errors,
    'flowDiagrams',
    Object.keys(dataSecurityBundle.flowDiagrams).length,
    EXPECTED_COUNTS.flowDiagrams,
  );
  checkCount(
    errors,
    'kpDiagrams',
    Object.keys(dataSecurityBundle.kpDiagrams).length,
    EXPECTED_COUNTS.kpDiagrams,
  );
  checkCount(
    errors,
    'svgNodeDetails',
    Object.keys(dataSecurityBundle.svgNodeDetails).length,
    EXPECTED_COUNTS.svgNodeDetails,
  );

  // 4. 深度外键与变体覆盖检查
  for (const mod of MODULES) {
    if (!mod.roadmap || mod.roadmap !== dataSecurityBundle.chapterRoadmap[mod.id]) {
      errors.push(`[roadmap] 模块 ${mod.id} 的 roadmap 字段与 chapterRoadmap 不一致`);
    }
  }
  for (const kp of dataSecurityBundle.knowledgePoints) {
    if (!(kp.id in dataSecurityBundle.detailedLectures)) {
      errors.push(`[fk] 知识点 ${kp.id} 缺少对应 detailedLectures 条目`);
    }
  }
  for (const key of Object.keys(dataSecurityBundle.svgNodeDetails)) {
    const inFlow = key in dataSecurityBundle.flowDiagrams;
    const inDiag = key in dataSecurityBundle.kpDiagrams;
    if (!inFlow && !inDiag) {
      errors.push(`[fk] svgNodeDetails.${key} 未关联任何 flowDiagrams 或 kpDiagrams`);
    }
  }

  const kp18c = dataSecurityBundle.hexAnnotations.kp18c;
  if (!kp18c || !isHexVariantAnnotation(kp18c)) {
    errors.push('[hex] kp18c 必须是多变体结构');
  } else {
    for (const v of ['resident', 'nonresident']) {
      if (!(v in kp18c.variants)) {
        errors.push(`[hex] kp18c 缺少变体: ${v}`);
      }
    }
  }

  const kp18d = dataSecurityBundle.hexAnnotations.kp18d;
  if (!kp18d || !isHexVariantAnnotation(kp18d)) {
    errors.push('[hex] kp18d 必须是多变体结构');
  } else {
    for (const v of ['attr90', 'attrA0', 'attrB0Res', 'attrB0NonRes']) {
      if (!(v in kp18d.variants)) {
        errors.push(`[hex] kp18d 缺少变体: ${v}`);
      }
    }
  }

  // 5. 全部 43 张 SVG 的零残留色值与 Token 合法性扫描
  const definedTokens = readDefinedSvgTokens();
  const flowScan = validateSvgColors(
    errors,
    definedTokens,
    'flowDiagrams',
    dataSecurityBundle.flowDiagrams,
  );
  const diagScan = validateSvgColors(
    errors,
    definedTokens,
    'kpDiagrams',
    dataSecurityBundle.kpDiagrams,
  );
  const totalSvgs = flowScan.svgCount + diagScan.svgCount;
  const totalTokenRefs = flowScan.tokenRefCount + diagScan.tokenRefCount;

  // 6. 对 diagrams.ts 源文件做全量正则兜底扫描，确保无任何残留 #RGB/#RRGGBB/#RRGGBBAA
  const diagramsFile = path.join(ROOT_DIR, 'src', 'subjects', 'data-security', 'diagrams.ts');
  const rawDiagramsSource = fs.readFileSync(diagramsFile, 'utf8');
  const rawHexMatches = rawDiagramsSource.match(
    /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b/g,
  );
  if (rawHexMatches) {
    errors.push(
      `[file-hex] diagrams.ts 源文件检测到残留硬编码 hex (${rawHexMatches.length} 处): ${[...new Set(rawHexMatches)].join(', ')}`,
    );
  }

  // 7. KaTeX 公式严格解析校验与裸露 ASCII 数学记法零残留门禁（含 SVG <text>/<tspan>）
  const mathStats = { katexBlocks: 0, bareMathHits: 0 };
  validateTextMath(errors, 'modules', dataSecurityBundle.modules, mathStats);
  validateTextMath(errors, 'chapterRoadmap', dataSecurityBundle.chapterRoadmap, mathStats);
  validateTextMath(errors, 'knowledgePoints', dataSecurityBundle.knowledgePoints, mathStats);
  validateTextMath(errors, 'detailedLectures', dataSecurityBundle.detailedLectures, mathStats);
  validateTextMath(errors, 'lectureTables', dataSecurityBundle.lectureTables, mathStats);
  validateTextMath(errors, 'hexAnnotations', dataSecurityBundle.hexAnnotations, mathStats);
  validateTextMath(errors, 'flowDiagrams', dataSecurityBundle.flowDiagrams, mathStats);
  validateTextMath(errors, 'kpDiagrams', dataSecurityBundle.kpDiagrams, mathStats);
  validateTextMath(errors, 'svgNodeDetails', dataSecurityBundle.svgNodeDetails, mathStats);
  validateTextMath(errors, 'questions', dataSecurityBundle.questions, mathStats);
  validateTextMath(errors, 'flashcards', dataSecurityBundle.flashcards, mathStats);

  const flowMath = validateSvgTextMath(errors, 'flowDiagrams', dataSecurityBundle.flowDiagrams);
  const diagMath = validateSvgTextMath(errors, 'kpDiagrams', dataSecurityBundle.kpDiagrams);
  const totalBareMath = mathStats.bareMathHits + flowMath.bareSvgHits + diagMath.bareSvgHits;

  if (errors.length > 0) {
    console.error(`[verify:content] 校验失败，共 ${errors.length} 项错误：`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log('[verify:content] data-security 内容校验全部通过：');
  console.log(
    JSON.stringify(
      {
        modules: dataSecurityBundle.modules.length,
        knowledgePoints: dataSecurityBundle.knowledgePoints.length,
        detailedLectures: Object.keys(dataSecurityBundle.detailedLectures).length,
        lectureTables: Object.keys(dataSecurityBundle.lectureTables).length,
        hexAnnotations: Object.keys(dataSecurityBundle.hexAnnotations).length,
        questions: dataSecurityBundle.questions.length,
        flashcards: dataSecurityBundle.flashcards.length,
        flowDiagrams: flowScan.svgCount,
        kpDiagrams: diagScan.svgCount,
        totalSvgs,
        svgNodeDetails: Object.keys(dataSecurityBundle.svgNodeDetails).length,
        svgTokenRefs: totalTokenRefs,
        residualHexColors: 0,
        katexBlocks: mathStats.katexBlocks,
        katexErrors: 0,
        svgTextNodesChecked: flowMath.checkedNodes + diagMath.checkedNodes,
        residualBareMath: totalBareMath,
      },
      null,
      2,
    ),
  );
}

main();
