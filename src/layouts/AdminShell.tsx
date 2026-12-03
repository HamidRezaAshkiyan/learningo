import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { getApiModeLabel } from '../api/client';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { ThemeLangToggle } from '../components/ThemeLangToggle';
import { usePreferences } from '../context/PreferencesContext';

export function AdminShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, isRtl } = usePreferences();

  const navItems = [
    { to: '/admin', label: t('نمای کلی', 'Overview'), icon: 'dashboard', end: true },
    { to: '/admin/books', label: t('کتاب‌ها و صوت', 'Books & Audio'), icon: 'library_books', end: false },
    { to: '/admin/subscriptions', label: t('اشتراک‌ها', 'Subscriptions'), icon: 'payments', end: false },
    { to: '/admin/learners', label: t('زبان‌آموزان', 'Learners'), icon: 'group', end: false },
    { to: '/admin/settings', label: t('تنظیمات', 'Settings'), icon: 'settings', end: false },
  ];

  const sidebarContent = (
    <div
      className={`flex flex-col h-full bg-light-surface-container-lowest ${
        isRtl ? 'border-l' : 'border-r'
      } border-light-outline-variant/80`}
    >
      <div className="h-20 px-5 border-b border-light-outline-variant/60 flex items-center justify-between gap-2">
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <Logo className="h-8" />
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-light-primary text-light-on-primary shrink-0">
            {t('مدیریت', 'ADMIN')}
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-md text-light-on-surface-variant"
          aria-label="Close menu"
        >
          <Icon name="close" />
        </button>
      </div>

      <nav aria-label={t('منوی مدیریت', 'Admin navigation')} className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-md text-label-lg transition-colors duration-state ${
                isActive
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
              }`
            }
          >
            <Icon name={item.icon} className="text-[20px]" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-light-outline-variant/60 space-y-3">
        <div className="flex justify-center">
          <ThemeLangToggle compact />
        </div>
        <div className="rounded-md bg-light-surface-container-low px-3 py-2 text-[11px] font-mono text-light-on-surface-variant flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand-teal shrink-0" />
          <span dir="ltr" className="truncate">
            {getApiModeLabel()}
          </span>
        </div>
        <Link
          to="/app"
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-label-sm font-semibold text-light-primary transition-colors"
        >
          <Icon name="smartphone" className="text-[17px] text-brand-teal" />
          <span>{t('مشاهده وب‌اپ زبان‌آموز', 'Open Learner App')}</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-light-background text-light-on-background flex">
      {/* Desktop Persistent 256px Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 max-w-[80vw] h-full">{sidebarContent}</div>
          <button
            type="button"
            aria-label="Close menu"
            className="flex-1 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden sticky top-0 z-30 h-16 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-md text-light-primary"
            aria-label="Open menu"
          >
            <Icon name="menu" />
          </button>
          <Logo className="h-8" />
          <ThemeLangToggle compact />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
