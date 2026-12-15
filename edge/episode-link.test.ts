import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import {
  canonicalUrl,
  handleEpisodeLink,
  isCrawler,
  landingPreview,
  parseEpisodeLink,
  previewHtml,
  previewOf,
  shareJsonUrl,
  webAppUrl,
} from './episode-link.ts'

const FIXTURE = readFileSync(new URL('./fixtures/genesis-1.pt-BR.json', import.meta.url), 'utf8')
const fixture = (): Record<string, unknown> => JSON.parse(FIXTURE)

const SAFARI =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'
const WHATSAPP = 'WhatsApp/2.23.20.0 A'

const link = (address: string) => parseEpisodeLink(new URL(address, 'https://www.bibleplanner.app'))
const request = (address: string, userAgent: string | null, method = 'GET') =>
  new Request(new URL(address, 'https://www.bibleplanner.app'), {
    method,
    headers: userAgent === null ? {} : { 'User-Agent': userAgent },
  })
const answering = (body: string, status = 200) => {
  const asked: string[] = []
  const fetcher = (async (input: RequestInfo | URL) => {
    asked.push(String(input))
    return new Response(body, { status, headers: { 'Content-Type': 'application/json' } })
  }) as typeof fetch
  return { asked, fetcher }
}
const neverAsked = (async () => {
  throw new Error('the share JSON must not be asked for')
}) as typeof fetch
const contentOf = (html: string, attribute: 'property' | 'name', key: string) =>
  new RegExp(`<meta ${attribute}="${key}" content="([^"]*)">`).exec(html)?.[1]

test('browsers are people', () => {
  for (const agent of [
    SAFARI,
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:143.0) Gecko/20100101 Firefox/143.0',
    // In-app browsers and a phone whose name has "bot" in it: people, whatever else they say.
    'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 350.0.0.0.0',
    'Mozilla/5.0 (Linux; Android 16; Pixel 9 Build/BP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/141.0.0.0 Mobile Safari/537.36 Telegram-Android/11.2.0 (Google Pixel 9; Android 16; SDK 36; HIGH)',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [Pinterest/iOS]',
    'Mozilla/5.0 (Linux; Android 10; CUBOT X30) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Slack/4.41.0 Chrome/141.0.0.0 Electron/38.0.0 Safari/537.36',
  ]) {
    assert.equal(isCrawler(agent), false, agent)
  }
})

test('link-preview fetchers are crawlers', () => {
  for (const agent of [
    WHATSAPP,
    'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
    // iMessage
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_1) AppleWebKit/601.2.4 (KHTML, like Gecko) Version/9.0.1 Safari/601.2.4 facebookexternalhit/1.1 Facebot Twitterbot/1.0',
    'TelegramBot (like TwitterBot)',
    'Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)',
    'Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)',
    'Twitterbot/1.0',
    'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
    'Mozilla/5.0 (compatible; Pinterestbot/1.0; +https://www.pinterest.com/bot.html)',
    'Slack-ImgProxy (+https://api.slack.com/robots)',
    'LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36 SkypeUriPreview Preview/0.5',
    'curl/8.7.1',
    '',
    null,
  ]) {
    assert.equal(isCrawler(agent), true, String(agent))
  }
})

test('an episode link is a slug and a number without padding', () => {
  assert.deepEqual(link('/e/genesis/1'), { book: 'genesis', number: 1, seconds: null, language: null })
  assert.deepEqual(link('/e/song-of-songs/0/'), { book: 'song-of-songs', number: 0, seconds: null, language: null })
  assert.deepEqual(link('/e/1-samuel/12?t=492&lang=es'), { book: '1-samuel', number: 12, seconds: 492, language: 'es' })
})

test('any other path under /e/ is not an episode link', () => {
  for (const path of [
    '/e',
    '/e/',
    '/e/genesis',
    '/e/genesis/',
    '/e/genesis/01',
    '/e/genesis/-1',
    '/e/genesis/1.5',
    '/e/genesis/10000',
    '/e/genesis/one',
    '/e/Genesis/1',
    '/e/genesis-/1',
    '/e/-genesis/1',
    '/e/song--of-songs/1',
    '/e/genesis/1/2',
    '/e/genesis/1//',
    '/e//1',
    '/e/gen%65sis/1',
    '/e/g%C3%AAnesis/1',
    '/e/genesis%2F..%2Fadmin/1',
    '/e/@evil.example/1',
    '/e/evil.example/1',
    `/e/${'a'.repeat(41)}/1`,
    '/x/genesis/1',
    '/e/genesis/1/../../admin',
  ]) {
    assert.equal(link(path), null, path)
  }
})

