import { useCallback, useEffect, useState } from 'react';

export type AtlasThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'jsatlas-theme-mode';

function getInitialTheme(): AtlasThemeMode {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return 'light';
}

export function useTheme(): {
  readonly mode: AtlasThemeMode;
  readonly toggleTheme: () => void;
} {
  const [mode, setMode] = useState<AtlasThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', mode === 'dark');
    window.localStorage.setItem(STORAGE_KEY, mode);
  }, [mode]);

  const toggleTheme = useCallback(() => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return { mode, toggleTheme };
}
