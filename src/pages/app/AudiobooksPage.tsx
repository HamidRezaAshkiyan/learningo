import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client';
import { BookCover } from '../../components/BookCover';
import { Icon } from '../../components/Icon';
import {
  formatTime,
  PLAYBACK_SPEEDS,
  useAudioPlayer,
} from '../../context/AudioPlayerContext';
import { useLearningProgress } from '../../context/LearningProgressContext';
import type { ContentItem } from '../../types/domain';

export function AudiobooksPage() {
  const {
    currentBook,
    trackType,
    chapterIndex,
    isPlaying,
    currentTime,
    duration,
    playbackRate,
    playBook,
    togglePlay,
    seek,
    skip,
    setPlaybackRate,
    setTrackType,
    setChapterIndex,
  } = useAudioPlayer();
  const { prefs, toggleOfflineBook } = useLearningProgress();

  const [books, setBooks] = useState<ContentItem[]>([]);

  useEffect(() => {
    api
      .getBooks()
      .then((list) => setBooks(list.filter((b) => b.status === 'published' && b.hasAudio)));
  }, []);

  const isDownloaded = prefs.offlineBookIds.includes(currentBook.id);
  const currentChapter = currentBook.chapters[chapterIndex] || currentBook.chapters[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-headline-lg-mobile text-light-primary">شنیدن</h1>
        <Link
          to={`/app/books/${currentBook.id}`}
          className="inline-flex items-center gap-1 text-label-sm font-semibold text-light-secondary hover:underline"
        >
          <Icon name="menu_book" className="text-[16px]" />
          <span>مشاهده متن کتاب</span>
        </Link>
      </div>

      {/* Main Studio Player Card */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-5">
        {/* Track Mode Switcher */}
        <div
          role="tablist"
          aria-label="نوع فایل صوتی"
          className="grid grid-cols-2 p-1 rounded-full bg-light-surface-container"
        >
          <button
            type="button"
            role="tab"
            aria-selected={trackType === 'english'}
            onClick={() => setTrackType('english')}
            className={`py-1.5 px-3 rounded-full text-label-sm font-semibold transition-colors duration-state ${
              trackType === 'english'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant'
            }`}
          >
            صوت انگلیسی
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={trackType === 'bilingual'}
            onClick={() => setTrackType('bilingual')}
            className={`py-1.5 px-3 rounded-full text-label-sm font-semibold transition-colors duration-state ${
              trackType === 'bilingual'
                ? 'bg-brand-teal text-white'
                : 'text-light-on-surface-variant'
            }`}
          >
            آموزش دوزبانه (فارسی + EN)
          </button>
        </div>

        {/* Cover & Meta */}
        <div className="flex flex-col items-center text-center space-y-3">
          <BookCover book={currentBook} size="lg" className="shadow-sm" />
          <div>
            <h2 dir="ltr" className="font-english font-bold text-headline-md text-light-primary">
              {currentBook.title}
            </h2>
            <p className="text-body-md text-light-on-surface-variant">
              {currentBook.author} •{' '}
              {currentChapter ? `فصل ${currentChapter.number}` : currentBook.level}
            </p>
          </div>
        </div>

        {/* Scrubber (always LTR for media timeline) */}
        <div dir="ltr" className="space-y-1.5">
          <input
            type="range"
            aria-label="نوار پیشرفت پخش صوت"
            min={0}
            max={Math.max(1, duration)}
            value={Math.floor(currentTime)}
            onChange={(e) => seek(Number(e.target.value))}
            className="w-full learningo-range"
            style={{
              background: `linear-gradient(to right, #00B29D ${(currentTime / Math.max(1, duration)) * 100}%, #E8E7EE ${(currentTime / Math.max(1, duration)) * 100}%)`,
              height: '6px',
              borderRadius: '9999px',
            }}
          />
          <div className="flex items-center justify-between font-mono text-label-sm text-light-on-surface-variant">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Transport Controls (LTR media layout so rewind is left, forward is right) */}
        <div dir="ltr" className="flex items-center justify-between gap-2">
          <select
            aria-label="سرعت پخش"
            value={playbackRate}
            onChange={(e) => setPlaybackRate(Number(e.target.value) as typeof playbackRate)}
            className="font-mono text-label-sm font-semibold rounded-full border border-light-outline-variant bg-light-surface-container-low pl-3 pr-7 py-1.5 text-light-primary focus:border-brand-teal focus:ring-0"
          >
            {PLAYBACK_SPEEDS.map((spd) => (
              <option key={spd} value={spd}>
                {spd}x
              </option>
            ))}
          </select>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => skip(-10)}
              aria-label="۱۰ ثانیه به عقب"
              className="w-11 h-11 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-primary transition-colors duration-state"
            >
              <Icon name="replay_10" className="text-[26px]" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'توقف' : 'پخش'}
              className="w-14 h-14 rounded-full bg-light-primary hover:bg-brand-navy text-white flex items-center justify-center shadow-sm transition-transform duration-state active:scale-95"
            >
              <Icon name={isPlaying ? 'pause' : 'play_arrow'} filled className="text-[32px]" />
            </button>

            <button
              type="button"
              onClick={() => skip(10)}
              aria-label="۱۰ ثانیه به جلو"
              className="w-11 h-11 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-primary transition-colors duration-state"
            >
              <Icon name="forward_10" className="text-[26px]" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleOfflineBook(currentBook.id)}
            aria-label={isDownloaded ? 'حذف از دانلودهای آفلاین' : 'دانلود برای گوش دادن آفلاین'}
            title={isDownloaded ? 'ذخیره‌شده برای پخش آفلاین' : 'دانلود آفلاین'}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-state ${
              isDownloaded
                ? 'bg-light-secondary-container text-light-on-secondary-container'
                : 'bg-light-surface-container-low text-light-on-surface-variant'
            }`}
          >
            <Icon name={isDownloaded ? 'download_done' : 'download'} className="text-[20px]" />
          </button>
        </div>

        {/* Chapter Switcher */}
        {currentBook.chapters.length > 1 && (
          <div className="pt-3 border-t border-light-surface-container space-y-2">
            <p className="text-label-sm font-semibold text-light-on-surface-variant">فصل‌ها</p>
            <div className="space-y-1.5">
              {currentBook.chapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setChapterIndex(idx)}
                  className={`w-full text-right px-3 py-2 rounded-md text-body-md flex items-center justify-between transition-colors duration-state ${
                    idx === chapterIndex
                      ? 'bg-light-secondary-container/50 text-light-primary font-semibold'
                      : 'hover:bg-light-surface-container-low text-light-on-surface-variant'
                  }`}
                >
                  <span dir="ltr" className="truncate font-english">
                    {ch.number}. {ch.title}
                  </span>
                  <span className="text-label-sm shrink-0 mr-2">{ch.durationMinutes} دقیقه</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Audiobooks For You */}
      <section className="space-y-3">
        <h2 className="font-display text-title-lg text-light-primary">کتاب‌های صوتی پیشنهادی</h2>
        <div className="space-y-2.5">
          {books.map((book) => {
            const active = book.id === currentBook.id;
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => playBook(book, trackType, 0)}
                className={`w-full text-right rounded-lg p-3 flex items-center gap-3 border transition-colors duration-state ${
                  active
                    ? 'bg-light-surface-container-lowest border-brand-teal'
                    : 'bg-light-surface-container-lowest border-light-outline-variant/80 hover:border-light-primary'
                }`}
              >
                <BookCover book={book} size="xs" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      dir="ltr"
                      className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-light-surface-container text-light-secondary"
                    >
                      {book.level}
                    </span>
                    <span className="text-label-sm text-light-on-surface-variant truncate">
                      {book.author}
                    </span>
                  </div>
                  <p
                    dir="ltr"
                    className="text-right font-english font-bold text-title-md text-light-primary truncate mt-0.5"
                  >
                    {book.title}
                  </p>
                  <p className="text-label-sm text-light-on-surface-variant">
                    <span dir="ltr" className="font-mono inline-block">
                      {book.audioDuration}
                    </span>{' '}
                    • {book.chaptersCount} فصل
                  </p>
                </div>
                <span className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-primary shrink-0">
                  <Icon
                    name={active && isPlaying ? 'graphic_eq' : 'play_arrow'}
                    filled
                    className={`text-[20px] ${active ? 'text-brand-teal' : ''}`}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
