'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { themeChangeEvent, themeStorageKey } from '@/lib/theme';

function subscribe(callback: () => void) {
  window.addEventListener(themeChangeEvent, callback);
  return () => window.removeEventListener(themeChangeEvent, callback);
}

function isLight() {
  return document.documentElement.dataset.theme === 'light';
}

function toggleTheme() {
  const theme = isLight() ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // The current tab can still switch themes if storage is restricted.
  }
  window.dispatchEvent(new Event(themeChangeEvent));
}

export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, isLight, () => false);

  return (
    <button className="button button-icon theme-toggle" type="button"
      aria-label="Light theme" aria-pressed={light} title="Toggle color theme" onClick={toggleTheme}>
      <Sun className="theme-icon-sun" size={18} aria-hidden />
      <Moon className="theme-icon-moon" size={18} aria-hidden />
    </button>
  );
}
