export const themeStorageKey = 'pdk-theme';
export const themeChangeEvent = 'pdk-theme-change';

export const themeBootstrap = `try {
  if (localStorage.getItem(${JSON.stringify(themeStorageKey)}) === 'light') {
    document.documentElement.dataset.theme = 'light';
  }
} catch {}`;
