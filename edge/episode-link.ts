// What the landing answers for an episode's share link, /e/<book>/<number>[?t=<seconds>][&lang=<language>]:
// a link-preview crawler gets a small page whose meta tags come from the episode's share JSON
// (media.bibleplanner.app), and a person's browser is redirected to the web app, where the episode plays.
// The site's Pages Function runs it (edge/site.ts); see docs/episode-links.md.

export const SITE_ORIGIN = 'https://www.bibleplanner.app'
export const WEB_APP_ORIGIN = 'https://web.bibleplanner.app'
export const MEDIA_ORIGIN = 'https://media.bibleplanner.app'
export const SITE_NAME = 'Bible Planner'

export const LANGUAGES = ['pt-BR', 'en', 'es'] as const
export type Language = (typeof LANGUAGES)[number]
export const DEFAULT_LANGUAGE: Language = 'pt-BR'

export type EpisodeLink = {
  book: string
  number: number
  /** The second to start at, when the link has a valid `t`. */
  seconds: number | null
  /** The language the link asks for, when it has a valid `lang`. */
  language: Language | null
}

export type Preview = {
  title: string
  description: string
  image: { url: string; width: number; height: number; type: string | null; alt: string }
  /** Large for an episode's 1200 × 630 card, small for the landing's square logo. */
  card: 'summary_large_image' | 'summary'
}

// Why: the same shapes the web app (bible-planner-client, features/episode-link) and the share Worker accept: a
// lowercase English slug (genesis, 1-samuel, song-of-songs) and a number without zero padding. Nothing else may
// reach the redirect's address or the share JSON's.
const EPISODE_PATH = /^\/e\/([a-z0-9]+(?:-[a-z0-9]+)*)\/(0|[1-9][0-9]{0,3})\/?$/
const MAX_BOOK_LENGTH = 40
const SECONDS = /^(?:0|[1-9][0-9]{0,4})$/

// Why: a browser says Mozilla and none of these; anything else (a preview fetcher, a bot, no User-Agent at all) is
// treated as a crawler, so a fetcher nobody listed still gets the link's tags. iMessage, Discord and Slack say
// Mozilla too, with one of these words after it.
const BROWSER = /Mozilla\//
// Why the case and the word's end: Twitterbot, TelegramBot, Slackbot, Discordbot and Googlebot end in it, and a
// CUBOT phone's browser is a person's.
const BOT = /[Bb]ot\b/
// Why no app's bare name (telegram, pinterest, slack): their in-app browsers say it too, and are a person's.
const FETCHER = /crawl|spider|preview|facebookexternalhit|whatsapp\/|embed|fetch|vkshare/i

// Why: a preview fetcher gives a page a few seconds before it shows no preview at all, so a slow answer gives way to
// the landing's own tags.
const SHARE_TIMEOUT_MS = 3000
// Why: the share JSON itself is kept an hour, so the page built from it is kept only briefly on top of that.
const PREVIEW_CACHE = 'public, max-age=300'
// Why: an episode not published yet must show its own preview as soon as it is.
const FALLBACK_CACHE = 'no-store'

const LOCALES: Record<Language, string> = { 'pt-BR': 'pt_BR', en: 'en_US', es: 'es_ES' }

// The landing's own words: the app's name and src/landing/copy.ts's meta.description (a test keeps them the same).
const LANDING_DESCRIPTIONS: Record<Language, string> = {
  en: 'Read the whole Bible in one year: the plan, the Bible text, the study and episodes about every book, in one app. Free on Android, iPhone, iPad, Mac and the web.',
  'pt-BR': 'Leia a Bíblia inteira em 1 ano: o plano, o texto bíblico, o estudo e episódios sobre cada livro, no mesmo app. Grátis no Android, iPhone, iPad, Mac e na web.',
  es: 'Lee toda la Biblia en 1 año: el plan, el texto bíblico, el estudio y episodios sobre cada libro, en la misma app. Gratis en Android, iPhone, iPad, Mac y la web.',
}
const OPEN_LABELS: Record<Language, string> = {
  'pt-BR': 'Abrir no Bible Planner',
  en: 'Open in Bible Planner',
  es: 'Abrir en Bible Planner',
}

export function isCrawler(userAgent: string | null): boolean {
  const agent = userAgent ?? ''
  return !BROWSER.test(agent) || BOT.test(agent) || FETCHER.test(agent)
}

function isLanguage(value: string | null): value is Language {
  return (LANGUAGES as readonly string[]).includes(value ?? '')
}

/** The episode link an address is, or null when its path isn't exactly `/e/<book>/<number>`. */
export function parseEpisodeLink(url: URL): EpisodeLink | null {
  const match = EPISODE_PATH.exec(url.pathname)
  if (!match || match[1].length > MAX_BOOK_LENGTH) return null
  const seconds = url.searchParams.get('t')
  const language = url.searchParams.get('lang')
  return {
    book: match[1],
    number: Number(match[2]),
    seconds: seconds !== null && SECONDS.test(seconds) ? Number(seconds) : null,
    language: isLanguage(language) ? language : null,
  }
}

function episodeUrl(origin: string, link: EpisodeLink, parameters: Record<string, string | number | null>): string {
  const url = new URL(`/e/${link.book}/${link.number}`, origin)
  for (const [name, value] of Object.entries(parameters)) {
    if (value !== null) url.searchParams.set(name, String(value))
  }
  return url.href
}

/** Where a person goes: the web app's page of the episode, on a fixed origin, with only a valid `t` and `lang`. */
export function webAppUrl(link: EpisodeLink): string {
  return episodeUrl(WEB_APP_ORIGIN, link, { t: link.seconds, lang: link.language })
}

