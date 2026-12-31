import type { ModuleItem } from '@/types/subject';

/** 含章节学习导读的模块条目（兼容 ModuleItem 结构） */
export interface DataSecurityModuleItem extends ModuleItem {
  roadmap: string;
}

/** 各模块复习路线导读字典（对应 SubjectContentBundle.chapterRoadmap） */
export const CHAPTER_ROADMAP: Record<string, string> = {
  "m1": "聚焦 CIA 三要素、六道防线、全生命周期、DFD 攻击面量化计算与 SQL 血缘口径影响分析。",
  "m2": "重点掌握《数据安全法》第 21 条、GB/T 43697-2024 分级矩阵、AHP 权重与一致性计算、DLP 与四权分立。",
  "m3": "深入文件分配策略、松弛空间、EFS 密钥链，逐字节吃透 NTFS DBR、MFT 头、10H/30H/80H/B0H 及 $Bitmap。",
  "m4": "围绕实战恢复流程：回收站 $I/$R 配对、DBR 7 步参数重建、快速格式化影响、MBR/GPT 备份与 FAT32 双表重建。",
  "m5": "掌握 JPEG/JFIF 核心标记段、SOF0 大端序先高后宽修改、宽度倾斜诊断与 BGC 双碎片间隙雕刻。",
  "m6": "辨析隐私攻击类型与四大匿名化模型，熟练计算 t-相近 TVD、随机应答无偏估计与拉普拉斯差分隐私预算。"
};

/** 6 大核心复习模块（已合并对应章节导读至 roadmap 字段） */
export const MODULES: DataSecurityModuleItem[] = [
  {
    "id": "m1",
    "name": "概述与数据治理",
    "short": "一·治理与DFD",
    "chapter": "第1–2章",
    "color": "blue",
    "roadmap": "聚焦 CIA 三要素、六道防线、全生命周期、DFD 攻击面量化计算与 SQL 血缘口径影响分析。"
  },
  {
    "id": "m2",
    "name": "分类分级与AHP",
    "short": "二·分级与AHP",
    "chapter": "第3章",
    "color": "indigo",
    "roadmap": "重点掌握《数据安全法》第 21 条、GB/T 43697-2024 分级矩阵、AHP 权重与一致性计算、DLP 与四权分立。"
  },
  {
    "id": "m3",
    "name": "存储与NTFS结构",
    "short": "三·NTFS结构",
    "chapter": "第4–5章",
    "color": "cyan",
    "roadmap": "深入文件分配策略、松弛空间、EFS 密钥链，逐字节吃透 NTFS DBR、MFT 头、10H/30H/80H/B0H 及 $Bitmap。"
  },
  {
    "id": "m4",
    "name": "数据恢复与分区",
    "short": "四·恢复与分区",
    "chapter": "第5–6章",
    "color": "emerald",
    "roadmap": "围绕实战恢复流程：回收站 $I/$R 配对、DBR 7 步参数重建、快速格式化影响、MBR/GPT 备份与 FAT32 双表重建。"
  },
  {
    "id": "m5",
    "name": "JPEG结构与雕刻",
    "short": "五·JPEG恢复",
    "chapter": "第7章",
    "color": "amber",
    "roadmap": "掌握 JPEG/JFIF 核心标记段、SOF0 大端序先高后宽修改、宽度倾斜诊断与 BGC 双碎片间隙雕刻。"
  },
  {
    "id": "m6",
    "name": "隐私与差分隐私",
    "short": "六·差分隐私",
    "chapter": "第8章",
    "color": "rose",
    "roadmap": "辨析隐私攻击类型与四大匿名化模型，熟练计算 t-相近 TVD、随机应答无偏估计与拉普拉斯差分隐私预算。"
  }
];
