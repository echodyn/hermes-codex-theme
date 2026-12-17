import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { parse } from 'yaml'
import postcss from 'postcss'
import { buildPlugin } from '../scripts/theme.mjs'

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8')
const [yaml, css, template] = await Promise.all([
  read('src/theme.yaml'), read('src/custom.css'), read('src/plugin.js')
])
const compile = (source = yaml, styles = css) => buildPlugin(source, styles, template)
const source = parse(yaml)
// JSON is valid YAML. Mutate a copy so negative tests also work after a recolor.
function withPalette(key, changes) {
  return JSON.stringify({ ...source, [key]: { ...source[key], ...changes } })
}
const esm = code => 'data:text/javascript;base64,' + Buffer.from(code).toString('base64')

// Exercise the public registration contract without starting Hermes.
async function register(code) {
  const sdk = esm("export const THEMES_AREA = 'mock-themes'")
  const { default: plugin } = await import(esm(code.replace('@hermes/plugin-sdk', sdk)))
  const entries = []
  plugin.register({ register: entry => entries.push(entry) })
  assert.equal(entries.length, 1)
  assert.equal(entries[0].area, 'mock-themes')
  assert.equal(plugin.id, 'codex-workspace')
  assert.equal(entries[0].id, plugin.id)
  assert.equal(entries[0].data.name, plugin.id)
  assert.equal(entries[0].data.label, plugin.name)
  return entries[0].data
}

test('the Hermes package and the standalone download ship the same theme', async () => {
  const manifest = parse(await read('plugin.yaml'))
  const pkg = JSON.parse(await read('package.json'))
  assert.equal(manifest.name, source.name)
  assert.equal(manifest.version, pkg.version)
  assert.equal(manifest.license, pkg.license)
  for (const key of ['provides_tools', 'provides_hooks', 'provides_middleware', 'requires_env']) {
    assert.deepEqual(manifest[key], [])
  }
  assert.equal(await read('desktop/plugin.js'), await read('dist/codex-workspace/plugin.js'))
})

test('the distributed ESM matches the sources and only registers a theme', async () => {
  const built = await read('dist/codex-workspace/plugin.js')
  assert.equal(built, compile(), 'Run npm run build after editing src/')
  assert.doesNotMatch(built, /\b(fetch|XMLHttpRequest|document|localStorage|addEventListener|requestTheme)\b/)
  const theme = await register(built)
  assert.equal(theme.label, source.label)
  assert.deepEqual(theme.typography, source.typography)
  for (const key of ['colors', 'darkColors']) {
    const palette = theme[key]
    for (const [name, value] of Object.entries(source[key])) assert.equal(palette[name], value)
    assert.equal(palette.cardForeground, source[key].cardForeground ?? palette.foreground)
    assert.equal(palette.sidebarBorder, source[key].sidebarBorder ?? palette.border)
    assert.equal(palette.userBubbleBorder, source[key].userBubbleBorder ?? palette.userBubble)
    assert.equal(palette.composerRing, source[key].composerRing ?? palette.ring)
  }
})

test('all selectors are scoped, including lists and media rules', async () => {
  const { customCSS } = await register(compile())
  const root = postcss.parse(customCSS)
  root.walkRules(rule => {
    for (const selector of rule.selectors) {
      assert.ok(selector.startsWith(':root[data-hermes-theme="codex-workspace"]'), selector)
    }
  })
  assert.match(customCSS, /--portal-column-conversation:/)
  assert.match(customCSS, /--portal-radius-composer:/)
  assert.doesNotMatch(customCSS, /--chat-text-scale\s*:|prefers-color-scheme|@import|url\(/)
  const list = await register(compile(yaml, ':root a, :root b { color: currentColor }'))
  assert.match(list.customCSS, / a,\s*:root\[data-hermes-theme="codex-workspace"\] b/)
})

test('activity spacing stays in the thread and disclosure headers follow chat scaling', async () => {
  const { customCSS } = await register(compile())
  const root = postcss.parse(customCSS)
  const gaps = []
  root.walkDecls('--scaffold-block-gap', decl => {
    assert.match(decl.parent.selector, /\[data-chat-surface\].*aui_thread-content/)
    gaps.push(decl.value)
  })
  assert.deepEqual(gaps, ['0.75rem', '0.5rem'])
  assert.match(customCSS, /--tool-row-gap: var\(--scaffold-block-gap\)/)
  const header = root.nodes.find(node => node.selector?.endsWith('[data-slot="disclosure-row"]'))
  assert.ok(header)
  for (const slot of ['aui_thinking-disclosure', 'aui_turn-work-summary', 'data-tool-steps']) {
    assert.ok(header.selector.includes(slot), slot)
  }
  const props = Object.fromEntries(header.nodes.map(node => [node.prop, node.value]))
  assert.equal(props['--conversation-tool-font-size'], 'var(--conversation-text-font-size)')
  assert.match(props['--conversation-line-height'], /var\(--chat-text-scale, 1\)/)
  assert.equal(props.height, undefined)
})

test('explicit overrides and CSS special characters survive bundling', async () => {
  const override = withPalette('colors', { sidebarBorder: '#CCCCCC' })
  const literal = ':root::after { content: "中文 $& ${value} `"; }'
  const theme = await register(compile(override, literal))
  assert.equal(theme.colors.sidebarBorder, '#CCCCCC')
  assert.ok(theme.customCSS.endsWith(literal.slice(5)))
})

test('each optional sidebar logo embeds only its SVG and keeps the same theme', async () => {
  const logoCss = await read('src/logo.css')
  const { customCSS: original, ...base } = await register(compile())
  assert.doesNotMatch(original, /--cw-logo|global-nav-badge/)
  for (const mark of ['01-planes', '02-bloom', '03-tide', '04-weave']) {
    const svg = await read(`logos/${mark}.svg`)
    const plugin = await read(`dist/logos/${mark.slice(0, 2)}/plugin.js`)
    assert.equal(plugin, buildPlugin(yaml, css + '\n' + logoCss, template, svg))
    const { customCSS, ...meta } = await register(plugin)
    assert.deepEqual(meta, base)
    assert.ok(customCSS.includes(original))
    assert.equal(customCSS.match(/url\(/gi)?.length, 1)
    assert.ok(customCSS.includes('data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64')))
    assert.match(customCSS, /mask-image: var\(--cw-logo\) !important/)
    postcss.parse(customCSS).walkRules(rule => {
      for (const selector of rule.selectors) {
        assert.ok(selector.startsWith(':root[data-hermes-theme="codex-workspace"]'), selector)
      }
    })
    assert.throws(() => buildPlugin(yaml, ':root { background: url(other.svg) }', template, svg), /custom.css/)
  }
})

test('bad palettes, mismatched modes and insufficient contrast fail the build', () => {
  assert.throws(() => compile(withPalette('colors', { userBuble: '#FFFFFF' })), /Unknown key/)
  assert.throws(() => compile(withPalette('colors', { background: null })), /colors.background/)
  assert.throws(() => compile(JSON.stringify({ ...source, darkColors: null })), /darkColors.background/)
  assert.throws(() => compile(withPalette('darkColors', { background: '#FFFFFF' })), /wrong Hermes/)
  for (const key of ['colors', 'darkColors']) {
    assert.throws(() => compile(withPalette(key, { mutedForeground: source[key].background })), /contrast/)
  }
})

test('reject broken, global or externally loaded CSS', () => {
  for (const invalid of ['body {}', ':root a, button {}', ':root {', '@import "font.css";', ':root { background:url(x) }']) {
    assert.throws(() => compile(yaml, invalid), /custom.css/)
  }
})
