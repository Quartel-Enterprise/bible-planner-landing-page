import { Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AppleIcon, GooglePlayIcon } from '../components/Icons';
import { useDeviceDetection } from '../hooks/useDeviceDetection';
import { useOpenTarget, type OpenTarget } from '../hooks/useOpenTarget';
import { useLandingCopy } from './copy';

/** The three ways in, the visitor's own first and filled: their store, or the web app on Windows and Linux. */
export function StoreButtons({ origin, className = '' }: { origin: 'hero' | 'cta_section'; className?: string }) {
    const { t } = useTranslation();
    const copy = useLandingCopy();
    const { isAndroid, isApple } = useDeviceDetection();
    const { linkTo, confirmation } = useOpenTarget();

    const order: OpenTarget[] = isApple ? ['ios', 'web', 'android'] : isAndroid ? ['android', 'web', 'ios'] : ['web', 'android', 'ios'];
    const badges = {
        android: { icon: <GooglePlayIcon size={24} />, small: t('get_it_on'), strong: t('option_android') },
        ios: { icon: <AppleIcon size={26} />, small: t('download_on_the'), strong: t('option_ios') },
        web: { icon: <Globe size={24} />, small: copy.stores.webSmall, strong: copy.stores.webStrong },
    };

    return (
        <div className={`store-row ${className}`}>
            {order.map((target, i) => (
                <a key={target} className={i === 0 ? 'store is-primary' : 'store'} {...linkTo(target, origin)}>
                    {badges[target].icon}
                    <span><small>{badges[target].small}</small><strong>{badges[target].strong}</strong></span>
                </a>
            ))}
            {confirmation}
        </div>
    );
}
