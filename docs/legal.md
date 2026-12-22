# Legal pages

The privacy policy and the terms of service are written once, in Markdown, one file per page and language:
`public/legal/<page>.<language>.md` (`privacy` and `terms`; `en`, `pt` and `es`). Two readers take those files:

- **The site.** `/<language>/privacy` and `/<language>/terms` are drawn from them
  ([`src/legal/LegalPage.tsx`](../src/legal/LegalPage.tsx)): the build puts each page's texts in its bundle.
- **The apps** (bible-planner-client) download `https://www.bibleplanner.app/legal/<page>.<language>.md` and draw it
  with their own components. The address answers `text/markdown` with an `ETag`, `304` to an `If-None-Match` that
  still holds, and `404` for a language the site doesn't have ([Hosting](hosting.md)), so that the app falls back to
  English.

## Changing a text

1. Edit the Markdown of every language, and set `updated` in each one's front matter.
2. Run `npm test`. It fails, as CI and the deploy do, when a page or a language is missing, when a language's blocks,
   anchors, numbers or date aren't English's, or when the Markdown has anything this page doesn't list
   ([`scripts/legal.test.ts`](../scripts/legal.test.ts)).

The apps in people's hands parse the same files, so a new construct needs an app release first: never add one here
alone. It is the format of Blitz Split's legal texts (`docs/legal.md` in blitz-split-site), except for what
[is different here](#what-is-different-from-blitz-split).

## What the Markdown takes

```markdown
---
title: Privacy Policy
updated: 2026-12-18
---

## 1. A section {#anchor}

A paragraph, on one line, with **bold** and a [link](/terms#anchor).

### 1.1 A heading inside the section

- A list item, on one line.

> **A callout's title**
>
> Its one paragraph, or one list.

| Purpose | Data |
| --- | --- |
| A row | Its cells, with the same inline text as a paragraph |
```

- **Front matter**: `title` (the page's heading) and `updated` (`YYYY-MM-DD`, the same in every language), in this
  order. Each reader writes the date in the language's own format, after its own "Last updated".
- **Blocks**, one blank line between two: a section (`##`), a heading (`###`), a paragraph, a list (`- `, one level),
  a callout (`>`: a `**Title**` line, a `>` line, then one paragraph or one list) and a table (a header row,
  `| --- |`, rows). Every block's text is on one line.
- **A section's anchor** (`{#anchor}`) is its id on the page (`/en/privacy#security`), and what the apps scroll to.
  It is the same in every language, so a link keeps its place when the language changes. Never rename one, since
  links to it exist.
- **Inline**: `**bold**` and `[text](address)`, one never inside the other. An address is `/privacy` or `/terms`, with
  or without a section's anchor (`/privacy#security`; the page adds the language), `https://…` or `mailto:…`. Nothing
  else: no italics, strikethrough, code, images, numbered or nested lists, line breaks, HTML or its `&entities;`.
- **`>` and `_` inside a line** are the characters themselves (`Profile > Privacy options`, `__oppref`): a reader must
  not take them for a quote or for emphasis.

## What is different from Blitz Split

- **The numbers are in the text** (`## 4. …`, `### 4.3 …`), since the texts refer to one another by them
  ("Section 4.3"). A reader shows the titles as they are and adds no number of its own. A callout that closes a page
  may have one too ("20. Acknowledgment" in the terms).
- **The callout is at the end**, not the start: the policy's summary and the terms' acknowledgment. The site draws it
  as a section with its text in a box.
- **No `<mark>`**: a text with something still to decide isn't published.
