---
name: blth-sync-upstream
description: Synchronize upstream andywang425/BLTH releases into both maintained fork branches (master and classic), reconcile UI/lodash/emoticon hooks, and verify builds. Invoke whenever the user asks to sync upstream BLTH updates.
---

# BLTH 上游同步流程（`andywang425/BLTH` → `master` & `classic`）

本仓库（`FangDingli/BLTH`）维护两个基于上游 `andywang425/BLTH` 的发布分支，且版本号严格对齐上游：

- `master`：**界面优化 + 表情包弹幕版**（独立 `src/ui/`、按需 `element-plus`、`src/shims/lodash.ts`、`src/extensions/`）
- `classic`：**原版界面 + 表情包弹幕版**（保留原版 `src/components/` 与全量 CDN 依赖，仅集成 `src/extensions/` 表情包功能）

Git 远端约定：

- `origin`：`https://github.com/andywang425/BLTH.git`（上游原作者）
- `fork`：`https://github.com/FangDingli/BLTH.git`（个人 Fork）

## 执行步骤

### 1. 拉取并检查上游变更

1. 确认工作区干净（`git status`）。
2. 执行 `git fetch origin --tags`。
3. 查看上游新增提交与涉及文件：
   - `git log --oneline --stat HEAD..origin/master`
   - 重点关注 4 类变更：
     1. `src/modules/`、`src/library/`、`src/stores/`、`src/types/`（后端核心改动）
     2. `src/components/`、`src/App.vue`、`src/library/help-info/`（上游 UI 新增/修改的开关或文案）
     3. `package.json`（版本号与依赖变化）
     4. `danmuTask.ts`、`lightTask.ts`（与本分支表情包钩子的交集）

### 2. 同步 `master` 分支（界面优化版）

1. 切换到 `master` 并合并上游：`git checkout master && git merge origin/master`。
2. **排查 `lodash` 兼容层**：
   - 检查上游变更是否引入了新的 `_.xxx` 调用（`git diff HEAD~1 -- src/modules src/library src/stores`）。
   - 如有新增方法，在 `src/shims/lodash.ts` 中补齐实现与导出。
3. **同步上游新增 UI 开关**：
   - 执行 `git diff HEAD~1 -- src/components src/App.vue src/types/storage.ts`。
   - **不要修改 `src/components/` 与 `src/App.vue`**（保持与上游完全一致以维持零冲突合并）；若上游新增或变更了配置项，将其同步到 `src/ui/views/` 对应视图中。
4. **校验核心不变量**：
   - 确认 `src/modules/dailyTasks/liveTasks/medalTasks/danmuTask.ts` 和 `lightTask.ts` 中的 `emoticonHelper.sendForTask(...)` 钩子未被破坏。
   - 确认 `src/main.ts` 保持 `async function bootstrap()`（**严禁顶层 `await`**，避免 Vite/Rolldown CJS 包装导致 `ReferenceError: await is not defined`）。
   - 确认 `vite.config.ts` 中公开版 `@updateURL`/`@downloadURL` 指向 `raw.githubusercontent.com/FangDingli/BLTH/master/dist/`，且 `build:upstream` 的 `@match` 为 `['*://live.bilibili.com/3783846*']`。
5. **安装依赖并全套验证**：
   - 若 `package.json` / `package-lock.json` 有变化，确保仅保留 `master` 所需依赖（`ajax-hook`、`crypto-js`、`element-plus`、`luxon`、`pinia`、`vue`），无 `vue-draggable-plus`、`hotkeys-js`、`lodash`；必要时执行 `npm install`。
   - 依次通过：
     - `npm run lint:check`
     - `npm run format:check`
     - `npm run docs:check`
     - `npm run build`
     - `node --check dist/bilibili-live-tasks-helper.user.js`
     - `node --check dist/bilibili-live-tasks-helper.min.user.js`

### 3. 同步 `classic` 分支（原版界面 + 表情包版）

1. 先检查 `git worktree list`：
   - **若已挂载同级 worktree（如 `../BLTH-classic`）**：直接进入该目录执行 `git merge origin/master`，无需在主目录切分支或重装依赖；
   - **若未挂载 worktree**：在主目录执行 `git checkout classic && git merge origin/master`，并执行 `npm install` 同步 `classic` 依赖。
2. 如 `master` 上对 `src/extensions/` 有修复或改进，一并同步到 `classic`（`git checkout master -- src/extensions`）。
3. 解决 `src/components/LiveTasks.vue`（如有冲突），保留「点亮熄灭勋章」和「发弹幕」两个任务的「弹幕模式」`el-select` 控件；确认 `src/main.ts` 调用了 `useExtStore(pinia)`。
4. 确认 `vite.config.ts` 维持原版 `externalGlobals` / `externalResource`，同时公开版无 `@updateURL`/`@downloadURL`、`build:upstream` 的 `@match` 为 `['*://live.bilibili.com/3783846*']`。
5. **全套验证**：
   - 若上游更新了 `package.json` 依赖则执行 `npm install`（或 `npm ci`）。
   - 依次通过：
     - `npm run lint:check`
     - `npm run format:check`
     - `npm run docs:check`
     - `npm run build`
     - `node --check dist/bilibili-live-tasks-helper.user.js`
     - `node --check dist/bilibili-live-tasks-helper.min.user.js`

### 4. 收尾与发布提醒

- 若使用单目录切换方式，请切回 `master` 并运行 `npm install` 让主目录保持 `master` 就绪状态；若使用双 worktree，两目录的 `dist/bilibili-live-tasks-helper.user.js` 已分别对应两个版本，互不覆盖。
- 两个分支的 `dist/` 均跟踪公开构建产物（`npm run build`）以供 GitHub 直装，同步完成后请务必确认提交的是公开版产物（切勿提交 `build:upstream` 的自用产物），并用 `git add -f dist/` 更新。
- 按需提醒用户：
  - `classic` 分支公开上传 GreasyFork 请使用**未压缩**的 `dist/bilibili-live-tasks-helper.user.js`（不可上传 `.min.user.js`）；
  - `master` 分支仅通过 GitHub `dist/` 直链或自行构建分发，不上架 GreasyFork；
  - 个人自用接收原作者发版提醒请执行 `npm run build:upstream`（不要提交覆盖仓库内的公开 `dist/`）。
- 除非用户明确要求，不要自动 `git push`。
