import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { before, test } from 'node:test'
import { createServer } from 'vite'
import type { LandingCopy } from '../src/landing/copy.ts'
import { agentFiles, noscript, ORIGIN, type Copies } from './agent-files.ts'

let copies: Copies
let files: Record<string, string>

before(async () => {
  // Vite reads copy.ts: Node alone doesn't find its imports, which have no extension.
  const server = await createServer({ configFile: false, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
  copies = (await server.ssrLoadModule('/src/landing/copy.ts')).COPY as Copies
  await server.close()
  files = agentFiles(copies)
})

test('llms.txt has the shape llmstxt.org asks for', () => {
  const lines = files['llms.txt'].split('\n')
  assert.equal(lines[0], '# Bible Planner')
  assert.match(lines[2], /^> /)
  const sections = files['llms.txt'].split(/^## .+$/m).slice(1)
  assert.ok(sections.length > 0)
  for (const section of sections) {
    for (const line of section.trim().split('\n')) assert.match(line, /^- \[[^\]]+\]\(https:\/\/[^)]+\)(: .+)?$/)
  }
})

test('every file of the site llms.txt links to exists', () => {
  for (const [, path] of files['llms.txt'].matchAll(/\(https:\/\/www\.bibleplanner\.app\/([^)]+\.\w+)\)/g)) {
    assert.ok(path in files || path.startsWith('release-notes/') || existsSync(`public/${path}`), path)
  }
})

test('each language’s Markdown has its own words, all of them', () => {
  for (const [code, copy] of Object.entries(copies) as [string, LandingCopy][]) {
    const text = files[`${code}.md`]
    assert.doesNotMatch(text, /undefined|\[object/)
    for (const { q, a } of copy.faq.items) assert.ok(text.includes(q) && text.includes(a), q)
    for (const item of [...copy.pricing.free, ...copy.pricing.pro, ...copy.privacy.items]) assert.ok(text.includes(item), item)
  }
})

test('the sitemap has every page in every language, and robots.txt names it', () => {
  for (const code of Object.keys(copies)) {
    for (const page of ['', '/privacy', '/terms', '/open-source']) assert.ok(files['sitemap.xml'].includes(`<loc>${ORIGIN}/${code}${page}</loc>`))
  }
  assert.ok(readFileSync('public/robots.txt', 'utf8').includes(`Sitemap: ${ORIGIN}/sitemap.xml`))
})

test('index.html has the place the <noscript> goes in', () => {
  assert.ok(readFileSync('index.html', 'utf8').includes('<div id="root"></div>'))
  assert.ok(noscript(copies).includes(copies.en.meta.description))
})
