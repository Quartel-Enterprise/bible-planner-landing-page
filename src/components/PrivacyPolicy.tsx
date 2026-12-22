import en from '../../public/legal/privacy.en.md?raw';
import es from '../../public/legal/privacy.es.md?raw';
import pt from '../../public/legal/privacy.pt.md?raw';
import { LegalPage } from '../legal/LegalPage';

const SOURCES = { en, pt, es };
const UPDATED = { en: 'Last updated:', pt: 'Última atualização:', es: 'Última actualización:' };

export function PrivacyPolicy() {
    return <LegalPage sources={SOURCES} updated={UPDATED} />;
}
