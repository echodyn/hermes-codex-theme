import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { buildPlugin } from './theme.mjs'

const src = new URL('../src/', import.meta.url)
const [yaml, css, template, logoCss] = await Promise.all(
  ['theme.yaml', 'custom.css', 'plugin.js', 'logo.css'].map(file => readFile(new URL(file, src), 'utf8'))
)

async function writePlugin(folder, code) {
  const dist = new URL(`../dist/${folder}/`, import.meta.url)
  await mkdir(dist, { recursive: true })
  await writeFile(new URL('plugin.js', dist), code)
  console.log(`Built dist/${folder}/plugin.js`)
}

await writePlugin('codex-workspace', buildPlugin(yaml, css, template))
for (const mark of ['01-planes', '02-bloom', '03-tide', '04-weave']) {
  const svg = await readFile(new URL(`../logos/${mark}.svg`, import.meta.url), 'utf8')
  const plugin = buildPlugin(yaml, css + '\n' + logoCss, template, svg)
  await writePlugin('logos/' + mark.slice(0, 2), plugin)
}
