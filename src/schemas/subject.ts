import { z } from 'zod';
import type { SubjectContentBundle } from '@/types/subject';

/** 单项成绩构成条目 Schema */
export const gradingItemSchema = z.object({
  label: z.string().min(1),
  weight: z.string().min(1),
  note: z.string().min(1).optional(),
});

/** 课程成绩构成说明 Schema */
export const subjectGradingSchema = z.object({
  summary: z.string().min(1),
  items: z.array(gradingItemSchema).min(1),
  note: z.string().min(1).optional(),
});

/** 课程主题覆盖色 Schema */
export const subjectThemeSchema = z.object({
  accentLight: z.string().min(1),
  accentSoftLight: z.string().min(1),
  onAccentLight: z.string().min(1),
  accentDark: z.string().min(1),
  accentSoftDark: z.string().min(1),
  onAccentDark: z.string().min(1),
});

/** 课程内容规模统计 Schema */
export const subjectStatsSchema = z.object({
  modules: z.number().int().nonnegative(),
  knowledgePoints: z.number().int().nonnegative(),
  questions: z.number().int().nonnegative(),
  flashcards: z.number().int().nonnegative(),
  labs: z.number().int().nonnegative(),
});

/** 课程注册元数据 Schema */
export const subjectMetaSchema = z.object({
  id: z.string().min(1),
  code: z.string().min(1),
  name: z.string().min(1),
  shortName: z.string().min(1),
  college: z.string().min(1),
  term: z.string().min(1),
  description: z.string().min(1),
  status: z.enum(['active', 'coming-soon']),
  icon: z.string().min(1),
  theme: subjectThemeSchema,
  stats: subjectStatsSchema,
  grading: subjectGradingSchema,
  tags: z.array(z.string().min(1)).optional(),
});

/** 知识点考查要求等级 Schema */
export const knowledgeLevelSchema = z.enum([
  '理解',
  '应用',
  '计算',
  '分析',
  '熟记',
  '辨析',
]);

/** 章节模块 Schema */
export const moduleItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  short: z.string().min(1),
  chapter: z.string().min(1),
  color: z.string().min(1),
});

/** 知识点 Schema */
export const knowledgePointSchema = z.object({
  id: z.string().min(1),
  module: z.string().min(1),
  level: knowledgeLevelSchema,
  title: z.string().min(1),
  summary: z.string().min(1),
  details: z.array(z.string().min(1)).optional(),
  examTip: z.string(),
  formula: z.string().optional(),
});

/** 历年真题单题成对问答 Schema */
export const examQaItemSchema = z.object({
  label: z.string().min(1),
  source: z.string().min(1).optional(),
  stem: z.string().min(1),
  answer: z.string().min(1),
});

/** 知识点详讲 Schema（允许 sections 为空数组，前提是 examItems 至少包含 1 题） */
export const detailedLectureSchema = z
  .object({
    sections: z.array(z.tuple([z.string().min(1), z.string().min(1)])),
    example: z.string().optional(),
    examItems: z.array(examQaItemSchema).min(1).optional(),
  })
  .refine(
    (lec) => lec.sections.length > 0 || (lec.examItems?.length ?? 0) > 0,
    {
      message: 'detailedLecture 必须至少包含 1 个精讲小节或 1 道成对真题',
    },
  );

/** 精讲对照表格 Schema */
export const lectureTableSchema = z.object({
  title: z.string().min(1),
  headers: z.array(z.string()).min(1),
  rows: z.array(z.array(z.string())),
});

/** WinHex 子字段 Schema */
export const hexSubSegmentSchema = z.object({
  offset: z.string().min(1),
  bytes: z.string().min(1),
  label: z.string().min(1),
  desc: z.string(),
  color: z.string().min(1),
  isFlagToggle: z.boolean().optional(),
});

/** WinHex 字节段 Schema */
export const hexSegmentSchema = z.object({
  bytes: z.string().min(1),
  label: z.string().min(1),
  desc: z.string(),
  color: z.string().min(1),
  subSegments: z.array(hexSubSegmentSchema).optional(),
});

