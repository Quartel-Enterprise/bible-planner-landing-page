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
      "open_source": "Source Code",
      "open_source_title": "Public Source Code",
      "open_source_message": "The Bible Planner code is public on GitHub for anyone to read. Feedback is welcome through GitHub issues!",
      "open_source_warning": "This is not open source. The Client repository is under the PolyForm Strict License 1.0.0: noncommercial use only, with no distribution or changes, unless authorized in writing. The Web Client repository is all rights reserved. The Bible Planner name and icon are not licensed.",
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
      "open_source": "Código-fonte",
      "open_source_title": "Código-fonte Público",
      "open_source_message": "O código do Bible Planner é público no GitHub para quem quiser ler. Opiniões são bem-vindas pelas issues do GitHub!",
      "open_source_warning": "Este não é um projeto de código aberto. O repositório Cliente está sob a licença PolyForm Strict 1.0.0: apenas uso não comercial, sem distribuição nem alterações, salvo autorização por escrito. O repositório Cliente Web tem todos os direitos reservados. O nome e o ícone do Bible Planner não são licenciados.",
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
      "open_source": "Código fuente",
      "open_source_title": "Código Fuente Público",
      "open_source_message": "El código de Bible Planner es público en GitHub para quien quiera leerlo. ¡Las opiniones son bienvenidas en las issues de GitHub!",
      "open_source_warning": "Este no es un proyecto de código abierto. El repositorio Cliente está bajo la licencia PolyForm Strict 1.0.0: solo uso no comercial, sin distribución ni cambios, salvo autorización por escrito. El repositorio Cliente Web tiene todos los derechos reservados. El nombre y el icono de Bible Planner no se licencian.",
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
