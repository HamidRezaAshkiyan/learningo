import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../api/client';
import { BookCover } from '../../components/BookCover';
import { Icon } from '../../components/Icon';
import { InteractiveTranscript } from '../../components/InteractiveTranscript';
import type { ContentItem } from '../../types/domain';

export function BooksPage() {
  const navigate = useNavigate();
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
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-headline-lg-mobile text-light-primary">کتاب‌ها</h1>
          <span className="text-label-sm font-semibold text-light-secondary">
            هر واژه را لمس کنید
          </span>
        </div>

        <search>
          <label htmlFor="books-search" className="sr-only">
            جستجوی کتاب‌های سطح‌بندی‌شده
          </label>
          <div className="relative">
            <Icon
              name="search"
              className="text-[20px] text-light-outline absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              id="books-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی کتاب‌های سطح‌بندی‌شده…"
              className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest pr-10 pl-4 py-2.5 text-body-md text-light-on-surface focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20"
            />
          </div>
        </search>
      </div>

      {/* Live Quick-Read Interactive Card */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 space-y-3.5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-label-sm text-light-secondary font-semibold">کتاب‌خوان تعاملی</p>
            <h2 className="font-display text-title-lg text-light-primary">Atomic Habits • فصل ۱</h2>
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
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors duration-state"
        >
          <Icon name="menu_book" className="text-[18px]" />
          <span>ادامه مطالعه</span>
        </Link>
      </section>

      {/* Graded E-books List */}
      <section className="space-y-3">
        <h2 className="font-display text-title-lg text-light-primary">کتاب‌های سطح‌بندی‌شده</h2>
        <div className="space-y-2.5">
          {filtered.map((book) => (
            <article
              key={book.id}
              onClick={() => navigate(`/app/books/${book.id}`)}
              className="cursor-pointer rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/80 hover:border-brand-teal p-3 flex items-center gap-3.5 transition-colors duration-state"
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
                  <span className="text-label-sm text-light-on-surface-variant">
                    {book.category}
                  </span>
                </div>
                <h3
                  dir="ltr"
                  className="text-right font-english font-bold text-title-md text-light-primary truncate"
                >
                  {book.title}
                </h3>
                <p className="text-body-md text-light-on-surface-variant truncate">{book.author}</p>
                <p className="text-label-sm text-light-outline inline-flex items-center gap-1">
                  <Icon name="menu_book" className="text-[14px] text-brand-teal" />
                  <span>
                    {book.pages} صفحه • خلاصه {book.readingMinutes} دقیقه‌ای
                  </span>
                </p>
              </div>
              <Icon name="chevron_left" className="text-light-outline shrink-0" />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
