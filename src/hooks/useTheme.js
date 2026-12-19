import { useEffect, useState, useCallback } from 'react';
import { loadSettings, updateSettings } from '../services/settingsService';

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
  const [themePreference, setThemePreference] = useState(() => loadSettings().theme || 'system');
  const [resolvedTheme, setResolvedTheme] = useState(() => {
    const pref = loadSettings().theme || 'system';
    return pref === 'system' ? getSystemTheme() : pref;
  });

  useEffect(() => {
    const apply = (pref) => {
      const resolved = pref === 'system' ? getSystemTheme() : pref;
      setResolvedTheme(resolved);
      document.documentElement.setAttribute('data-theme', resolved);
      document.documentElement.setAttribute('data-bs-theme', resolved);
    };

    apply(themePreference);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = () => {
      if (themePreference === 'system') apply('system');
    };
    mediaQuery.addEventListener?.('change', handleMediaChange);

    const handleSettingsChange = (e) => {
      if (e.detail?.theme && e.detail.theme !== themePreference) {
        setThemePreference(e.detail.theme);
      }
    };
    window.addEventListener('pythonlab:settings-changed', handleSettingsChange);

    return () => {
      mediaQuery.removeEventListener?.('change', handleMediaChange);
      window.removeEventListener('pythonlab:settings-changed', handleSettingsChange);
    };
  }, [themePreference]);

  const setTheme = useCallback((nextTheme) => {
    setThemePreference(nextTheme);
    updateSettings((prev) => ({ ...prev, theme: nextTheme }));
  }, []);

  const toggleTheme = useCallback(() => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  }, [resolvedTheme, setTheme]);

  return { themePreference, resolvedTheme, setTheme, toggleTheme };
}
