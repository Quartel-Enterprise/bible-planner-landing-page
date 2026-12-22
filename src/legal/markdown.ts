// The legal texts' Markdown (public/legal/<page>.<language>.md) as blocks, for the site's own pages. The apps read the
// same files with a parser of their own, so this one takes only what docs/legal.md lists and throws at anything else:
// scripts/legal.test.ts runs it over every file, so a wrong one fails the tests instead of showing wrong in an app.

export type LegalBlock =
  | { kind: 'section'; title: string; anchor: string }
  | { kind: 'heading'; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; header: string[]; rows: string[][] }
  | { kind: 'callout'; title: string; body: LegalBlock }

export type LegalDocument = { title: string; updated: string; blocks: LegalBlock[] }

export type LegalSpan =
  | { kind: 'text'; text: string }
  | { kind: 'bold'; text: string }
  | { kind: 'link'; text: string; address: string }

/** The document of a file. Throws, naming the line, at anything docs/legal.md doesn't list. */
export function parseLegalDocument(source: string): LegalDocument {
  const front = /^---\ntitle: (.+)\nupdated: (\d{4}-\d{2}-\d{2})\n---\n\n/.exec(source)
  if (!front) throw new Error('the file must start with its front matter: title and updated (YYYY-MM-DD)')
  if (!isDate(front[2])) throw new Error(`updated: ${front[2]} is not a date`)
  const body = source.slice(front[0].length).replace(/\n$/, '').split('\n\n')
  return { title: front[1], updated: front[2], blocks: body.map((block) => parseBlock(block, false)) }
}

// Why: Date takes February 31 as a day of March.
const isDate = (value: string) => {
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

// What a reader would take for the start of another block (a heading, a quote, a list, a rule, an attribute), in a
// paragraph or in a list item.
const BLOCK_START = /^(#|>|\d+[.)]( |$)|[*+] |-|\{|(_ *){3,}$)/

function parseBlock(source: string, inCallout: boolean): LegalBlock {
  const lines = source.split('\n')
  const fail = (message: string): never => {
    throw new Error(`${message}: "${lines[0]}"`)
  }
  if (lines.some((line) => line !== line.trim())) fail('a line has a space at its start or end')
  if (lines[0].startsWith('- ')) {
    if (!lines.every((line) => line.startsWith('- '))) fail("every line of a list is `- ` and an item's text")
    const items = lines.map((line) => line.slice(2))
    if (items.some((item) => BLOCK_START.test(item))) fail('a list item is text, not another block')
    return { kind: 'list', items: items.map(checked) }
  }
  if (inCallout && /^[#|>]/.test(lines[0])) fail('a callout holds its title and one paragraph or list')
  if (lines[0].startsWith('> ')) {
    const title = /^> \*\*([^*]+)\*\*$/.exec(lines[0])
    if (!title || lines[1] !== '>' || lines.length < 3) return fail('a callout is `> **Title**`, `>` and its text')
    if (!lines.slice(2).every((line) => line.startsWith('> '))) fail('a callout holds one paragraph or one list')
    const text = lines.slice(2).map((line) => line.slice(2)).join('\n')
    return { kind: 'callout', title: checked(title[1]), body: parseBlock(text, true) }
  }
  if (lines[0].startsWith('|')) {
    const [header, rule, ...rows] = lines.map((line) => {
      if (!/^\| .+ \|$/.test(line)) fail('a table row is `| cell | cell |`')
      return line.slice(2, -2).split(' | ')
    })
    if (!rows.length || rule.some((cell) => cell !== '---')) fail('a table is a header row, `| --- |` and rows')
    if ([rule, ...rows].some((row) => row.length !== header.length)) fail("every row of a table has the header's cells")
    return { kind: 'table', header: header.map(checked), rows: rows.map((row) => row.map(checked)) }
  }
  if (lines.length > 1 || !lines[0]) fail('a block is on one line, with one blank line before the next')
  const [line] = lines
  if (line.startsWith('## ')) {
    const section = /^## (.+) \{#([a-z0-9-]+)\}$/.exec(line)
    if (!section || section[1].includes('](')) return fail('a section is `## Title {#anchor}`, its title with no link')
    return { kind: 'section', title: checked(section[1]), anchor: section[2] }
  }
  if (line.startsWith('### ')) return { kind: 'heading', text: checked(line.slice(4)) }
  if (BLOCK_START.test(line)) fail('not a construct the legal texts take')
  return { kind: 'paragraph', text: checked(line) }
}

function checked(text: string): string {
  parseInline(text)
  return text
}

/** A text's plain, **bold** and [linked](address) parts. */
export function parseInline(text: string): LegalSpan[] {
  // Why: a reader takes ~~ for a strikethrough and &name; for the character it names, where the site shows them as is.
  if (/~~|&#?\w+;/.test(text)) throw new Error(`Markdown the legal texts don't take: "${text}"`)
  const spans: LegalSpan[] = []
  const plain = (part: string) => {
    if (/[*[\]<`\\|]/.test(part)) throw new Error(`Markdown the legal texts don't take: "${part.trim()}"`)
    if (part) spans.push({ kind: 'text', text: part })
  }
  let end = 0
  for (const match of text.matchAll(/\*\*([^*[\]<`\\|]+)\*\*|(?<!!)\[([^*[\]<`\\|]+)\]\(([^)\s]+)\)/g)) {
    plain(text.slice(end, match.index))
    if (match[1]) {
      spans.push({ kind: 'bold', text: match[1] })
    } else {
      if (!/^(\/(privacy|terms)(#[a-z0-9-]+)?|https:\/\/.+|mailto:[^@]+@[^@]+)$/.test(match[3])) {
        throw new Error(`a link goes to /privacy, /terms, one of their sections, https:// or mailto:, not ${match[3]}`)
      }
      spans.push({ kind: 'link', text: match[2], address: match[3] })
    }
    end = match.index + match[0].length
  }
  plain(text.slice(end))
  return spans
}
