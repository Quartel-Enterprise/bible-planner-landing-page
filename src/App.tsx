import { useEffect, Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useParams, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { useTheme } from './hooks/useTheme'
import { Landing } from './landing/Landing'
import { useLandingCopy } from './landing/copy'
import { logEvent } from './analytics'
import { trackOpenAiPageView } from './openaiAds'

const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy').then(module => ({ default: module.PrivacyPolicy })));
const TermsOfService = lazy(() => import('./components/TermsOfService').then(module => ({ default: module.TermsOfService })));
const OpenSource = lazy(() => import('./components/OpenSource').then(module => ({ default: module.OpenSource })));
const StoreRedirectStub = lazy(() => import('./components/StoreRedirect').then(module => ({ default: module.StoreRedirect })));

function LanguageRedirect({ to }: { to?: string }) {
  const navigate = useNavigate();

  useEffect(() => {
    // Detect browser language
    const browserLang = navigator.language.toLowerCase();
    let targetLang = 'en'; // default to English

    if (browserLang.startsWith('pt')) {
      targetLang = 'pt';
    } else if (browserLang.startsWith('es')) {
      targetLang = 'es';
    }

    // Redirect to detected language
    const { search, hash } = window.location;
    const targetPath = to ? `/${targetLang}/${to}${search}${hash}` : `/${targetLang}${search}${hash}`;
    navigate(targetPath, { replace: true });
  }, [navigate, to]);

  return null;
}

function AppContent() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { lang } = useParams();
  const copy = useLandingCopy();
  const { preference, choose } = useTheme();

  // Update language based on route
  useEffect(() => {
    if (lang && ['en', 'pt', 'es'].includes(lang)) {
      i18n.changeLanguage(lang);
    }
  }, [lang, i18n]);

  useEffect(() => {
    document.documentElement.lang = copy.locale;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.meta.description);
  }, [copy]);

  // The router doesn't scroll to a #section by itself. A change of language keeps the reader where they are.
  useEffect(() => {
    if (location.hash && !location.state?.keepScroll) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [location.hash, location.key, location.state]);

  // Update page title based on current page and language
  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/privacy')) {
      document.title = `${t('privacy_policy')} - ${t('app_title')}`;
    } else if (path.includes('/terms')) {
      document.title = `${t('terms_of_service')} - ${t('app_title')}`;
    } else if (path.includes('/open-source')) {
      document.title = `${t('open_source')} - ${t('app_title')}`;
    } else {
      document.title = copy.meta.title;
    }

    // Log page_view event
    logEvent({
      name: 'page_view',
      params: {
        page_path: path,
        page_title: document.title
      }
    });
    trackOpenAiPageView(path, document.title);
  }, [t, copy, i18n.language, location.pathname]); // Added pathname dependency to re-run on route change

  // Log UTM parameters
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const utmSource = searchParams.get('utm_source');

    if (utmSource) {
      logEvent({
        name: 'traffic_source',
        params: {
          source: utmSource,
          medium: searchParams.get('utm_medium') || undefined,
          campaign: searchParams.get('utm_campaign') || undefined,
          term: searchParams.get('utm_term') || undefined,
          content: searchParams.get('utm_content') || undefined
        }
      });
    }
  }, [location.search]);

  return (
    <div className="app">
      <a className="skip" href="#main">{copy.skip}</a>
      <Header theme={preference} onThemeChange={choose} />
      <main id="main">
        <Routes>
          <Route path="" element={<Landing />} />
          <Route path="privacy" element={<Suspense fallback={<div>Loading...</div>}><PrivacyPolicy /></Suspense>} />
          <Route path="terms" element={<Suspense fallback={<div>Loading...</div>}><TermsOfService /></Suspense>} />
          <Route path="open-source" element={<Suspense fallback={<div>Loading...</div>}><OpenSource /></Suspense>} />
          <Route path="download/ios" element={<Suspense fallback={<div>Redirecting...</div>}><StoreRedirectStub platform="ios" /></Suspense>} />
          <Route path="download/android" element={<Suspense fallback={<div>Redirecting...</div>}><StoreRedirectStub platform="android" /></Suspense>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Detect language and redirect */}
        <Route path="/" element={<LanguageRedirect />} />
        <Route path="/privacy" element={<LanguageRedirect to="privacy" />} />
        <Route path="/terms" element={<LanguageRedirect to="terms" />} />
        <Route path="/open-source" element={<LanguageRedirect to="open-source" />} />
        <Route path="/download/ios" element={<LanguageRedirect to="download/ios" />} />
        <Route path="/download/android" element={<LanguageRedirect to="download/android" />} />

        {/* Language-specific routes */}
        <Route path="/:lang/*" element={<AppContent />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
