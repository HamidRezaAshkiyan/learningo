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
import type { ContentItem } from '../../types/domain';

type PillarTab = 'listen' | 'read' | 'learn' | 'practice';

export function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const {
    currentBook,
    trackType,
    isPlaying,
    currentTime,
    duration,
    playbackRate,
    playBook,
    togglePlay,
    skip,
    setPlaybackRate,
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
        <p className="text-body-lg text-light-on-surface-variant">Loading title…</p>
        <Link to="/app/books" className="text-label-lg text-light-secondary hover:underline">
          ← Back to Books
        </Link>
      </div>
    );
  }

  const progress = getBookProgress(book.id);
  const chapter = book.chapters[chapterIdx] || book.chapters[0];
  const isPlayingThisEnglish =
    isPlaying && currentBook.id === book.id && trackType === 'english';
  const isPlayingThisBilingual =
    isPlaying && currentBook.id === book.id && trackType === 'bilingual';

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
    <div className="space-y-5">
      <Link
        to="/app/books"
        className="inline-flex items-center gap-1 text-label-sm font-semibold text-light-on-surface-variant hover:text-light-primary"
      >
        <Icon name="arrow_back" className="text-[16px]" />
        <span>Back to Books</span>
      </Link>

      {/* Book Header */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 space-y-4">
        <div className="flex gap-3.5">
          <BookCover book={book} size="sm" />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-light-secondary-container text-light-on-secondary-container">
                CEFR {book.level}
              </span>
              <span className="text-label-sm text-light-on-surface-variant">{book.category}</span>
            </div>
            <h1 className="font-display text-title-lg text-light-primary leading-snug">
              {book.title}
            </h1>
            <p className="text-body-md text-light-on-surface-variant">{book.author}</p>
            <p className="font-mono text-[11px] text-light-outline">
              {book.audioDuration} audio • {book.readingMinutes}m read
            </p>
          </div>
        </div>

        {/* Independent 4-Pillar Progress Summary */}
        <div className="grid grid-cols-4 gap-2 pt-2 border-t border-light-surface-container">
          {[
            { label: 'Listen', pct: progress.audioPercent },
            { label: 'Read', pct: progress.transcriptPercent },
            { label: 'Learn', pct: progress.teachingPercent },
            { label: 'Practice', pct: progress.exercisesPercent },
          ].map((item) => (
            <div key={item.label} className="text-center space-y-1">
              <p className="text-[11px] text-light-on-surface-variant font-medium">{item.label}</p>
              <p className="font-mono text-label-sm font-semibold text-light-primary">
                {item.pct}%
              </p>
              <div className="h-1 rounded-full bg-light-surface-container overflow-hidden">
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
        aria-label="Learning modules"
        className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-light-surface-container"
      >
        {(
          [
            ['listen', 'Listen', 'headphones'],
            ['read', 'Read', 'menu_book'],
            ['learn', 'Learn', 'record_voice_over'],
            ['practice', 'Practice', 'quiz'],
          ] as const
        ).map(([key, label, icon]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeTab === key}
            onClick={() => setActiveTab(key)}
            className={`py-2 px-1 rounded-lg flex flex-col items-center gap-0.5 text-[11px] font-semibold transition-colors duration-state ${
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

      {/* PILLAR 1: LISTEN (English Audio) */}
      {activeTab === 'listen' && (
        <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
          <div>
            <span className="text-label-sm font-semibold text-light-secondary uppercase tracking-wider">
              1. Listen — English Narration
            </span>
            <h2 className="font-display text-title-lg text-light-primary mt-0.5">
              Simplified English Audio Summary
            </h2>
            <p className="text-body-md text-light-on-surface-variant mt-1">
              Natural narration with adjustable speed (0.75x–2x) and automatic resume.
            </p>
          </div>

          <div className="rounded-lg bg-light-surface-container-low p-4 space-y-4">
            <div className="flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant">
              <span>
                {currentBook.id === book.id && trackType === 'english'
                  ? formatTime(currentTime)
                  : formatTime(progress.audioPositionSeconds)}
              </span>
              <span>{book.audioDuration}</span>
            </div>

            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => skip(-10)}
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
                className="w-14 h-14 rounded-full bg-light-primary hover:bg-brand-navy text-white flex items-center justify-center"
                aria-label={isPlayingThisEnglish ? 'Pause English audio' : 'Play English audio'}
              >
                <Icon
                  name={isPlayingThisEnglish ? 'pause' : 'play_arrow'}
                  filled
                  className="text-[30px]"
                />
              </button>
              <button
                type="button"
                onClick={() => skip(10)}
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
                  className={`font-mono text-label-sm px-2.5 py-1 rounded-full transition-colors duration-state ${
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

      {/* PILLAR 2: READ (Interactive Transcript + Persian Dictionary) */}
      {activeTab === 'read' && chapter && (
        <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-label-sm font-semibold text-light-secondary uppercase tracking-wider">
                2. Read — Interactive Transcript
              </span>
              <h2 className="font-display text-title-lg text-light-primary mt-0.5">
                Ch. {chapter.number}: {chapter.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => playBook(book, 'english', chapterIdx)}
              className="w-9 h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0"
              title="Listen while reading"
            >
              <Icon name="volume_up" className="text-[20px]" />
            </button>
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
                  Ch. {ch.number}
                </button>
              ))}
            </div>
          )}

          <p className="text-label-sm text-light-on-surface-variant bg-light-surface-container-low px-3 py-2 rounded-md">
            Tip: Tap any underlined English word for IPA pronunciation, audio, and Persian translation.
          </p>

          <InteractiveTranscript text={chapter.englishTranscript} bookTitle={book.title} />

          <button
            type="button"
            onClick={handleMarkChapterRead}
            className="w-full py-2.5 rounded-full border border-brand-teal text-light-secondary hover:bg-light-secondary-container/40 text-label-lg transition-colors duration-state"
          >
            Mark Chapter {chapter.number} as read
          </button>
        </section>
      )}

      {/* PILLAR 3: LEARN (Bilingual Teaching Audio EN + FA) */}
      {activeTab === 'learn' && chapter && (
        <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 space-y-4">
          <div>
            <span className="text-label-sm font-semibold text-light-secondary uppercase tracking-wider">
              3. Learn — Bilingual Teaching (EN + FA)
            </span>
            <h2 className="font-display text-title-lg text-light-primary mt-0.5">
              English &amp; Persian Language Lesson
            </h2>
          </div>

          <div className="rounded-lg bg-light-primary text-white p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-label-lg">Bilingual Teaching Audio</p>
              <p className="text-label-sm text-white/75 font-mono">
                {book.bilingualDuration} • Expressions &amp; Grammar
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
              <span>{isPlayingThisBilingual ? 'Pause' : 'Play lesson'}</span>
            </button>
          </div>

          <div
            dir="rtl"
            lang="fa"
            className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 p-4 space-y-1.5"
          >
            <p className="text-label-sm font-semibold text-light-secondary">توضیح فارسی فصل:</p>
            <p className="text-[15px] leading-7 text-light-on-surface">
              {chapter.bilingualTeachingNotes.summaryFa}
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display text-title-md text-light-primary">
              Key Expressions &amp; Vocabulary
            </h3>
            {chapter.bilingualTeachingNotes.keyExpressions.map((exp) => (
              <div
                key={exp.phrase}
                className="rounded-md bg-light-surface-container-low p-3 border border-light-outline-variant/60 space-y-1"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-semibold text-light-primary">{exp.phrase}</span>
                  <span dir="rtl" lang="fa" className="text-body-md font-semibold text-light-secondary">
                    {exp.meaningFa}
                  </span>
                </div>
                <p className="text-label-sm italic text-light-on-surface-variant">“{exp.example}”</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PILLAR 4: PRACTICE (Exercises & Tests) */}
      {activeTab === 'practice' && (
        <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-label-sm font-semibold text-light-secondary uppercase tracking-wider">
                4. Practice — Exercises &amp; Tests
              </span>
              <h2 className="font-display text-title-lg text-light-primary mt-0.5">
                Check Your Understanding
              </h2>
            </div>
            {submitted && (
              <span className="font-mono text-mono-md px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container">
                {correctCount}/{book.exercises.length}
              </span>
            )}
          </div>

          <div className="space-y-4">
            {book.exercises.map((q, qIdx) => {
              const chosen = answers[q.id];
              return (
                <fieldset
                  key={q.id}
                  className="rounded-lg bg-light-surface-container-low p-4 border border-light-outline-variant/60 space-y-2.5"
                >
                  <legend className="text-body-md font-semibold text-light-primary">
                    {qIdx + 1}. {q.prompt}
                  </legend>
                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = chosen === oIdx;
                      const isCorrect = oIdx === q.correctIndex;
                      let stateClass =
                        'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface';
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
                          className={`w-full text-left px-3.5 py-2.5 rounded-md border text-body-md transition-colors duration-state ${stateClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="pt-2 space-y-1 text-label-sm">
                      <p className="text-light-on-surface-variant">{q.explanation}</p>
                      {q.explanationFa && (
                        <p dir="rtl" lang="fa" className="text-light-secondary font-medium">
                          {q.explanationFa}
                        </p>
                      )}
                    </div>
                  )}
                </fieldset>
              );
            })}
          </div>

          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmitQuiz}
              disabled={Object.keys(answers).length < book.exercises.length}
              className="w-full py-3 rounded-full bg-light-primary hover:bg-brand-navy disabled:opacity-45 text-light-on-primary text-label-lg transition-colors duration-state"
            >
              Check answers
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
              Repeat exercise
            </button>
          )}
        </section>
      )}
    </div>
  );
}
