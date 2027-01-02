# UESTCFinalsHub 项目级开发规范（AGENTS.md）

本文件适用于 `UESTCFinalsHub` 仓库根目录下的所有开发、内容迁移、交互演进与 Swarm 多 Agent 协作任务。优先级高于全局通用开发约定，但不得突破全局安全红线；用户在当前对话中的明确指令始终拥有最高优先级。

- **文档分工**：面向复习同学的功能与课程介绍见 `README.md`；面向人类开发者的架构、指令、扩展与部署说明见 `docs/DEVELOPMENT.md`；本文件聚焦 AI 协作红线与开发规范。

---

## 1. 安全与 Git 协作红线

- **只读基线保护**：根目录下的 `code_artifact.html` 为原始单文件对照基线，已列入 `.gitignore` 且严禁入库，**严禁修改、删除、暂存或提交**该文件。
- **严禁破坏性 Git 操作**：未经用户明确确认，禁止执行 `git reset --hard`、`git checkout -- .`、`git clean -fd`、`git push --force`，禁止覆写已发布的远程 Tag。
- **严禁批量暂存与擅自推送**：禁止 `git add .`、`git add -A`，必须按文件精准执行 `git add <file1> <file2>`；未经用户明确确认禁止 `git push`。
- **原子化微提交**：遵循 One Commit, One Thing，不同类型（`feat` / `fix` / `refactor` / `perf` / `docs` / `test` / `chore`）必须拆分提交；提交信息使用中文 Conventional Commits：`<type>(<scope>): <简明中文摘要，不超过 50 字>`。
- **中文注释**：新增与修改的代码注释必须使用中文；不无故重写无关文件的原有注释。
- **环境隔离**：如使用 Python 辅助脚本，必须在项目根目录 `.venv` 中执行，禁止向全局 Python 环境安装包；前端依赖禁止安装 `framer-motion`（统一使用 `motion` 包与 `motion/react` 导入）。
- **依赖与文档同步**：变更依赖、接口契约、配置项或目录规范时，同步更新 `package.json` / `package-lock.json` 与本文件（文档变更独立 `docs` 提交）。

---

## 2. 项目架构与技术栈

| 维度 | 选型与约束 |
| --- | --- |
| 运行与构建 | React 19 + Vite + TypeScript（`strict: true`，路径别名 `@/*` → `./src/*`） |
| 样式体系 | Tailwind CSS v4（`@tailwindcss/vite` 插件）+ Swiss Modernism 2.0 三层 CSS Token |
| 路由与离线 | `react-router-dom`（`HashRouter`，兼容相对路径与静态托管）+ `vite-plugin-pwa`（`registerType: 'prompt'`） |
| 数学公式 | 本地打包 `katex` 与 `katex/dist/katex.min.css`，零外网 CDN 依赖 |
| 动效编排 | `motion/react`（根部必包 `<MotionConfig reducedMotion="user">`）+ `gsap` / `@gsap/react`（SVG 复杂时间轴） |
| 数据与校验 | `zod` 运行时强校验 + `idb`（IndexedDB `uestc_finals_hub_db`，不可用时降级 `localStorage`） |
| 无障碍原语 | `@radix-ui/react-dialog`、`react-tabs`、`react-dropdown-menu`、`react-tooltip`、`cmdk`、`lucide-react` |

### 目录约定

```text
src/
  styles/        # tokens.css（三层 Token 与 SVG 语义变量）与 index.css
  types/         # subject.ts / storage.ts / plugins.ts 共享类型契约
  schemas/       # subject.ts（Zod Schema 与外键引用完整性校验）
  storage/       # db.ts / progress.ts / backup.ts / sync.ts（IndexedDB + 降级 + 备份 + 跨标签页同步）
  lib/           # cn.ts / theme.ts / motion.ts / math.ts / tabKeyboard.ts
  components/    # ui/（基础无障碍原语）与 shell/（主题切换、Toast、备份弹窗、⌘K 命令面板）
  pages/         # PortalHome.tsx / SubjectWorkbench.tsx / workbenchTabs.ts
  features/      # learn/ / practice/ / labs/ / flashcards/ 通用复习引擎
  subjects/      # registry.ts / loader.ts 与各科目子目录 src/subjects/<id>/
  plugins/       # registry.ts 科目专属 Lab / Demo 动态插件注册表
scripts/         # validate-subjects.ts（双轨校验）、svg-raw-{register,loader}.mjs（.svg?raw 钩子）、test-storage.ts、extract-datasec.mjs
public/          # pwa-icon.svg 等静态资源
```

