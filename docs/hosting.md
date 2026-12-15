# Hosting

The site is a Cloudflare Worker with static assets, `bible-planner-landing` ([`wrangler.jsonc`](../wrangler.jsonc)),
in the same Cloudflare account as the web app (`web.bibleplanner.app`) and the media Workers
(`media.bibleplanner.app`).

- **The files** are what `npm run build` writes to `dist/`: the landing (`index.html` and its bundles), `public/`'s
  files (`robots.txt`, `app-ads.txt`, the pictures, `/.well-known/`) and the release-notes feeds.
- **The Worker** ([`edge/worker.ts`](../edge/worker.ts), whose logic is [`edge/site.ts`](../edge/site.ts)) answers
  every path but `/assets/*` and `/thumbnails/*`, which are only ever files (`run_worker_first`).

## What the Worker answers

In this order:

| Request | Answer |
| --- | --- |
| Anything on `bibleplanner.app` (the apex) but `/release-notes/*` (and `/assets/*` and `/thumbnails/*`, which the Worker never sees and are served as files on the apex too) | `301` to the same path and query on `https://www.bibleplanner.app` |
| `/e/<book>/<number>` | An episode's share link: a crawler's preview or a person's redirect ([Episode share links](episode-links.md)) |
| `/release-notes/*` | The feed, with `Access-Control-Allow-Origin: *`, or a `404` for a language with none ([Release notes](release-notes.md)) |
| `/.well-known/*` | The file (`apple-app-site-association` as `application/json`), or a `404` |
| Any other path | Its file, or the landing for a path with none (`not_found_handling: single-page-application`), which the site's router then reads |

The apex answers the feeds itself rather than redirecting them: the apps ask for
`https://bibleplanner.app/release-notes/<language>.json`, and the web app, on another origin, can't follow a redirect
that has no `Access-Control-Allow-Origin`.

## Deploying

The [`deploy`](../.github/workflows/deploy.yml) workflow tests, builds and deploys on every push to `main`, and by
hand from the Actions tab. It needs two repository secrets, and deploys nothing without them:

- `CLOUDFLARE_API_TOKEN`: an API token made from Cloudflare's **Edit Cloudflare Workers** template, restricted to
  the account and to the `bibleplanner.app` zone.
- `CLOUDFLARE_ACCOUNT_ID`: the account's id.

By hand, from a checkout of `main` with wrangler signed in (`npx wrangler login`):

```bash
npm ci && npm run build && npx wrangler deploy
```

There is no preview per pull request. To try a change, run it locally: `npm run build`, then `npx wrangler dev`
serves the Worker and the files at `http://localhost:8787`.

```bash
curl -si -A 'WhatsApp/2.23.20.0 A' 'http://localhost:8787/e/genesis/1?t=90'
curl -si http://localhost:8787/.well-known/apple-app-site-association | head -n 8
```

## Analytics

Vercel Web Analytics left with Vercel, and nothing in the code replaces it: the site's events already go to Firebase
Analytics ([Analytics events](analytics_events.md)). Cloudflare Web Analytics can count page views with no change
here, once it is turned on for the hostname in the Cloudflare dashboard (**Analytics & Logs › Web Analytics**).

## Moving off Vercel

Until the domains point at Cloudflare, Vercel still deploys `main` and serves `www.bibleplanner.app`, with
`vercel.json` and `middleware.ts` (the same `edge/episode-link.ts`, as a Vercel Routing Middleware). Both are kept
until the move is done, so pointing the records back at Vercel undoes it. Once the Vercel project is deleted, remove
`vercel.json`, `middleware.ts` and the `@vercel/functions` dependency.
