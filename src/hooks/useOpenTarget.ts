import type { MouseEvent, ReactElement } from 'react';
import { logEvent } from '../analytics';
import { useDownloadConfirmation } from './useDownloadConfirmation';
import { useStoreLinks } from './useStoreLinks';

export type OpenTarget = 'android' | 'ios' | 'web';

/**
 * The one rule for every link that opens a store or the web app: its address, its event, and the question asked first
 * when the store isn't the visitor's. Render the dialog once, where it outlives the link (a menu's link is gone on click).
 */
export function useOpenTarget() {
    const { playStoreUrl, appStoreUrl, webAppUrl } = useStoreLinks();
    const { handleDownload, DownloadConfirmationModal } = useDownloadConfirmation();
    const urls: Record<OpenTarget, string> = { android: playStoreUrl, ios: appStoreUrl, web: webAppUrl };

    const linkTo = (target: OpenTarget, origin: string) => ({
        href: urls[target],
        target: '_blank',
        rel: 'noopener noreferrer',
        onClick: (event: MouseEvent) => {
            if (target === 'web') {
                logEvent({ name: 'web_app_click', params: { origin } });
                return;
            }
            logEvent({ name: 'download_click', params: { platform: target, origin } });
            handleDownload(target, urls[target], event);
        },
    });

    return { linkTo, confirmation: DownloadConfirmationModal as ReactElement };
}
