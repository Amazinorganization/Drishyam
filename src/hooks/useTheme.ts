import { useEffect, useState } from 'react';
import { ThemeMode } from '../types';
import { STORAGE_KEYS } from '../services/storage';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME) as ThemeMode | null;
      return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system';
    } catch {
      return 'system';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const resolved = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme;
      root.classList.toggle('dark', resolved === 'dark');
      root.dataset.theme = resolved;
      root.style.colorScheme = resolved;
      document.body.dataset.theme = resolved;
    };

    try { localStorage.setItem(STORAGE_KEYS.THEME, theme); } catch { /* Session-only fallback. */ }
    applyTheme();

    if (theme === 'system') {
      media.addEventListener('change', applyTheme);
      return () => media.removeEventListener('change', applyTheme);
    }
  }, [theme]);

  return { theme, setTheme };
}
