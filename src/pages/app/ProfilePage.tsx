import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
    <div className="space-y-5">
      {/* User Header Card */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-light-primary text-light-on-primary font-display text-headline-md flex items-center justify-center shrink-0">
          {(user?.name || 'A').slice(0, 1)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-display text-title-lg text-light-primary truncate">
              {user?.name || 'Ali Mohammadi'}
            </h1>
            <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container">
              {user?.plan || 'Annual Pass'}
            </span>
          </div>
          <p className="font-mono text-label-sm text-light-on-surface-variant mt-0.5">
            {user?.phone || '+98 912 345 6789'} • CEFR {user?.level || 'B1'}
          </p>
        </div>
      </section>

      {/* Weekly Learning Stats */}
      <section className="grid grid-cols-3 gap-2.5">
        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-3 text-center">
          <p className="font-mono text-title-lg text-light-primary">14d</p>
          <p className="text-label-sm text-light-on-surface-variant">Streak</p>
        </div>
        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-3 text-center">
          <p className="font-mono text-title-lg text-light-secondary">{prefs.dailyGoalMinutes}m</p>
          <p className="text-label-sm text-light-on-surface-variant">Daily goal</p>
        </div>
        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-3 text-center">
          <p className="font-mono text-title-lg text-light-primary">{savedWords.length}</p>
          <p className="text-label-sm text-light-on-surface-variant">Flashcards</p>
        </div>
      </section>

      {/* Interactive Profile Rows */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant divide-y divide-light-surface-container overflow-hidden">
        {/* Offline Downloads */}
        <div>
          <button
            type="button"
            onClick={() => setOpenSection(openSection === 'offline' ? null : 'offline')}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low transition-colors duration-state"
          >
            <div className="flex items-center gap-3">
              <Icon name="download_for_offline" className="text-brand-teal text-[22px]" />
              <div className="text-left">
                <p className="text-label-lg text-light-on-surface">Offline downloads</p>
                <p className="text-label-sm text-light-on-surface-variant font-mono">
                  {prefs.offlineBookIds.length} audiobooks • {prefs.offlineBookIds.length * 160} MB
                </p>
              </div>
            </div>
            <Icon
              name={openSection === 'offline' ? 'expand_less' : 'chevron_right'}
              className="text-light-outline"
            />
          </button>
          {openSection === 'offline' && (
            <div className="px-4 pb-4 text-body-md text-light-on-surface-variant bg-light-surface-container-low/60">
              Your downloaded audiobooks are ready for offline metro listening without mobile data.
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
              <div className="text-left">
                <p className="text-label-lg text-light-on-surface">Daily study goal</p>
                <p className="text-label-sm text-light-on-surface-variant font-mono">
                  {prefs.dailyGoalMinutes} min / day
                </p>
              </div>
            </div>
            <Icon
              name={openSection === 'goal' ? 'expand_less' : 'chevron_right'}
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
                  className={`flex-1 py-2 rounded-full font-mono text-label-sm font-semibold transition-colors duration-state ${
                    prefs.dailyGoalMinutes === min
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant'
                  }`}
                >
                  {min}m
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
              <div className="text-left">
                <p className="text-label-lg text-light-on-surface">Saved Persian flashcards</p>
                <p className="text-label-sm text-light-on-surface-variant">
                  {savedWords.length} words saved from transcripts
                </p>
              </div>
            </div>
            <Icon
              name={openSection === 'flashcards' ? 'expand_less' : 'chevron_right'}
              className="text-light-outline"
            />
          </button>

          {openSection === 'flashcards' && (
            <div className="px-4 pb-4 pt-2 space-y-2.5 bg-light-surface-container-low/60">
              {savedWords.length === 0 ? (
                <p className="text-body-md text-light-on-surface-variant">
                  Tap any word in a book transcript and click “Save” to build your flashcard deck.
                </p>
              ) : (
                savedWords.map((w) => (
                  <div
                    key={w.word}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/80 p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-title-md text-light-primary capitalize">
                          {w.word}
                        </span>
                        <span className="font-mono text-label-sm text-light-outline">{w.ipa}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => speakPronunciation(w.word, w.audioUrl)}
                          aria-label={`Pronounce ${w.word}`}
                          className="p-1.5 rounded-full hover:bg-light-surface-container text-brand-teal"
                        >
                          <Icon name="volume_up" className="text-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeWord(w.word)}
                          aria-label={`Remove ${w.word}`}
                          className="p-1.5 rounded-full hover:bg-light-surface-container text-light-outline hover:text-light-error"
                        >
                          <Icon name="delete_outline" className="text-[18px]" />
                        </button>
                      </div>
                    </div>
                    <p dir="rtl" lang="fa" className="text-body-md font-semibold text-light-secondary">
                      {w.persian.join('، ')}
                    </p>
                    <p className="text-label-sm text-light-on-surface-variant">{w.definition}</p>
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
        Sign out
      </button>
    </div>
  );
}
