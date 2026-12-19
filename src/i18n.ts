import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "app_title": "Bible Planner",
      "privacy_policy": "Privacy Policy",
      "terms_of_service": "Terms of Service",
      "language": "Language",
      "footer_copyright": "© {{year}} Quartel Enterprise • PI Software LTDA",
      "footer_rights": "All rights reserved",
      "option_android": "Google Play",
      "option_ios": "App Store",
      "download_on_the": "Download on the",
      "get_it_on": "Get it on",
      "modal_title": "Choose your store",
      "modal_message": "We noticed you're on {{currentPlatform}}. For the best experience, we recommend downloading from {{recommendedStore}}.",
      "modal_confirm": "Go to {{recommendedStore}}",
      "modal_cancel": "Continue to {{clickedStore}}",
      "open_source": "Open Source",
      "open_source_title": "Open Source Project",
      "open_source_message": "Bible Planner is an open source project and contributions are welcome!",
      "open_source_warning": "The commercial sale of this software or its source code is strictly prohibited without prior authorization.",
      "client": "Client",
      "web_client": "Web Client",
      "view_on_github": "View on GitHub"
    }
  },
  pt: {
    translation: {
      "app_title": "Bible Planner",
      "privacy_policy": "Política de Privacidade",
      "terms_of_service": "Termos de Serviço",
      "language": "Idioma",
      "footer_copyright": "© {{year}} Quartel Enterprise • PI Software LTDA",
      "footer_rights": "Todos os direitos reservados",
      "option_android": "Google Play",
      "option_ios": "App Store",
      "download_on_the": "Baixe na",
      "get_it_on": "Disponível no",
      "modal_title": "Escolha sua loja",
      "modal_message": "Notamos que você está no {{currentPlatform}}. Para a melhor experiência, recomendamos baixar na {{recommendedStore}}.",
      "modal_confirm": "Ir para {{recommendedStore}}",
      "modal_cancel": "Continuar para {{clickedStore}}",
      "open_source": "Código Aberto",
      "open_source_title": "Projeto de Código Aberto",
      "open_source_message": "O Bible Planner é um projeto de código aberto e contribuições são bem-vindas!",
      "open_source_warning": "A venda comercial deste software ou de seu código-fonte é estritamente proibida sem autorização prévia.",
      "client": "Cliente",
      "web_client": "Cliente Web",
      "view_on_github": "Ver no GitHub"
    }
  },
  es: {
    translation: {
      "app_title": "Bible Planner",
      "privacy_policy": "Política de Privacidad",
      "terms_of_service": "Términos de Servicio",
      "language": "Idioma",
      "footer_copyright": "© {{year}} Quartel Enterprise • PI Software LTDA",
      "footer_rights": "Todos los derechos reservados",
      "option_android": "Google Play",
      "option_ios": "App Store",
      "download_on_the": "Descárgalo en",
      "get_it_on": "Disponible en",
      "modal_title": "Elige tu tienda",
      "modal_message": "Notamos que estás en {{currentPlatform}}. Para la mejor experiencia, recomendamos descargar desde {{recommendedStore}}.",
      "modal_confirm": "Ir a {{recommendedStore}}",
      "modal_cancel": "Continuar a {{clickedStore}}",
      "open_source": "Código Abierto",
      "open_source_title": "Proyecto de Código Abierto",
      "open_source_message": "Bible Planner es un proyecto de código abierto y las contribuciones son bienvenidas!",
      "open_source_warning": "La venta comercial de este software o de su código fuente está estrictamente prohibida sin autorización previa.",
      "client": "Cliente",
      "web_client": "Cliente Web",
      "view_on_github": "Ver en GitHub"
    }
  }
};



i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
