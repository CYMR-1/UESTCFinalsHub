import type { ModuleItem } from '@/types/subject';

/** 含章节学习导读的模块条目（兼容 ModuleItem 契约） */
export interface CombinatoricsModuleItem extends ModuleItem {
  roadmap: string;
}

/** 5 大授课模块复习路线导读字典（对应 SubjectContentBundle.chapterRoadmap，注明教材对应章号） */
export const CHAPTER_ROADMAP: Record<string, string> = {
  m1: '对应教材第 1 章：掌握加法与乘法法则、全排列与圆排列、可重排列与组合、多重集排列与不定方程整数解，熟练运用二项式定理、Vandermonde 恒等式、多项式定理及常用组合恒等式，并掌握格路计数 $$\\binom{m+n}{m}$$ 与组合意义证明。',
  m2: '对应教材第 5 章：吃透简单与加强鸽笼原理（又称抽屉原理/鸽巢原理）、构造鸽笼技巧及同余与子集和典型应用，理解 Ramsey 数 $$N(a,b)$$（部分教材与试卷亦记作 $$R(a,b)$$）的定义、对称性与递推上界，掌握 $$N(3,3)=6$$ 的二染色证明以及 $$N(3,4)=9$$、$$N(3,5)=14$$ 与 $$N(4,4)\\le 20$$ 经典结论。',
  m3: '对应教材第 2 章：熟练掌握容斥原理基本形式与“至少/恰好”模型，精通错排 $$D_n$$ 递推与近似、Euler 函数 $$\\varphi(n)$$、受限不定方程整数解、棋子多项式 $$R(C)$$ 展开与有禁位排列及 Ménage 夫妇问题，含第 3 章作业精解。',
  m4: '对应教材第 3 章：掌握普通母函数（OGF）$$G(x)$$ 与指数母函数（EGF）$$G_e(x)$$ 的建模分工、多重组合与排列计数及广义二项式展开，吃透整数拆分、Ferrers 图像共轭与 Euler/Sylvester 分拆定理，含第 4 章作业精解。',
  m5: '对应教材第 4 章：精通二阶及高阶常系数线性齐次递归关系（教材称递推关系）的特征方程求解（相异实根、二重实根、共轭复根），掌握非齐次待定系数与共振升幂规则、母函数解法，以及 Fibonacci（课程约定 $$F_0=1, F_1=1$$）、Hanoi、Catalan 数 $$C_n$$、第一/二类 Stirling 数与 Bell 数 $$B_n$$，含第 5 章作业精解。',
};

/** 5 大核心复习模块（按授课章序排列，括号内注明教材对应章号） */
export const MODULES: CombinatoricsModuleItem[] = [
  {
    id: 'm1',
    name: '排列与组合（教材第 1 章）',
    short: '一·排列与组合',
    chapter: '第1章（教材1）',
    color: 'orange',
    roadmap: CHAPTER_ROADMAP.m1,
  },
  {
    id: 'm2',
    name: '鸽笼原理与 Ramsey 定理（教材第 5 章）',
    short: '二·鸽笼与Ramsey',
    chapter: '第2章（教材5）',
    color: 'amber',
    roadmap: CHAPTER_ROADMAP.m2,
  },
  {
    id: 'm3',
    name: '容斥原理（教材第 2 章）',
    short: '三·容斥原理',
    chapter: '第3章（教材2）',
    color: 'rose',
    roadmap: CHAPTER_ROADMAP.m3,
  },
  {
    id: 'm4',
    name: '母函数（教材第 3 章）',
    short: '四·母函数',
    chapter: '第4章（教材3）',
    color: 'indigo',
    roadmap: CHAPTER_ROADMAP.m4,
  },
  {
    id: 'm5',
    name: '递归关系（教材第 4 章）',
    short: '五·递归关系',
    chapter: '第5章（教材4）',
    color: 'teal',
    roadmap: CHAPTER_ROADMAP.m5,
  },
];