/**
 * The link a preview stands for: without `t`. Why it keeps `lang`: Facebook reads a page again at its og:url, and
 * without it an English link's preview would come back in Portuguese. The default language is left out, so the
 * Portuguese preview has one address.
 */
export function canonicalUrl(link: EpisodeLink): string {
  return episodeUrl(SITE_ORIGIN, link, { lang: link.language === DEFAULT_LANGUAGE ? null : link.language })
}

export function shareJsonUrl(link: EpisodeLink): string {
  return `${MEDIA_ORIGIN}/share/${link.book}/${link.number}/${link.language ?? DEFAULT_LANGUAGE}.json`
}

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''
const isSize = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value > 0

/** The preview a share JSON describes, or null when it isn't the shape the share Worker writes. */
export function previewOf(json: unknown): Preview | null {
  if (typeof json !== 'object' || json === null) return null
  const { title, description, image } = json as Record<string, unknown>
  if (!isText(title) || !isText(description) || typeof image !== 'object' || image === null) return null
  const { path, width, height, type, alt } = image as Record<string, unknown>
  if (!isText(path) || !isSize(width) || !isSize(height)) return null
  // Why: the path is relative to the Worker's origin, and one that leaves it ("//elsewhere", a whole address)
  // isn't a card of ours.
  let url: URL
  try {
    url = new URL(path, `${MEDIA_ORIGIN}/`)
  } catch {
    return null
  }
  if (url.origin !== MEDIA_ORIGIN) return null
  return {
    title,
    description,
    image: { url: url.href, width, height, type: isText(type) ? type : null, alt: isText(alt) ? alt : title },
    card: 'summary_large_image',
  }
}

/** The landing's own preview, for an episode whose share JSON can't be read. */
export function landingPreview(language: Language): Preview {
  return {
    title: SITE_NAME,
    description: LANDING_DESCRIPTIONS[language],
    image: { url: `${SITE_ORIGIN}/logo.png`, width: 128, height: 128, type: 'image/png', alt: SITE_NAME },
    card: 'summary',
  }
}

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (character) => ESCAPES[character])

/** The page a crawler reads: the preview's tags, and a link for whoever opens it anyway. */
export function previewHtml(link: EpisodeLink, preview: Preview): string {
  const language = link.language ?? DEFAULT_LANGUAGE
  const canonical = canonicalUrl(link)
  const target = webAppUrl(link)
  const properties: [string, string | null][] = [
    ['og:title', preview.title],
    ['og:description', preview.description],
    ['og:url', canonical],
    ['og:type', 'website'],
    ['og:site_name', SITE_NAME],
    ['og:locale', LOCALES[language]],
    ['og:image', preview.image.url],
    ['og:image:width', String(preview.image.width)],
    ['og:image:height', String(preview.image.height)],
    ['og:image:type', preview.image.type],
    ['og:image:alt', preview.image.alt],
  ]
  const names: [string, string][] = [
    ['description', preview.description],
    ['twitter:card', preview.card],
    ['twitter:title', preview.title],
    ['twitter:description', preview.description],
    ['twitter:image', preview.image.url],
    ['twitter:image:alt', preview.image.alt],
  ]
  const tags = [
    ...properties
      .filter((tag): tag is [string, string] => tag[1] !== null)
      .map(([property, content]) => `<meta property="${property}" content="${escapeHtml(content)}">`),
    ...names.map(([name, content]) => `<meta name="${name}" content="${escapeHtml(content)}">`),
  ]
  // Why the script: a person whose browser was taken for a crawler still lands on the episode; crawlers that read
  // previews don't run it. JSON.stringify alone would let "</script>" through, hence the escaped "<".
  const script = `location.replace(${JSON.stringify(target).replace(/</g, '\\u003c')})`
  return `<!doctype html>
<html lang="${language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(preview.title)}</title>
<link rel="canonical" href="${escapeHtml(canonical)}">
${tags.join('\n')}
</head>
<body>
<p><a href="${escapeHtml(target)}">${escapeHtml(OPEN_LABELS[language])}</a></p>
<script>${script}</script>
</body>
</html>
`
}

async function readPreview(link: EpisodeLink, fetcher: typeof fetch): Promise<Preview | null> {
  try {
    const response = await fetcher(shareJsonUrl(link), {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(SHARE_TIMEOUT_MS),
    })
    // Why: an episode that isn't published answers 401 or 404.
    if (!response.ok) return null
    return previewOf(await response.json())
  } catch {
    return null
  }
}

/**
 * The answer to a request, or null when it isn't an episode link (a path that doesn't match, another method): the
 * site then answers as it would have, with the landing.
 */
export async function handleEpisodeLink(request: Request, fetcher: typeof fetch = fetch): Promise<Response | null> {
  if (request.method !== 'GET' && request.method !== 'HEAD') return null
  const link = parseEpisodeLink(new URL(request.url))
  if (!link) return null
  if (!isCrawler(request.headers.get('User-Agent'))) {
    return new Response(null, {
      status: 302,
      headers: { Location: webAppUrl(link), 'Cache-Control': 'no-store', Vary: 'User-Agent' },
    })
  }
  const preview = await readPreview(link, fetcher)
  const html = previewHtml(link, preview ?? landingPreview(link.language ?? DEFAULT_LANGUAGE))
  return new Response(request.method === 'HEAD' ? null : html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': preview ? PREVIEW_CACHE : FALLBACK_CACHE,
      Vary: 'User-Agent',
    },
  })
}
