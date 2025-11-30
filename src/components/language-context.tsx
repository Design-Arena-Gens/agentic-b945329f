"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  Language,
  defaultLanguage,
  directions,
  getTranslation,
  isLanguage,
  languages,
} from "@/lib/i18n";

type LanguageContextValue = {
  language: Language;
  translation: ReturnType<typeof getTranslation>;
  direction: "ltr" | "rtl";
  setLanguage: (lang: Language) => void;
  options: typeof languages;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "agentic-industrial-language";

function resolveInitialLanguage(): Language {
  if (typeof window === "undefined") {
    return defaultLanguage;
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && isLanguage(stored)) {
    return stored;
  }

  const browserLanguage =
    typeof navigator !== "undefined" ? navigator.language.slice(0, 2) : "";

  if (isLanguage(browserLanguage)) {
    return browserLanguage;
  }

  return defaultLanguage;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() =>
    resolveInitialLanguage(),
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
      document.documentElement.dir = directions[language];
    }
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, language);
    }
  }, [language]);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      translation: getTranslation(language),
      direction: directions[language],
      setLanguage,
      options: languages,
    }),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      <div
        data-language={language}
        dir={value.direction}
        className={value.direction === "rtl" ? "rtl" : undefined}
      >
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
