/**
 * 多科目共享数据契约
 * 与原始单文件基线 `code_artifact.html` 数据结构保持严格对齐，支持后续新增课程无缝接入。
 */

/** 课程发布状态 */
export type SubjectStatus = 'active' | 'coming-soon';

/** 课程内容规模统计 */
export interface SubjectStats {
  modules: number;
  knowledgePoints: number;
  questions: number;
  flashcards: number;
  labs: number;
}

/** 课程主题覆盖色（亮暗双模式分别定义） */
export interface SubjectTheme {
  accentLight: string;
  accentSoftLight: string;
  onAccentLight: string;
  accentDark: string;
  accentSoftDark: string;
  onAccentDark: string;
}

/** 单项成绩构成条目 */
export interface GradingItem {
  label: string;
  weight: string;
  note?: string;
}

/** 课程成绩构成说明 */
export interface SubjectGrading {
  summary: string;
  items: GradingItem[];
  note?: string;
}

/** 课程注册元数据 */
export interface SubjectMeta {
  id: string;
  code: string;
  name: string;
  shortName: string;
  /** 开课学院 */
  college: string;
  term: string;
  description: string;
  status: SubjectStatus;
  icon: string;
  theme: SubjectTheme;
  stats: SubjectStats;
  /** 课程成绩构成 */
  grading: SubjectGrading;
  tags?: string[];
}

/** 章节模块条目 */
export interface ModuleItem {
  id: string;
  name: string;
  short: string;
  chapter: string;
  color: string;
}

/** 知识点考查要求等级 */
export type KnowledgeLevel = '理解' | '应用' | '计算' | '分析' | '熟记' | '辨析';

/** 知识点基础条目 */
export interface KnowledgePoint {
  id: string;
  module: string;
  level: KnowledgeLevel;
  title: string;
  summary: string;
  /** 要点列表（部分偏公式与 WinHex 结构的知识点如 kp18 系列可省略） */
  details?: string[];
  examTip: string;
  formula?: string;
}

/** 历年真题单题成对问答条目（题干与对应参考解析紧密绑定，禁止拆分） */
export interface ExamQaItem {
  /** 题型与分值徽章（如 "简答 1 · 5 分" / "材料分析 · 25 分"） */
  label: string;
  /** 所属章节/考点/复现来源标注 */
  source?: string;
  /** 完整原题题干 */
  stem: string;
  /** 紧贴题干下方的参考解析与采分点 */
  answer: string;
}

/** 知识点深度精讲内容 */
export interface DetailedLecture {
  /** [小节标题, 小节正文] 二元组列表（历年真题成对试卷可置空，改由 examItems 承载） */
  sections: [string, string][];
  /** 典型例题、课件场景辨析或试卷复盘说明 */
  example?: string;
  /** 成对真题问答列表（一题一解，支持默认收起自测与一键全展） */
  examItems?: ExamQaItem[];
}

/** 精讲对照表格 */
export interface LectureTable {
  title: string;
  headers: string[];
  rows: string[][];
}

/** WinHex 字节段内部的细分子字段 */
export interface HexSubSegment {
  offset: string;
  bytes: string;
  label: string;
  desc: string;
  color: string;
  /** 是否为可点击切换常驻/非常驻状态的标志位（如 kp18c 0x08） */
  isFlagToggle?: boolean;
}

/** WinHex 字节段标注 */
export interface HexSegment {
  bytes: string;
  label: string;
  desc: string;
  color: string;
  subSegments?: HexSubSegment[];
}

/** 单张 WinHex 逐字节标注卡片 */
export interface HexCardData {
  shortLabel?: string;
  title: string;
  subtitle?: string;
  headerToggleName?: string;
  flagByte?: string;
  segments: HexSegment[];
}

/** 多变体 WinHex 标注（如 kp29 JPEG 多段、kp18c 常驻/非常驻、kp18d 属性多态） */
export interface HexVariantAnnotation {
  defaultVariant: string;
  showFlagInput?: boolean;
  switcherLabel?: string;
  flagOffset?: string;
  flagLabel?: string;
  variants: Record<string, HexCardData>;
}

/** WinHex 标注联合类型：支持单卡片与多变体结构 */
export type HexAnnotation = HexCardData | HexVariantAnnotation;

/** 类型守卫：判断标注对象是否为多变体结构 */
export function isHexVariantAnnotation(
  annotation: HexAnnotation,
): annotation is HexVariantAnnotation {
  return 'variants' in annotation && typeof annotation.variants === 'object' && annotation.variants !== null;
}

/** SVG 图解条目（动态流程图与静态原理图通用） */
export interface SvgDiagramItem {
  title: string;
  note: string;
  svg: string;
}

/** SVG 热点节点点击详情 */
export interface SvgNodeDetail {
  match: string | string[];
  title: string;
  desc: string;
}

/** 练习题题型 */
export type QuestionType = 'single' | 'tf';

/** 练习题条目 */
export interface PracticeQuestion {
  id: string;
  module: string;
  type: QuestionType;
  isCalc: boolean;
  stem: string;
  options: string[];
  answer: number;
  explanation: string;
}

/** 记忆闪卡条目 */
export interface FlashcardItem {
  id?: string;
  module: string;
  q: string;
  a: string;
  tip?: string;
}

/** 单门课程完整内容包 */
export interface SubjectContentBundle {
  subjectId: string;
  modules: ModuleItem[];
  chapterRoadmap: Record<string, string>;
  knowledgePoints: KnowledgePoint[];
  detailedLectures: Record<string, DetailedLecture>;
  lectureTables: Record<string, LectureTable[]>;
  hexAnnotations: Record<string, HexAnnotation>;
  flowDiagrams: Record<string, SvgDiagramItem>;
  kpDiagrams: Record<string, SvgDiagramItem>;
  svgNodeDetails: Record<string, SvgNodeDetail[]>;
  questions: PracticeQuestion[];
  flashcards: FlashcardItem[];
}
