import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BookCover } from '../components/BookCover';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { formatTime, useAudioPlayer } from '../context/AudioPlayerContext';

const TABS = [
  { to: '/app', label: 'کتابخانه', icon: 'home', end: true },
  { to: '/app/audiobooks', label: 'صوتی', icon: 'headphones', end: false },
  { to: '/app/books', label: 'کتاب‌ها', icon: 'auto_stories', end: false },
  { to: '/app/profile', label: 'پروفایل', icon: 'person', end: false },
];

export function MobileAppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    currentBook,
    trackType,
    isPlaying,
    currentTime,
    duration,
    playbackRate,
    togglePlay,
    cyclePlaybackRate,
  } = useAudioPlayer();

  const isAudioTab = location.pathname === '/app/audiobooks';
  const progressPct = Math.min(100, Math.round((currentTime / Math.max(1, duration)) * 100));

  return (
    <div className="min-h-screen bg-light-surface-container-low sm:py-4">
      <div className="max-w-md mx-auto min-h-screen sm:min-h-[calc(100vh-2rem)] bg-light-background sm:rounded-xl sm:border sm:border-light-outline-variant/80 flex flex-col relative overflow-x-clip">
        {/* Top Utility Bar */}
        <header className="sticky top-0 z-20 bg-light-surface-container-lowest/95 border-b border-light-outline-variant/60 px-4 h-14 flex items-center justify-between gap-2">
          <Link to="/" aria-label="صفحه اصلی لرنینگو" className="flex items-center">
            <Logo className="h-6" />
          </Link>
          <div className="flex items-center gap-2">
            <Link
              to="/admin"
              className="text-label-sm font-semibold px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant hover:text-light-primary transition-colors duration-state"
            >
              مدیریت
            </Link>
            <Link
              to="/"
              className="text-label-sm font-semibold px-2.5 py-1 rounded-full border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary transition-colors duration-state"
            >
              صفحه اصلی
            </Link>
          </div>
        </header>

        {/* Active Tab Content */}
        <main className={`flex-1 px-4 pt-4 ${isAudioTab ? 'pb-24' : 'pb-40'}`}>
          <Outlet />
        </main>

        {/* Persistent Floating Mini Audio Player Dock */}
        {!isAudioTab && currentBook && (
          <div className="fixed sm:sticky bottom-[68px] left-0 right-0 z-30 px-3 pointer-events-none">
            <div className="max-w-md mx-auto pointer-events-auto rounded-lg bg-light-primary text-light-on-primary shadow-md border border-white/10 overflow-hidden">
              <div className="px-3 py-2.5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/app/audiobooks')}
                  className="flex items-center gap-2.5 flex-1 min-w-0 text-right"
                >
                  <BookCover book={currentBook} size="xs" />
                  <div className="min-w-0 flex-1">
                    <p dir="ltr" className="text-right font-english text-label-lg text-white truncate">
                      {currentBook.title}
                    </p>
                    <p className="text-label-sm text-white/80 truncate">
                      {trackType === 'bilingual' ? 'آموزش دوزبانه' : 'صوت انگلیسی'} •{' '}
                      <span dir="ltr" className="font-mono inline-block">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  dir="ltr"
                  onClick={cyclePlaybackRate}
                  className="font-mono text-[11px] font-semibold px-2 py-1 rounded bg-white/15 hover:bg-white/25 text-white shrink-0"
                  title="تغییر سرعت پخش"
                >
                  {playbackRate}x
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'توقف پخش' : 'پخش صوت'}
                  className="w-10 h-10 rounded-full bg-brand-teal hover:bg-light-secondary text-white flex items-center justify-center shrink-0 transition-colors duration-state"
                >
                  <Icon name={isPlaying ? 'pause' : 'play_arrow'} filled className="text-[22px]" />
                </button>
              </div>
              <div dir="ltr" className="h-1 bg-white/15 w-full">
                <div
                  className="h-full bg-light-secondary-container transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Fixed Bottom Navigation Bar */}
        <nav
          aria-label="تب‌های اپلیکیشن موبایل"
          className="fixed sm:sticky bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant/80"
        >
          <div className="max-w-md mx-auto grid grid-cols-4 h-16">
            {TABS.map((tab) => (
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
    </div>
  );
}
