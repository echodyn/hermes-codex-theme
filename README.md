# Codex Workspace

**English** · [简体中文](README.zh-CN.md)

[Download theme](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace.zip) · [All releases](https://github.com/echodyn/hermes-codex-theme/releases) · [MIT](LICENSE)

Codex Workspace is a Codex-inspired theme for Hermes Agent Desktop and Webapp. It follows your system color scheme, centers the conversation, and gives tool calls more space. It includes syntax highlighting and colors for file diffs. The entire theme fits in a single plugin file.

| [Light](previews/light.png) | [Dark](previews/dark.png) |
| --- | --- |
| ![Conversation and code in light mode](previews/light.png) | ![Conversation and code in dark mode](previews/dark.png) |

[390 px window](previews/activity-phone.png) · [Expanded tool output](previews/activity-expanded.png) · Screenshots show a local test session with simulated responses.

## Install

Use Hermes Agent 1.0.0 or later. Choose one installation method. If you already have a manual copy, move it out of `desktop-plugins` before installing through Hermes. All variants share the same theme ID.

**Through Hermes** · Open **Hermes Market → Plugins** (also called **Capabilities → Plugins**). If **Codex Workspace** is available in the catalog, select the entry by **echodyn**. You can also choose **Install from Git** and paste `https://github.com/echodyn/hermes-codex-theme`. Review the Desktop plugin and install it. This installs the default theme with the original sidebar icon.

**Manual install** · Download the [default ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace.zip) or one sidebar variant below. Extract the `codex-workspace` folder into `~/.hermes/desktop-plugins/`. The final path should be `~/.hermes/desktop-plugins/codex-workspace/plugin.js`. You can also place the [single JavaScript file](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/plugin.js) there directly. If you use a custom `HERMES_HOME`, substitute that directory for `~/.hermes`.

**Select the theme** · Run `Reload desktop plugins` in the Desktop command palette or reopen Hermes. Choose **Codex Workspace** under **Settings → Appearance → Advanced → Theme** and set the color mode to **System**. For `hermes webapp`, install on the host running Webapp, refresh the page, and select the theme in the browser.

Manage installations made through Hermes in the **Plugins** tab. For manual updates, replace `plugin.js` and reload. To uninstall, switch back to a built-in theme and remove the plugin through Hermes or move the manual folder out of `desktop-plugins`.

## What the plugin does

The only runtime action is registering a theme through the Desktop SDK's `THEMES_AREA`. Its scoped `customCSS` styles the conversation, tool rows, code and composer while the theme is selected. It never selects itself or changes your preferences. It has no Python backend, agent tools, hooks, network calls, telemetry, file or credential access, shell commands, background processes or self-updater.

## Conversations and tool calls

| [Before](previews/activity-before.png) | [After](previews/activity-light.png) | [Dark mode](previews/activity-dark.png) |
| --- | --- | --- |
| ![Original activity list](previews/activity-before.png) | ![Updated activity list](previews/activity-light.png) | ![Updated activity list in dark mode](previews/activity-dark.png) |

These screenshots show the same conversation in Hermes Webapp 1.0.6. At default zoom, each step uses 14 px text with a 22 px line height. Steps are 12 px apart, or 8 px in compact mode. Expanded steps grow to fit their contents. Replies start 24 px below the activity list and use a line height of 1.7.

To adjust the spacing, find `aui_thread-content` in [src/custom.css](src/custom.css). Change `--scaffold-block-gap` for the space between steps, `--turn-block-gap` for the space before a reply, and `--paragraph-gap` for the space between paragraphs. Rebuilding applies your changes to all five variants.

## Sidebar variants

The mark in the upper left doubles as the sidebar toggle. Each ZIP includes the complete theme with a different mark. All variants share the same theme ID, so install one at a time. The app icon and agent avatars stay the same.

| Download | Light | Dark |
| --- | --- | --- |
| [01 Planes · ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-01-planes.zip) | ![Planes in light mode](previews/logos/logo-light-01.png) | ![Planes in dark mode](previews/logos/logo-dark-01.png) |
| [02 Bloom · ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-02-bloom.zip) | ![Bloom in light mode](previews/logos/logo-light-02.png) | ![Bloom in dark mode](previews/logos/logo-dark-02.png) |
| [03 Tide · ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-03-tide.zip) | ![Tide in light mode](previews/logos/logo-light-03.png) | ![Tide in dark mode](previews/logos/logo-dark-03.png) |
| [04 Weave · ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-04-weave.zip) | ![Weave in light mode](previews/logos/logo-light-04.png) | ![Weave in dark mode](previews/logos/logo-dark-04.png) |

If you cloned this repository, run the following commands from its root to install Planes. Substitute the corresponding number for `01` to use another variant.

```sh
mkdir -p "${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/codex-workspace"
cp dist/logos/01/plugin.js "${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/codex-workspace/plugin.js"
```

To restore the original wing, copy the default plugin.

```sh
cp dist/codex-workspace/plugin.js "${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/codex-workspace/plugin.js"
```

Run `Reload desktop plugins` or reopen Desktop after each change. In Webapp, refresh the page. The theme name remains **Codex Workspace**.

## Build from source

To edit the theme, use Node.js 20 or newer and npm. You can install the prebuilt plugins in [dist](dist/) without installing development dependencies.

```sh
npm ci
npm run build
npm test
```

| File | What to change |
| --- | --- |
| [src/theme.yaml](src/theme.yaml) | Edit `colors` for light mode, `darkColors` for dark mode, and `typography` for system fonts and line height. Quote six-digit hex colors. |
| [src/custom.css](src/custom.css) | Set the reading width (48rem by default), sidebar density, corner radii for message bubbles (18 px), the composer (22 px) and code blocks (12 px), and diff colors. |
| [src/plugin.js](src/plugin.js) | The Hermes SDK registration template. The build embeds both palettes and the stylesheet in a single ES module. |
| [src/logo.css](src/logo.css) and [logos](logos/) | The build embeds each optional SVG as a CSS mask that follows the theme color. No separate image files are needed at runtime. |

The build writes the same default plugin to [desktop/plugin.js](desktop/plugin.js) for Hermes and [dist/codex-workspace/plugin.js](dist/codex-workspace/plugin.js) for manual installs. [plugin.yaml](plugin.yaml) describes the package. The theme palette in `src/theme.yaml` is only used at build time. The [skin converter](https://github.com/NousResearch/hermes-agent/blob/main/apps/desktop/src/themes/skin.ts) in Hermes 1.0.0 assigns the same palette to both modes. This plugin registers separate palettes through [DesktopTheme](https://github.com/NousResearch/hermes-agent/blob/main/apps/desktop/src/themes/types.ts).

Start each CSS selector with `:root`. The build adds `[data-hermes-theme="codex-workspace"]` to scope the styles. Use `:root.dark` for dark mode. Prefer Hermes variables so users retain their font, zoom, and reading width preferences. The build fills in derived colors, checks palette brightness and a minimum 4.5:1 contrast for key text and background pairs, and rejects unscoped selectors, external resources, and invalid CSS.

## Compatibility and testing

Tested with the new interface in Hermes Agent 1.0.0 and 1.0.6. The classic interface shares the base palette but its layout may differ. The CLI, TUI, and legacy `hermes dashboard` are outside the scope of this theme.

After a Hermes upgrade, check selectors that depend on `data-slot` attributes or `portal-` classes. The plugin uses CSS for styling and never queries or changes the DOM with JavaScript.

- Check system, light, and dark modes in both clients. Reload and switch to a built-in theme to confirm the original styles return.
- Check Chinese text, long identifiers, inline code, horizontal scrolling in code blocks, tool disclosures, and diff colors. Verify that replies wrap and the composer remains usable in narrow windows.
- Check keyboard focus on the composer, send button, and approval controls. Test zoom, split panes, and wide reading mode.

See the [Desktop Plugin SDK](https://hermesagent.com/docs/developer-guide/desktop-plugin-sdk) and the [Desktop and Webapp guide](https://hermesagent.com/docs/user-guide/desktop).

## License

[MIT](LICENSE). This independent community project is unaffiliated with OpenAI and Nous Research.
