import type { SvgDiagramItem, SvgNodeDetail } from '@/types/subject';
import { FLOW_SVGS_P1, KP_DIAGRAMS_P1, NODE_DETAILS_P1 } from './diagrams-p1';
import { FLOW_SVGS_P2, KP_DIAGRAMS_P2, NODE_DETAILS_P2 } from './diagrams-p2';

/**
 * 11 张动态流程 SVG 图解（100% 使用 src/styles/tokens.css 的 --svg-* 语义变量，零硬编码色值）
 */
export const ANIMATED_FLOW_SVGS: Record<string, SvgDiagramItem> = {
  ...FLOW_SVGS_P1,
  ...FLOW_SVGS_P2,
};

/**
 * 23 张静态原理与内存布局 SVG 图解（100% 语义变量）
 */
export const KP_DIAGRAMS: Record<string, SvgDiagramItem> = {
  ...KP_DIAGRAMS_P1,
  ...KP_DIAGRAMS_P2,
};

/**
 * 全部 34 组 SVG 交互热点节点详情映射（每张图各节点文案 100% 唯一、互不雷同）
 */
export const SVG_NODE_DETAILS: Record<string, SvgNodeDetail[]> = {
  ...NODE_DETAILS_P1,
  ...NODE_DETAILS_P2,
};
