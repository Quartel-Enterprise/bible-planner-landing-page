import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { parseInline, parseLegalDocument, type LegalBlock } from '../src/legal/markdown.ts'

const PAGES = ['privacy', 'terms']
const LANGUAGES = ['en', 'pt', 'es']
const read = (page: string, language: string) =>
  parseLegalDocument(readFileSync(`public/legal/${page}.${language}.md`, 'utf8'))
const document = (body: string) => parseLegalDocument(`---\ntitle: Terms\nupdated: 2026-12-21\n---\n\n${body}\n`)

// What a language's text must share with English's: its blocks in order, its sections' anchors and numbers.
const shape = (blocks: LegalBlock[]): string[] =>
  blocks.map((block) => {
    switch (block.kind) {
      case 'section': return `section ${block.anchor} ${number(block.title)}`
      case 'heading': return `heading ${number(block.text)}`
      case 'list': return `list ${block.items.length}`
      case 'table': return `table ${block.header.length}x${block.rows.length}`
      case 'callout': return `callout ${number(block.title)} ${shape([block.body])}`
      default: return block.kind
    }
  })
const number = (title: string) => /^[\d.]+(?= )/.exec(title)?.[0] ?? ''

const texts = (block: LegalBlock): string[] => {
  switch (block.kind) {
    case 'section': return [block.title]
    case 'list': return block.items
    case 'table': return [...block.header, ...block.rows.flat()]
    case 'callout': return [block.title, ...texts(block.body)]
    default: return [block.text]
  }
}

test('every page has every language, and nothing else is in the folder', () => {
  const expected = PAGES.flatMap((page) => LANGUAGES.map((language) => `${page}.${language}.md`))
  assert.deepEqual(readdirSync('public/legal').sort(), expected.sort())
})

for (const page of PAGES) {
  test(`${page}: every language has English's blocks, anchors, numbers and date`, () => {
    const english = read(page, 'en')
    for (const language of LANGUAGES) {
      const translated = read(page, language)
      assert.equal(translated.updated, english.updated, language)
      assert.deepEqual(shape(translated.blocks), shape(english.blocks), language)
    }
  })

  // Why: the texts refer to one another by these numbers ("Section 4.3").
  test(`${page}: sections and headings are numbered in order, each section with an anchor of its own`, () => {
    const { blocks } = read(page, 'en')
    const sections = blocks.filter((block) => block.kind === 'section')
    let section = 0
    let heading = 0
    for (const block of blocks) {
      if (block.kind === 'section' || (block.kind === 'callout' && number(block.title))) {
        section += 1
        heading = 0
        assert.equal(number(block.title), `${section}.`, block.title)
      } else if (block.kind === 'heading') {
        heading += 1
        assert.equal(number(block.text), `${section}.${heading}`, block.text)
      }
    }
    assert.equal(new Set(sections.map(({ anchor }) => anchor)).size, sections.length)
  })

  test(`${page}: a link to a section goes to one that exists`, () => {
    for (const language of LANGUAGES) {
      for (const span of read(page, language).blocks.flatMap(texts).flatMap(parseInline)) {
        const target = span.kind === 'link' ? /^\/(\w+)#(.+)$/.exec(span.address) : null
        if (!target) continue
        const found = read(target[1], language).blocks.some((block) => block.kind === 'section' && block.anchor === target[2])
        assert.ok(found, `${language}: ${target[0]}`)
      }
    }
  })
}

test('reads every construct docs/legal.md lists', () => {
  const { title, updated, blocks } = document(
    [
      '## 1. A section {#a-section}',
      'A paragraph (like __oppref), in Profile > Privacy.',
      '### 1.1 A heading',
      '- One\n- Two',
      '> **Summary**\n>\n> Its paragraph.',
      '> **In short**\n>\n> - Its list',
      '| Purpose | Data |\n| --- | --- |\n| Sync | Notes |',
    ].join('\n\n'),
  )
  assert.equal(title, 'Terms')
  assert.equal(updated, '2026-12-21')
  assert.deepEqual(blocks, [
    { kind: 'section', title: '1. A section', anchor: 'a-section' },
    { kind: 'paragraph', text: 'A paragraph (like __oppref), in Profile > Privacy.' },
    { kind: 'heading', text: '1.1 A heading' },
    { kind: 'list', items: ['One', 'Two'] },
    { kind: 'callout', title: 'Summary', body: { kind: 'paragraph', text: 'Its paragraph.' } },
    { kind: 'callout', title: 'In short', body: { kind: 'list', items: ['Its list'] } },
    { kind: 'table', header: ['Purpose', 'Data'], rows: [['Sync', 'Notes']] },
  ])
})

test('reads bold and links inside a text', () => {
  assert.deepEqual(parseInline('See **this** and the [policy](/privacy#security).'), [
    { kind: 'text', text: 'See ' },
    { kind: 'bold', text: 'this' },
    { kind: 'text', text: ' and the ' },
    { kind: 'link', text: 'policy', address: '/privacy#security' },
    { kind: 'text', text: '.' },
  ])
})

test('refuses what the apps would show wrong', () => {
  for (const body of [
    '# A title',
    '## A section with no anchor',
    '#### A fourth level',
    '1. A numbered list',
    '1) Another numbered list',
    '* Another list mark',
    '- One\n  - Nested',
    '- - Nested on its line',
    '- 1. A numbered item',
    '- > A quote in an item',
    '___',
    'Two\nlines',
    'Two blank lines\n\n\nafter it',
    '---',
    '> A quote with no title',
    '> **Title**\n>\n> One\n>\n> Two',
    '| Only |\n| --- |',
    '| A | B |\n| --- | --- |\n| One |',
    'Some *italics*',
    'Some `code`',
    'Some ~~strikethrough~~',
    'An &amp; entity',
    'A <br> tag',
    '![A picture](https://example.com/a.png)',
    'A [link](javascript:alert)',
    'A [link](/elsewhere)',
  ]) {
    assert.throws(() => document(body), Error, body)
  }
  for (const updated of ['December 21', '2026-02-31', '2026-13-01']) {
    assert.throws(() => parseLegalDocument(`---\ntitle: Terms\nupdated: ${updated}\n---\n\nText\n`), Error, updated)
  }
})
