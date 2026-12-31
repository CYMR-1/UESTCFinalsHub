# UESTCFinalsHub · 电子科技大学期末复习工作台

面向电子科技大学本科期末复习的多科目交互式学习平台。当前已完整迁入《数据安全导论》（6 个专题、48 个知识点、48 篇深度精讲、23 组对照表、7 组 WinHex 逐字节标注、43 张亮暗双模式 SVG 图解、80 道练习题、20 张 3D 闪卡、5 个计算演练台及 3 个内嵌考点沙盒），并预留《操作系统原理》《计算机网络》等扩展槽位。

## 技术栈

- **构建与核心框架**：React 19 + TypeScript（`strict: true`）+ Vite 8 + `HashRouter`
- **视觉与主题系统**：Tailwind CSS v4 + Swiss Modernism 2.0 三层 CSS Token（亮暗双模式与科目主题覆写，首帧零闪烁）
- **数学公式与离线支持**：本地打包 KaTeX（零外网 CDN）+ `vite-plugin-pwa`（`registerType: 'prompt'`）
- **动效与交互原语**：`motion/react`（全局 `<MotionConfig reducedMotion="user">`）+ `gsap` / `@gsap/react`（SVG 流程时间轴）+ Radix UI + `cmdk` + `lucide-react`
- **数据校验与持久化**：Zod v4 运行时校验 + IndexedDB（`idb`，不可用时自动降级 `localStorage`），支持单科/全量 JSON 备份导入导出

## 目录结构

```text
src/
  styles/         # tokens.css（三层 Token 与 SVG 语义变量）与 index.css
  types/          # subject.ts / storage.ts / plugins.ts 共享类型契约
  schemas/        # subject.ts（Zod v4 Schema 与外键引用完整性校验）
  storage/        # db.ts / progress.ts / backup.ts（按 subjectId 命名空间隔离）
  lib/            # cn.ts / theme.ts / motion.ts / math.ts
  components/     # ui/（基础无障碍原语）与 shell/（主题切换、Toast、备份、⌘K）
  pages/          # PortalHome.tsx / SubjectWorkbench.tsx / workbenchTabs.ts
  features/       # learn/ / practice/ / labs/ / flashcards/ 通用复习引擎
  subjects/       # registry.ts / loader.ts 与各科目内容包（如 data-security/）
  plugins/        # registry.ts 科目专属 Lab / Demo 动态插件注册表
scripts/          # extract-datasec.mjs（提取与 SVG Token 化）、validate-subjects.ts
public/           # pwa-icon.svg 等静态资源
```

## 常用指令

```bash
npm install            # 安装依赖
npm run dev            # 启动本地开发服务器
npm run verify:content # 运行 Zod 结构、外键完整性与 SVG 零硬编码色值校验
npm run typecheck      # 运行 TypeScript 类型检查（app 与 node 配置）
npm run build          # 生成生产构建与 PWA Service Worker（输出至 dist/）
npm run preview        # 本地预览生产构建产物
```

## 多科目扩展指南

1. 新建 `src/subjects/<id>/`，导出符合 `SubjectContentBundle` 契约的模块集合（`meta`、`modules`、`knowledgePoints`、`detailedLectures`、`lectureTables`、`hexAnnotations`、`flowDiagrams`、`kpDiagrams`、`svgNodeDetails`、`questions`、`flashcards`）。
2. 在 `src/subjects/registry.ts` 中登记课程元数据并将 `status` 切换为 `'active'`。
3. 在 `src/subjects/loader.ts` 中注册动态 `import()` 懒加载器，避免入口静态打包全部课程内容。
4. 如需课程专属计算实验或知识点内嵌沙盒，在 `src/subjects/<id>/plugins/` 实现并通过 `src/plugins/registry.ts` 延迟注册。
5. 运行 `npm run verify:content`、`npm run typecheck`、`npm run build` 确认全部通过。

## 本地只读对照基线说明

原始单文件对照基线 `code_artifact.html` 仅保留在本地根目录供提取与核对使用，已列入 `.gitignore` 且**严禁修改、暂存或提交入库**。如需重新生成《数据安全导论》数据模块，可执行 `node scripts/extract-datasec.mjs`（支持通过环境变量 `ARTIFACT_PATH` 指定路径）。
