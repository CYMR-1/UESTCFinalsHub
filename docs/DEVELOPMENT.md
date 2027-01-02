# UESTCFinalsHub 开发与架构文档

本文档面向参与维护、扩展新课程或部署站点的开发者，记录项目的真实技术栈、目录结构、常用指令、多科目扩展流程与发布机制。

- **文档分工**：面向复习同学的功能与课程介绍见 [README.md](../README.md)；面向 AI Agent 的协作红线与开发规范见 [AGENTS.md](../AGENTS.md)；本文件聚焦人类开发、扩展与部署实践。

---

## 1. 技术栈与核心设计

- **构建与核心框架**：React 19 + TypeScript（`strict: true`，路径别名 `@/*` → `./src/*`）+ Vite 8 + `react-router-dom`（`HashRouter`，兼容相对路径与静态托管子路径）
- **视觉与主题系统**：Tailwind CSS v4（`@tailwindcss/vite`）+ Swiss Modernism 2.0 三层 CSS Token（亮暗双模式首帧零闪烁 + 科目主题覆写）
- **数学公式与离线支持**：本地打包 KaTeX（零外网 CDN 依赖）+ `vite-plugin-pwa`（`registerType: 'prompt'`，离线预缓存）
- **动效与交互原语**：`motion/react`（根部包裹 `<MotionConfig reducedMotion="user">`，禁止安装/导入 `framer-motion`）+ `gsap` / `@gsap/react`（SVG 流程时间轴）+ Radix UI + `cmdk` + `lucide-react`
- **数据校验与持久化**：Zod v4 运行时与构建期强校验 + IndexedDB（`idb`，数据库 `uestc_finals_hub_db`，不可用时降级 `localStorage`）+ `BroadcastChannel` 多标签页同步（`storage/sync.ts`），支持单科/全量 JSON 备份导入导出

---

## 2. 当前目录结构

```text
src/
  styles/         # tokens.css（三层 Token 与 23 个 --svg-* 语义变量）与 index.css
  types/          # subject.ts / storage.ts / plugins.ts 共享类型契约
  schemas/        # subject.ts（Zod v4 Schema 与外键引用完整性校验）
  storage/        # db.ts / progress.ts / backup.ts / sync.ts（按 subjectId 隔离与跨标签页同步）
  lib/            # cn.ts / theme.ts / motion.ts / math.ts / tabKeyboard.ts
  components/     # ui/（基础无障碍原语）与 shell/（主题切换、Toast、备份弹窗、⌘K 命令面板）
  pages/          # PortalHome.tsx / SubjectWorkbench.tsx / workbenchTabs.ts
  features/       # learn/ / practice/ / labs/ / flashcards/ 通用复习引擎、热点引擎与公式排版
  subjects/       # registry.ts / loader.ts 与 5 门活跃课程包：
                  #   data-security/ / netsec-attack/ / network-programming/
                  #   combinatorics/（独立 SVG 目录试点）/ xi-thought/
  plugins/        # registry.ts 科目专属 Lab / Demo 动态插件注册表
scripts/
  validate-subjects.ts   # 双轨内容门禁（Zod + 外键 + KaTeX + SVG 色值与坐标校验）
  svg-raw-register.mjs   # Node tsx 注册 .svg?raw ESM 加载钩子入口
  svg-raw-loader.mjs     # 拦截 .svg?raw 并以 UTF-8 字符串导出（兼容 @/ 与 Windows 路径）
  test-storage.ts        # 零依赖存储迁移、降级与多标签页同步回归测试
  extract-datasec.mjs    # 《数据安全》基线数据提取与 SVG Token 化脚本
.github/workflows/
  deploy-pages.yml       # GitHub Actions 校验构建与 GitHub Pages 自动部署流程
public/                  # pwa-icon.svg 等静态资源
```

---

## 3. 常用开发、校验与构建指令

```bash
npm install            # 安装依赖
npm run dev            # 启动本地开发服务器
npm run verify:content # 运行全量内容门禁（Zod、外键、KaTeX、裸数学记法与双轨 SVG 扫描）
npm run typecheck      # 运行 TypeScript 类型检查（tsconfig.json 与 tsconfig.node.json）
npm run test:storage   # 运行零依赖存储迁移与多标签页同步回归测试
npm run build          # 生成生产构建与 PWA Service Worker（输出至 dist/）
npm run preview        # 本地预览生产构建产物
```

- `npm run verify:content` 实际执行：
  `npx tsx --import ./scripts/svg-raw-register.mjs scripts/validate-subjects.ts`
