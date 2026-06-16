"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";
import { messages } from "@/i18n";
import type { Language, Messages } from "@/i18n/types";

const STORAGE_KEY = "adria-etelbar-lang";
const DEFAULT_LANG: Language = "hu";

type I18nContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Messages;
};

const I18nContext = createContext<I18nContextValue | null>(null);

let listeners: Array<() => void> = [];

function subscribe(listener: () => void) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((entry) => entry !== listener);
  };
}

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

function readStoredLang(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Language | null;
    if (stored === "hu" || stored === "en") {
      return stored;
    }
  } catch {
    /* localStorage unavailable */
  }
  return DEFAULT_LANG;
}

function getServerLang(): Language {
  return DEFAULT_LANG;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readStoredLang, getServerLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    notify();
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, t: messages[lang] }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within a LanguageProvider");
  }
  return ctx;
}
