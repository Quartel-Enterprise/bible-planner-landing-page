import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { handleRequest, type Assets } from './site.ts'

const FIXTURE = readFileSync(new URL('./fixtures/genesis-1.pt-BR.json', import.meta.url), 'utf8')
const SAFARI =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'
const LANDING = '<!doctype html><div id="root"></div>'

// The site's files as Cloudflare serves them: a file by its path, the landing for any other.
const FILES: Record<string, [body: string, type: string]> = {
  '/.well-known/assetlinks.json': ['[]', 'application/json'],
  '/.well-known/apple-app-site-association': ['{"applinks":{}}', 'application/octet-stream'],
  '/release-notes/en.json': ['{"releases":[]}', 'application/json'],
  '/legal/privacy.en.md': ['---\ntitle: Privacy Policy', 'text/markdown; charset=utf-8'],
  '/robots.txt': ['User-agent: *', 'text/plain; charset=utf-8'],
}
const site = () => {
  const asked: string[] = []
  const assets: Assets = {
    fetch: async (request) => {
      const { pathname } = new URL(request.url)
      asked.push(pathname)
      const [body, type] = FILES[pathname] ?? [LANDING, 'text/html; charset=utf-8']
      // As Pages answers a condition: for the landing too, which is what makes a 304 say nothing.
      if (request.headers.get('If-None-Match') === '"same"') return new Response(null, { status: 304 })
      return new Response(body, { headers: { 'Content-Type': type, ETag: '"same"' } })
    },
  }
  return { asked, assets }
}
const neverAsked = (async () => {
  throw new Error('nothing outside the site must be asked for')
}) as typeof fetch
const get = (address: string, headers: Record<string, string> = { 'User-Agent': SAFARI }) =>
  new Request(new URL(address, 'https://www.bibleplanner.app'), { headers })
const answer = (address: string, headers?: Record<string, string>) =>
  handleRequest(get(address, headers), site().assets, neverAsked)

test('the apex redirects to www, keeping the path and the query', async () => {
  for (const [from, to] of [
    ['https://bibleplanner.app/', 'https://www.bibleplanner.app/'],
    ['https://bibleplanner.app/pt/privacy?utm_source=x&a=1', 'https://www.bibleplanner.app/pt/privacy?utm_source=x&a=1'],
    ['https://bibleplanner.app/e/genesis/1?t=90', 'https://www.bibleplanner.app/e/genesis/1?t=90'],
    ['https://bibleplanner.app//evil.example/x', 'https://www.bibleplanner.app//evil.example/x'],
  ]) {
    const { asked, assets } = site()
    const response = await handleRequest(get(from), assets, neverAsked)
    assert.equal(response.status, 301, from)
    assert.equal(response.headers.get('Location'), to)
    assert.deepEqual(asked, [])
  }
})

test('the apex answers the release notes itself, for any origin', async () => {
  const response = await answer('https://bibleplanner.app/release-notes/en.json')
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), '*')
  assert.equal(await response.text(), '{"releases":[]}')
})

test('the apex answers the app link files itself', async () => {
  const response = await answer('https://bibleplanner.app/.well-known/apple-app-site-association')
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('Content-Type'), 'application/json')
  assert.equal((await answer('https://bibleplanner.app/.well-known/security.txt')).status, 404)
})

test('any other host is answered in place, and kept out of search engines', async () => {
  for (const host of ['bible-planner-landing.pages.dev', 'a-branch.bible-planner-landing.pages.dev', 'notbibleplanner.app']) {
    const response = await answer(`https://${host}/pt`)
    assert.equal(response.status, 200, host)
    assert.equal(response.headers.get('X-Robots-Tag'), 'noindex', host)
    assert.equal(await response.text(), LANDING)
    const redirect = await answer(`https://${host}/e/genesis/1`)
    assert.equal(redirect.status, 302)
    assert.equal(redirect.headers.get('X-Robots-Tag'), 'noindex')
  }
  for (const address of ['https://www.bibleplanner.app/pt', 'https://bibleplanner.app/release-notes/en.json']) {
    assert.equal((await answer(address)).headers.get('X-Robots-Tag'), null, address)
  }
})

test("an episode's link is answered before the files", async () => {
  const { asked, assets } = site()
  const redirect = await handleRequest(get('/e/genesis/1?t=90&lang=en'), assets, neverAsked)
  assert.equal(redirect.status, 302)
  assert.equal(redirect.headers.get('Location'), 'https://web.bibleplanner.app/e/genesis/1?t=90&lang=en')
  const share = (async () => new Response(FIXTURE, { headers: { 'Content-Type': 'application/json' } })) as typeof fetch
  const preview = await handleRequest(get('/e/genesis/1', { 'User-Agent': 'WhatsApp/2.23.20.0 A' }), assets, share)
  assert.equal(preview.headers.get('Content-Type'), 'text/html; charset=utf-8')
  assert.match(await preview.text(), /<meta property="og:title" content="No princípio · Gênesis, episódio 1">/)
  assert.deepEqual(asked, [])
})

