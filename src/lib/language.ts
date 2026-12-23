export type Language = 'en' | 'si';
export const languageKey = 'pdk-language';
export const languageEvent = 'pdk-language-change';
export const languageBootstrap = "try { document.documentElement.lang = localStorage.getItem('pdk-language') === 'si' ? 'si' : 'en'; } catch {}";
