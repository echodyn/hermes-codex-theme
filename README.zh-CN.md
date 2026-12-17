# Codex Workspace

[English](README.md) · **简体中文**

[下载主题](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace.zip) · [全部版本](https://github.com/echodyn/hermes-codex-theme/releases) · [MIT](LICENSE)

为 Hermes Agent Desktop 和 Webapp 设计的非官方 Codex 风格主题。主题可跟随系统切换明暗模式，提供居中对话布局、更易读的执行记录、代码高亮和文件 Diff 配色。安装只需一个插件文件。

| [浅色预览](previews/light.png) | [深色预览](previews/dark.png) |
| --- | --- |
| ![浅色对话与代码块](previews/light.png) | ![深色对话与代码块](previews/dark.png) |

[查看 390px 窄屏预览](previews/activity-phone.png) · [展开工具详情](previews/activity-expanded.png) · 界面截图来自独立测试会话，使用本地模拟数据。

## 快速安装

需要 Hermes Agent 1.0.0 或更高版本。以下两种方式任选一种。所有版本共用一个主题 ID，如果之前手动安装过，改用 Hermes 安装前请先把手动安装的文件夹移出 `desktop-plugins`。

**通过 Hermes 安装** · 打开「Hermes Market → 插件」（部分界面显示为「技能与工具 → 插件」）。如果目录中已显示 **Codex Workspace**，选择作者为 **echodyn** 的条目。也可选择「从 Git 安装」，粘贴 `https://github.com/echodyn/hermes-codex-theme`，核对桌面插件信息后安装。这种方式安装的是保留原版侧栏标志的默认版。

**手动安装** · 下载[默认版 ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace.zip) 或下方任一标志版。解压后把整个 `codex-workspace` 文件夹放入 `~/.hermes/desktop-plugins/`。最终路径应为 `~/.hermes/desktop-plugins/codex-workspace/plugin.js`。也可以[单独下载 plugin.js](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/plugin.js) 放到这个位置。若设置了 `HERMES_HOME`，用该目录替换 `~/.hermes`。

**启用主题** · 在 Desktop 命令面板执行 `Reload desktop plugins`，或重新打开应用。在「设置 → 外观 → 高级 → 主题」选择 **Codex Workspace**，颜色模式选「自动」。使用 `hermes webapp` 时，将插件安装在运行 Webapp 的主机上。刷新浏览器并在网页中选择一次主题。

通过 Hermes 安装的版本可在「插件」页中管理。手动安装的版本，更新时替换 `plugin.js` 并重新加载。卸载时先换回内置主题，再通过 Hermes 移除插件，或将手动安装的文件夹移出 `desktop-plugins`。

## 插件的运行行为

插件运行时只通过 Desktop SDK 的 `THEMES_AREA` 注册主题。选择主题后，限定作用范围的 `customCSS` 会调整对话、执行步骤、代码和输入框的样式。插件不会自行切换主题或改写偏好设置。它没有 Python 后端、智能体工具或钩子，不联网、不收集遥测数据、不读写文件或凭据，也不执行命令、启动后台进程或自行更新。

## 对话与执行记录

| [调整前](previews/activity-before.png) | [调整后](previews/activity-light.png) | [深色模式](previews/activity-dark.png) |
| --- | --- | --- |
| ![原执行记录](previews/activity-before.png) | ![新版执行记录](previews/activity-light.png) | ![深色执行记录](previews/activity-dark.png) |

以上截图来自 Hermes Webapp 1.0.6 的同一段模拟对话。默认缩放下，执行步骤使用 14px 字号、22px 行高和 12px 间隔。紧凑模式下间隔为 8px。展开工具时详情可自然增高。正文行高为 1.7，执行过程与回复之间留出 24px。

可在 [src/custom.css](src/custom.css) 的 `aui_thread-content` 规则中调整 `--scaffold-block-gap`（步骤间隔）、`--turn-block-gap`（步骤与回复间隔）和 `--paragraph-gap`（段间距）。这些设置随构建应用到默认版和全部四款标志版。

## 替换左上角标志

在新界面中，左上角的标志同时是收起和展开侧栏的按钮。以下四个版本保留了按钮操作和明暗配色。它们使用同一个主题 ID，一次只装一份。系统应用图标和智能体头像保持原样。

| 版本 | 浅色实测 | 深色实测 |
| --- | --- | --- |
| [01 叠页 · ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-01-planes.zip) | ![叠页浅色](previews/logos/logo-light-01.png) | ![叠页深色](previews/logos/logo-dark-01.png) |
| [02 旋花 · ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-02-bloom.zip) | ![旋花浅色](previews/logos/logo-light-02.png) | ![旋花深色](previews/logos/logo-dark-02.png) |
| [03 潮汐 · ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-03-tide.zip) | ![潮汐浅色](previews/logos/logo-light-03.png) | ![潮汐深色](previews/logos/logo-dark-03.png) |
| [04 回环 · ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-04-weave.zip) | ![回环浅色](previews/logos/logo-light-04.png) | ![回环深色](previews/logos/logo-dark-04.png) |

也可从本地仓库直接安装。在项目根目录执行以下命令切换到叠页。想用其他款式，将 `01` 换成对应编号。

```sh
mkdir -p "${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/codex-workspace"
cp dist/logos/01/plugin.js "${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/codex-workspace/plugin.js"
```

恢复默认羽翼时，复制原版插件。

```sh
cp dist/codex-workspace/plugin.js "${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/codex-workspace/plugin.js"
```

每次复制后，在 Desktop 的命令面板执行 `Reload desktop plugins`，或退出后重新打开应用。Webapp 刷新页面即可。主题名称仍是 **Codex Workspace**。

## 修改和构建

编辑主题需要 Node.js 20 或更高版本和 npm。直接使用 [dist](dist/) 里的插件无需安装开发依赖。

```sh
npm ci
npm run build
npm test
```

| 文件 | 修改内容 |
| --- | --- |
| [src/theme.yaml](src/theme.yaml) | `colors` 浅色、`darkColors` 深色、`typography` 系统字体和行高。颜色使用带引号的六位十六进制值。 |
| [src/custom.css](src/custom.css) | 默认 48rem 阅读宽度、侧栏密度、18px 消息气泡、22px 输入框、12px 代码块及 Diff 配色。 |
| [src/plugin.js](src/plugin.js) | Hermes SDK 注册模板。构建时内联配色和 CSS，生成单个 ESM 文件。 |
| [src/logo.css](src/logo.css) 和 [logos](logos/README.zh-CN.md) | 仅供四款可选版本使用。构建时将各自的 SVG 内嵌为 CSS 遮罩，颜色跟随主题。无需额外复制图片。 |

构建时会把同一份默认版插件写入供 Hermes 安装的 [desktop/plugin.js](desktop/plugin.js) 和供手动安装的 [dist/codex-workspace/plugin.js](dist/codex-workspace/plugin.js)。[plugin.yaml](plugin.yaml) 是插件清单，`src/theme.yaml` 中的色板只用于构建。Hermes 1.0.0 的[普通皮肤转换器](https://github.com/NousResearch/hermes-agent/blob/main/apps/desktop/src/themes/skin.ts)会将同一套颜色填入两个模式，本项目通过 [DesktopTheme](https://github.com/NousResearch/hermes-agent/blob/main/apps/desktop/src/themes/types.ts) 提供两套独立配色。

CSS 的每条选择器从 `:root` 开始。构建时自动加上 `[data-hermes-theme="codex-workspace"]`，深色规则使用 `:root.dark`。优先修改 Hermes 现有变量，保留用户自选字体、文字缩放和宽屏阅读设置。构建工具会补齐派生颜色，检查明暗方向、正文和常用前景色组合的 4.5:1 对比度，并拒绝全局选择器、外部资源引用和无效 CSS 结构。

## 兼容性和复查

在 Hermes Agent 1.0.0 和 1.0.6 的全新界面上测试过。经典界面共享基础配色，布局可能不同。CLI、TUI 和旧版 `hermes dashboard` 不在适配范围内。

Hermes 升级后，优先复查依赖 `data-slot` 和 `portal-` 类名的局部样式。这些组件选择器可能随版本调整。插件不通过 JavaScript 查询或修改界面结构。

- 在两端分别检查自动明暗切换、手动切换和重新加载。换回内置主题后，原有文字、背景和圆角应恢复。
- 对照预览检查中文、行内代码、长标识符、代码块横向滚动、工具展开和增删行。窄屏下正文应换行，输入框和发送按钮应可用。
- 使用键盘检查输入框、发送和审批控件的焦点。检查缩放、分栏以及宽屏阅读偏好是否仍然生效。

参考 [Desktop Plugin SDK](https://hermesagent.com/docs/developer-guide/desktop-plugin-sdk) 和 [Webapp 插件加载方式](https://hermesagent.com/docs/user-guide/desktop)。

## 许可证

项目采用 [MIT 许可证](LICENSE)。这是独立的社区主题，与 OpenAI 和 Nous Research 均无官方关联。
