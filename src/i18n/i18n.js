
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./en";
import hi from "./hi";
import ta from "./ta";
import ml from "./ml";

const resources = {
  en: { translation: en },
  hi: { translation: hi },
  ta: { translation: ta },
  ml: { translation: ml }
};

const getSavedLanguage = () => {
  try {
    const savedLanguage = localStorage.getItem("selectedLanguage");

    const supportedLanguages = ["en", "hi", "ta", "ml"];

    return supportedLanguages.includes(savedLanguage)
      ? savedLanguage
      : "en";
  } catch {
    return "en";
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getSavedLanguage(),
    fallbackLng: "en",

    supportedLngs: ["en", "hi", "ta", "ml"],

    interpolation: {
      escapeValue: false
    },

    react: {
      useSuspense: false
    },

    returnEmptyString: false
  });

i18n.on("languageChanged", (language) => {
  try {
    localStorage.setItem("selectedLanguage", language);
  } catch {
    // Language selection still works if browser storage is unavailable.
  }

  if (typeof document !== "undefined") {
    document.documentElement.lang = language;
  }
});

export default i18n;