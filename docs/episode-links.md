# Episode share links

An episode of a book's series is shared as a link on this site:

```
https://www.bibleplanner.app/e/<book>/<number>[?t=<seconds>][&lang=<language>]
```

- **`<book>`**: the lowercase English slug (`genesis`, `1-samuel`, `song-of-songs`).
- **`<number>`**: the episode's number, without zero padding (`0` is a book's introduction).
- **`t`**: optional, the second to start at (`0` to `99999`).
- **`lang`**: optional, `pt-BR`, `en` or `es`: the language of the app that shared the link.

The site has no page for an episode. What a request for the link gets depends on who asks:

| Who asks | What it gets |
| --- | --- |
| A link-preview crawler (WhatsApp, iMessage, Telegram, Slack, Discord, Facebook, X…) | A small HTML page with the episode's meta tags |
| A person's browser | A `302` to `https://web.bibleplanner.app/e/<book>/<number>`, where the episode plays |
| A phone or Mac with the app installed | Nothing: the system opens the app instead ([App links](#app-links)) |

The site's Pages Function ([Hosting](hosting.md)) answers it before the site's files; what it answers is
[`edge/episode-link.ts`](../edge/episode-link.ts). A path under
`/e/` that isn't exactly a slug and a number (`/e/Genesis/01`, `/e/genesis`) is not an episode link: the landing
answers it, as it does any unknown path.

## Who is a crawler

A browser's `User-Agent` says `Mozilla/` and none of the words preview fetchers use: a name that ends in `bot` or
`Bot` (Twitterbot, TelegramBot, Slackbot, Discordbot), `preview`, `facebookexternalhit`, `crawl`, `spider`… An app's
bare name isn't one of them: Telegram's, Pinterest's and Slack's own in-app browsers say it too. Everything else is a
crawler, a request with no `User-Agent` included, so a fetcher nobody listed still gets the link's tags. The page a crawler gets also carries a
link and a one-line script to the web app, for a person whose browser was taken for one.

## The preview

The words and the card come from the episodes Worker (`bible-planner-api`), which keeps one JSON and one 1200 × 630
PNG per episode and language, public:

```
https://media.bibleplanner.app/share/<book>/<number>/<language>.json
https://media.bibleplanner.app/share/<book>/<number>/<language>.png
```

The middleware reads the JSON in the link's `lang` (`pt-BR` when the link has none or an unknown one) and writes
`<title>`, `og:title`, `og:description`, `og:image` (with its width, height, type and alt), `og:url`, `og:type`
(`website`), `og:site_name`, `og:locale` and the Twitter card tags (`summary_large_image`).

- **`og:url`** is the link without `t`. It keeps `lang=en` or `lang=es`: Facebook reads a page again at its `og:url`,
  and without `lang` an English link's preview would come back in Portuguese. `lang=pt-BR`, the default, is left
  out, so the Portuguese preview has one address.
- **The image** is `image.path` of the JSON, resolved on `https://media.bibleplanner.app`; a path that leaves that
  origin makes the JSON unreadable.
- **When the JSON can't be read** (an episode not published answers 401 or 404; a timeout of 3 s; a shape that isn't
  the Worker's), the page carries the landing's own tags instead: "Bible Planner", the landing's description in the
  link's language and the logo. Never an error page.
- **Cache**: a page with an episode's tags is `public, max-age=300` on top of the JSON's own hour; the landing's tags
  are `no-store`, so an episode shows its preview as soon as it is published. Both say `Vary: User-Agent`.

## The redirect

A browser is sent to `https://web.bibleplanner.app/e/<book>/<number>`, with `t` and `lang` when the link has valid
ones, in that order; every other parameter is dropped. The address is built from the fixed origin and the values the
path's pattern accepted, never from the request's own text, so it can't point anywhere else. The share JSON isn't
read for a browser.

## App links

Both files are in `public/.well-known/`, served as JSON without a redirect on `www.bibleplanner.app`. The function
answers an unknown `/.well-known/` path with a 404, not the landing.

- **[`assetlinks.json`](../public/.well-known/assetlinks.json)** (Android App Links): lets `com.quare.bibleplanner`
  handle the site's links. The app's manifest only claims the `/e/` prefix, which is what scopes it: the file's format
  has no paths. `sha256_cert_fingerprints` holds the **app signing key** certificate's SHA-256, copied from Play Console
  (**Test and release › App integrity › App signing**): the key Play signs the store's build with. A build signed
  with another key (a debug build, the upload key) isn't verified and opens the link in the browser.
- **[`apple-app-site-association`](../public/.well-known/apple-app-site-association)** (Universal Links): the iOS app
  (`TTV2A365LG.com.quare.bibleplanner.BiblePlanner`) and the Mac app (`TTV2A365LG.com.quare.bibleplanner.macos`), for
  `/e/*` only. The file has no extension, so the function gives it its `Content-Type`.

After a change, check both:

```bash
curl -si https://www.bibleplanner.app/.well-known/assetlinks.json | head -n 12
curl -si https://www.bibleplanner.app/.well-known/apple-app-site-association | head -n 12
```

## Tests

`npm test` runs [`edge/episode-link.test.ts`](../edge/episode-link.test.ts) and
[`edge/site.test.ts`](../edge/site.test.ts) (the Pages Function around it) with Node's own test runner. It needs
Node 24 or newer, which runs TypeScript as is (an older one fails with `ERR_UNKNOWN_FILE_EXTENSION`). It covers who
is a crawler, the tags built from a fixture of the share JSON, the landing's tags when it can't be read (and that
their description is still `src/i18n.ts`'s), and which paths and parameters reach the redirect. The `build` workflow
runs it.

To see what a deployment answers:

```bash
curl -si -A 'WhatsApp/2.23.20.0 A' 'https://www.bibleplanner.app/e/genesis/1?t=90'
curl -si -A 'Mozilla/5.0 (X11; Linux x86_64) Firefox/143.0' 'https://www.bibleplanner.app/e/genesis/1?t=90'
```
