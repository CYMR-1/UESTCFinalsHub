import { lazy } from 'react';
import type { SubjectPluginBundle } from '@/types/plugins';

// 5 个计算演练台（全部按需懒加载）
const DfdLab = lazy(() => import('./DfdLab'));
const AhpLab = lazy(() => import('./AhpLab'));
const NtfsLab = lazy(() => import('./NtfsLab'));
const JpegLab = lazy(() => import('./JpegLab'));
const DpLab = lazy(() => import('./DpLab'));

// 3 个内嵌考点交互沙盒（全部按需懒加载）
const KpClusterDemo = lazy(() => import('./KpClusterDemo'));
const KpNtfsForensicsDemo = lazy(() => import('./KpNtfsForensicsDemo'));
const KpBitmapDemo = lazy(() => import('./KpBitmapDemo'));

/**
 * 《数据安全》演练台 Lucide 图标名映射
 * 注：Wave 0 的 SubjectLabDef 暂未声明 icon 字段，保持类型契约严格兼容的同时提供映射表。
 */
export const DATA_SECURITY_LAB_ICONS: Record<string, string> = {
  dfd: 'shield-alert',
  ahp: 'scale',
  ntfs: 'hard-drive',
  jpeg: 'image',
  dp: 'lock',
};

/** 《数据安全导论》交互实验与内嵌考点演示插件包 */
export const dataSecurityPlugins: SubjectPluginBundle = {
  subjectId: 'data-security',
  labs: [
    {
      id: 'dfd',
      title: 'DFD 攻击面计算',
      subtitle: '$$N = w_m \\cdot m + w_n \\cdot n + w_k \\cdot k$$ 敏感数据攻击面量化与四大缩减策略',
      moduleId: 'm1',
      component: DfdLab,
    },
    {
      id: 'ahp',
      title: 'AHP 权重与一致性',
      subtitle: '3 阶判断矩阵几何平均法求权重、$$\\lambda_{\\max}$$、$$CI$$ 与 $$CR$$ 检验（$$RI=0.58$$）',
      moduleId: 'm2',
      component: AhpLab,
    },
    {
      id: 'ntfs',
      title: 'NTFS Data Run / 位图',
      subtitle: '80H 数据运行小端序补码解码与 $Bitmap 簇位扇区速算',
      moduleId: 'm3',
      kpIds: ['kp20'],
      component: NtfsLab,
    },
    {
      id: 'jpeg',
      title: 'JPEG SOF0 宽高解析',
      subtitle: '2 字节大端序十六进制 ↔ 十进制双向换算与错位倾斜诊断',
      moduleId: 'm5',
      kpIds: ['kp29'],
      component: JpegLab,
    },
    {
      id: 'dp',
      title: '差分隐私 / 随机应答 / t-相近',
      subtitle: '拉普拉斯尺度 $$b = \\Delta f / \\varepsilon$$ 与组合性、抛硬币随机应答估计及 $$\\mathrm{TVD}$$ 总变差距离判定',
      moduleId: 'm6',
      component: DpLab,
    },
  ],
  kpDemos: [
    {
      kpId: 'kp16',
      title: '簇 ↔ 扇区 ↔ 物理 LBA 逐步代入推导器',
      component: KpClusterDemo,
    },
    {
      kpId: 'kp19',
      title: 'NTFS 文件操作、$LogFile 事务日志与 10H / 30H 时间戳联动沙盒',
      component: KpNtfsForensicsDemo,
    },
    {
      kpId: 'kp20',
      title: '$Bitmap 簇位四步定位器 & 8-bit 字节翻转沙盒',
      component: KpBitmapDemo,
    },
  ],
};

export default dataSecurityPlugins;
