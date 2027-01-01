import { lazy } from 'react';
import type { SubjectPluginBundle } from '@/types/plugins';

// 3 个组合数学交互实验（全部按需懒加载）
const RookInclusionLab = lazy(() => import('./RookInclusionLab'));
const RecurrenceSolverLab = lazy(() => import('./RecurrenceSolverLab'));
const FerrersStirlingLab = lazy(() => import('./FerrersStirlingLab'));

/** 《组合数学》交互实验与插件包 */
export const combinatoricsPlugins: SubjectPluginBundle = {
  subjectId: 'combinatorics',
  labs: [
    {
      id: 'rook-inclusion',
      title: '容斥、错排与棋子多项式',
      subtitle:
        '交互式 $$n \\times n$$ 禁位棋盘、棋子多项式 $$R(C)=\\sum_{k=0}^{n} r_k x^k$$ 容斥展开及 $$D_n$$ 与 $$n!/e$$ 近似对比',
      moduleId: 'm3',
      component: RookInclusionLab,
    },
    {
      id: 'recurrence-solver',
      title: '常系数线性递归求解器',
      subtitle:
        '求解 $$a_n = b_1 a_{n-1} + b_2 a_{n-2} + c_0 + c_1 n + d \\cdot \\beta^n$$ 特征根、共振特解与闭式代入校验',
      moduleId: 'm5',
      component: RecurrenceSolverLab,
    },
    {
      id: 'ferrers-stirling',
      title: 'Ferrers 共轭与 Stirling / Catalan 实验室',
      subtitle:
        '整数拆分 $$p(n)$$ 共轭翻转、$$S_1(n,k)$$ / $$S_2(n,k)$$ / $$B_n$$ 三角表及 Catalan 格路 $$C_n$$ 枚举',
      moduleId: 'm4',
      component: FerrersStirlingLab,
    },
  ],
  kpDemos: [],
};

export default combinatoricsPlugins;