test('a path under /e/ that is not an episode link answers the landing', async () => {
  const response = await answer('/e/Genesis/01')
  assert.equal(response.status, 200)
  assert.equal(await response.text(), LANDING)
})

test('the app link files are JSON', async () => {
  const android = await answer('/.well-known/assetlinks.json')
  assert.equal(android.status, 200)
  assert.equal(android.headers.get('Content-Type'), 'application/json')
  const apple = await answer('/.well-known/apple-app-site-association')
  assert.equal(apple.status, 200)
  assert.equal(apple.headers.get('Content-Type'), 'application/json')
  assert.equal(await apple.text(), '{"applinks":{}}')
})

test("the site's assetlinks.json names the app and a SHA-256 fingerprint", () => {
  const file = readFileSync(new URL('../public/.well-known/assetlinks.json', import.meta.url), 'utf8')
  const [statement] = JSON.parse(file)
  assert.equal(statement.target.package_name, 'com.quare.bibleplanner')
  assert.ok(statement.target.sha256_cert_fingerprints.length > 0)
  for (const fingerprint of statement.target.sha256_cert_fingerprints) {
    assert.match(fingerprint, /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/)
  }
})

test('a file the site does not have is a 404, not the landing', async () => {
  for (const path of ['/.well-known/security.txt', '/.well-known/', '/release-notes/fr.json', '/release-notes/']) {
    const response = await answer(path)
    assert.equal(response.status, 404, path)
    assert.equal(response.headers.get('Content-Type'), 'text/plain; charset=utf-8')
    assert.equal(await response.text(), 'Not found\n')
  }
  assert.equal((await answer('/release-notes/fr.json')).headers.get('Access-Control-Allow-Origin'), '*')
  assert.equal((await answer('/.well-known/security.txt')).headers.get('Access-Control-Allow-Origin'), null)
})

test("the asker's conditions don't reach the files of those folders", async () => {
  // Otherwise a 304 could stand for the landing, kept once under a path with no file.
  const headers = { 'User-Agent': SAFARI, 'If-None-Match': '"same"', 'If-Modified-Since': 'Tue, 15 Dec 2026 00:00:00 GMT' }
  const feed = await answer('/release-notes/en.json', headers)
  assert.equal(feed.status, 200)
  assert.equal(await feed.text(), '{"releases":[]}')
  assert.equal((await answer('/release-notes/fr.json', headers)).status, 404)
  assert.equal((await answer('/.well-known/apple-app-site-association', headers)).status, 200)
  // Any other file keeps them.
  assert.equal((await answer('/robots.txt', headers)).status, 304)
  // But a 304 for a file the site doesn't have stands for the landing, once kept under its path.
  assert.equal((await answer('/llms-full.txt', headers)).status, 404)
})

test('a file asked for by name that the site does not have is a 404 anywhere', async () => {
  for (const path of ['/llms-full.txt', '/pt/llms.txt', '/ai.json', '/fr.md', '/openapi.yaml', '/favicon.ico']) {
    const response = await answer(path)
    assert.equal(response.status, 404, path)
    assert.equal(await response.text(), 'Not found\n')
  }
})

test('a legal text is its file, a 304 for whoever has it, and a 404 in a language it is not in', async () => {
  const same = { 'User-Agent': SAFARI, 'If-None-Match': '"same"' }
  const text = await answer('/legal/privacy.en.md')
  assert.equal(text.status, 200)
  assert.equal(text.headers.get('Content-Type'), 'text/markdown; charset=utf-8')
  assert.equal(text.headers.get('ETag'), '"same"')
  assert.equal(text.headers.get('Access-Control-Allow-Origin'), '*')
  const kept = await answer('/legal/privacy.en.md', same)
  assert.equal(kept.status, 304)
  assert.equal(kept.headers.get('Access-Control-Allow-Origin'), '*')
  const missing = await answer('/legal/privacy.fr.md')
  assert.equal(missing.status, 404)
  assert.equal(missing.headers.get('Access-Control-Allow-Origin'), '*')
  assert.equal((await answer('/legal/privacy.fr.md', same)).status, 404)
})

test('every other path is the site’s own file, or the landing', async () => {
  const robots = await answer('/robots.txt')
  assert.equal(await robots.text(), 'User-agent: *')
  assert.equal(robots.headers.get('Access-Control-Allow-Origin'), null)
  assert.equal(await (await answer('/pt/terms')).text(), LANDING)
  assert.equal(await (await answer('/index.html')).text(), LANDING)
})
