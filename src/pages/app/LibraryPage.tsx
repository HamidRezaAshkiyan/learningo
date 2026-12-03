import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../api/client';
import { BookCover } from '../../components/BookCover';
import { Icon } from '../../components/Icon';
import { useAudioPlayer } from '../../context/AudioPlayerContext';
import { useLearningProgress } from '../../context/LearningProgressContext';
import type { ContentItem } from '../../types/domain';

export function LibraryPage() {
  const navigate = useNavigate();
  const { playBook } = useAudioPlayer();
  const { getBookProgress } = useLearningProgress();

  const [books, setBooks] = useState<ContentItem[]>([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'A2' | 'B1' | 'B2' | 'AUDIO'>('ALL');

  useEffect(() => {
    api.getBooks().then((list) => setBooks(list.filter((b) => b.status === 'published')));
  }, []);

  const continueBook = books[0];
  const continueProgress = continueBook ? getBookProgress(continueBook.id) : null;

  const filtered = books.filter((b) => {
    const matchesSearch =
      !query.trim() ||
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase()) ||
      b.category.toLowerCase().includes(query.toLowerCase());
    if (!matchesSearch) return false;
    if (filter === 'ALL') return true;
    if (filter === 'AUDIO') return b.hasAudio;
    return b.level === filter;
  });

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-headline-lg-mobile text-light-primary">کتابخانه شما</h1>
          <span className="text-label-sm px-2.5 py-1 rounded-full bg-light-secondary-container/60 text-light-on-secondary-container font-semibold">
            {books.length} عنوان
          </span>
        </div>

        <search>
          <label htmlFor="library-search" className="sr-only">
            جستجوی کتاب، نویسنده یا موضوع
          </label>
          <div className="relative">
            <Icon
              name="search"
              className="text-[20px] text-light-outline absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              id="library-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی کتاب، نویسنده یا موضوع…"
              className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest pr-10 pl-4 py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20"
            />
          </div>
        </search>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(
            [
              ['ALL', 'همه'],
              ['A2', 'A2'],
              ['B1', 'B1'],
              ['B2', 'B2'],
              ['AUDIO', 'صوتی'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-label-sm font-semibold shrink-0 transition-colors duration-state ${
                filter === key
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant'
              }`}
            >
              {key === 'AUDIO' && <Icon name="headphones" className="text-[15px]" />}
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Continue Learning Card */}
      {continueBook && continueProgress && !query && filter === 'ALL' && (
        <section className="space-y-2.5">
          <h2 className="font-display text-title-lg text-light-primary">ادامه یادگیری</h2>
          <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-4 space-y-3.5">
            <div className="flex gap-3.5">
              <BookCover book={continueBook} size="sm" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className="font-mono text-label-sm font-semibold px-2 py-0.5 rounded bg-light-secondary-container/70 text-light-on-secondary-container"
                  >
                    {continueBook.level}
                  </span>
                  <span className="text-mono-md font-semibold text-light-secondary">
                    {continueProgress.audioPercent}٪
                  </span>
                </div>
                <h3
                  dir="ltr"
                  className="text-right font-english font-bold text-title-lg text-light-primary truncate"
                >
                  {continueBook.title}
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  فصل ۱ • {continueBook.author}
                </p>
                <div dir="ltr" className="h-1.5 rounded-full bg-light-surface-container overflow-hidden mt-2">
                  <div
                    className="h-full bg-brand-teal rounded-full"
                    style={{ width: `${continueProgress.audioPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => playBook(continueBook, 'english', 0)}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors duration-state"
              >
                <Icon name="play_arrow" filled className="text-[19px]" />
                <span>شنیدن</span>
              </button>
              <Link
                to={`/app/books/${continueBook.id}`}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container text-light-primary text-label-lg transition-colors duration-state"
              >
                <Icon name="menu_book" className="text-[18px] text-brand-teal" />
                <span>خواندن</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Popular This Week Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-title-lg text-light-primary">
            {query || filter !== 'ALL' ? 'نتایج جستجو' : 'محبوب‌های این هفته'}
          </h2>
          <Link to="/app/books" className="text-label-sm font-semibold text-light-secondary">
            مشاهده همه
          </Link>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 text-center text-body-md text-light-on-surface-variant">
            کتابی با این جستجو پیدا نشد. فیلتر را تغییر دهید.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5">
            {filtered.map((book) => (
              <article
                key={book.id}
                onClick={() => navigate(`/app/books/${book.id}`)}
                className="cursor-pointer rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/80 hover:border-brand-teal p-3 flex flex-col gap-2.5 transition-colors duration-state"
              >
                <BookCover book={book} size="md" />
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between text-label-sm">
                    <span dir="ltr" className="font-mono font-semibold text-light-secondary">
                      {book.level}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-light-on-surface-variant">
                      <Icon
                        name={book.hasAudio ? 'headphones' : 'menu_book'}
                        className="text-[14px]"
                      />
                    </span>
                  </div>
                  <h3
                    dir="ltr"
                    className="text-right font-english font-bold text-title-md text-light-primary leading-snug line-clamp-2"
                  >
                    {book.title}
                  </h3>
                  <p className="text-[11px] text-light-on-surface-variant">
                    <span dir="ltr" className="font-mono inline-block">
                      {book.audioDuration}
                    </span>{' '}
                    • {book.pages} صفحه
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
