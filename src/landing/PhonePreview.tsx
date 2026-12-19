import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CalendarDays, Check, ChevronLeft, CirclePlay, Flame, Lock, WifiOff } from 'lucide-react';
import { logEvent } from '../analytics';
import episode0 from '../assets/landing/episode_0.webp';
import episode1 from '../assets/landing/episode_1.webp';
import episode2 from '../assets/landing/episode_2.webp';
import episode3 from '../assets/landing/episode_3.webp';
import genesis from '../assets/landing/genesis.webp';
import { fill, useLandingCopy, type BookCode } from './copy';

type Order = 'book' | 'chronological';
type Tab = 'plans' | 'books' | 'episodes';
type Passage = [book: BookCode, from: number, to: number];

// Week 16 of the app's own plans (core/plan's week_16.json in bible-planner-client), with today on its fourth day.
const TOTAL_DAYS = 364;
const FIRST_DAY = 106;
const TODAY = 109;
const WEEK: Record<Order, Passage[][]> = {
    book: [[['1KI', 7, 7]], [['1KI', 8, 9]], [['1KI', 10, 11]], [['1KI', 12, 14]], [['1KI', 15, 17]], [['1KI', 18, 19]], [['1KI', 20, 21]]],
    chronological: [
        [['PSA', 56, 56], ['PSA', 120, 120], ['PSA', 140, 142]], [['1SA', 25, 27]], [['PSA', 17, 17], ['PSA', 35, 35], ['PSA', 54, 54], ['PSA', 63, 63]],
        [['1SA', 28, 31], ['PSA', 18, 18]], [['PSA', 121, 121], ['PSA', 123, 125], ['PSA', 127, 130]], [['2SA', 1, 4]], [['PSA', 6, 6], ['PSA', 8, 10], ['PSA', 14, 14]],
    ],
};
const DONE_AT_START = [106, 107, 108];
const CHAPTERS_BEFORE_WEEK = 6;
const FIRST_KINGS = 4;
const SHELF: [read: number, chapters: number][] = [[50, 50], [4, 4], [31, 31], [24, 24], [CHAPTERS_BEFORE_WEEK, 22], [0, 25]];
const COVERS = [episode0, episode1, episode2, episode3];
const RING = 2 * Math.PI * 26;

function dateOf(day: number): Date {
    const date = new Date();
    date.setDate(date.getDate() + day - TODAY);
    return date;
}

/** The days in a row up to today, or up to yesterday while today is still to read. */
function streakOf(done: Set<number>): number {
    let day = done.has(TODAY) ? TODAY : TODAY - 1;
    let streak = 0;
    while (done.has(day)) { streak++; day--; }
    return day < FIRST_DAY ? streak + FIRST_DAY - 1 : streak;
}