- 构建 GitHub Pages 子路径产物时，需注入 `VITE_BASE_PATH`：
  - Linux / macOS / Git Bash：`VITE_BASE_PATH=/UESTCFinalsHub/ npm run build`
  - Windows PowerShell：`$env:VITE_BASE_PATH='/UESTCFinalsHub/'; npm run build`

---

## 4. 多科目扩展与独立 SVG 目录指南

新增一门活跃课程（如 `<id>` = `operating-systems`）时，建议按以下步骤接入：

1. **创建课程目录 `src/subjects/<id>/`**
   - `meta.ts`：纯元信息（`SubjectMeta`，不反向导入内容正文），包含开课学院、主题色、成绩构成与精确 `stats`。
   - 内容模块：导出符合 `SubjectContentBundle` 契约的 `modules`、`chapterRoadmap`、`knowledgePoints`、`detailedLectures`、`lectureTables`、`hexAnnotations`、`flowDiagrams`、`kpDiagrams`、`svgNodeDetails`、`questions`、`flashcards`，并由 `index.ts` 汇总导出。
2. **采用独立 SVG 目录架构（新课推荐，`combinatorics` 已试点落地）**
   - 动态流程图放于 `src/subjects/<id>/diagrams/flow/*.svg`，静态原理图放于 `src/subjects/<id>/diagrams/kp/*.svg`，在 `diagrams*.ts` 中通过静态 `import ... from './diagrams/...svg?raw'` 导入（Vite 构建期内联进课程分包，Node `tsx` 校验侧由 `scripts/svg-raw-{register,loader}.mjs` 透明接管）。
   - **6 条独立 SVG 硬性规范**：
     1. 禁止包含 `<?xml` 或 `<!DOCTYPE` 前导声明；
     2. 统一使用 `viewBox="0 0 760 H"`，首个可见元素为圆角背景 `<rect width="760" height="H" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border-soft)"/>`；
     3. 禁止 `<g transform="...translate...">`，全部图元采用绝对坐标以兼容 `svgHotspotEngine.ts` 热点定位；
     4. `<defs>` 内 ID 必须带科目与考点前缀（如 `cm-kp02-arrow`），防止 `ChapterSummaryView` 同章多图 DOM ID 冲突；
     5. 仅引用 `src/styles/tokens.css` 中定义的 23 个 `--svg-*` 语义变量，零硬编码 `#hex` 与 `rgb()/rgba()/hsl()/hsla()`；
     6. `<text>` 内上下标必须使用 `<tspan>` 排版，零裸露 `_`/`^` 数学记法。
3. **登记清单、懒加载与校验门禁**
   - 在 `src/subjects/registry.ts` 中直接引入 `./<id>/meta` 并设为 `status: 'active'`；
   - 在 `src/subjects/loader.ts` 中注册动态 `import()` 加载器，禁止在入口处静态全量打包课程内容；
   - 在 `scripts/validate-subjects.ts` 的 `ACTIVE_SUBJECT_TARGETS` 中纳入新课程。
4. **注册专属演练台 / 考点沙盒（可选）**
   - 在 `src/subjects/<id>/plugins/` 中实现并懒加载导出插件包，通过 `src/plugins/registry.ts` 的 `registerSubjectPlugins`（或默认映射）延迟注册。
5. **合并前验证**
   - 依次执行 `npm run verify:content`、`npm run typecheck`、`npm run test:storage` 与 `npm run build`，确保全部退出码为 `0`。

---

## 5. GitHub Pages 自动部署

仓库通过 [deploy-pages.yml](../.github/workflows/deploy-pages.yml) 实现自动化构建与发布：

- **触发方式**：推送至 `main` 分支，或在 GitHub Actions 手动触发 `workflow_dispatch`。
- **构建流水线**（`ubuntu-latest`，`node-version: "22"`）：
  1. `npm ci` 安装依赖；
  2. `npm run verify:content` 执行内容、公式与 SVG 门禁校验；
  3. `npm run typecheck` 执行 TypeScript 严格类型检查；
  4. `VITE_BASE_PATH=/UESTCFinalsHub/ npm run build` 构建静态产物并上传至 GitHub Pages。
- **线上地址**：`https://cymr-1.github.io/UESTCFinalsHub/`（配合 `HashRouter` 保证任意子路径刷新零 404）。

---

## 6. 本地只读对照基线说明

根目录下的 `code_artifact.html` 仅作为《数据安全》原始单文件对照基线保留在本地，已列入 `.gitignore`，**严禁修改、删除、暂存或提交入库**。如需从本地基线重新生成《数据安全》数据模块，可执行：

```bash
node scripts/extract-datasec.mjs
```

如需指定其他基线文件路径，可通过环境变量 `ARTIFACT_PATH` 传入。
