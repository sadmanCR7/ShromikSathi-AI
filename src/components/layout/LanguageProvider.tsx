'use client';

import React, { createContext, useCallback, useContext, useSyncExternalStore } from 'react';
import type { Language } from '@/types';

const STORAGE_KEY = 'shromiksathi-language';
const LANG_EVENT = 'shromiksathi-language-change';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (en: string, bn: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function subscribe(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(LANG_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(LANG_EVENT, handler);
  };
}

function getSnapshot(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'bn' ? 'bn' : 'en';
  } catch {
    return 'en';
  }
}

function getServerSnapshot(): Language {
  return 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLanguage = useCallback((lang: Language) => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted environments
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  const toggleLanguage = useCallback(() => {
    const current = getSnapshot();
    setLanguage(current === 'en' ? 'bn' : 'en');
  }, [setLanguage]);

  const t = useCallback(
    (en: string, bn: string) => (language === 'bn' ? bn : en),
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