/** 单张 WinHex 卡片 Schema */
export const hexCardDataSchema = z.object({
  shortLabel: z.string().optional(),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  headerToggleName: z.string().optional(),
  flagByte: z.string().optional(),
  segments: z.array(hexSegmentSchema).min(1),
});

/** 多变体 WinHex 标注 Schema */
export const hexVariantAnnotationSchema = z.object({
  defaultVariant: z.string().min(1),
  showFlagInput: z.boolean().optional(),
  switcherLabel: z.string().optional(),
  flagOffset: z.string().optional(),
  flagLabel: z.string().optional(),
  variants: z.record(z.string(), hexCardDataSchema),
});

/** WinHex 标注联合 Schema */
export const hexAnnotationSchema = z.union([
  hexVariantAnnotationSchema,
  hexCardDataSchema,
]);

/** SVG 图解条目 Schema */
export const svgDiagramItemSchema = z.object({
  title: z.string().min(1),
  note: z.string(),
  svg: z.string().min(1),
});

/** SVG 热点节点详情 Schema */
export const svgNodeDetailSchema = z.object({
  match: z.union([z.string().min(1), z.array(z.string().min(1)).min(1)]),
  title: z.string().min(1),
  desc: z.string().min(1),
});

/** 练习题 Schema */
export const practiceQuestionSchema = z
  .object({
    id: z.string().min(1),
    module: z.string().min(1),
    type: z.enum(['single', 'tf']),
    isCalc: z.boolean(),
    stem: z.string().min(1),
    options: z.array(z.string().min(1)).min(2),
    answer: z.number().int().nonnegative(),
    explanation: z.string().min(1),
  })
  .refine((q) => q.answer < q.options.length, {
    message: '题目答案索引超出 options 范围',
    path: ['answer'],
  });

/** 闪卡 Schema */
export const flashcardItemSchema = z.object({
  id: z.string().min(1).optional(),
  module: z.string().min(1),
  q: z.string().min(1),
  a: z.string().min(1),
  tip: z.string().optional(),
});

/** 单门课程完整内容包 Schema */
export const subjectContentBundleSchema = z.object({
  subjectId: z.string().min(1),
  modules: z.array(moduleItemSchema).min(1),
  chapterRoadmap: z.record(z.string(), z.string()),
  knowledgePoints: z.array(knowledgePointSchema).min(1),
  detailedLectures: z.record(z.string(), detailedLectureSchema),
  lectureTables: z.record(z.string(), z.array(lectureTableSchema)),
  hexAnnotations: z.record(z.string(), hexAnnotationSchema),
  flowDiagrams: z.record(z.string(), svgDiagramItemSchema),
  kpDiagrams: z.record(z.string(), svgDiagramItemSchema),
  svgNodeDetails: z.record(z.string(), z.array(svgNodeDetailSchema)),
  questions: z.array(practiceQuestionSchema),
  flashcards: z.array(flashcardItemSchema),
});

/** 校验结果结构 */
export interface SubjectValidationResult {
  valid: boolean;
  errors: string[];
}

/**
 * 校验单门课程内容包的结构与外键引用完整性
 */
