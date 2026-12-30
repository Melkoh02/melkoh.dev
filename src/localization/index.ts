import i18n, { type LanguageDetectorModule, type Resource } from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import es from "./locales/es.json";

const LANGUAGE_KEY = "@melkoh:language";

const resources: Resource = {
  en: { translation: en },
  es: { translation: es },
};

const languageDetector: LanguageDetectorModule = {
  type: "languageDetector",

  detect: () => {
    let selected = "en";
    try {
      const stored = localStorage.getItem(LANGUAGE_KEY);
      if (stored) {
        selected = stored;
      } else {
        const locales = navigator.languages ?? [navigator.language];
        const match = locales.find(l =>
          Object.keys(resources).includes(l.split("-")[0]),
        );
        selected = match?.split("-")[0] ?? "en";
      }
    } catch {
      /* noop */
    }
    return selected;
  },

  init: () => {
    /* no-op */
  },

  cacheUserLanguage: lang => {
    try {
      localStorage.setItem(LANGUAGE_KEY, lang);
    } catch {
      /* noop */
    }
  },
};

// Screen readers and translators rely on the language of the page.
i18n.on("languageChanged", lang => {
  document.documentElement.lang = lang;
});

void i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    react: { useSuspense: false },
  });

export default i18n;
