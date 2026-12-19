import type { ReactNode } from 'react';
import { ArrowRight, Check, ChevronDown, CirclePlay, CloudDownload, Globe, Headphones, Highlighter, Image, Laptop, RefreshCw, Smartphone, Sparkles, Tablet, TrendingUp, Type } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { logEvent } from '../analytics';
import shareArt from '../assets/landing/ruth.webp';
import { useDownloadConfirmation } from '../hooks/useDownloadConfirmation';
import { useReveal } from '../hooks/useReveal';
import { useStoreLinks } from '../hooks/useStoreLinks';
import { EpisodesDemo, HighlightsDemo, ListenDemo, StudyDemo, TextSizeDemo } from './demos';
import { PhonePreview } from './PhonePreview';
import { StoreButtons } from './StoreButtons';
import { useLandingCopy } from './copy';

function SectionHead({ kicker, title, lead, center }: { kicker: string; title: string; lead?: string; center?: boolean }) {
    return (
        <div className={center ? 'section-head center' : 'section-head'} data-reveal>
            <span className="kicker">{kicker}</span>
            <h2>{title}</h2>
            {lead && <p>{lead}</p>}
        </div>
    );
}

function Tile({ icon, title, body, size = '', children }: { icon: ReactNode; title: string; body: string; size?: '' | 'wide' | 'hero-tile'; children?: ReactNode }) {
    return (
        <article className={`tile ${size}`} data-reveal>
            <span className="ic">{icon}</span>
            <h3>{title}</h3>
            <p>{body}</p>
            {children}
        </article>
    );
}

function Features() {
    const { features, locale } = useLandingCopy();
    return (
        <section className="section section-alt" id="features">
            <div className="wrap">
                <SectionHead kicker={features.kicker} title={features.title} lead={features.lead} />
                <div className="bento">
                    <Tile size="hero-tile" icon={<CirclePlay size={20} />} title={features.episodes.title} body={features.episodes.body}>
                        <p className="tile-stat">{features.episodes.stat}</p>
                        <EpisodesDemo />
                    </Tile>
                    <div className="bento-stack">
                        <Tile icon={<CloudDownload size={20} />} title={features.offline.title} body={features.offline.body}>
                            <div className="tile-visual file-card">
                                <span><b>{features.offline.file}</b><small><Check size={13} strokeWidth={3} />{features.offline.ready}</small></span>
                                <span className="bar"><i style={{ width: '100%' }} /></span>
                            </div>
                        </Tile>
                        <Tile icon={<TrendingUp size={20} />} title={features.progress.title} body={features.progress.body}>
                            <div className="tile-visual bars-chart">
                                {features.progress.rows.map(([book, percent]) => (
                                    <div key={book}><span>{book}</span><span className="bar"><i style={{ width: `${percent}%` }} /></span><b>{percent}%</b></div>
                                ))}
                            </div>
                        </Tile>
                    </div>
                    <Tile size="wide" icon={<Highlighter size={20} />} title={features.marks.title} body={features.marks.body}><HighlightsDemo /></Tile>
                    <Tile size="wide" icon={<Sparkles size={20} />} title={features.study.title} body={features.study.body}><StudyDemo /></Tile>
                    <Tile size="wide" icon={<Headphones size={20} />} title={features.listen.title} body={features.listen.body}><ListenDemo key={locale} /></Tile>
                    <Tile size="wide" icon={<Image size={20} />} title={features.share.title} body={features.share.body}>
                        <div className="tile-visual">
                            <div className="share-card">
                                <img src={shareArt} alt="" loading="lazy" />
                                <blockquote className="scripture">{features.share.verse}<cite>{features.share.ref}</cite></blockquote>
                            </div>
                        </div>
                    </Tile>
                    <Tile size="wide" icon={<Type size={20} />} title={features.yours.title} body={features.yours.body}><TextSizeDemo /></Tile>
                    <Tile size="wide" icon={<RefreshCw size={20} />} title={features.sync.title} body={features.sync.body}>
                        <div className="tile-visual sync-demo" aria-hidden="true"><Smartphone /><i /><Tablet /><i /><Laptop /></div>
                    </Tile>
                </div>
            </div>
        </section>
    );
}

