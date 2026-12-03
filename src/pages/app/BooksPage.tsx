import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../api/client';
import { BookCover } from '../../components/BookCover';
import { Icon } from '../../components/Icon';
import { InteractiveTranscript } from '../../components/InteractiveTranscript';
import { usePreferences } from '../../context/PreferencesContext';
import type { ContentItem } from '../../types/domain';

export function BooksPage() {
  const navigate = useNavigate();
  const { t, isRtl } = usePreferences();
  const [books, setBooks] = useState<ContentItem[]>([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api
      .getBooks()
      .then((list) => setBooks(list.filter((b) => b.status === 'published' && b.hasEbook)));
  }, []);

  const filtered = books.filter(
    (b) =>
      !query.trim() ||
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-headline-lg-mobile sm:text-headline-md text-light-primary">
            {t('کتاب‌ها', 'Books')}
          </h1>
          <p className="text-label-sm font-semibold text-light-secondary">
            {t('هر واژه را لمس کنید تا ترجمه فارسی را ببینید', 'Tap any word for instant Persian translation')}
          </p>
        </div>

        <search className="sm:w-72">
          <label htmlFor="books-search" className="sr-only">
            {t('جستجوی کتاب', 'Search books')}
          </label>
          <div className="relative">
            <Icon
              name="search"
              className={`text-[20px] text-light-outline absolute ${
                isRtl ? 'right-3.5' : 'left-3.5'
              } top-1/2 -translate-y-1/2 pointer-events-none`}
            />
            <input
              id="books-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('جستجوی کتاب‌های سطح‌بندی‌شده…', 'Search graded e-books…')}
              className={`w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest ${
                isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
              } py-2 text-body-md text-light-on-surface focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20`}
            />
          </div>
        </search>
      </div>

      {/* Desktop 2-Column Split */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-label-sm text-light-secondary font-semibold">
                {t('کتاب‌خوان تعاملی', 'Interactive Reader')}
              </p>
              <h2 className="font-display text-title-lg text-light-primary">
                Atomic Habits • {t('فصل ۱', 'Ch. 1')}
              </h2>
            </div>
            <span
              dir="ltr"
              className="font-mono text-label-sm px-2 py-0.5 rounded bg-light-surface-container text-light-primary"
            >
              B1
            </span>
          </div>

          <InteractiveTranscript
            compact
            bookTitle="Atomic Habits"
            initialSelectedWord="accident"
            text="Great habits are rarely built by accident. When you improve by just one percent every day, those small changes compound into remarkable achievement."
          />

          <Link
            to="/app/books/atomic-habits"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors"
          >
            <Icon name="menu_book" className="text-[18px]" />
            <span>{t('ادامه مطالعه', 'Continue reading')}</span>
          </Link>
        </section>

        <section className="lg:col-span-7 space-y-3">
          <h2 className="font-display text-title-lg text-light-primary">
            {t('کتاب‌های سطح‌بندی‌شده', 'Graded E-books')}
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {filtered.map((book) => (
              <article
                key={book.id}
                onClick={() => navigate(`/app/books/${book.id}`)}
                className="cursor-pointer rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/80 hover:border-brand-teal p-3.5 flex items-center gap-3.5 transition-colors"
              >
                <BookCover book={book} size="sm" />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      dir="ltr"
                      className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-light-secondary-container/60 text-light-on-secondary-container"
                    >
                      {book.level}
                    </span>
                    <span className="text-label-sm text-light-on-surface-variant truncate">
                      {book.category}
                    </span>
                  </div>
                  <h3
                    dir="ltr"
                    className={`${isRtl ? 'text-right' : 'text-left'} font-english font-bold text-title-md text-light-primary truncate`}
                  >
                    {book.title}
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant truncate">
                    {book.author}
                  </p>
                  <p className="text-label-sm text-light-outline inline-flex items-center gap-1">
                    <Icon name="menu_book" className="text-[14px] text-brand-teal" />
                    <span>
                      {book.pages} {t('صفحه', 'pages')}
                    </span>
                  </p>
                </div>
                <Icon
                  name={isRtl ? 'chevron_left' : 'chevron_right'}
                  className="text-light-outline shrink-0"
                />
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