---

## 3. Skill 强制路由表

修改对应领域代码或开展验收前，**必须先读取对应 Skill 的 `SKILL.md`**：

| 任务领域 | 强制读取 Skill |
| --- | --- |
| 信息架构、无障碍（a11y）、交互审查 | `ui-ux-pro-max` |
| 三层 Token、亮暗双模式、科目主题、SVG 语义变量 | `design-system` |
| Tailwind v4 + Radix / shadcn 无障碍组件 | `ui-styling` |
| Motion 弹簧曲线、微交互、手势、`prefers-reduced-motion` | `ui-animation` |
| SVG 流程时间轴与复杂编排 | `gsap-scrolltrigger` |
| 浏览器渲染、亮暗模式与移动端视口验收 | `orca-cli` |

---

## 4. 视觉与动效硬性红线

1. **三层 Token 架构**：严格遵循 Primitive → Semantic → Component 分层（见 `src/styles/tokens.css`）；业务组件与 SVG **禁止硬编码浅色 hex**（如 `#FFFFFF`、`#F8F9FA`、`#0F172A` 等），必须引用语义变量（`--surface-*`、`--ink-*`、`--border-*`、`--accent-*`、`--status-*`、`--subject-*`、`--svg-*`）。
2. **零闪烁主题切换**：`index.html` `<head>` 内联阻塞脚本在首帧前读取 `localStorage.getItem('uestc_hub_theme')` 与 `prefers-color-scheme`，写入 `document.documentElement.dataset.theme`；运行时切换必须添加 `[data-theme-switching]`、强制回流并于下一帧移除。
3. **仅动画 GPU 合成属性**：位移与淡入淡出仅使用 `transform`、`opacity`；**禁止动画 `width` / `height` / `top` / `left`**，**禁止使用 `transition: all`**。
4. **Motion 约束**：禁止安装或导入 `framer-motion`，统一从 `motion/react` 导入；应用根部必须包裹 `<MotionConfig reducedMotion="user">`；SVG 变换必须作用于 `<g>` 并配合 `transform-box: fill-box; transform-origin: center`。
5. **减少动效与静音**：所有循环流动线在 `prefers-reduced-motion: reduce` 下通过 `animation-play-state: paused` 暂停；全站交互全程静音、无任何音频反馈。
6. **PWA 与离线可用**：静态构建必须通过 `base: process.env.VITE_BASE_PATH || './'` 保持相对路径兼容；字体/KaTeX/图标均随包本地化，不得依赖运行时外网 CDN。
7. **数学公式渲染规范**：所有数学上下标、指数、希腊字母与表达式（如 `S_c`、`S_start`、`w_m`、`λ_max`、`e^ε`、`2^10`）必须使用本地 KaTeX（`$$...$$` / `<MathFormula />`）或 SVG `<tspan>` 上下标排版；严禁在正文、表格、题库、闪卡、演练台、沙盒、命令面板或 SVG 中裸露 ASCII 数学记法，并由 `npm run verify:content` 强制门禁校验。

---

## 5. 多科目扩展 SOP 与数据契约

新增一门课程（如 `<id>` = `operating-systems`）须按以下步骤执行：

