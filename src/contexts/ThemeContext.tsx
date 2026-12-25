import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Theme = 'light' | 'dark' | 'spring' | 'summer' | 'autumn' | 'winter' | 'christmas' | 'newyear';

/** Seasonal default for first-time visitors (no stored theme). Local time only. */
function seasonalDefault(now: Date): Theme | null {
  const month = now.getMonth() + 1;
  const day = now.getDate();
  if (month === 12 && day >= 25) return 'christmas';
  if (month === 1 && day <= 15) return 'newyear';
  return null;
}

const STORAGE_KEY = 'introduce:theme';
const DEFAULT_THEME: Theme = 'light';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: DEFAULT_THEME,
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === 'undefined') return DEFAULT_THEME;
    const stored = window.localStorage.getItem(STORAGE_KEY) as Theme | null;
    if (stored) return stored;
    return seasonalDefault(new Date()) ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : DEFAULT_THEME);
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const setTheme = (t: Theme) => setThemeState(t);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
