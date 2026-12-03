import React, { createContext, useContext, useEffect, useState } from 'react';

export type AppLang = 'fa' | 'en';
export type AppTheme = 'light' | 'dark';

const LANG_KEY = 'learningo_ui_lang_v1';
const THEME_KEY = 'learningo_ui_theme_v1';

interface PreferencesContextValue {
  lang: AppLang;
  theme: AppTheme;
  isRtl: boolean;
  setLang: (lang: AppLang) => void;
  toggleLang: () => void;
  setTheme: (theme: AppTheme) => void;
  toggleTheme: () => void;
  t: (fa: string, en: string) => string;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLang>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' ? 'en' : 'fa';
    } catch {
      return 'fa';
    }
  });

  const [theme, setThemeState] = useState<AppTheme>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      return 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title =
      lang === 'fa'
        ? 'لرنینگو — یادگیری سریع‌تر انگلیسی با کتاب و کتاب صوتی'
        : 'Learningo — Learn English Faster with Books & Audiobooks';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') html.classList.add('dark');
    else html.classList.remove('dark');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const setLang = (next: AppLang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'fa' ? 'en' : 'fa'));
  const setTheme = (next: AppTheme) => setThemeState(next);
  const toggleTheme = () => setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  const t = (fa: string, en: string) => (lang === 'fa' ? fa : en);

  return (
    <PreferencesContext.Provider
      value={{
        lang,
        theme,
        isRtl: lang === 'fa',
        setLang,
        toggleLang,
        setTheme,
        toggleTheme,
        t,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider');
  return ctx;
}