test('a bad t or lang is dropped, not the link', () => {
  for (const query of ['t=-1', 't=1.5', 't=01', 't=100000', 't=', 't=1e3', 't=abc', 't=12&t=13x']) {
    assert.equal(link(`/e/genesis/1?${query}`)?.seconds ?? null, query === 't=12&t=13x' ? 12 : null, query)
  }
  for (const query of ['lang=pt', 'lang=PT-BR', 'lang=fr', 'lang=', 'lang=en%0A']) {
    assert.equal(link(`/e/genesis/1?${query}`)?.language, null, query)
  }
  assert.equal(link('/e/genesis/1?lang=pt-BR')?.language, 'pt-BR')
  assert.equal(link('/e/genesis/1?t=0')?.seconds, 0)
  assert.equal(link('/e/genesis/1?t=99999')?.seconds, 99999)
})

test('the redirect keeps only t and lang, on the web app', () => {
  assert.equal(webAppUrl(link('/e/genesis/1')!), 'https://web.bibleplanner.app/e/genesis/1')
  assert.equal(webAppUrl(link('/e/genesis/1/?t=492')!), 'https://web.bibleplanner.app/e/genesis/1?t=492')
  assert.equal(
    webAppUrl(link('/e/1-samuel/3?lang=en&utm_source=x&t=7&next=https://evil.example#frag')!),
    'https://web.bibleplanner.app/e/1-samuel/3?t=7&lang=en',
  )
  assert.equal(webAppUrl(link('/e/genesis/1?t=abc&lang=fr')!), 'https://web.bibleplanner.app/e/genesis/1')
})

test('the canonical link has no t, and no lang when it is the default', () => {
  assert.equal(canonicalUrl(link('/e/genesis/1?t=492')!), 'https://www.bibleplanner.app/e/genesis/1')
  assert.equal(canonicalUrl(link('/e/genesis/1?lang=pt-BR')!), 'https://www.bibleplanner.app/e/genesis/1')
  assert.equal(canonicalUrl(link('/e/genesis/1?t=492&lang=en')!), 'https://www.bibleplanner.app/e/genesis/1?lang=en')
})

test('the share JSON is asked in the language of the link, Portuguese by default', () => {
  assert.equal(shareJsonUrl(link('/e/genesis/1')!), 'https://media.bibleplanner.app/share/genesis/1/pt-BR.json')
  assert.equal(shareJsonUrl(link('/e/genesis/1?lang=es')!), 'https://media.bibleplanner.app/share/genesis/1/es.json')
  assert.equal(shareJsonUrl(link('/e/genesis/1?lang=fr')!), 'https://media.bibleplanner.app/share/genesis/1/pt-BR.json')
})

test('the tags come from the share JSON', () => {
  const preview = previewOf(fixture())
  assert.ok(preview)
  const html = previewHtml(link('/e/genesis/1?t=492')!, preview)
  assert.match(html, /<html lang="pt-BR">/)
  assert.match(html, /<title>No princípio · Gênesis, episódio 1<\/title>/)
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.bibleplanner\.app\/e\/genesis\/1">/)
  const alt = 'Capa do episódio 1 de Gênesis, “No princípio”: Gênesis 1–2, 13 min, no Bible Planner'
  const properties = {
    'og:title': 'No princípio · Gênesis, episódio 1',
    'og:description': 'Gênesis 1–2 · 13 min · Ouça no Bible Planner',
    'og:url': 'https://www.bibleplanner.app/e/genesis/1',
    'og:type': 'website',
    'og:site_name': 'Bible Planner',
    'og:locale': 'pt_BR',
    'og:image': 'https://media.bibleplanner.app/share/genesis/1/pt-BR.png',
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:type': 'image/png',
    'og:image:alt': alt,
  }
  for (const [property, content] of Object.entries(properties)) {
    assert.equal(contentOf(html, 'property', property), content, property)
  }
  const names = {
    description: 'Gênesis 1–2 · 13 min · Ouça no Bible Planner',
    'twitter:card': 'summary_large_image',
    'twitter:title': 'No princípio · Gênesis, episódio 1',
    'twitter:description': 'Gênesis 1–2 · 13 min · Ouça no Bible Planner',
    'twitter:image': 'https://media.bibleplanner.app/share/genesis/1/pt-BR.png',
    'twitter:image:alt': alt,
  }
  for (const [name, content] of Object.entries(names)) {
    assert.equal(contentOf(html, 'name', name), content, name)
  }
  // Whoever opens the page anyway still reaches the episode, at the link's minute.
  assert.match(html, /<a href="https:\/\/web\.bibleplanner\.app\/e\/genesis\/1\?t=492">Abrir no Bible Planner<\/a>/)
  assert.match(html, /location\.replace\("https:\/\/web\.bibleplanner\.app\/e\/genesis\/1\?t=492"\)/)
})

