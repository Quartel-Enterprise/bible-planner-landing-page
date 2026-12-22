import { useEffect, useMemo, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { COPY } from '../landing/copy';
import { parseInline, parseLegalDocument, type LegalBlock } from './markdown.ts';

export type LegalLanguage = 'en' | 'pt' | 'es';

type Props = {
    /** The page's Markdown in each language: public/legal/<page>.<language>.md. */
    sources: Record<LegalLanguage, string>;
    /** What comes before the date in each language. */
    updated: Record<LegalLanguage, string>;
};

/** A section and what is under it, or a callout, which stands as a section of its own with its text in a box. */
type Section = { title: string; anchor?: string; isCallout: boolean; blocks: LegalBlock[]; headings: Heading[] };
type Heading = { title: string; blocks: LegalBlock[] };

const textStyle: CSSProperties = { lineHeight: 1.8, color: 'var(--color-text-secondary)' };
const boxStyle: CSSProperties = {
    backgroundColor: 'var(--color-surface)',
    padding: '1.5rem',
    borderRadius: '0.5rem',
    border: '1px solid var(--color-border)',
};

function toSections(blocks: LegalBlock[]): Section[] {
    const sections: Section[] = [];
    for (const block of blocks) {
        if (block.kind === 'section') {
            sections.push({ title: block.title, anchor: block.anchor, isCallout: false, blocks: [], headings: [] });
        } else if (block.kind === 'callout') {
            sections.push({ title: block.title, isCallout: true, blocks: [block.body], headings: [] });
        } else {
            // Why: a text before any section, or after a callout, still has to show.
            if (!sections.length || sections[sections.length - 1].isCallout) {
                sections.push({ title: '', isCallout: false, blocks: [], headings: [] });
            }
            const section = sections[sections.length - 1];
            if (block.kind === 'heading') section.headings.push({ title: block.text, blocks: [] });
            else (section.headings[section.headings.length - 1] ?? section).blocks.push(block);
        }
    }
    return sections;
}

function Inline({ text, language }: { text: string; language: LegalLanguage }) {
    return parseInline(text).map((span, index) => {
        if (span.kind === 'bold') return <strong key={index}>{span.text}</strong>;
        if (span.kind === 'text') return span.text;
        if (span.address.startsWith('/')) return <Link key={index} to={`/${language}${span.address}`}>{span.text}</Link>;
        return <a key={index} href={span.address}>{span.text}</a>;
    });
}

function Blocks({ blocks, gap, language, style }: { blocks: LegalBlock[]; gap: string; language: LegalLanguage; style?: CSSProperties }) {
    return blocks.map((block, index) => {
        const marginBottom = index < blocks.length - 1 ? gap : 0;
        switch (block.kind) {
            case 'list':
                return (
                    <ul key={index} style={{ ...textStyle, paddingLeft: '1.5rem', ...style }}>
                        {block.items.map((item, i) => (
                            <li key={i} style={{ marginBottom: '0.5rem' }}><Inline text={item} language={language} /></li>
                        ))}
                    </ul>
                );
            case 'table':
                return (
                    <div key={index} style={{ overflowX: 'auto', marginBottom }}>
                        <table style={{ ...textStyle, borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr>{block.header.map((cell, i) => <th key={i} style={{ padding: '0.5rem 1rem 0.5rem 0' }}><Inline text={cell} language={language} /></th>)}</tr>
                            </thead>
                            <tbody>
                                {block.rows.map((row, r) => (
                                    <tr key={r}>{row.map((cell, i) => <td key={i} style={{ padding: '0.5rem 1rem 0.5rem 0', verticalAlign: 'top' }}><Inline text={cell} language={language} /></td>)}</tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );
            case 'paragraph':
                return <p key={index} style={{ ...textStyle, marginBottom, ...style }}><Inline text={block.text} language={language} /></p>;
            default:
                return null;
        }
    });
}

export function LegalPage({ sources, updated }: Props) {
    const { i18n } = useTranslation();
    const current = i18n.language.split('-')[0];
    // Why hasOwn: `in` takes `constructor` (`?lng=constructor`) for a language.
    const language: LegalLanguage = Object.hasOwn(sources, current) ? current as LegalLanguage : 'en';
    const { title, date, sections } = useMemo(() => {
        const document = parseLegalDocument(sources[language]);
        return {
            title: document.title,
            // Why UTC: the date has no time, and its midnight is still the day before west of Greenwich.
            date: new Intl.DateTimeFormat(COPY[language].locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(document.updated)),
            sections: toSections(document.blocks),
        };
    }, [sources, language]);

    // Why here too: the page loads after the router looked for the address's #section. Why instant: it is where the page
    // opens, not a move from where the reader was.
    useEffect(() => {
        if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }, []);

    return (
        <div className="legal-page">
            <div className="container" style={{ maxWidth: '800px' }}>
                <h1 className="animate-slide-up" style={{ marginBottom: '0.5rem', color: 'var(--color-text)' }}>
                    {title}
                </h1>
                <p className="animate-slide-up delay-100" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '3rem' }}>
                    {updated[language]} {date}
                </p>

                {sections.map((section, index) => (
                    <div key={index} id={section.anchor} className="animate-slide-up" style={{ marginBottom: '2.5rem', animationDelay: `${(index + 2) * 0.1}s` }}>
                        {section.title && (
                            <h2 style={{
                                fontSize: section.isCallout ? '1.8rem' : '1.5rem',
                                marginBottom: '1rem',
                                color: section.isCallout ? 'var(--color-primary)' : 'var(--color-text)',
                                fontWeight: section.isCallout ? 700 : 600
                            }}>
                                <Inline text={section.title} language={language} />
                            </h2>
                        )}
                        <Blocks blocks={section.blocks} gap="1rem" language={language} style={section.isCallout ? boxStyle : undefined} />
                        {section.headings.map((heading, headingIndex) => (
                            <div key={headingIndex} style={{ marginTop: '1.5rem', marginLeft: '1rem' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', color: 'var(--color-text)', fontWeight: 600 }}>
                                    <Inline text={heading.title} language={language} />
                                </h3>
                                <Blocks blocks={heading.blocks} gap="0.75rem" language={language} />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
