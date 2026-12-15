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
  '/robots.txt': ['User-agent: *', 'text/plain; charset=utf-8'],
}
const site = () => {
  const asked: string[] = []
  const assets: Assets = {
    fetch: async (request) => {
      const { pathname } = new URL(request.url)
      asked.push(pathname)
      const [body, type] = FILES[pathname] ?? [LANDING, 'text/html; charset=utf-8']
      if (request.headers.get('If-None-Match') === '"same"' && FILES[pathname]) return new Response(null, { status: 304 })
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
    ['https://bibleplanner.app/.well-known/assetlinks.json', 'https://www.bibleplanner.app/.well-known/assetlinks.json'],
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

test('any other host is answered in place', async () => {
  for (const host of ['www.bibleplanner.app', 'bible-planner-landing.example.workers.dev', 'notbibleplanner.app']) {
    const response = await answer(`https://${host}/pt`)
    assert.equal(response.status, 200, host)
    assert.equal(await response.text(), LANDING)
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

test('a file the asker already has stays a 304', async () => {
  const headers = { 'User-Agent': SAFARI, 'If-None-Match': '"same"' }
  const feed = await answer('/release-notes/en.json', headers)
  assert.equal(feed.status, 304)
  assert.equal(feed.headers.get('Access-Control-Allow-Origin'), '*')
  assert.equal((await answer('/.well-known/apple-app-site-association', headers)).status, 304)
})

test('every other path is the site’s own file, or the landing', async () => {
  const robots = await answer('/robots.txt')
  assert.equal(await robots.text(), 'User-agent: *')
  assert.equal(robots.headers.get('Access-Control-Allow-Origin'), null)
  assert.equal(await (await answer('/pt/terms')).text(), LANDING)
})
