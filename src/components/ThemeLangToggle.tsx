import { usePreferences } from '../context/PreferencesContext';
import { Icon } from './Icon';

export function ThemeLangToggle({ compact = false }: { compact?: boolean }) {
  const { lang, theme, toggleLang, toggleTheme } = usePreferences();

  return (
    <div className="inline-flex items-center gap-1.5 shrink-0">
      <button
        type="button"
        onClick={toggleLang}
        title={lang === 'fa' ? 'Switch to English' : 'تغییر زبان به فارسی'}
        className={`inline-flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-light-primary font-semibold transition-colors duration-state ${
          compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-label-sm'
        }`}
      >
        <Icon name="language" className="text-[16px] text-brand-teal" />
        <span dir="ltr" className="font-mono">
          {lang === 'fa' ? 'EN' : 'فا'}
        </span>
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        title={theme === 'dark' ? 'حالت روشن / Light mode' : 'حالت تاریک / Dark mode'}
        className={`inline-flex items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-light-primary transition-colors duration-state ${
          compact ? 'w-7 h-7' : 'w-9 h-9'
        }`}
      >
        <Icon
          name={theme === 'dark' ? 'light_mode' : 'dark_mode'}
          className={compact ? 'text-[16px]' : 'text-[19px]'}
        />
      </button>
    </div>
  );
}
