import { Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { logEvent } from '../analytics';
import { AppleIcon, GooglePlayIcon } from '../components/Icons';
import { useDeviceDetection } from '../hooks/useDeviceDetection';
import { useDownloadConfirmation } from '../hooks/useDownloadConfirmation';
import { useStoreLinks } from '../hooks/useStoreLinks';
import { useLandingCopy } from './copy';

type Target = 'android' | 'ios' | 'web';

/** The three ways in, the visitor's own first and filled: their store, or the web app on Windows and Linux. */
export function StoreButtons({ origin, className = '' }: { origin: 'hero' | 'cta_section'; className?: string }) {
    const { t } = useTranslation();
    const copy = useLandingCopy();
    const { isAndroid, isApple } = useDeviceDetection();
    const { playStoreUrl, appStoreUrl, webAppUrl } = useStoreLinks();
    const { handleDownload, DownloadConfirmationModal } = useDownloadConfirmation();

    const order: Target[] = isApple ? ['ios', 'web', 'android'] : isAndroid ? ['android', 'web', 'ios'] : ['web', 'android', 'ios'];
    const badges = {
        android: { url: playStoreUrl, icon: <GooglePlayIcon size={24} />, small: t('get_it_on'), strong: t('option_android') },
        ios: { url: appStoreUrl, icon: <AppleIcon size={26} />, small: t('download_on_the'), strong: t('option_ios') },
        web: { url: webAppUrl, icon: <Globe size={24} />, small: copy.stores.webSmall, strong: copy.stores.webStrong },
    };

    return (
        <div className={`store-row ${className}`}>
            {order.map((target, i) => (
                <a
                    key={target}
                    className={i === 0 ? 'store is-primary' : 'store'}
                    href={badges[target].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                        if (target === 'web') {
                            logEvent({ name: 'web_app_click', params: { origin } });
                            return;
                        }
                        logEvent({ name: 'download_click', params: { platform: target, origin } });
                        handleDownload(target, badges[target].url, e);
                    }}
                >
                    {badges[target].icon}
                    <span><small>{badges[target].small}</small><strong>{badges[target].strong}</strong></span>
                </a>
            ))}
            {DownloadConfirmationModal}
        </div>
    );
}
