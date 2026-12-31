import type { ComponentType } from 'react';

/** 科目专属交互实验定义 */
export interface SubjectLabDef {
  /** 实验唯一标识（同一科目内唯一） */
  id: string;
  /** 实验标题 */
  title: string;
  /** 简短副标题 */
  subtitle: string;
  /** 关联章节模块 ID */
  moduleId?: string;
  /** 关联知识点 ID 列表 */
  kpIds?: string[];
  /** 实验主渲染组件 */
  component: ComponentType;
}

/** 知识点卡片内嵌微交互演示定义 */
export interface SubjectKpDemoDef {
  /** 目标知识点 ID（例如 kp08、kp18c） */
  kpId: string;
  /** 演示区块标题 */
  title: string;
  /** 演示渲染组件 */
  component: ComponentType;
}

/** 单门课程的插件集合 */
export interface SubjectPluginBundle {
  subjectId: string;
  labs: SubjectLabDef[];
  kpDemos: SubjectKpDemoDef[];
}

/** 延迟加载插件包的异步工厂函数 */
export type SubjectPluginLoader = () => Promise<SubjectPluginBundle>;