export function validateSubjectBundle(bundle: unknown): SubjectValidationResult {
  const parsed = subjectContentBundleSchema.safeParse(bundle);
  if (!parsed.success) {
    return {
      valid: false,
      errors: parsed.error.issues.map(
        (issue) => `[schema] ${issue.path.join('.') || '<root>'}: ${issue.message}`,
      ),
    };
  }

  const data: SubjectContentBundle = parsed.data;
  const errors: string[] = [];

  // 检查模块 ID 唯一性
  const moduleIds = new Set<string>();
  for (const mod of data.modules) {
    if (moduleIds.has(mod.id)) {
      errors.push(`[dup] 重复的模块 ID: ${mod.id}`);
    }
    moduleIds.add(mod.id);
  }

  // 检查知识点 ID 唯一性与模块外键引用
  const kpIds = new Set<string>();
  for (const kp of data.knowledgePoints) {
    if (kpIds.has(kp.id)) {
      errors.push(`[dup] 重复的知识点 ID: ${kp.id}`);
    }
    kpIds.add(kp.id);
    if (!moduleIds.has(kp.module)) {
      errors.push(`[fk] 知识点 ${kp.id} 引用了不存在的模块: ${kp.module}`);
    }
  }

  // 校验 chapterRoadmap 引用模块
  for (const modId of Object.keys(data.chapterRoadmap)) {
    if (!moduleIds.has(modId)) {
      errors.push(`[fk] chapterRoadmap 引用了不存在的模块: ${modId}`);
    }
  }

  // 校验以知识点 ID 为键的附加映射（允许子知识点后缀如 kp18a/kp18b/kp18c/kp18d，仅验证基础 kp 存在性）
  const checkKpRef = (scope: string, key: string) => {
    if (kpIds.has(key)) return;
    const baseMatch = key.match(/^(kp\d+)[a-z]+$/);
    if (baseMatch && kpIds.has(baseMatch[1])) return;
    errors.push(`[fk] ${scope} 引用了不存在的知识点: ${key}`);
  };

  for (const kpId of Object.keys(data.detailedLectures)) {
    checkKpRef('detailedLectures', kpId);
  }
  for (const kpId of Object.keys(data.lectureTables)) {
    checkKpRef('lectureTables', kpId);
  }
  for (const kpId of Object.keys(data.hexAnnotations)) {
    checkKpRef('hexAnnotations', kpId);
    const ann = data.hexAnnotations[kpId];
    if ('variants' in ann) {
      const variantKeys = Object.keys(ann.variants);
      if (variantKeys.length === 0) {
        errors.push(`[hex] ${kpId} 的 variants 不能为空`);
      } else if (!(ann.defaultVariant in ann.variants)) {
        errors.push(
          `[hex] ${kpId} 的 defaultVariant(${ann.defaultVariant}) 不在 variants 中`,
        );
      }
    }
  }
  for (const kpId of Object.keys(data.flowDiagrams)) {
    checkKpRef('flowDiagrams', kpId);
  }
  for (const kpId of Object.keys(data.kpDiagrams)) {
    checkKpRef('kpDiagrams', kpId);
  }
  for (const kpId of Object.keys(data.svgNodeDetails)) {
    checkKpRef('svgNodeDetails', kpId);
  }

  // 校验表格列宽一致性
  for (const [kpId, tables] of Object.entries(data.lectureTables)) {
    tables.forEach((tbl, tIdx) => {
      tbl.rows.forEach((row, rIdx) => {
        if (row.length !== tbl.headers.length) {
          errors.push(
            `[table] ${kpId}[${tIdx}] 第 ${rIdx + 1} 行列数(${row.length}) 与表头(${tbl.headers.length}) 不一致`,
          );
        }
      });
    });
  }

  // 校验题库 ID 唯一性与模块外键引用
  const qIds = new Set<string>();
  for (const q of data.questions) {
    if (qIds.has(q.id)) {
      errors.push(`[dup] 重复的题目 ID: ${q.id}`);
    }
    qIds.add(q.id);
    if (!moduleIds.has(q.module)) {
      errors.push(`[fk] 题目 ${q.id} 引用了不存在的模块: ${q.module}`);
    }
  }

  // 校验闪卡 ID 唯一性（若提供）与模块外键引用
  const fcIds = new Set<string>();
  data.flashcards.forEach((fc, idx) => {
    if (fc.id) {
      if (fcIds.has(fc.id)) {
        errors.push(`[dup] 重复的闪卡 ID: ${fc.id}`);
      }
      fcIds.add(fc.id);
    }
    if (!moduleIds.has(fc.module)) {
      errors.push(`[fk] 闪卡 #${idx + 1} 引用了不存在的模块: ${fc.module}`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}
