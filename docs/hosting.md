# Hosting

The site is the Cloudflare Pages project `bible-planner-landing`, in the same Cloudflare account as the web app
(`web.bibleplanner.app`, the Pages project `bible-planner-web`) and the media Workers (`media.bibleplanner.app`).

- **The files** are what `npm run build` writes to `dist/`: the landing (`index.html` and its bundles), `public/`'s
  files (`robots.txt`, `app-ads.txt`, the pictures, `/.well-known/`, the [legal texts](legal.md)) and the release-notes feeds.
- **A Pages Function** ([`functions/_middleware.ts`](../functions/_middleware.ts), whose logic is
  [`edge/site.ts`](../edge/site.ts)) answers every path but the ones that are only ever files: `/assets/*`,
  `logo.png`, `icon.svg`, `robots.txt` and `app-ads.txt`
  ([`public/_routes.json`](../public/_routes.json)). A visit to the landing is then one call of the function.
- [`wrangler.jsonc`](../wrangler.jsonc) names the project and its folder, for `wrangler pages dev`.

## What the function answers

In this order:

| Request | Answer |
| --- | --- |
| Anything on `bibleplanner.app` (the apex) but `/release-notes/*`, `/.well-known/*` and the files the function never sees, which the apex serves too | `301` to the same path and query on `https://www.bibleplanner.app` |
| `/e/<book>/<number>` | An episode's share link: a crawler's preview or a person's redirect ([Episode share links](episode-links.md)) |
| `/release-notes/*` | The feed, with `Access-Control-Allow-Origin: *`, or a `404` for a language with none ([Release notes](release-notes.md)) |
| `/.well-known/*` | The file (`apple-app-site-association` as `application/json`), or a `404` |
| `/legal/*` | The text, with `Access-Control-Allow-Origin: *` (the web app reads it), or a `404` for a language with none ([Legal pages](legal.md)) |
| A file the site doesn't have (a path with any extension but `.html`) | `404`, so that an agent or a crawler doesn't take the landing for it |
| Any other path | Its file, or the landing for a path with none, which the site's router then reads (Pages does that for a site with no `404.html`) |

The apex answers the feeds itself rather than redirecting them: the apps ask for
`https://bibleplanner.app/release-notes/<language>.json`, and the web app, on another origin, can't follow a redirect
that has no `Access-Control-Allow-Origin`. It answers `/.well-known/` too: whoever verifies a host by a file there
doesn't follow a redirect.

On any host but those two (the project's `pages.dev` addresses) every answer of the function says
`X-Robots-Tag: noindex`, so a search engine doesn't list a copy of the site.

## What programs read

The landing is drawn by its scripts, so whoever doesn't run them (most AI agents that fetch a page) would get an empty
one. The build writes these for them, from the landing's own words (`src/landing/copy.ts`), in
[`scripts/agent-files.ts`](../scripts/agent-files.ts):

- `/llms.txt`: what the app is and where to go next, as [llmstxt.org](https://llmstxt.org) describes. Lighthouse's
  agentic browsing checks read it.
- `/en.md`, `/pt.md` and `/es.md`: the landing as Markdown, which the head of `index.html` links to.
- `/sitemap.xml`: every page in every language. `robots.txt` names it.
- The `<noscript>` of `index.html`, with links to all of it.

## Deploying

The [`deploy`](../.github/workflows/deploy.yml) workflow tests, builds and deploys on every push to `main`, and by
hand from the Actions tab. It needs two repository secrets, and deploys nothing without them:

- `CLOUDFLARE_API_TOKEN`: an API token with **Account › Cloudflare Pages › Edit**, as the web app's.
- `CLOUDFLARE_ACCOUNT_ID`: the account's id.

By hand, from the root of a checkout of `main` with wrangler signed in (`npx wrangler login`), with the version the
workflow pins:

```bash
npm ci && npm run build
npx wrangler@4.170.0 pages deploy dist --project-name=bible-planner-landing --branch=main
```

`--branch=main` is what makes it production (`bible-planner-landing.pages.dev` and the project's domains). Any other
name deploys a preview at `https://<branch>.bible-planner-landing.pages.dev`, which is how to show a change before it
merges: there is no automatic preview per pull request.

Locally, `npm run build` then `npx wrangler@4.170.0 pages dev dist` serves the files and the function at
`http://localhost:8788`:

```bash
curl -si -A 'WhatsApp/2.23.20.0 A' 'http://localhost:8788/e/genesis/1?t=90'
curl -si http://localhost:8788/.well-known/apple-app-site-association | head -n 8
```

Why Pages and not a Worker with static assets, as Blitz Split's site: in December 2026 this account couldn't turn on
the `workers.dev` address of a new Worker (the API answered error 10013 for any Worker, from wrangler and from the
dashboard), which also makes `wrangler deploy` fail. Pages has the same pieces, and the web app already uses it.

## Analytics

No web analytics script counts the site's visits (the Meta and OpenAI pixels in `index.html` report to the ad
platforms): the site's events go to Firebase Analytics ([Analytics events](analytics_events.md)). Cloudflare Web
Analytics can count page views once it is turned on for the project in the Cloudflare dashboard (the Pages project's
**Metrics**, or **Analytics & Logs › Web Analytics**): Cloudflare then adds its script to the page, and the
Content-Security-Policy of `index.html` lets it in (`static.cloudflareinsights.com`).
