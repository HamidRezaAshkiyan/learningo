import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BookCover } from '../components/BookCover';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { ThemeLangToggle } from '../components/ThemeLangToggle';
import { formatTime, useAudioPlayer } from '../context/AudioPlayerContext';
import { usePreferences } from '../context/PreferencesContext';

export function MobileAppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t, isRtl } = usePreferences();
  const {
    currentBook,
    trackType,
    isPlaying,
    currentTime,
    duration,
    playbackRate,
    togglePlay,
    skip,
    seek,
    cyclePlaybackRate,
  } = useAudioPlayer();

  const tabs = [
    { to: '/app', label: t('کتابخانه', 'Library'), icon: 'home', end: true },
    { to: '/app/audiobooks', label: t('صوتی', 'Audio'), icon: 'headphones', end: false },
    { to: '/app/books', label: t('کتاب‌ها', 'Books'), icon: 'auto_stories', end: false },
    { to: '/app/profile', label: t('پروفایل', 'Profile'), icon: 'person', end: false },
  ];

  const isAudioTab = location.pathname === '/app/audiobooks';
  const progressPct = Math.min(100, Math.round((currentTime / Math.max(1, duration)) * 100));

  return (
    <div className="min-h-screen bg-light-background text-light-on-background flex flex-col">
      {/* Responsive Top Header: Full-width Desktop Navbar + Clean Mobile Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 border-b border-light-outline-variant/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-3">
          <Link to="/" aria-label="Learningo" className="flex items-center shrink-0">
            <Logo className="h-8 sm:h-9 lg:h-10" />
          </Link>

          {/* Desktop Horizontal Navigation Tabs */}
          <nav aria-label={t('تب‌های وب‌اپ', 'App navigation')} className="hidden lg:flex items-center gap-2">
            {tabs.map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 px-4 py-2 rounded-full text-label-lg transition-colors duration-state ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                  }`
                }
              >
                <Icon name={tab.icon} className="text-[20px]" />
                <span>{tab.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeLangToggle compact />
            <Link
              to="/admin"
              className="hidden sm:inline-flex text-label-sm font-semibold px-3 py-1.5 rounded-full bg-light-surface-container text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              {t('مدیریت', 'Admin')}
            </Link>
            <Link
              to="/"
              className="hidden md:inline-flex text-label-sm font-semibold px-3 py-1.5 rounded-full border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              {t('صفحه اصلی', 'Home')}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area: Full-width on Desktop (max-w-7xl), Fluid Mobile Layout on Phones */}
      <main
        className={`flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 lg:pt-8 ${
          isAudioTab ? 'pb-24 lg:pb-12' : 'pb-48 lg:pb-28'
        }`}
      >
        <Outlet />
      </main>

      {/* Persistent Audio Player Dock — Full-width Studio Bar on Desktop, Floating Dock above Mobile Nav on Phones */}
      {!isAudioTab && currentBook && (
        <div className="fixed bottom-[64px] lg:bottom-0 left-0 right-0 z-30 px-3 lg:px-0 pointer-events-none">
          <div className="max-w-7xl mx-auto pointer-events-auto lg:rounded-none rounded-xl bg-light-primary text-light-on-primary shadow-lg border border-white/10 lg:border-x-0 lg:border-b-0 overflow-hidden">
            <div className="px-3.5 sm:px-6 py-2.5 flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-6">
              {/* Track Info */}
              <div className="flex items-center justify-between gap-3 lg:min-w-[260px]">
                <button
                  type="button"
                  onClick={() => navigate('/app/audiobooks')}
                  className={`flex items-center gap-2.5 flex-1 min-w-0 ${isRtl ? 'text-right' : 'text-left'}`}
                >
                  <BookCover book={currentBook} size="xs" />
                  <div className="min-w-0 flex-1">
                    <p
                      dir="ltr"
                      className={`${isRtl ? 'text-right' : 'text-left'} font-english text-label-lg text-white truncate`}
                    >
                      {currentBook.title}
                    </p>
                    <p className="text-[11px] text-white/80 truncate">
                      {trackType === 'bilingual'
                        ? t('آموزش دوزبانه', 'Bilingual EN+FA')
                        : t('صوت انگلیسی', 'English Audio')}
                    </p>
                  </div>
                </button>

                {/* Mobile Inline Controls (-10s, Play/Pause, +10s, Speed) */}
                <div dir="ltr" className="flex lg:hidden items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => skip(-10)}
                    aria-label="Rewind 10s"
                    className="w-8 h-8 rounded-full hover:bg-white/15 text-white flex items-center justify-center"
                  >
                    <Icon name="replay_10" className="text-[20px]" />
                  </button>
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="w-9 h-9 rounded-full bg-brand-teal hover:bg-light-secondary text-white flex items-center justify-center"
                  >
                    <Icon name={isPlaying ? 'pause' : 'play_arrow'} filled className="text-[22px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => skip(10)}
                    aria-label="Forward 10s"
                    className="w-8 h-8 rounded-full hover:bg-white/15 text-white flex items-center justify-center"
                  >
                    <Icon name="forward_10" className="text-[20px]" />
                  </button>
                  <button
                    type="button"
                    onClick={cyclePlaybackRate}
                    className="font-mono text-[11px] font-semibold px-1.5 py-1 rounded bg-white/15 text-white"
                  >
                    {playbackRate}x
                  </button>
                </div>
              </div>

              {/* Desktop Center Controls */}
              <div dir="ltr" className="hidden lg:flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => skip(-10)}
                  aria-label="Rewind 10s"
                  className="w-9 h-9 rounded-full hover:bg-white/15 text-white flex items-center justify-center"
                >
                  <Icon name="replay_10" className="text-[22px]" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="w-10 h-10 rounded-full bg-brand-teal hover:bg-light-secondary text-white flex items-center justify-center"
                >
                  <Icon name={isPlaying ? 'pause' : 'play_arrow'} filled className="text-[24px]" />
                </button>
                <button
                  type="button"
                  onClick={() => skip(10)}
                  aria-label="Forward 10s"
                  className="w-9 h-9 rounded-full hover:bg-white/15 text-white flex items-center justify-center"
                >
                  <Icon name="forward_10" className="text-[22px]" />
                </button>
              </div>

              {/* Interactive Scrubber (Both Mobile & Desktop!) */}
              <div dir="ltr" className="flex items-center gap-2.5 flex-1">
                <span className="font-mono text-[11px] text-white/80 w-9">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  aria-label="Seek audio"
                  min={0}
                  max={Math.max(1, duration)}
                  value={Math.floor(currentTime)}
                  onChange={(e) => seek(Number(e.target.value))}
                  className="flex-1 learningo-range"
                  style={{
                    background: `linear-gradient(to right, #6EF5DE ${progressPct}%, rgba(255,255,255,0.2) ${progressPct}%)`,
                    height: '5px',
                    borderRadius: '9999px',
                  }}
                />
                <span className="font-mono text-[11px] text-white/80 w-9 text-right">
                  {formatTime(duration)}
                </span>
                <button
                  type="button"
                  onClick={cyclePlaybackRate}
                  className="hidden lg:inline-flex font-mono text-label-sm font-semibold px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white"
                >
                  {playbackRate}x
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile-Only Fixed Bottom Navigation Bar */}
      <nav
        aria-label={t('تب‌های اپلیکیشن موبایل', 'Mobile tabs')}
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant/80"
      >
        <div className="grid grid-cols-4 h-16">
          {tabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-label-sm transition-colors duration-state ${
                  isActive
                    ? 'text-light-primary font-semibold'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`px-3 py-0.5 rounded-full transition-colors duration-state ${
                      isActive
                        ? 'bg-light-secondary-container/70 text-light-on-secondary-container'
                        : ''
                    }`}
                  >
                    <Icon name={tab.icon} filled={isActive} className="text-[21px]" />
                  </span>
                  <span>{tab.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
