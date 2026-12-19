// What the site says to a program that doesn't run its scripts (an AI agent, a search engine): /llms.txt
// (https://llmstxt.org), the landing's words as Markdown in each language, the sitemap, and index.html's <noscript>.
// All of it comes from the landing's own copy, so that it can't promise something else. vite.config.ts writes them.
import type { LandingCopy } from '../src/landing/copy.ts'

export const ORIGIN = 'https://www.bibleplanner.app'
const WEB_APP = 'https://web.bibleplanner.app'
const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.quare.bibleplanner'
const APP_STORE = 'https://apps.apple.com/us/app/bible-planner-reading-plans/id6756151777'
const SOURCE = 'https://github.com/Quartel-Enterprise/bible-planner-client'

const LANGUAGES = [['en', 'English'], ['pt', 'Português (Brasil)'], ['es', 'Español']] as const
const PAGES = ['', '/privacy', '/terms', '/open-source']

export type Copies = Record<(typeof LANGUAGES)[number][0], LandingCopy>

const bullets = (items: string[]) => items.map((item) => `- ${item}`).join('\n')
const explained = (items: { title: string; body: string }[]) => bullets(items.map(({ title, body }) => `**${title}**: ${body}`))

/** The landing in one language, as Markdown. */
export function landingMarkdown(copy: LandingCopy): string {
  const { hero, features, how, platforms, pricing, privacy, faq } = copy
  const { episodes, offline, marks, study, listen, progress, sync, share, yours } = features
  return [
    '# Bible Planner',
    `> ${copy.meta.description}`,
    hero.lead,
    `## ${features.title}`,
    explained([episodes, offline, marks, study, listen, progress, sync, share, yours]),
    `## ${how.title}`,
    how.steps.map(({ title, body }, i) => `${i + 1}. **${title}**: ${body}`).join('\n'),
    `## ${platforms.title}`,
    bullets([
      `[${platforms.onPlay}](${PLAY_STORE}): ${platforms.android}`,
      `[${platforms.onAppStore}](${APP_STORE}): ${platforms.iosName}. ${platforms.ios}`,
      `[${platforms.onAppStore} (Mac)](${APP_STORE}): ${platforms.mac}`,
      `[${platforms.onWeb}](${WEB_APP}): ${platforms.web}`,
    ]),
    `## ${pricing.title}`,
    pricing.lead,
    `### ${pricing.freeName}`,
    bullets(pricing.free),
    `### ${pricing.proName}`,
    bullets(pricing.pro),
    pricing.proNote,
    `## ${privacy.title}`,
    privacy.lead,
    bullets(privacy.items),
    `## ${faq.title}`,
    ...faq.items.flatMap(({ q, a }) => [`### ${q}`, a]),
  ].join('\n\n') + '\n'
}

export function llmsTxt({ en }: Copies): string {
  return [
    '# Bible Planner',
    `> ${en.meta.description}`,
    en.hero.lead,
    bullets([...en.pricing.free.map((item) => `Free: ${item}`), ...en.pricing.pro.map((item) => `Pro: ${item}`)]),
    '## Get the app',
    bullets([
      `[Web app](${WEB_APP}): ${en.platforms.web}`,
      `[Google Play](${PLAY_STORE}): ${en.platforms.android}`,
      `[App Store](${APP_STORE}): For iPhone, iPad and Mac.`,
    ]),
    '## About the app',
    bullets(LANGUAGES.map(([code, name]) => `[${name}](${ORIGIN}/${code}.md): features, reading plans, platforms, Free and Pro, privacy and questions`)),
    '## Optional',
    bullets([
      `[Privacy policy](${ORIGIN}/en/privacy)`,
      `[Terms of service](${ORIGIN}/en/terms)`,
      `[Source code](${SOURCE})`,
      `[Release notes](${ORIGIN}/release-notes/en.json): every version, newest first, as JSON`,
    ]),
  ].join('\n\n') + '\n'
}

export function sitemap(): string {
  const urls = PAGES.flatMap((page) => LANGUAGES.map(([code]) => [
    '  <url>',
    `    <loc>${ORIGIN}/${code}${page}</loc>`,
    ...LANGUAGES.map(([other]) => `    <xhtml:link rel="alternate" hreflang="${other}" href="${ORIGIN}/${other}${page}"/>`),
    '  </url>',
  ].join('\n')))
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

/** index.html's body for whoever runs no script: otherwise the page is an empty <div>. */
export function noscript({ en }: Copies): string {
  const links = [[WEB_APP, 'Web app'], [PLAY_STORE, 'Google Play'], [APP_STORE, 'App Store'], ...LANGUAGES.map(([code, name]) => [`/${code}.md`, name])]
  return `<noscript>
    <h1>Bible Planner</h1>
    <p>${escape(en.meta.description)}</p>
    <ul>${links.map(([href, name]) => `<li><a href="${escape(href)}">${name}</a></li>`).join('')}</ul>
  </noscript>`
}

/** Every file, by its name at the site's root. */
export const agentFiles = (copies: Copies): Record<string, string> => ({
  'llms.txt': llmsTxt(copies),
  'sitemap.xml': sitemap(),
  ...Object.fromEntries(LANGUAGES.map(([code]) => [`${code}.md`, landingMarkdown(copies[code])])),
})
