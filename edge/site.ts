// What the site answers on Cloudflare Pages (functions/_middleware.ts runs it; public/_routes.json says for which
// paths): the apex's redirect to www, an episode's share link, the files other programs ask for by name, and
// otherwise the site's own files, with the landing for an unknown path. See docs/hosting.md.
import { handleEpisodeLink, SITE_ORIGIN } from './episode-link.ts'

/** The site's files, as Pages serves them (`env.ASSETS`): an unknown path answers the landing. */
export type Assets = { fetch(request: Request): Promise<Response> }

const APEX_HOST = 'bibleplanner.app'
const SITE_HOSTS = [APEX_HOST, new URL(SITE_ORIGIN).hostname]
// The folders whose files something other than a browser asks for by name: see fileOrNotFound.
const WELL_KNOWN = '/.well-known/'
const RELEASE_NOTES = '/release-notes/'
// The legal texts the apps draw (docs/legal.md): a file, or a 404 for a language with none, as any other file.
const LEGAL = '/legal/'
// A file, at the root or not: no page's address has an extension. Not .html: /index.html is the landing.
const FILE_NAME = /\.(?!html$)[a-z0-9]+$/i
// Why: the file has no extension to tell its type by, and Apple reads it only as JSON.
const APPLE_APP_SITE_ASSOCIATION = '/.well-known/apple-app-site-association'

// Why: whoever asks for a file the site doesn't have (a release-notes language, a crawler's security.txt) must hear
// that it doesn't exist, not get the landing, which it then fails to parse.
async function fileOrNotFound(request: Request, assets: Assets, headers: Record<string, string>): Promise<Response> {
  // Why without the asker's conditions: "you already have it" (a 304) doesn't say whether "it" is the file or the
  // landing, which an asker that once kept the landing under this path would then keep for good.
  const file = await assets.fetch(unconditional(request))
  if (isLanding(file) || !file.ok) {
    return notFound(headers)
  }
  return withHeaders(file, headers)
}

function unconditional(request: Request): Request {
  const copy = new Request(request)
  copy.headers.delete('If-None-Match')
  copy.headers.delete('If-Modified-Since')
  return copy
}

function isLanding(response: Response): boolean {
  return (response.headers.get('Content-Type') ?? '').startsWith('text/html')
}

function notFound(headers: Record<string, string>): Response {
  return new Response('Not found\n', {
    status: 404,
    headers: { ...headers, 'Content-Type': 'text/plain; charset=utf-8' },
  })
}

function withHeaders(response: Response, headers: Record<string, string>): Response {
  const copy = new Response(response.body, response)
  for (const [name, value] of Object.entries(headers)) copy.headers.set(name, value)
  return copy
}

export async function handleRequest(request: Request, assets: Assets, fetcher: typeof fetch = fetch): Promise<Response> {
  const response = await answer(request, assets, fetcher)
  // Why: the project's own pages.dev addresses, where a deployment is checked, are copies of the site that a search
  // engine must not list beside it.
  if (SITE_HOSTS.includes(new URL(request.url).hostname)) return response
  return withHeaders(response, { 'X-Robots-Tag': 'noindex' })
}

async function answer(request: Request, assets: Assets, fetcher: typeof fetch): Promise<Response> {
  const url = new URL(request.url)
  const isReleaseNotes = url.pathname.startsWith(RELEASE_NOTES)
  const isWellKnown = url.pathname.startsWith(WELL_KNOWN)
  // Why the feeds are answered on the apex too: the apps ask for them there, and the web app, on another origin,
  // can't follow a redirect that has no Access-Control-Allow-Origin. Why /.well-known/ is: whoever verifies a host
  // by a file there (Android, Apple) doesn't follow a redirect.
  if (url.hostname === APEX_HOST && !isReleaseNotes && !isWellKnown) {
    return new Response(null, { status: 301, headers: { Location: `${SITE_ORIGIN}${url.pathname}${url.search}` } })
  }
  const episode = await handleEpisodeLink(request, fetcher)
  if (episode) return episode
  // Why any origin may read a feed, and its 404: the web app reads it from web.bibleplanner.app.
  if (isReleaseNotes) return fileOrNotFound(request, assets, { 'Access-Control-Allow-Origin': '*' })
  if (url.pathname === APPLE_APP_SITE_ASSOCIATION) {
    return fileOrNotFound(request, assets, { 'Content-Type': 'application/json' })
  }
  if (isWellKnown) return fileOrNotFound(request, assets, {})
  const file = await assets.fetch(request)
  if (!FILE_NAME.test(url.pathname)) return file
  // Why: an agent or a crawler that asks for a file the site doesn't have (/llms-full.txt, /ai.json) must not take the
  // landing for it. Why a 304 is asked again without conditions: it doesn't say
  // whether it stands for the file or for the landing, which the site once answered under these paths.
  const checked = file.status === 304 ? await assets.fetch(unconditional(request)) : file
  // Why any origin may read a legal text, and its 404: the web app reads it from web.bibleplanner.app.
  const isLegal = url.pathname.startsWith(LEGAL)
  const headers: Record<string, string> = isLegal ? { 'Access-Control-Allow-Origin': '*' } : {}
  if (isLanding(checked)) return notFound(headers)
  return isLegal ? withHeaders(file, headers) : file
}