/** The app's three main tabs, working: marking a day moves the ring, the streak, the week and the book's chapters. */
export function PhonePreview() {
    const copy = useLandingCopy();
    const { phone } = copy;
    const [tab, setTab] = useState<Tab>('plans');
    const [order, setOrder] = useState<Order>('book');
    const [reading, setReading] = useState(false);
    const [doneDays, setDoneDays] = useState<Record<Order, Set<number>>>(() => ({ book: new Set(DONE_AT_START), chronological: new Set(DONE_AT_START) }));

    const done = doneDays[order];
    const count = FIRST_DAY - 1 + done.size;
    const streak = streakOf(done);
    const streakText = streak > 0 ? fill(phone.streak, { n: streak }) : phone.streakNone;
    const track = (action: string) => logEvent({ name: 'demo_interaction', params: { demo: 'phone', action } });

    const nameOf = (book: BookCode, passages: Passage[]) => {
        const chapters = passages.reduce((sum, [other, from, to]) => sum + (other === book ? to - from + 1 : 0), 0);
        return book === 'PSA' && chapters === 1 ? phone.onePsalm : phone.bookNames[book];
    };
    const label = (passages: Passage[]) => passages
        .map(([book, from, to], i) => {
            const name = i > 0 && passages[i - 1][0] === book ? '' : `${nameOf(book, passages)} `;
            return `${name}${from === to ? from : `${from}–${to}`}`;
        })
        .join(', ');

    const toggle = (day: number) => {
        track(done.has(day) ? 'unmark_day' : 'mark_day');
        const next = new Set(done);
        if (!next.delete(day)) next.add(day);
        setDoneDays({ ...doneDays, [order]: next });
    };

    const chaptersThisWeek = WEEK.book.reduce((sum, [[, from, to]], i) => sum + (doneDays.book.has(FIRST_DAY + i) ? to - from + 1 : 0), 0);
    const { monthDay, month, share } = useMemo(() => ({
        monthDay: new Intl.DateTimeFormat(copy.locale, { day: 'numeric', month: 'short' }),
        month: new Intl.DateTimeFormat(copy.locale, { month: 'short' }),
        share: new Intl.NumberFormat(copy.locale, { style: 'percent', maximumFractionDigits: 1 }),
    }), [copy.locale]);
    const percent = share.format(count / TOTAL_DAYS);
    const passage = phone.passages[order];
    const todayDone = done.has(TODAY);

    const plans = (
        <>
            <div className="segmented" role="group" aria-label={phone.orders.label}>
                {(['chronological', 'book'] as Order[]).map((value) => (
                    <button key={value} type="button" aria-pressed={order === value} onClick={() => { setOrder(value); track(`order_${value}`); }}>
                        {phone.orders[value]}
                    </button>
                ))}
            </div>
            <div className="today">
                <div className="today-top"><span>{todayDone ? phone.todayDone : phone.today}</span><span>{monthDay.format(dateOf(TODAY))}</span></div>
                <strong>{label(WEEK[order][TODAY - FIRST_DAY])}</strong>
                <small>{fill(phone.dayOf, { day: TODAY, total: TOTAL_DAYS })}</small>
                <div className="today-actions">
                    <button type="button" className="today-read" onClick={() => { setReading(true); track('read_now'); }}>{phone.read}<ArrowRight size={14} /></button>
                    <button type="button" className="today-check" aria-pressed={todayDone} aria-label={todayDone ? phone.unmark : phone.markRead} onClick={() => toggle(TODAY)}><Check size={16} /></button>
                </div>
            </div>
            <div className="plan-progress">
                <svg viewBox="0 0 64 64" className="ring" aria-hidden="true">
                    <circle cx="32" cy="32" r="26" />
                    <circle cx="32" cy="32" r="26" className="ring-fill" strokeDasharray={RING} strokeDashoffset={RING * (1 - count / TOTAL_DAYS)} />
                    <text x="32" y="36">{percent}</text>
                </svg>
                <div aria-live="polite">
                    <span className="sr-only">{phone.progress}: {percent}. </span>
                    <b>{fill(phone.daysOf, { done: count, total: TOTAL_DAYS })}</b>
                    <small>{fill(phone.remaining, { n: TOTAL_DAYS - count })}</small>
                    <small className="streak"><Flame size={12} />{streakText}</small>
                </div>
            </div>
            <div className="week-head"><b>{phone.week}</b><small>{fill(phone.weekOf, { done: done.size })}</small></div>
            <ul className="days">
                {WEEK[order].map((passages, i) => {
                    const day = FIRST_DAY + i;
                    const isDone = done.has(day);
                    const name = `${fill(phone.day, { n: day })}: ${label(passages)}`;
                    return (
                        <li key={day} className={day === TODAY ? 'is-today' : undefined}>
                            <button type="button" aria-pressed={isDone} aria-label={name} onClick={() => toggle(day)}>
                                <span className="date"><b>{dateOf(day).getDate()}</b><small>{month.format(dateOf(day))}</small></span>
                                <span className="t"><b>{fill(phone.day, { n: day })}</b><small>{label(passages)}</small></span>
                                <span className="box">{isDone && <Check size={12} strokeWidth={3} />}</span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </>
    );

    const books = (
        <>
            <p className="screen-title">{phone.books.title}</p>
            <ul className="shelf">
                {SHELF.map(([base, total], i) => {
                    const read = i === FIRST_KINGS ? base + chaptersThisWeek : base;
                    return (
                        <li key={phone.shelf[i]}>
                            <b>{phone.shelf[i]}</b>
                            <small>{fill(phone.books.chapters, { done: read, total })}</small>
                            <span className="bar"><i style={{ width: `${(read / total) * 100}%` }} /></span>
                        </li>
                    );
                })}
            </ul>
        </>
    );

    const episodes = (
        <>
            <div className="series">
                <img src={genesis} alt="" />
                <span><b>{phone.episodes.series}</b><small>{phone.episodes.about}</small></span>
            </div>
            <ul className="episode-list">
                {copy.features.episodes.list.map((episode, i) => (
                    <li key={episode.title}>
                        <img src={COVERS[i]} alt="" />
                        <span className="t"><b>{episode.title}</b><small>{fill(phone.episodes.min, { n: episode.min })}</small></span>
                        {i === 0 ? <span className="tag">{phone.episodes.free}</span> : <span className="tag tag-pro"><Lock size={10} />Pro</span>}
                    </li>
                ))}
            </ul>
        </>
    );

    const tabs: [Tab, typeof BookOpen][] = [['plans', CalendarDays], ['books', BookOpen], ['episodes', CirclePlay]];

    return (
        <div className="showcase" role="region" aria-label={phone.label}>
            <div className="phone">
                <div className="screen">
                    <div className="screen-status" aria-hidden="true"><span>9:41</span><span className="island" /><span className="battery"><i /></span></div>
                    {reading ? (
                        <div className="reader" key={order}>
                            <button type="button" className="reader-back" aria-label={phone.back} onClick={() => setReading(false)}><ChevronLeft size={18} /></button>
                            <p className="reader-title">{passage.title}</p>
                            <p className="scripture"><sup>1</sup>{passage.text}</p>
                            <div className="reader-rest" aria-hidden="true">{[96, 88, 93, 72, 0, 94, 90, 60].map((width, i) => <i key={i} style={{ width: `${width}%` }} />)}</div>
                            <button type="button" className="reader-done" onClick={() => { if (!todayDone) toggle(TODAY); setReading(false); }}>{todayDone ? <ChevronLeft size={15} /> : <Check size={15} />}{todayDone ? phone.back : phone.markRead}</button>
                        </div>
                    ) : (
                        <>
                            <div className="screen-body" key={tab}>{tab === 'plans' ? plans : tab === 'books' ? books : episodes}</div>
                            <div className="tabbar" role="group" aria-label={phone.tabs.label}>
                                {tabs.map(([value, Icon]) => (
                                    <button key={value} type="button" aria-pressed={tab === value} onClick={() => { setTab(value); track(`tab_${value}`); }}>
                                        <Icon size={18} /><span>{phone.tabs[value]}</span>
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
            <div className="float float-episodes">
                <span className="float-ic"><CirclePlay size={17} /></span>
                <span><b>{copy.hero.episodesTitle}</b><small>{copy.hero.episodesBody}</small></span>
            </div>
            <div className="float float-offline" aria-hidden="true">
                <span className="float-ic"><WifiOff size={17} /></span>
                <span><b>{copy.hero.offlineTitle}</b><small>{copy.hero.offlineBody}</small></span>
            </div>
        </div>
    );
}
