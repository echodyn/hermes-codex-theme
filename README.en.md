# Codex Workspace

[Download ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace.zip) · [All releases](https://github.com/echodyn/hermes-codex-theme/releases) · [简体中文](README.md) · [MIT](LICENSE)

A Codex-inspired theme for Hermes Agent Desktop and Webapp. It follows the system color scheme and uses local fonts, a centered conversation column, and more space between tool calls. The plugin registers a theme through `THEMES_AREA`. It makes no network requests and leaves the Hermes installation untouched.

| Light | Dark |
| --- | --- |
| ![Light conversation](previews/activity-light.png) | ![Dark conversation](previews/activity-dark.png) |

[Expanded tool output](previews/activity-expanded.png) · [Narrow window](previews/activity-phone.png)

## Install

1. Download the [default ZIP](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace.zip) or one sidebar variant below. Extract the `codex-workspace` folder into `~/.hermes/desktop-plugins/`. The final path should be `~/.hermes/desktop-plugins/codex-workspace/plugin.js`. You can also place the [single JavaScript file](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/plugin.js) there directly.
2. Run `Reload desktop plugins` from the Desktop command palette or reopen Hermes. Choose **Codex Workspace** under **Settings → Appearance → Advanced → Theme** and set the color mode to **System**.
3. For `hermes webapp`, install the plugin on the host running Webapp, refresh the page, and select the theme in the browser. If you use a custom `HERMES_HOME`, substitute that directory for `~/.hermes`.

To update, replace `plugin.js` and reload. To uninstall, switch back to a built-in theme and move the `codex-workspace` folder out of `desktop-plugins`.

## Sidebar variants

Each ZIP includes the complete theme with a different sidebar mark. Install one at a time. The sidebar toggle keeps its original behavior.

![Four sidebar marks in light and dark modes](logos/sidebar.png)

[01 Planes](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-01-planes.zip) · [02 Bloom](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-02-bloom.zip) · [03 Tide](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-03-tide.zip) · [04 Weave](https://github.com/echodyn/hermes-codex-theme/releases/latest/download/codex-workspace-04-weave.zip)

## Build from source

Use Node.js 20 or newer and npm. Prebuilt plugins in [dist](dist/) have no build-time dependencies to install.

```sh
npm ci
npm run build
npm test
```

Edit [theme.yaml](src/theme.yaml) for colors and typography, [custom.css](src/custom.css) for layout, and [logo.css](src/logo.css) for the optional SVG masks. The build scopes each selector to this theme, checks text contrast, and outputs `dist/codex-workspace/plugin.js` and four variants under `dist/logos/`.

Tested with the new interface in Hermes Agent 1.0.0 and 1.0.6. Screenshots use simulated conversations. The CLI, TUI and legacy dashboard are outside this theme’s scope.

## License

[MIT](LICENSE). This independent community project is unaffiliated with OpenAI and Nous Research.
