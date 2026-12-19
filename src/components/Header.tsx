import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, Globe, Languages, Monitor, Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { logEvent } from '../analytics';
import { useDeviceDetection } from '../hooks/useDeviceDetection';
import { useDownloadConfirmation } from '../hooks/useDownloadConfirmation';
import { useStoreLinks } from '../hooks/useStoreLinks';
import type { ThemePreference } from '../hooks/useTheme';
import { useLandingCopy } from '../landing/copy';
import { AppleIcon, GooglePlayIcon } from './Icons';

interface HeaderProps {
    theme: ThemePreference;
    onThemeChange: (theme: ThemePreference) => void;
}

type DismissMethod = 'toggle_button' | 'click_outside' | 'escape' | 'navigation';

const LANGUAGES = [['en', 'English'], ['pt', 'Português'], ['es', 'Español']] as const;
const THEMES = [['light', Sun], ['dark', Moon], ['system', Monitor]] as const;

/** A button and the list it opens, closed by a click outside, Escape or a choice. */
function Menu({ id, label, buttonClass, button, children }: { id: string; label: string; buttonClass: string; button: ReactNode; children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    const close = useCallback((method: DismissMethod) => {
        setOpen(false);
        logEvent({ name: 'menu_dismiss', params: { menu_id: id, method } });
    }, [id]);

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (event: PointerEvent) => {
            if (!ref.current?.contains(event.target as Node)) close('click_outside');
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;
            close('escape');
            buttonRef.current?.focus();
        };
        document.addEventListener('pointerdown', onPointerDown);
        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('pointerdown', onPointerDown);
            document.removeEventListener('keydown', onKeyDown);
        };
    }, [open, close]);

    return (
        <div className="menu" ref={ref}>
            <button
                ref={buttonRef} type="button" className={buttonClass} aria-label={label} aria-expanded={open}
                onClick={() => {
                    if (open) {
                        close('toggle_button');
                        return;
                    }
                    logEvent({ name: 'menu_click', params: { menu_id: id } });
                    setOpen(true);
                }}
            >
                {button}
            </button>
            {open && <div className="menu-pop" onClick={() => close('navigation')}>{children}</div>}
        </div>
    );
}

export function Header({ theme, onThemeChange }: HeaderProps) {
    const { t, i18n } = useTranslation();
    const copy = useLandingCopy();
    const navigate = useNavigate();
    const location = useLocation();
    const { isIos, isAndroid, isApple } = useDeviceDetection();
    const { playStoreUrl, appStoreUrl, webAppUrl } = useStoreLinks();
    const { handleDownload, DownloadConfirmationModal } = useDownloadConfirmation();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const lang = i18n.language.split('-')[0];
    const ThemeIcon = THEMES.find(([value]) => value === theme)![1];
    const sections = (['features', 'how', 'platforms', 'pricing', 'faq'] as const);

    const changeLanguage = (language: string) => {
        logEvent({ name: 'language_change', params: { language } });
        i18n.changeLanguage(language);
        navigate({ pathname: location.pathname.replace(/^\/[^/]+/, `/${language}`), search: location.search, hash: location.hash });
    };

    const stores = [
        { platform: 'android' as const, url: playStoreUrl, icon: <GooglePlayIcon size={18} />, label: t('option_android') },
        { platform: 'ios' as const, url: appStoreUrl, icon: <AppleIcon size={18} />, label: t('option_ios') },
    ];
    if (isApple) stores.reverse();
    const phoneStore = isIos || isAndroid ? stores[0] : null;

    return (
        <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
            <div className="wrap">
                <Link
                    className="logo" to={`/${lang}`}
                    onClick={() => {
                        logEvent({ name: 'logo_click', params: { target: 'text' } });
                        window.scrollTo({ top: 0 });
                    }}
                >
                    <img src="/icon.svg" alt="" width={32} height={32} />
                    <span>{t('app_title')}</span>
                </Link>
                <nav className="nav" aria-label={copy.nav.label}>
                    {sections.map((section) => (
                        <Link key={section} to={`/${lang}#${section}`} onClick={() => logEvent({ name: 'navigation_click', params: { target: section, origin: 'header' } })}>
                            {copy.nav[section]}
                        </Link>
                    ))}
                </nav>
                <div className="header-end">
                    <Menu id="language_menu" label={t('language')} buttonClass="icon-button" button={<><Languages size={18} /><span className="lang-code">{lang.toUpperCase()}</span></>}>
                        {LANGUAGES.map(([code, name]) => (
                            <button key={code} type="button" lang={code} aria-pressed={code === lang} onClick={() => changeLanguage(code)}>{name}</button>
                        ))}
                    </Menu>
                    <Menu id="theme_menu" label={copy.header.theme} buttonClass="icon-button" button={<ThemeIcon size={18} />}>
                        {THEMES.map(([value, Icon]) => (
                            <button
                                key={value} type="button" aria-pressed={value === theme}
                                onClick={() => {
                                    logEvent({ name: 'theme_change', params: { theme: value } });
                                    onThemeChange(value);
                                }}
                            >
                                <Icon size={17} />{copy.header[value]}
                            </button>
                        ))}
                    </Menu>
                    {phoneStore ? (
                        <a
                            className="btn btn-primary btn-sm header-get" href={phoneStore.url} target="_blank" rel="noopener noreferrer"
                            onClick={() => logEvent({ name: 'download_click', params: { platform: phoneStore.platform, origin: 'header_main_button' } })}
                        >
                            {copy.header.get}
                        </a>
                    ) : (
                        <Menu id="download_menu" label={copy.header.get} buttonClass="btn btn-primary btn-sm header-get" button={<>{copy.header.get}<ChevronDown size={15} /></>}>
                            {stores.map((store) => (
                                <a
                                    key={store.platform} href={store.url} target="_blank" rel="noopener noreferrer"
                                    onClick={(e) => {
                                        logEvent({ name: 'download_click', params: { platform: store.platform, origin: 'header_menu' } });
                                        handleDownload(store.platform, store.url, e);
                                    }}
                                >
                                    {store.icon}{store.label}
                                </a>
                            ))}
                            <a href={webAppUrl} target="_blank" rel="noopener noreferrer" onClick={() => logEvent({ name: 'web_app_click', params: { origin: 'header_menu' } })}>
                                <Globe size={18} />{copy.header.openWeb}
                            </a>
                        </Menu>
                    )}
                </div>
            </div>
            {DownloadConfirmationModal}
        </header>
    );
}
