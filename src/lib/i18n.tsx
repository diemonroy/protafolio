import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { dictionary } from "@/content";

export type Lang = "es" | "en";
export type Dict = typeof dictionary.es;

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
}

const I18nContext = createContext<I18nContextType>({
  lang: "es",
  setLang: () => {},
  t: dictionary.es,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      const browserLang = navigator.language?.toLowerCase().startsWith("en") ? "en" : "es";
      setLang(browserLang);
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.title =
        lang === "es"
          ? "Valentina Hernández — Diseñadora de Producto · UX/UI"
          : "Valentina Hernández — Product Designer · UX/UI";
    }
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t: dictionary[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);
