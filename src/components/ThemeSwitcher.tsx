import { useTheme, type Theme } from '../contexts/ThemeContext';
import { useLang } from '../contexts/LangContext';

const THEME_ORDER: Theme[] = ['light', 'dark', 'spring', 'summer', 'autumn', 'winter', 'christmas', 'newyear'];

const SWATCH: Record<Theme, string> = {
  light: '#ffffff',
  dark: '#1a1a25',
  spring: '#f4a5bd',
  summer: '#7dcb92',
  autumn: '#d49a6a',
  winter: '#8cc1de',
  christmas: '#d64545',
  newyear: '#c93a2e',
};

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const { t } = useLang();

  const label = (th: Theme): string => {
    switch (th) {
      case 'light':
        return t.themeLight;
      case 'dark':
        return t.themeDark;
      case 'spring':
        return t.themeSpring;
      case 'summer':
        return t.themeSummer;
      case 'autumn':
        return t.themeAutumn;
      case 'winter':
        return t.themeWinter;
      case 'christmas':
        return t.themeChristmas;
      case 'newyear':
        return t.themeNewyear;
    }
  };

  return (
    <div className="switcher theme-switcher" role="group" aria-label={t.theme}>
      {THEME_ORDER.map((th) => (
        <button
          key={th}
          type="button"
          className={`btn ${theme === th ? 'active' : ''}`}
          onClick={() => setTheme(th)}
          aria-pressed={theme === th}
          title={label(th)}
          aria-label={label(th)}
        >
          <span
            className="swatch"
            style={{
              background:
                th === 'light' || th === 'dark'
                  ? SWATCH[th]
                  : `linear-gradient(135deg, ${SWATCH[th]}, ${SWATCH[th]}aa)`,
            }}
            aria-hidden
          />
          <span className="switcher-label">{label(th)}</span>
        </button>
      ))}
    </div>
  );
}
