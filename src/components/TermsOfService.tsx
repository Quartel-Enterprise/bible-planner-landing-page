import en from '../../public/legal/terms.en.md?raw';
import es from '../../public/legal/terms.es.md?raw';
import pt from '../../public/legal/terms.pt.md?raw';
import { LegalPage } from '../legal/LegalPage';

const SOURCES = { en, pt, es };
const UPDATED = { en: 'Last Updated:', pt: 'Última Atualização:', es: 'Última Actualización:' };

export function TermsOfService() {
    return <LegalPage sources={SOURCES} updated={UPDATED} />;
}