function Platforms() {
    const { platforms } = useLandingCopy();
    const { playStoreUrl, appStoreUrl, webAppUrl } = useStoreLinks();
    const { handleDownload, DownloadConfirmationModal } = useDownloadConfirmation();
    const cards = [
        { name: 'Android', body: platforms.android, icon: <Smartphone size={26} />, target: 'android', url: playStoreUrl, action: platforms.onPlay },
        { name: platforms.iosName, body: platforms.ios, icon: <Tablet size={26} />, target: 'ios', url: appStoreUrl, action: platforms.onAppStore },
        { name: 'Mac', body: platforms.mac, icon: <Laptop size={26} />, target: 'ios', url: appStoreUrl, action: platforms.onAppStore },
        { name: 'Web', body: platforms.web, icon: <Globe size={26} />, target: 'web', url: webAppUrl, action: platforms.onWeb },
    ] as const;

    return (
        <section className="section section-alt" id="platforms">
            <div className="wrap">
                <SectionHead kicker={platforms.kicker} title={platforms.title} lead={platforms.lead} />
                <div className="platforms">
                    {cards.map((card, i) => (
                        <article className="platform" key={i} data-reveal>
                            {card.icon}
                            <h3>{card.name}</h3>
                            <p>{card.body}</p>
                            <a
                                className="status" href={card.url} target="_blank" rel="noopener noreferrer"
                                onClick={(e) => {
                                    if (card.target === 'web') {
                                        logEvent({ name: 'web_app_click', params: { origin: 'platforms' } });
                                        return;
                                    }
                                    logEvent({ name: 'download_click', params: { platform: card.target, origin: 'platforms' } });
                                    handleDownload(card.target, card.url, e);
                                }}
                            >
                                {card.action}<ArrowRight size={15} />
                            </a>
                        </article>
                    ))}
                </div>
            </div>
            {DownloadConfirmationModal}
        </section>
    );
}

function Pricing() {
    const { pricing } = useLandingCopy();
    const list = (items: string[]) => <ul>{items.map((item) => <li key={item}><Check size={18} />{item}</li>)}</ul>;
    return (
        <section className="section" id="pricing">
            <div className="wrap">
                <SectionHead kicker={pricing.kicker} title={pricing.title} lead={pricing.lead} />
                <div className="plans">
                    <article className="plan" data-reveal><h3>{pricing.freeName}</h3>{list(pricing.free)}</article>
                    <article className="plan plan-pro" data-reveal><h3>{pricing.proName}</h3>{list(pricing.pro)}<p>{pricing.proNote}</p></article>
                </div>
            </div>
        </section>
    );
}

export function Landing() {
    const copy = useLandingCopy();
    const { i18n } = useTranslation();
    const ref = useReveal<HTMLDivElement>();
    const { hero, how, privacy, faq, cta } = copy;

    return (
        <div className="landing" ref={ref}>
            <section className="hero">
                <div className="wrap hero-grid">
                    <div className="hero-words">
                        <span className="eyebrow"><span className="dot" />{hero.eyebrow}</span>
                        <h1>{hero.title} <span className="accent">{hero.accent}</span></h1>
                        <p className="lead">{hero.lead}</p>
                        <StoreButtons origin="hero" />
                        <p className="hero-note"><a href="#how">{hero.seeHow}<ArrowRight size={16} /></a></p>
                    </div>
                    <PhonePreview />
                </div>
            </section>

            <Features />

            <section className="section" id="how">
                <div className="wrap">
                    <SectionHead kicker={how.kicker} title={how.title} />
                    <ol className="steps">
                        {how.steps.map((step, i) => <li key={i} data-reveal><h3>{step.title}</h3><p>{step.body}</p></li>)}
                    </ol>
                </div>
            </section>

            <Platforms />
            <Pricing />

            <section className="section section-flush">
                <div className="wrap">
                    <div className="privacy-band" data-reveal>
                        <div>
                            <h2>{privacy.title}</h2>
                            <p>{privacy.lead}</p>
                            <Link to={`/${i18n.language.split('-')[0]}/privacy`} onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}>{privacy.link}</Link>
                        </div>
                        <ul>{privacy.items.map((item) => <li key={item}><Check size={20} />{item}</li>)}</ul>
                    </div>
                </div>
            </section>

            <section className="section section-alt" id="faq">
                <div className="wrap">
                    <SectionHead kicker={faq.kicker} title={faq.title} center />
                    <div className="faq">
                        {faq.items.map((item, i) => (
                            <details key={i} data-reveal onToggle={(e) => { if (e.currentTarget.open) logEvent({ name: 'faq_open', params: { question: i + 1 } }); }}>
                                <summary>{item.q}<ChevronDown size={20} /></summary>
                                <p>{item.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section cta-final">
                <div className="wrap">
                    <img className="app-icon" src="/icon.svg" alt="" width={72} height={72} data-reveal />
                    <h2 data-reveal>{cta.title}</h2>
                    <p data-reveal>{cta.lead}</p>
                    <div data-reveal><StoreButtons origin="cta_section" className="center-row" /></div>
                </div>
            </section>
        </div>
    );
}