test('the locale and og:url follow the language of the link', () => {
  const html = previewHtml(link('/e/genesis/1?lang=en&t=5')!, previewOf(fixture())!)
  assert.match(html, /<html lang="en">/)
  assert.equal(contentOf(html, 'property', 'og:locale'), 'en_US')
  assert.equal(contentOf(html, 'property', 'og:url'), 'https://www.bibleplanner.app/e/genesis/1?lang=en')
  assert.equal(
    contentOf(previewHtml(link('/e/genesis/1?lang=es')!, previewOf(fixture())!), 'property', 'og:locale'),
    'es_ES',
  )
})

test("the JSON's words can't leave their tags", () => {
  const json = fixture()
  json.title = '"><script>alert(1)</script> & \'co\''
  json.description = '</title><img src=x onerror=alert(1)>'
  const html = previewHtml(link('/e/genesis/1')!, previewOf(json)!)
  assert.doesNotMatch(html, /<script>alert|<img/)
  assert.match(html, /<title>&quot;&gt;&lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; &#39;co&#39;<\/title>/)
  assert.equal(contentOf(html, 'property', 'og:description'), '&lt;/title&gt;&lt;img src=x onerror=alert(1)&gt;')
})

test('a JSON that is not the share shape gives no preview', () => {
  const without = (key: string) => {
    const json = fixture()
    delete json[key]
    return json
  }
  const withImage = (changes: Record<string, unknown>) => ({ ...fixture(), image: { ...(fixture().image as object), ...changes } })
  for (const json of [
    null,
    'text',
    [],
    {},
    without('title'),
    without('description'),
    without('image'),
    { ...fixture(), title: '  ' },
    { ...fixture(), description: 7 },
    { ...fixture(), image: 'share/genesis/1/pt-BR.png' },
    withImage({ path: '' }),
    withImage({ path: '//evil.example/card.png' }),
    withImage({ path: 'https://evil.example/card.png' }),
    withImage({ path: 'javascript:alert(1)' }),
    withImage({ width: '1200' }),
    withImage({ height: 0 }),
    withImage({ width: 1200.5 }),
  ]) {
    assert.equal(previewOf(json), null, JSON.stringify(json))
  }
})

test('a card without a type or an alt still previews', () => {
  const preview = previewOf({ ...fixture(), image: { path: '/share/genesis/1/en.png', width: 1200, height: 630 } })
  assert.equal(preview?.image.url, 'https://media.bibleplanner.app/share/genesis/1/en.png')
  assert.equal(preview?.image.alt, 'No princípio · Gênesis, episódio 1')
  const html = previewHtml(link('/e/genesis/1')!, preview!)
  assert.equal(contentOf(html, 'property', 'og:image:type'), undefined)
})

test('a browser is redirected without asking for the share JSON', async () => {
  const response = await handleEpisodeLink(request('/e/genesis/1?t=492&lang=en&utm_source=x', SAFARI), neverAsked)
  assert.equal(response?.status, 302)
  assert.equal(response?.headers.get('Location'), 'https://web.bibleplanner.app/e/genesis/1?t=492&lang=en')
  assert.equal(response?.headers.get('Vary'), 'User-Agent')
})

test('a crawler gets the tags of the episode', async () => {
  const { asked, fetcher } = answering(FIXTURE)
  const response = await handleEpisodeLink(request('/e/genesis/1?t=492', WHATSAPP), fetcher)
  assert.deepEqual(asked, ['https://media.bibleplanner.app/share/genesis/1/pt-BR.json'])
  assert.equal(response?.status, 200)
  assert.equal(response?.headers.get('Content-Type'), 'text/html; charset=utf-8')
  assert.equal(response?.headers.get('Cache-Control'), 'public, max-age=300')
  assert.equal(response?.headers.get('Vary'), 'User-Agent')
  const html = await response!.text()
  assert.equal(contentOf(html, 'property', 'og:title'), 'No princípio · Gênesis, episódio 1')
  assert.equal(contentOf(html, 'property', 'og:image'), 'https://media.bibleplanner.app/share/genesis/1/pt-BR.png')
})

test('a crawler asks in the language of the link', async () => {
  const { asked, fetcher } = answering(FIXTURE)
  await handleEpisodeLink(request('/e/genesis/1?lang=es', WHATSAPP), fetcher)
  assert.deepEqual(asked, ['https://media.bibleplanner.app/share/genesis/1/es.json'])
})

const assertLandingTags = async (response: Response | null, description: string) => {
  assert.equal(response?.status, 200)
  assert.equal(response?.headers.get('Content-Type'), 'text/html; charset=utf-8')
  assert.equal(response?.headers.get('Cache-Control'), 'no-store')
  const html = await response!.text()
  assert.match(html, /<title>Bible Planner<\/title>/)
  assert.equal(contentOf(html, 'property', 'og:title'), 'Bible Planner')
  assert.equal(contentOf(html, 'property', 'og:description'), description)
  assert.equal(contentOf(html, 'property', 'og:image'), 'https://www.bibleplanner.app/logo.png')
  assert.equal(contentOf(html, 'property', 'og:url'), 'https://www.bibleplanner.app/e/genesis/999')
  assert.equal(contentOf(html, 'name', 'twitter:card'), 'summary')
}

test("an episode that can't be read answers the landing's tags, never an error", async () => {
  const portuguese = landingPreview('pt-BR').description
  for (const status of [401, 404, 500]) {
    const response = await handleEpisodeLink(request('/e/genesis/999', WHATSAPP), answering('Not found', status).fetcher)
    await assertLandingTags(response, portuguese)
  }
  await assertLandingTags(await handleEpisodeLink(request('/e/genesis/999', WHATSAPP), answering('<html>').fetcher), portuguese)
  await assertLandingTags(await handleEpisodeLink(request('/e/genesis/999', WHATSAPP), answering('{"title":1}').fetcher), portuguese)
  const failing = (async () => {
    throw new TypeError('fetch failed')
  }) as typeof fetch
  await assertLandingTags(await handleEpisodeLink(request('/e/genesis/999', null), failing), portuguese)
})

test("the landing's description is the one the landing shows", () => {
  const strings = readFileSync(new URL('../src/i18n.ts', import.meta.url), 'utf8')
  for (const language of ['pt-BR', 'en', 'es'] as const) {
    assert.ok(strings.includes(`"app_description": ${JSON.stringify(landingPreview(language).description)}`), language)
  }
})

test("the landing's tags speak the language of the link", async () => {
  const response = await handleEpisodeLink(request('/e/genesis/999?lang=en', WHATSAPP), answering('', 404).fetcher)
  const html = await response!.text()
  assert.equal(contentOf(html, 'property', 'og:description'), landingPreview('en').description)
  assert.equal(contentOf(html, 'property', 'og:locale'), 'en_US')
})

test('HEAD answers the same headers without a body', async () => {
  const response = await handleEpisodeLink(request('/e/genesis/1', WHATSAPP, 'HEAD'), answering(FIXTURE).fetcher)
  assert.equal(response?.status, 200)
  assert.equal(await response!.text(), '')
  const redirect = await handleEpisodeLink(request('/e/genesis/1', SAFARI, 'HEAD'), neverAsked)
  assert.equal(redirect?.status, 302)
})

test('anything that is not an episode link is left to the landing', async () => {
  assert.equal(await handleEpisodeLink(request('/e/Genesis/01', SAFARI), neverAsked), null)
  assert.equal(await handleEpisodeLink(request('/e/genesis/1/extra', WHATSAPP), neverAsked), null)
  assert.equal(await handleEpisodeLink(request('/e/genesis/1', SAFARI, 'POST'), neverAsked), null)
})
