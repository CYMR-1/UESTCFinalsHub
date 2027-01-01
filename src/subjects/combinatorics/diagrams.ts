import type { SvgDiagramItem, SvgNodeDetail } from '@/types/subject';
import {
  FLOW_DIAGRAMS_CH1_2,
  KP_DIAGRAMS_CH1_2,
  SVG_NODE_DETAILS_CH1_2,
} from './diagrams-meta-ch1-2';
import {
  FLOW_DIAGRAMS_CH3_4,
  KP_DIAGRAMS_CH3_4,
  SVG_NODE_DETAILS_CH3_4,
} from './diagrams-meta-ch3-4';
import {
  FLOW_DIAGRAMS_CH5,
  KP_DIAGRAMS_CH5,
  SVG_NODE_DETAILS_CH5,
} from './diagrams-meta-ch5';

/**
 * 动态流程 SVG 图解汇总（11 张，独立 .svg 文件通过 Vite ?raw 导入）
 */
export const ANIMATED_FLOW_SVGS: Record<string, SvgDiagramItem> = {
  ...FLOW_DIAGRAMS_CH1_2,
  ...FLOW_DIAGRAMS_CH3_4,
  ...FLOW_DIAGRAMS_CH5,
};

/**
 * 静态原理 SVG 图解汇总（19 张，独立 .svg 文件通过 Vite ?raw 导入）
 */
export const KP_DIAGRAMS: Record<string, SvgDiagramItem> = {
  ...KP_DIAGRAMS_CH1_2,
  ...KP_DIAGRAMS_CH3_4,
  ...KP_DIAGRAMS_CH5,
};

/**
 * 全部 SVG 交互热点节点点击详解汇总
 */
export const SVG_NODE_DETAILS: Record<string, SvgNodeDetail[]> = {
  ...SVG_NODE_DETAILS_CH1_2,
  ...SVG_NODE_DETAILS_CH3_4,
  ...SVG_NODE_DETAILS_CH5,
};
