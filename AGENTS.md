# AGENTS.md

BLTH（Bilibili Live Tasks Helper）是基于 Vue 3 + Vite + vite-plugin-monkey + Element Plus + TypeScript 的用户脚本（Userscript），通过用户脚本管理器（Tampermonkey/Violentmonkey）运行在 Bilibili 直播页面（`https://live.bilibili.com/直播间号`），实现自动完成每日任务、观看体验优化和页面元素清理。

## 常用命令

```sh
npm run dev           # 启动 Vite 开发服务器并安装脚本（支持 HMR）
npm run build         # type-check 与 build+minify 并行
npm run type-check    # 仅 Vue TypeScript 类型检查
npm run lint          # ESLint + Stylelint 自动修复
npm run lint:check    # 并行运行 ESLint 和 Stylelint，仅检查
npm run format        # 使用 Prettier 格式化 src/
npm run format:check  # 使用 Prettier 检查 src/ 的代码格式
npm run docs:check    # 使用 markdownlint-cli2 检查 Markdown 文档
npm run docs:fix      # 使用 markdownlint-cli2 自动修复 Markdown 文档
npm run preview       # 打开提供编译产物安装链接的本地预览网页
```

提交前需通过 `lint:check`，`format:check`，`docs:check` 和 `build`。无自动化测试。

## 架构

### 模块系统

所有模块继承 `src/modules/BaseModule.ts`，由 `src/stores/useModuleStore.ts` 管理生命周期。

模块分两类：

- **默认模块**（`src/modules/default/`）：做准备工作，如基础数据获取，先于大多数功能模块加载
- **功能模块**：实现具体业务逻辑，如完成每日任务

### 内部库

位于 `src/library/`，每个子目录对应一个库。

### 配置持久化

`src/library/storage/` 通过 `GM_setValue`/`GM_getValue` 存取配置。

### 多标签页安全

脚本分三类：`Main`，`SubMain`，`Other`。同时打开多个直播间页面时，`src/stores/useCacheStore.ts` 会选出唯一 `Main` 脚本，避免部分模块重复加载。

## 分支

- `master`：发布分支。合并来自 `dev` 的 PR 后触发 GitHub Actions 自动构建并创建 Release
- `dev`：开发分支。日常开发基于 `dev`，普通 PR 合并到 `dev`；发布通过 `dev` 合并到 `master` 完成。

## 规范

- `src/library/bili-api/` 中的 API 必须有详细的请求/响应类型定义
- 路径别名 `@/` 映射到 `src/`
- 代码中的 import 语句一律省略 TypeScript 文件扩展名（`.ts`、`.d.ts`）和目录的 `/index` 后缀
- Commit message 使用约定式提交格式

## 易踩坑点

- 新增第三方库须写进 `vite.config.ts` 的 `externalGlobals`/`externalResource` 中，通过 `@require`/`@resource` 引入，不打包进脚本
- 调试早期模块（`runAt = 'document-start'`）时 dev 模式注入太晚，请用 `npm run build` 的产物测试

## Fork 定制架构与上游同步说明（FangDingli/BLTH）

本仓库是 `andywang425/BLTH` 的 Fork，维护以下两个发布分支（版本号均与上游对齐）：

- **`master`（界面优化 + 表情包版）**：
  - 独立 UI 位于 `src/ui/`，按需打包 `element-plus`（`src/ui/theme/elementPlus.ts`），复用上游 `src/assets/css/element-dark-css-vars.css` 同步 B 站明暗主题；
  - 通过 `vite.config.ts` 的 `resolve.alias` 与 `tsconfig.app.json` 的 `paths` 将 `lodash` 透明映射至 `src/shims/lodash.ts`，外部 `@require` 仅保留 `ajax-hook`、`vue`、`pinia`、`luxon`、`crypto-js` 五个核心库；
  - 上游原版 `src/components/`、`src/App.vue`、`src/types/vue.d.ts` **保持零改动**（并在 `tsconfig.app.json`、`eslint.config.ts`、`stylelint.config.mjs` 中排除），用于合并上游时避免冲突及通过 `git diff` 发现上游新增开关；
  - 扩展存储与表情包发送逻辑完全收敛在 `src/extensions/`（独立油猴存储键 `blth_ext`），对上游核心代码仅在 `danmuTask.ts`、`lightTask.ts` 保留最小调用钩子。
- **`classic`（原版界面 + 表情包版）**：
  - 完整保留原作者原版 UI（`src/components/`）与原版全量 CDN 依赖；
  - 仅合入 `src/extensions/`、`danmuTask.ts`/`lightTask.ts` 钩子、`src/main.ts` 的 `useExtStore(pinia)` 初始化，以及 `src/components/LiveTasks.vue` 中的两个「弹幕模式」选择器。

### 双目标构建命令

- `npm run build`：生成公开版（`master` 通过 GitHub `master/dist/` 分发并自动注入指向该目录的 `@updateURL`/`@downloadURL`；`classic` 上传 GreasyFork 故不输出 `@updateURL`/`@downloadURL`，上传未压缩的 `dist/bilibili-live-tasks-helper.user.js`；均包含全部 18 条直播间 `@match`）。
- `npm run build:upstream`：生成作者个人自用版（`@updateURL`/`@downloadURL` 指向 `andywang425/BLTH` 以便第一时间感知上游发版；`@match` 仅匹配 `*://live.bilibili.com/3783846*`）。

### 同步上游的专用约束与 Skill

当用户要求同步上游原作者新版本时，请先阅读并使用专用 Skill [`.agents/skills/blth-sync-upstream/SKILL.md`](.agents/skills/blth-sync-upstream/SKILL.md)，严格遵守以下易踩坑点：

- **禁止在 `src/main.ts` 使用顶层 `await`**：`master` 分支按需打包 `element-plus` 时 Vite/Rolldown 会将入口包进同步 `__commonJSMin` 包装器，必须保持 `async function bootstrap()` 包裹 `await waitForMoment(...)`；
- **禁止给 `ElDialog` 硬编码 `:z-index`**：否则会导致弹窗内 `ElSelect` 下拉弹层被压在遮罩下方；弹窗内 `ElSelect` 建议保留 `:teleported="false"`；
- **检查上游新增的 `lodash` 方法**：若上游新提交在 `src/modules/`、`src/library/`、`src/stores/` 中调用了新的 `_.xxx` 方法，须同步补齐到 `src/shims/lodash.ts`；
- **双 worktree 并行目录约定**：本地优先使用同级 Git worktree 同时维护两分支（主目录 `master` + 同级目录 `../BLTH-classic` 对应 `classic`），各自保留独立的 `node_modules` 与 `dist/`，无需切分支重装依赖；若新环境中未挂载 worktree，切换 `master` 与 `classic` 后需先执行 `npm install`（或 `npm ci`）。
