import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { useAuth } from '../../context/AuthContext';
import { useLearningProgress } from '../../context/LearningProgressContext';
import { speakPronunciation } from '../../data/persianDictionary';

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { savedWords, removeWord, prefs, setDailyGoalMinutes } = useLearningProgress();

  const [openSection, setOpenSection] = useState<'flashcards' | 'goal' | 'offline' | null>(
    'flashcards'
  );

  const handleSignOut = () => {
    signOut();
    navigate('/signin');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* User Header Card */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-light-primary text-light-on-primary font-display text-headline-md flex items-center justify-center shrink-0">
          {(user?.name || 'ع').slice(0, 1)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-display text-title-lg text-light-primary truncate">
              {user?.name || 'علی محمدی'}
            </h1>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container">
              اشتراک سالانه
            </span>
          </div>
          <p className="text-label-sm text-light-on-surface-variant mt-0.5">
            <span dir="ltr" className="font-mono inline-block">
              {user?.phone || '+98 912 345 6789'}
            </span>{' '}
            • سطح {user?.level || 'B1'}
          </p>
        </div>
      </section>

      {/* Weekly Learning Stats */}
      <section className="grid grid-cols-3 gap-2.5">
        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-3 text-center">
          <p className="font-display text-title-lg text-light-primary">۱۴ روز</p>
          <p className="text-label-sm text-light-on-surface-variant">استمرار</p>
        </div>
        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-3 text-center">
          <p className="font-display text-title-lg text-light-secondary">
            {prefs.dailyGoalMinutes} دقیقه
          </p>
          <p className="text-label-sm text-light-on-surface-variant">هدف روزانه</p>
        </div>
        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-3 text-center">
          <p className="font-display text-title-lg text-light-primary">{savedWords.length}</p>
          <p className="text-label-sm text-light-on-surface-variant">فلش‌کارت</p>
        </div>
      </section>

      {/* Interactive Profile Rows */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant divide-y divide-light-surface-container overflow-hidden">
        {/* Install PWA Row */}
        <Link
          to="/app/install"
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low transition-colors duration-state"
        >
          <div className="flex items-center gap-3">
            <Icon name="install_mobile" className="text-brand-teal text-[22px]" />
            <div className="text-right">
              <p className="text-label-lg text-light-on-surface">
                نصب وب‌اپ روی صفحه اصلی گوشی
              </p>
              <p className="text-label-sm text-light-on-surface-variant">
                راهنمای نصب در آیفون (Safari) و اندروید (Chrome)
              </p>
            </div>
          </div>
          <Icon name="chevron_left" className="text-light-outline" />
        </Link>

        {/* Offline Downloads */}
        <div>
          <button
            type="button"
            onClick={() => setOpenSection(openSection === 'offline' ? null : 'offline')}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low transition-colors duration-state"
          >
            <div className="flex items-center gap-3">
              <Icon name="download_for_offline" className="text-brand-teal text-[22px]" />
              <div className="text-right">
                <p className="text-label-lg text-light-on-surface">دانلودهای آفلاین</p>
                <p className="text-label-sm text-light-on-surface-variant">
                  {prefs.offlineBookIds.length} کتاب صوتی •{' '}
                  <span dir="ltr" className="font-mono inline-block">
                    {prefs.offlineBookIds.length * 160} MB
                  </span>
                </p>
              </div>
            </div>
            <Icon
              name={openSection === 'offline' ? 'expand_less' : 'chevron_left'}
              className="text-light-outline"
            />
          </button>
          {openSection === 'offline' && (
            <div className="px-4 pb-4 text-body-md text-light-on-surface-variant bg-light-surface-container-low/60">
              کتاب‌های صوتی دانلودشده شما بدون نیاز به اینترنت در مترو و سفر قابل پخش هستند.
            </div>
          )}
        </div>

        {/* Daily Study Goal */}
        <div>
          <button
            type="button"
            onClick={() => setOpenSection(openSection === 'goal' ? null : 'goal')}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low transition-colors duration-state"
          >
            <div className="flex items-center gap-3">
              <Icon name="schedule" className="text-brand-teal text-[22px]" />
              <div className="text-right">
                <p className="text-label-lg text-light-on-surface">هدف مطالعه روزانه</p>
                <p className="text-label-sm text-light-on-surface-variant">
                  {prefs.dailyGoalMinutes} دقیقه در روز
                </p>
              </div>
            </div>
            <Icon
              name={openSection === 'goal' ? 'expand_less' : 'chevron_left'}
              className="text-light-outline"
            />
          </button>
          {openSection === 'goal' && (
            <div className="px-4 pb-4 pt-2 flex gap-2 bg-light-surface-container-low/60">
              {[10, 20, 30, 45].map((min) => (
                <button
                  key={min}
                  type="button"
                  onClick={() => setDailyGoalMinutes(min)}
                  className={`flex-1 py-2 rounded-full text-label-sm font-semibold transition-colors duration-state ${
                    prefs.dailyGoalMinutes === min
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant'
                  }`}
                >
                  {min} دقیقه
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Saved Persian Flashcards */}
        <div>
          <button
            type="button"
            onClick={() => setOpenSection(openSection === 'flashcards' ? null : 'flashcards')}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low transition-colors duration-state"
          >
            <div className="flex items-center gap-3">
              <Icon name="translate" className="text-brand-teal text-[22px]" />
              <div className="text-right">
                <p className="text-label-lg text-light-on-surface">فلش‌کارت‌های ذخیره شده</p>
                <p className="text-label-sm text-light-on-surface-variant">
                  {savedWords.length} واژه ذخیره‌شده از متن کتاب‌ها
                </p>
              </div>
            </div>
            <Icon
              name={openSection === 'flashcards' ? 'expand_less' : 'chevron_left'}
              className="text-light-outline"
            />
          </button>

          {openSection === 'flashcards' && (
            <div className="px-4 pb-4 pt-2 space-y-2.5 bg-light-surface-container-low/60">
              {savedWords.length === 0 ? (
                <p className="text-body-md text-light-on-surface-variant">
                  در متن هر کتاب روی واژه‌ای ضربه بزنید و دکمه «ذخیره» را بزنید تا به فلش‌کارت‌ها
                  اضافه شود.
                </p>
              ) : (
                savedWords.map((w) => (
                  <div
                    key={w.word}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/80 p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2" dir="ltr">
                        <span className="font-english font-bold text-title-md text-light-primary capitalize">
                          {w.word}
                        </span>
                        <span className="font-mono text-label-sm text-light-outline">{w.ipa}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => speakPronunciation(w.word, w.audioUrl)}
                          aria-label={`پخش تلفظ ${w.word}`}
                          className="p-1.5 rounded-full hover:bg-light-surface-container text-brand-teal"
                        >
                          <Icon name="volume_up" className="text-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeWord(w.word)}
                          aria-label={`حذف ${w.word}`}
                          className="p-1.5 rounded-full hover:bg-light-surface-container text-light-outline hover:text-light-error"
                        >
                          <Icon name="delete_outline" className="text-[18px]" />
                        </button>
                      </div>
                    </div>
                    <p className="text-body-md font-semibold text-light-secondary">
                      {w.persian.join('، ')}
                    </p>
                    <p dir="ltr" className="text-left font-english text-label-sm text-light-on-surface-variant">
                      {w.definition}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* Sign Out */}
      <button
        type="button"
        onClick={handleSignOut}
        className="w-full py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-error-container/40 hover:text-light-error text-label-lg text-light-on-surface transition-colors duration-state"
      >
        خروج از حساب
      </button>
    </div>
  );
}
