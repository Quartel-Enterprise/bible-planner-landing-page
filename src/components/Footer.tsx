import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { logEvent } from '../analytics';
import { useOpenTarget } from '../hooks/useOpenTarget';
import { useRemoteConfig } from '../hooks/useRemoteConfig';
import { useLandingCopy } from '../landing/copy';

const CONTACT = 'quare.software@gmail.com';
const INSTAGRAM: Record<string, string> = { pt: 'bible.planner.brasil', es: 'bible.planner.espanol', en: 'bible.planner' };

export function Footer() {
    const { t, i18n } = useTranslation();
    const copy = useLandingCopy();
    const { showInstagram } = useRemoteConfig();
    const { linkTo, confirmation } = useOpenTarget();
    const lang = i18n.language.split('-')[0];
    const toTop = () => window.scrollTo({ top: 0, behavior: 'instant' });

    return (
        <footer className="site-footer">
            <div className="wrap">
                <div className="footer-grid">
                    <div>
                        <Link className="logo" to={`/${lang}`} onClick={toTop}><img src="/icon.svg" alt="" width={32} height={32} /><span>{t('app_title')}</span></Link>
                        <p>{copy.footer.tag}</p>
                        <p><a href={`mailto:${CONTACT}`}>{CONTACT}</a></p>
                    </div>
                    <nav className="footer-links" aria-label={copy.footer.label}>
                        <Link to={`/${lang}/privacy`} onClick={() => { logEvent({ name: 'select_content', params: { content_type: 'legal', item_id: 'privacy_policy', origin: 'footer' } }); toTop(); }}>{t('privacy_policy')}</Link>
                        <Link to={`/${lang}/terms`} onClick={() => { logEvent({ name: 'select_content', params: { content_type: 'legal', item_id: 'terms_of_service', origin: 'footer' } }); toTop(); }}>{t('terms_of_service')}</Link>
                        <Link to={`/${lang}/open-source`} onClick={() => { logEvent({ name: 'navigation_click', params: { target: 'open_source', origin: 'footer' } }); toTop(); }}>{t('open_source')}</Link>
                        {showInstagram && <a href={`https://www.instagram.com/${INSTAGRAM[lang] ?? INSTAGRAM.en}`} target="_blank" rel="noopener noreferrer" onClick={() => logEvent({ name: 'social_click', params: { platform: 'instagram', origin: 'footer' } })}>Instagram</a>}
                        <a {...linkTo('web', 'footer')}>{copy.footer.webApp}</a>
                        <a {...linkTo('android', 'footer')}>{t('option_android')}</a>
                        <a {...linkTo('ios', 'footer')}>{t('option_ios')}</a>
                    </nav>
                </div>
                <p className="footer-bottom">{t('footer_copyright', { year: new Date().getFullYear() })} · {t('footer_rights')}</p>
            </div>
            {confirmation}
        </footer>
    );
}
