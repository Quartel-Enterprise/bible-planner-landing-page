import { useEffect, useRef, useState } from 'react';
import { AArrowDown, AArrowUp, ArrowRight, Pause, Play, Sparkles, X } from 'lucide-react';
import { logEvent } from '../analytics';
import episode0 from '../assets/landing/episode_0.webp';
import episode1 from '../assets/landing/episode_1.webp';
import episode2 from '../assets/landing/episode_2.webp';
import episode3 from '../assets/landing/episode_3.webp';
import narrationEn from '../assets/landing/narration-en.mp3';
import narrationPt from '../assets/landing/narration-pt.mp3';
import { useStoreLinks } from '../hooks/useStoreLinks';
import { fill, useLandingCopy, type HighlightColor } from './copy';

const SCENES = [episode0, episode1, episode2, episode3];
const COLORS: HighlightColor[] = ['yellow', 'green', 'blue', 'pink'];
const SECONDS_PER_VERSE = 2.6;
// marks.verses read aloud, and the second each verse starts at: changing a verse means recording it again. Spanish has
// none, as the app narrates no Spanish version, so its example only moves through the verses.
const NARRATIONS: Record<string, { src: string; starts: number[] }> = {
    'en-US': { src: narrationEn, starts: [0, 3.44, 12.12] },
    'pt-BR': { src: narrationPt, starts: [0, 2.58, 11.52] },
};
const SIZES = [20, 25, 30, 36];

const track = (demo: string, action: string) => logEvent({ name: 'demo_interaction', params: { demo, action } });

export function EpisodesDemo() {
    const { episodes } = useLandingCopy().features;
    const { phone } = useLandingCopy();
    const { webAppUrl } = useStoreLinks();
    const [picked, setPicked] = useState(1);
    const episode = episodes.list[picked];

    return (
        <div className="tile-visual episodes-demo">
            <div className="stage">
                {SCENES.map((scene, i) => <img key={scene} src={scene} alt="" loading="lazy" className={i === picked ? 'on' : undefined} />)}
                <div className="stage-text">
                    <small>{episode.ref}</small>
                    <b>{episode.title}</b>
                </div>
                <a className="stage-play" href={webAppUrl} target="_blank" rel="noopener noreferrer" onClick={() => logEvent({ name: 'web_app_click', params: { origin: 'episodes' } })}>
                    {episodes.play}<ArrowRight size={15} />
                </a>
            </div>
            <div className="episode-picks" role="group" aria-label={episodes.pick}>
                {episodes.list.map((item, i) => (
                    <button key={item.title} type="button" aria-pressed={i === picked} onClick={() => { setPicked(i); track('episodes', `episode_${i}`); }}>
                        <img src={SCENES[i]} alt="" loading="lazy" />
                        <span><b>{item.title}</b><small>{fill(phone.episodes.min, { n: item.min })}</small></span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export function HighlightsDemo() {
    const { marks } = useLandingCopy().features;
    const [selected, setSelected] = useState(2);
    const [colors, setColors] = useState<Partial<Record<number, HighlightColor>>>({ 2: 'yellow' });

    const paint = (color?: HighlightColor) => {
        setColors({ ...colors, [selected]: color });
        track('highlights', color ?? 'remove');
    };

    return (
        <div className="tile-visual marks-demo">
            <p className="marks-chapter">{marks.chapter}</p>
            <div className="verses">
                {marks.verses.map((verse, i) => (
                    <button key={verse} type="button" className="verse" aria-pressed={selected === i} onClick={() => setSelected(i)}>
                        <sup>{i + 1}</sup><span data-color={colors[i]}>{verse}</span>
                    </button>
                ))}
            </div>
            <div className="palette" role="group" aria-label={`${marks.palette}, ${fill(marks.verse, { n: selected + 1 })}`}>
                {COLORS.map((color) => (
                    <button key={color} type="button" className="swatch" data-color={color} aria-label={marks.colors[color]} aria-pressed={colors[selected] === color} onClick={() => paint(color)} />
                ))}
                <button type="button" className="swatch swatch-none" aria-label={marks.remove} disabled={!colors[selected]} onClick={() => paint()}><X size={14} /></button>
                <small>{marks.hint}</small>
            </div>
        </div>
    );
}

export function StudyDemo() {
    const { study } = useLandingCopy().features;
    const [part, setPart] = useState(0);

    return (
        <div className="tile-visual study-demo">
            <div className="segmented" role="group" aria-label={study.tabs}>
                {study.parts.map((item, i) => (
                    <button key={item.tab} type="button" aria-pressed={part === i} onClick={() => { setPart(i); track('study', `part_${i}`); }}>{item.tab}</button>
                ))}
            </div>
            <p className="study-text" aria-live="polite" key={part}>{study.parts[part].text}</p>
            <div className="ask" aria-hidden="true"><Sparkles size={16} /><span>{study.ask}</span></div>
        </div>
    );
}

export function ListenDemo() {
    const { locale, features: { listen, marks } } = useLandingCopy();
    const narration = NARRATIONS[locale];
    const audioRef = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);
    const [verse, setVerse] = useState(0);

    useEffect(() => {
        if (!playing || narration) return;
        const timer = setInterval(() => setVerse((current) => (current + 1) % marks.verses.length), SECONDS_PER_VERSE * 1000);
        return () => clearInterval(timer);
    }, [playing, narration, marks.verses.length]);

    // An <audio> taken off the page would keep playing.
    useEffect(() => {
        const audio = audioRef.current;
        return () => audio?.pause();
    }, []);

    const toggle = () => {
        track('listen', playing ? 'pause' : 'play');
        const audio = audioRef.current;
        if (!audio) setPlaying(!playing);
        else if (playing) audio.pause();
        else audio.play().catch(() => setPlaying(false));
    };

    return (
        <div className={`tile-visual listen-demo ${playing ? 'is-playing' : ''}`}>
            {narration && (
                <audio
                    ref={audioRef} src={narration.src} preload="none"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onEnded={() => setVerse(0)}
                    onTimeUpdate={(e) => {
                        const { currentTime, ended } = e.currentTarget;
                        if (!ended) setVerse(narration.starts.filter((start) => currentTime >= start).length - 1);
                    }}
                />
            )}
            <p className="scripture">
                {marks.verses.map((text, i) => <span key={text} className={i === verse ? 'now' : undefined}>{text} </span>)}
            </p>
            <div className="player">
                <button type="button" aria-label={playing ? listen.pause : listen.play} onClick={toggle}>
                    {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                </button>
                <span className="wave" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ height: `${28 + ((i * 37) % 68)}%`, animationDelay: `${(i % 7) * -0.17}s` }} />)}</span>
                <small>{listen.note}</small>
            </div>
        </div>
    );
}

export function TextSizeDemo() {
    const { yours } = useLandingCopy().features;
    const [size, setSize] = useState(1);
    const change = (step: number) => { setSize(size + step); track('text_size', step > 0 ? 'larger' : 'smaller'); };

    return (
        <div className="tile-visual size-demo">
            <span className="scripture" style={{ fontSize: SIZES[size] }}>{yours.sample}</span>
            <span role="group" aria-label={yours.size}>
                <button type="button" aria-label={yours.smaller} disabled={size === 0} onClick={() => change(-1)}><AArrowDown size={18} /></button>
                <button type="button" aria-label={yours.larger} disabled={size === SIZES.length - 1} onClick={() => change(1)}><AArrowUp size={18} /></button>
            </span>
        </div>
    );
}
