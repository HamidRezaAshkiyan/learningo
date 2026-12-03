import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../../api/client';
import { BookCover } from '../../components/BookCover';
import { Icon } from '../../components/Icon';
import { InteractiveTranscript } from '../../components/InteractiveTranscript';
import {
  formatTime,
  PLAYBACK_SPEEDS,
  useAudioPlayer,
} from '../../context/AudioPlayerContext';
import { useLearningProgress } from '../../context/LearningProgressContext';
import { usePreferences } from '../../context/PreferencesContext';
import type { ContentItem } from '../../types/domain';

type PillarTab = 'listen' | 'read' | 'learn' | 'practice';

export function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, isRtl } = usePreferences();
  const {
    currentBook,
    trackType,
    isPlaying,
    currentTime,
    duration,
    playbackRate,
    playBook,
    togglePlay,
    seek,
    skip,
    setPlaybackRate,
    cyclePlaybackRate,
  } = useAudioPlayer();
  const { getBookProgress, updateBookProgress } = useLearningProgress();

  const [book, setBook] = useState<ContentItem | null>(null);
  const [activeTab, setActiveTab] = useState<PillarTab>('read');
  const [chapterIdx, setChapterIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!id) return;
    api.getBook(id).then((found) => setBook(found || null));
  }, [id]);

  if (!book) {
    return (
      <div className="py-12 text-center space-y-3">
        <p className="text-body-lg text-light-on-surface-variant">
          {t('در حال بارگذاری کتاب…', 'Loading title…')}
        </p>
        <Link to="/app/books" className="text-label-lg text-light-secondary hover:underline">
          {t('بازگشت به کتاب‌ها', 'Back to Books')}
        </Link>
      </div>
    );
  }

  const progress = getBookProgress(book.id);
  const chapter = book.chapters[chapterIdx] || book.chapters[0];
  const isThisEnglishLoaded = currentBook.id === book.id && trackType === 'english';
  const isPlayingThisEnglish = isPlaying && isThisEnglishLoaded;
  const isPlayingThisBilingual =
    isPlaying && currentBook.id === book.id && trackType === 'bilingual';

  const activeTime = isThisEnglishLoaded ? currentTime : progress.audioPositionSeconds || 0;
  const activeDuration = isThisEnglishLoaded ? duration : book.audioDurationSeconds || 30;
  const activePct = Math.min(100, Math.round((activeTime / Math.max(1, activeDuration)) * 100));

  const handleTranscriptSeek = (sec: number) => {
    if (!isThisEnglishLoaded) {
      playBook(book, 'english', chapterIdx);
    }
    seek(sec);
  };

  const handleTranscriptSkip = (delta: number) => {
    if (!isThisEnglishLoaded) {
      playBook(book, 'english', chapterIdx);
    }
    skip(delta);
  };

  const handleMarkChapterRead = () => {
    const pct = Math.min(
      100,
      Math.round(((chapterIdx + 1) / Math.max(1, book.chapters.length)) * 100)
    );
    updateBookProgress(book.id, { transcriptPercent: Math.max(progress.transcriptPercent, pct) });
  };

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    const total = Math.max(1, book.exercises.length);
    const correct = book.exercises.filter((q) => answers[q.id] === q.correctIndex).length;
    const score = Math.round((correct / total) * 100);
    updateBookProgress(book.id, { exercisesPercent: 100, lastQuizScore: score });
  };

  const correctCount = book.exercises.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <Link
        to="/app/books"
        className="inline-flex items-center gap-1 text-label-sm font-semibold text-light-on-surface-variant hover:text-light-primary"
      >
        <Icon name={isRtl ? 'arrow_forward' : 'arrow_back'} className="text-[16px]" />
        <span>{t('بازگشت به کتاب‌ها', 'Back to Books')}</span>
      </Link>

      {/* Book Header */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 sm:p-5 space-y-4">
        <div className="flex gap-4">
          <BookCover book={book} size="sm" />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                dir="ltr"
                className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-light-secondary-container text-light-on-secondary-container"
              >
                CEFR {book.level}
              </span>
              <span className="text-label-sm text-light-on-surface-variant">{book.category}</span>
            </div>
            <h1
              dir="ltr"
              className={`${isRtl ? 'text-right' : 'text-left'} font-english font-bold text-title-lg sm:text-headline-md text-light-primary leading-snug`}
            >
              {book.title}
            </h1>
            <p className="text-body-md text-light-on-surface-variant">{book.author}</p>
            <p className="text-[12px] text-light-outline">
              <span dir="ltr" className="font-mono inline-block">
                {book.audioDuration}
              </span>{' '}
              {t(`صوتی • مطالعه ${book.readingMinutes} دقیقه‌ای`, `audio • ${book.readingMinutes}m read`)}
            </p>
          </div>
        </div>

        {/* Independent 4-Pillar Progress Summary */}
        <div className="grid grid-cols-4 gap-2 pt-3 border-t border-light-surface-container">
          {[
            { label: t('شنیدن', 'Listen'), pct: progress.audioPercent },
            { label: t('خواندن', 'Read'), pct: progress.transcriptPercent },
            { label: t('آموزش', 'Learn'), pct: progress.teachingPercent },
            { label: t('تمرین', 'Practice'), pct: progress.exercisesPercent },
          ].map((item) => (
            <div key={item.label} className="text-center space-y-1">
              <p className="text-[11px] text-light-on-surface-variant font-medium">{item.label}</p>
              <p className="text-label-sm font-semibold text-light-primary">
                {item.pct}
                {isRtl ? '٪' : '%'}
              </p>
              <div dir="ltr" className="h-1.5 rounded-full bg-light-surface-container overflow-hidden">
                <div
                  className="h-full bg-brand-teal rounded-full"
                  style={{ width: `${item.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4-Pillar Mode Switcher */}
      <div
        role="tablist"
        aria-label={t('بخش‌های یادگیری کتاب', 'Learning modules')}
        className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-light-surface-container"
      >
        {(
          [
            ['listen', t('شنیدن', 'Listen'), 'headphones'],
            ['read', t('خواندن', 'Read'), 'menu_book'],
            ['learn', t('آموزش', 'Learn'), 'record_voice_over'],
            ['practice', t('تمرین', 'Practice'), 'quiz'],
          ] as const
        ).map(([key, label, icon]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeTab === key}
            onClick={() => setActiveTab(key)}
            className={`py-2.5 px-1 rounded-lg flex flex-col sm:flex-row items-center justify-center gap-1 text-label-sm font-semibold transition-colors duration-state ${
              activeTab === key
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <Icon name={icon} className="text-[18px]" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* PILLAR 1: LISTEN */}
      {activeTab === 'listen' && (
        <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
          <div>
            <span className="text-label-sm font-semibold text-light-secondary">
              {t('۱. شنیدن — روایت صوتی انگلیسی', '1. Listen — English Narration')}
            </span>
            <h2 className="font-display text-title-lg text-light-primary mt-0.5">
              {t('خلاصه صوتی انگلیسی با گوینده استودیویی', 'Studio-Quality English Audio Summary')}
            </h2>
          </div>

          <div dir="ltr" className="rounded-lg bg-light-surface-container-low p-4 space-y-4">
            <div className="space-y-1.5">
              <input
                type="range"
                aria-label="Audio playback position"
                min={0}
                max={Math.max(1, activeDuration)}
                value={Math.floor(activeTime)}
                onChange={(e) => handleTranscriptSeek(Number(e.target.value))}
                className="w-full learningo-range"
                style={{
                  background: `linear-gradient(to right, #00B29D ${activePct}%, #E8E7EE ${activePct}%)`,
                  height: '6px',
                  borderRadius: '9999px',
                }}
              />
              <div className="flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant">
                <span>{formatTime(activeTime)}</span>
                <span>{formatTime(activeDuration)}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => handleTranscriptSkip(-10)}
                className="w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-primary"
                aria-label="Back 10 seconds"
              >
                <Icon name="replay_10" className="text-[24px]" />
              </button>
              <button
                type="button"
                onClick={() =>
                  isPlayingThisEnglish ? togglePlay() : playBook(book, 'english', chapterIdx)
                }
                className="w-14 h-14 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary flex items-center justify-center"
                aria-label={isPlayingThisEnglish ? 'Pause' : 'Play'}
              >
                <Icon
                  name={isPlayingThisEnglish ? 'pause' : 'play_arrow'}
                  filled
                  className="text-[30px]"
                />
              </button>
              <button
                type="button"
                onClick={() => handleTranscriptSkip(10)}
                className="w-10 h-10 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-primary"
                aria-label="Forward 10 seconds"
              >
                <Icon name="forward_10" className="text-[24px]" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5 flex-wrap">
              {PLAYBACK_SPEEDS.map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setPlaybackRate(spd)}
                  className={`font-mono text-label-sm px-2.5 py-1 rounded-full transition-colors ${
                    playbackRate === spd
                      ? 'bg-brand-teal text-white'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PILLAR 2: READ (Interactive Transcript WITH Sticky Inline Audio Scrubber & ±10s!) */}
      {activeTab === 'read' && chapter && (
        <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 sm:p-5 space-y-4">
          <div>
            <span className="text-label-sm font-semibold text-light-secondary">
              {t('۲. خواندن — متن تعاملی انگلیسی', '2. Read — Interactive Transcript')}
            </span>
            <h2
              dir="ltr"
              className={`${isRtl ? 'text-right' : 'text-left'} font-english font-bold text-title-lg text-light-primary mt-0.5`}
            >
              Ch. {chapter.number}: {chapter.title}
            </h2>
          </div>

          {/* Inline Audio Control Bar right inside Transcript — Seek & ±10s without leaving! */}
          <div className="sticky top-[68px] lg:top-[84px] z-10 rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3 space-y-2 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-label-sm font-semibold text-light-primary inline-flex items-center gap-1.5">
                <Icon name="headphones" className="text-[17px] text-brand-teal" />
                <span>{t('پخش هم‌زمان با متن', 'Audio synced with transcript')}</span>
              </span>

              <div dir="ltr" className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleTranscriptSkip(-10)}
                  aria-label="Rewind 10 seconds"
                  title="-10s"
                  className="w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-primary"
                >
                  <Icon name="replay_10" className="text-[20px]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    isPlayingThisEnglish ? togglePlay() : playBook(book, 'english', chapterIdx)
                  }
                  aria-label={isPlayingThisEnglish ? 'Pause' : 'Play'}
                  className="w-9 h-9 rounded-full bg-brand-teal hover:bg-light-secondary text-white flex items-center justify-center"
                >
                  <Icon
                    name={isPlayingThisEnglish ? 'pause' : 'play_arrow'}
                    filled
                    className="text-[22px]"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => handleTranscriptSkip(10)}
                  aria-label="Forward 10 seconds"
                  title="+10s"
                  className="w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-primary"
                >
                  <Icon name="forward_10" className="text-[20px]" />
                </button>
                <button
                  type="button"
                  onClick={cyclePlaybackRate}
                  className="font-mono text-[11px] font-semibold px-2 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary"
                >
                  {playbackRate}x
                </button>
              </div>
            </div>

            <div dir="ltr" className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] text-light-on-surface-variant w-8">
                {formatTime(activeTime)}
              </span>
              <input
                type="range"
                aria-label="Seek transcript audio"
                min={0}
                max={Math.max(1, activeDuration)}
                value={Math.floor(activeTime)}
                onChange={(e) => handleTranscriptSeek(Number(e.target.value))}
                className="flex-1 learningo-range"
                style={{
                  background: `linear-gradient(to right, #00B29D ${activePct}%, #C4C6D2 ${activePct}%)`,
                  height: '6px',
                  borderRadius: '9999px',
                }}
              />
              <span className="font-mono text-[11px] text-light-on-surface-variant w-8 text-right">
                {formatTime(activeDuration)}
              </span>
            </div>
          </div>

          {book.chapters.length > 1 && (
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {book.chapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setChapterIdx(idx)}
                  className={`px-3 py-1 rounded-full text-label-sm font-semibold shrink-0 ${
                    idx === chapterIdx
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant'
                  }`}
                >
                  {t(`فصل ${ch.number}`, `Ch. ${ch.number}`)}
                </button>
              ))}
            </div>
          )}

          <p className="text-label-sm text-light-on-surface-variant bg-light-surface-container-low px-3 py-2 rounded-md">
            {t(
              'نکته: روی هر واژه انگلیسی ضربه بزنید تا تلفظ صوتی، فونتیک و معنی فارسی آن نمایش داده شود.',
              'Tip: Tap any English word for IPA pronunciation, audio, and Persian translation.'
            )}
          </p>

          <InteractiveTranscript text={chapter.englishTranscript} bookTitle={book.title} />

          <button
            type="button"
            onClick={handleMarkChapterRead}
            className="w-full py-2.5 rounded-full border border-brand-teal text-light-secondary hover:bg-light-secondary-container/40 text-label-lg transition-colors"
          >
            {t(`ثبت پایان مطالعه فصل ${chapter.number}`, `Mark Chapter ${chapter.number} as read`)}
          </button>
        </section>
      )}

      {/* PILLAR 3: LEARN */}
      {activeTab === 'learn' && chapter && (
        <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 sm:p-5 space-y-4">
          <div>
            <span className="text-label-sm font-semibold text-light-secondary">
              {t('۳. آموزش — درس دوزبانه (فارسی + انگلیسی)', '3. Learn — Bilingual Teaching (EN + FA)')}
            </span>
            <h2 className="font-display text-title-lg text-light-primary mt-0.5">
              {t('توضیح واژگان و ساختارهای کلیدی فصل', 'English & Persian Language Lesson')}
            </h2>
          </div>

          <div className="rounded-lg bg-light-primary text-light-on-primary p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-label-lg">{t('فایل صوتی آموزش دوزبانه', 'Bilingual Teaching Audio')}</p>
              <p className="text-label-sm opacity-80">
                <span dir="ltr" className="font-mono inline-block">
                  {book.bilingualDuration}
                </span>{' '}
                • {t('اصطلاحات و نکات گرامری', 'Expressions & Grammar')}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                isPlayingThisBilingual ? togglePlay() : playBook(book, 'bilingual', chapterIdx)
              }
              className="px-4 py-2 rounded-full bg-brand-teal hover:bg-light-secondary text-white text-label-lg inline-flex items-center gap-1.5 shrink-0"
            >
              <Icon
                name={isPlayingThisBilingual ? 'pause' : 'play_arrow'}
                filled
                className="text-[20px]"
              />
              <span>{isPlayingThisBilingual ? t('توقف', 'Pause') : t('پخش درس', 'Play lesson')}</span>
            </button>
          </div>

          <div
            dir="rtl"
            lang="fa"
            className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 p-4 space-y-1.5"
          >
            <p className="text-label-sm font-semibold text-light-secondary">خلاصه آموزشی فصل:</p>
            <p className="text-[15px] leading-7 text-light-on-surface">
              {chapter.bilingualTeachingNotes.summaryFa}
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display text-title-md text-light-primary">
              {t('اصطلاحات و عبارات کلیدی', 'Key Expressions & Vocabulary')}
            </h3>
            {chapter.bilingualTeachingNotes.keyExpressions.map((exp) => (
              <div
                key={exp.phrase}
                className="rounded-md bg-light-surface-container-low p-3 border border-light-outline-variant/60 space-y-1"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span dir="ltr" className="font-english font-semibold text-light-primary">
                    {exp.phrase}
                  </span>
                  <span dir="rtl" lang="fa" className="text-body-md font-semibold text-light-secondary">
                    {exp.meaningFa}
                  </span>
                </div>
                <p dir="ltr" className="text-left font-english text-label-sm italic text-light-on-surface-variant">
                  “{exp.example}”
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PILLAR 4: PRACTICE (Clean Overflow-Safe Cards — Zero Text Clipping!) */}
      {activeTab === 'practice' && (
        <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 sm:p-5 space-y-4 overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="text-label-sm font-semibold text-light-secondary">
                {t('۴. تمرین — آزمون درک مطلب و واژگان', '4. Practice — Exercises & Tests')}
              </span>
              <h2 className="font-display text-title-lg text-light-primary mt-0.5">
                {t('میزان تسلط خود را بسنجید', 'Check Your Understanding')}
              </h2>
            </div>
            {submitted && (
              <span className="font-mono text-mono-md px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0">
                {correctCount} / {book.exercises.length}
              </span>
            )}
          </div>

          <div className="space-y-4">
            {book.exercises.map((q, qIdx) => {
              const chosen = answers[q.id];
              return (
                <div
                  key={q.id}
                  role="group"
                  aria-label={`Question ${qIdx + 1}`}
                  className="rounded-lg bg-light-surface-container-low p-4 border border-light-outline-variant/60 space-y-3 min-w-0 overflow-hidden"
                >
                  <p
                    dir="ltr"
                    className="text-left font-english text-body-md font-semibold text-light-primary leading-relaxed break-words whitespace-normal"
                  >
                    {qIdx + 1}. {q.prompt}
                  </p>

                  <div className="space-y-2" dir="ltr">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = chosen === oIdx;
                      const isCorrect = oIdx === q.correctIndex;
                      let stateClass =
                        'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:border-brand-teal';
                      if (submitted && isCorrect) {
                        stateClass =
                          'bg-light-secondary-container/70 border-light-secondary text-light-on-secondary-container font-semibold';
                      } else if (submitted && isSelected && !isCorrect) {
                        stateClass =
                          'bg-light-error-container border-light-error text-light-on-error-container';
                      } else if (isSelected) {
                        stateClass = 'bg-light-primary text-light-on-primary border-light-primary';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`w-full text-left font-english px-3.5 py-2.5 rounded-md border text-body-md leading-snug break-words whitespace-normal transition-colors duration-state ${stateClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="pt-2 space-y-1 text-label-sm border-t border-light-outline-variant/40">
                      {q.explanationFa && (
                        <p dir="rtl" lang="fa" className="text-light-secondary font-medium break-words">
                          {q.explanationFa}
                        </p>
                      )}
                      <p dir="ltr" className="text-left font-english text-light-on-surface-variant break-words">
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmitQuiz}
              disabled={Object.keys(answers).length < book.exercises.length}
              className="w-full py-3 rounded-full bg-light-primary hover:bg-brand-navy disabled:opacity-45 text-light-on-primary text-label-lg transition-colors"
            >
              {t('بررسی پاسخ‌ها', 'Check answers')}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="w-full py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-light-primary text-label-lg"
            >
              {t('تکرار آزمون', 'Repeat exercise')}
            </button>
          )}
        </section>
      )}
    </div>
  );
}
