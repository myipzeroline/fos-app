export const THEME_KEY = 'fos-theme';
export const themeBootstrap = `(function(){try{document.documentElement.dataset.theme=localStorage.getItem('fos-theme')==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}})();`;
export function readTheme(): 'light' | 'dark' {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}
export function setTheme(theme: 'light' | 'dark') {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(THEME_KEY, theme); } catch { /* Theme still works when storage is unavailable. */ }
  window.dispatchEvent(new Event('fos-theme-change'));
}
export function subscribeTheme(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_KEY && event.key !== null) return;
    document.documentElement.dataset.theme = event.newValue === 'dark' ? 'dark' : 'light';
    callback();
  };
  window.addEventListener('fos-theme-change', callback);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener('fos-theme-change', callback);
    window.removeEventListener('storage', onStorage);
  };
}
