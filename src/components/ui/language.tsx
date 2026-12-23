'use client';

import { useSyncExternalStore } from 'react';
import { languageEvent, languageKey, type Language } from '@/lib/language';
import { sinhala } from '@/data/translations';

function subscribe(callback: () => void) {
  window.addEventListener(languageEvent, callback);
  return () => window.removeEventListener(languageEvent, callback);
}
function snapshot(): Language {
  return document.documentElement.lang === 'si' ? 'si' : 'en';
}
export function setLanguage(language: Language) {
  document.documentElement.lang = language;
  try { localStorage.setItem(languageKey, language); } catch {}
  window.dispatchEvent(new Event(languageEvent));
}
export function useLanguage() {
  return useSyncExternalStore(subscribe, snapshot, () => 'en');
}
export function useTranslate() {
  const language = useLanguage();
  return (text: string) => language === 'si' ? (sinhala[text] ?? text) : text;
}
export function T({ children, si }: { children: string; si?: string }) {
  const language = useLanguage();
  return language === 'si' ? si || sinhala[children] || children : children;
}
export function LanguageToggle() {
  const language = useLanguage();
  return (
    <button type="button" className="button button-secondary language-toggle" aria-label="EN / සිං"
      title="English / සිංහල" onClick={() => setLanguage(language === 'en' ? 'si' : 'en')}>
      <span lang="en" data-selected={language === 'en'}>EN</span><span aria-hidden>/</span><span lang="si" data-selected={language === 'si'}>සිං</span>
    </button>
  );
}