1. **目录划分**：新建 `src/subjects/<id>/`，导出符合 `SubjectContentBundle` 契约的模块集合：
   - `meta`（`SubjectMeta`）：课程元信息、主题色、`stats` 统计。
   - `modules`（`ModuleItem[]`）、`chapterRoadmap`（`Record<string, string>`）。
   - `knowledgePoints`（`KnowledgePoint[]`）、`detailedLectures`（`Record<string, DetailedLecture>`）、`lectureTables`（`Record<string, LectureTable[]>`）。
   - `hexAnnotations`（`Record<string, HexAnnotation>`，支持单卡片与多 `variants` 变体）。
   - `flowDiagrams`、`kpDiagrams`（`Record<string, SvgDiagramItem>`）与 `svgNodeDetails`（`Record<string, SvgNodeDetail[]>`）。
   - `questions`（`PracticeQuestion[]`）、`flashcards`（`FlashcardItem[]`）。
   - **独立 SVG 目录架构（新课推荐）**：将动态流程图与静态原理图分别拆分为 `src/subjects/<id>/diagrams/flow/*.svg` 与 `src/subjects/<id>/diagrams/kp/*.svg`，在 `diagrams*.ts` 中通过 `import ... from './diagrams/...svg?raw'` 静态导入原始文本；Node `tsx` 校验侧由 `scripts/svg-raw-register.mjs` 与 `scripts/svg-raw-loader.mjs` 提供 `.svg?raw` 加载钩子（兼容相对路径、`file://` URL、Windows 盘符路径及 `@/` 别名）。
   - **独立 SVG 硬性规范**：
     - 禁止包含 `<?xml` 或 `<!DOCTYPE` 前导声明；
     - 统一使用 `viewBox="0 0 760 H"`，首个可见元素为圆角背景 `<rect width="760" height="H" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>`；
     - 禁止 `<g transform="...translate...">`（全部采用绝对坐标，以兼容 `svgHotspotEngine.ts` 热点定位）；
     - `<defs>` 内 ID 必须带科目与考点前缀（如 `cm-kp02-arrow`），防止 `ChapterSummaryView` 同章多图 DOM 冲突；
     - 仅引用 `src/styles/tokens.css` 中定义的 23 个 `--svg-*` 语义变量，零硬编码 `#hex` 与 `rgb()/rgba()/hsl()/hsla()`；
     - `<text>` 内上下标必须使用 `<tspan>` 排版，零裸露 `_`/`^` 数学记法。
2. **登记清单与懒加载**：在 `src/subjects/registry.ts` 中登记课程元数据并切换 `status: 'active'`；在 `src/subjects/loader.ts` 中注册动态 `import()` 加载器，禁止静态全量打包所有课程内容。
3. **专属 Lab / Demo 插件**：课程专属交互实验或知识点内嵌演示统一在 `src/subjects/<id>/plugins/` 实现，并通过 `src/plugins/registry.ts` 的 `registerSubjectPlugins(subjectId, loader)` 延迟注册，避免通用框架耦合单科业务逻辑。
4. **内容强校验**：提交前运行 `npm run verify:content`（已通过 `npx tsx --import ./scripts/svg-raw-register.mjs scripts/validate-subjects.ts` 启动），通过 `src/schemas/subject.ts` 中的 Zod Schema 与外键完整性校验，并执行双轨源码兜底扫描（轨道 A 递归扫描全部 `diagrams*.ts` 零硬编码色值；轨道 B 若存在 `diagrams/` 子目录则递归扫描全部 `*.svg` 的色值、前导声明与 `<g>` `translate`）。
5. **存储隔离与迁移**：IndexedDB 数据库 `uestc_finals_hub_db` 按 `subjectId` 作为 `subjectProgress` 的主键命名空间严格隔离；任何持久化结构变更必须递增 `DB_VERSION` / `schemaVersion` 并在 `src/storage/db.ts` 编写兼容迁移分支，同步更新 `src/storage/backup.ts` 的导入导出 Zod Schema。

---

## 6. `/swarm` 多 Agent 协作规范

- **共享契约前置**：Wave 0 锁定 `src/types/`、`src/schemas/`、`src/styles/tokens.css`、`src/storage/`、`src/lib/`、`src/subjects/registry.ts` 与 `src/plugins/registry.ts`；后续并行 Author 仅消费契约，不得擅自破坏签名。
- **文件所有权互斥**：每个 Agent 必须在 brief 中明确独占文件列表，严禁两个 Agent 同时编辑同一文件。
- **工作区隔离**：同时修改代码或构建的 Author 使用 `workspace: "share"` 隔离副本；只读核查与验收使用 `workspace: "inherit"`。
- **合并前质量闸门**：合入 `main` 前必须逐项通过：
  1. `npm run typecheck`（退出码 0）
  2. `npm run verify:content`（退出码 0；Wave 0 脚手架阶段待脚本落地后强制启用）
  3. `npm run build`（退出码 0）
  4. `orca-cli` 浏览器亮暗双模式与移动端视口实机渲染验收，且确认无控制台报错与主题闪烁。
- **交接与清理**：仅在最终结果、阻塞或无下一接棒方时 `@coordinator`；完成集成后及时清理临时辅助 Agent。
