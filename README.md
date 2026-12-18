<div align="center">
    <img alt="BLTH logo" src="https://raw.githubusercontent.com/andywang425/BLTH/master/images/logo.min.svg" width="150">
</div>

<h1 align="center">Bilibili Live Tasks Helper（表情包弹幕版）</h1>

> 本项目基于原作者 [andywang425](https://github.com/andywang425) 开发的 [andywang425/BLTH](https://github.com/andywang425/BLTH)（MIT 协议）进行二次开发与优化。
> 衷心感谢原作者构建了极其稳健的核心任务架构、B 站 API 封装与持续维护！本项目保留上游核心任务引擎，提供「界面优化版（`master`）」与「原版界面版（`classic`）」两个分支，均内置表情包弹幕发送功能，供用户按需选择。

# 版本分支对比

本仓库维护两个并行的发布分支，均与上游版本号保持对齐：

| 分支 | 定位 | 发布渠道 | 核心特性 |
| --- | --- | --- | --- |
| **[`master`（界面优化版）](https://github.com/FangDingli/BLTH/tree/master)** | 界面与依赖全面重构 | GitHub `dist/` 直装或自行构建（未上架 GreasyFork） | 表情包三档模式切换 + 统一粉丝牌管理中心（虚拟滚动 / 全量排名 / B 站主页按钮 / 无损黑白名单切换）+ 统一弹幕池 + Element Plus 按需打包与依赖瘦身 |
| **[`classic`（原版界面版）](https://github.com/FangDingli/BLTH/tree/classic)** | 保留原作者原汁原味界面 | GreasyFork（推荐）+ GitHub `dist/` 直装 | 完全沿用原版控制面板、名单弹窗与 CDN 依赖方式，仅新增「点亮熄灭勋章」与「发弹幕」的表情包发送与三档模式切换 |

# 相对原版的优化内容

1. **表情包弹幕发送与独立模式切换（`master` & `classic` 均支持）**
   - 「点亮熄灭勋章」与「发弹幕」两个任务均支持发送直播间表情包，并可各自独立切换三种模式：
     - **优先表情包（失败回退文字）**：优先随机发送当前直播间已解锁的房间专属表情 / UP 主大表情，其次使用通用表情；若无可用表情或发送失败，自动回退发送文字弹幕。
     - **仅表情包**：仅发送可用表情包，不发送普通文字弹幕。
     - **仅文字弹幕**：与原版行为完全一致。
2. **统一粉丝牌管理中心与高性能排序（`master` 界面优化版）**
   - 将原版分散在 4 个直播任务中的「编辑名单」与黑白名单开关整合为一个统一的粉丝牌矩阵管理弹窗，一屏管理所有勋章的 `点亮 / 点赞 / 弹幕 / 观看` 启用状态。
   - 支持按主播昵称、勋章名、房间号、UID 快速搜索，以及按状态筛选（全部 / 已点亮 / 未点亮 / 直播中 / 已启用）、作用于当前筛选结果的列级批量全选，每行均附直播间与 B 站个人空间快捷入口。
   - 支持点击表头模式标签在「白名单 / 黑名单」间**无损切换**（自动转换底层名单并保留所有已勾选状态）。
   - 移除原版在粉丝牌较多时容易卡顿的 `el-table` + 拖拽排序，改用**轻量虚拟滚动列表 + 全量排名控制（每行均支持点击 `#序号` 输入目标排名直达、上移/下移、一键移至第 1 位）+ 一键预设规则重排**（B 站默认 / 等级升降序 / 直播中优先）。
3. **统一文字弹幕池管理（`master` 界面优化版）**
   - 整合「点亮熄灭勋章」与「发弹幕」两个文字弹幕池于同一弹窗内，支持行内快速新增、修改与删除。
4. **依赖瘦身与更快加载（`master` 界面优化版）**
   - 彻底移除全量 Element Plus 外部 CDN（JS + 350KB 全局 CSS）、`@element-plus/icons-vue`、`vue-draggable-plus`、`hotkeys-js` 与 `lodash` 外部依赖。
   - 改为 **Element Plus 按需打包** + 内联轻量 SVG 图标 + 零依赖 `lodash` 兼容层；脚本外部 `@require` 从 10 个缩减为 5 个核心运行时库，且不再引入任何外部 `@resource` CSS，同时保持自动跟随 B 站浅色 / 深色主题。
5. **与上游解耦的架构**
   - 表情包模块与独立 UI 收敛在独立目录，最大限度减少对上游核心任务模块的侵入，便于第一时间同步原版对 B 站接口与风控策略的修复。

# 环境要求

- 浏览器：推荐使用 Chrome、Edge 或 Firefox。
- 用户脚本管理器：推荐使用 [Tampermonkey](https://www.tampermonkey.net) 或 [Violentmonkey](https://violentmonkey.github.io)。

# 安装

请先阅读[最终用户许可协议](https://github.com/andywang425/BLTH/blob/master/EULA.md)。

| 版本 | 安装方式 | 备注 |
| --- | --- | --- |
| **原版界面 + 表情包版（`classic` 分支）** | [GreasyFork 安装（推荐）](https://greasyfork.org/zh-CN/scripts/584769-blth-%E8%A1%A8%E6%83%85%E5%8C%85%E5%BC%B9%E5%B9%95%E7%89%88) / [GitHub 压缩版](https://raw.githubusercontent.com/FangDingli/BLTH/classic/dist/bilibili-live-tasks-helper.min.user.js) / [GitHub 未压缩版](https://raw.githubusercontent.com/FangDingli/BLTH/classic/dist/bilibili-live-tasks-helper.user.js) | GreasyFork 安装支持后台自动更新 |
| **界面优化 + 表情包版（`master` 分支）** | [GitHub 压缩版（推荐）](https://raw.githubusercontent.com/FangDingli/BLTH/master/dist/bilibili-live-tasks-helper.min.user.js) / [GitHub 未压缩版](https://raw.githubusercontent.com/FangDingli/BLTH/master/dist/bilibili-live-tasks-helper.user.js) | 因按需内联打包 Element Plus 未上架 GreasyFork，可直接点击直链添加到脚本管理器，或下载源码自行构建 |
| **原作者原版（`andywang425/BLTH`）** | [原版 GreasyFork](https://greasyfork.org/zh-CN/scripts/406048-bilibili-live-tasks-helper) / [原版 GitHub Releases](https://github.com/andywang425/BLTH/releases) | 无表情包弹幕功能 |

- 点击上方的 GitHub 直链后，若浏览器已安装 Tampermonkey / Violentmonkey，将自动弹出脚本安装界面；若只打开了源码页面，复制全部内容到脚本管理器中新建脚本保存即可。
- 如果你是在 GreasyFork 上看到的这份说明，直接点击页面上的安装按钮即可安装原版界面 + 表情包版；如需体验界面优化版（统一粉丝牌管理中心、全量排名排序与依赖瘦身），请点击上方 `master` 分支的 GitHub 直链安装或克隆仓库自行构建。

# 使用

在用户脚本管理器中启用脚本，登录 Bilibili 后打开任意 B 站直播间，即可在直播画面左侧看到控制面板。

- 隐藏/显示控制面板：点击位于直播画面上方的蓝底白字按钮即可开/关控制面板，也可以使用快捷键 `alt+b`。
- 展开/收起侧边栏：点击控制面板左上角按钮展开/收起左侧菜单。
- 点击各项功能旁的蓝色 `i` 图标可查看详细说明。
- 部分功能右侧会显示今日任务状态图标：
  - ✔：该任务已完成；鼠标悬停后图标变为刷新符号，点击可手动重新运行。
  - ❌：执行过程中发生错误导致任务未能完成。
  - 旋转图标：任务正在执行中。
  - 无图标：该功能不显示状态、未开启或正在等待下一次运行周期。
- 开启某项功能后如需立即生效，请刷新页面（注意刷新会中断当前正在运行中的任务）。
- 同时打开多个直播间时，每日任务仅在首个主标签页生效以防重复执行；体验优化与移除元素模块会在所有直播间生效。
- 每日任务周期为每天 00:05 至次日 00:05。
- 控制台日志：按 `ctrl+shift+j` 打开浏览器控制台，筛选以 `BLTH` 开头的日志即可查看详细运行信息。

# 兼容性

继承原版 [BLTH](https://github.com/andywang425/BLTH) 的兼容性设计，可与 [Bilibili Evolved](https://github.com/the1812/Bilibili-Evolved) 和 [bilibili 直播净化](https://greasyfork.org/zh-CN/scripts/21416-bilibili%E7%9B%B4%E6%92%AD%E5%87%80%E5%8C%96) 同时正常运行。

# 反馈

- 本分支新增特性（表情包弹幕、统一粉丝牌管理、轻量 UI 等）相关问题或建议，请到本仓库 [Issues](https://github.com/FangDingli/BLTH/issues) 反馈。
- 若为原版通用功能或 B 站接口变动问题，也可关注上游仓库 [andywang425/BLTH](https://github.com/andywang425/BLTH/issues)。

# 构建说明

切换分支后请先确保依赖一致（`master` 与 `classic` 依赖不同，切换分支后建议执行 `npm install`）：

```sh
git checkout master     # 界面优化 + 表情包版
# 或
git checkout classic    # 原版界面 + 表情包版

npm install             # 按当前分支安装依赖
npm run dev             # 启动开发服务器
npm run build           # 构建公开版（产出位于 dist/ 目录）
npm run build:upstream  # 构建个人自用版（更新检测指向上游原版，仅匹配指定直播间）
```

# 许可证

本项目沿用原项目 [MIT](https://github.com/FangDingli/BLTH/blob/master/LICENSE) 许可证开源。

# 鸣谢

- **特别鸣谢原作者 [andywang425](https://github.com/andywang425) 及原项目 [andywang425/BLTH](https://github.com/andywang425/BLTH)**，本项目的核心自动任务引擎、B 站 API 封装与多标签页调度机制均源自原项目。
- 同时感谢以下开源项目：
  - [Vue](https://github.com/vuejs/core)
  - [vite-plugin-monkey](https://github.com/lisonge/vite-plugin-monkey)
  - [element-plus](https://github.com/element-plus/element-plus)
  - [pinia](https://github.com/vuejs/pinia)
  - [luxon](https://github.com/moment/luxon)
  - [crypto-js](https://github.com/brix/crypto-js)
  - [ajax-hook](https://github.com/wendux/ajax-hook)
  - [bilibili-API-collect](https://github.com/SocialSisterYi/bilibili-API-collect)

# 更新日志

上游核心更新日志请查看 [CHANGELOG](https://github.com/andywang425/BLTH/blob/master/CHANGELOG.md)。
