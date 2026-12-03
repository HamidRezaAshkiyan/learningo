import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client';
import { BookCover } from '../../components/BookCover';
import { Icon } from '../../components/Icon';
import type { ContentItem, Learner } from '../../types/domain';

export function AdminOverviewPage({ catalogOnly = false }: { catalogOnly?: boolean }) {
  const [books, setBooks] = useState<ContentItem[]>([]);
  const [learners, setLearners] = useState<Learner[]>([]);
  const [tab, setTab] = useState<'ALL' | 'AUDIO' | 'EBOOK' | 'COURSE' | 'DRAFT'>('ALL');
  const [query, setQuery] = useState('');

  const load = () => {
    api.getBooks().then(setBooks);
    api.getLearners().then(setLearners);
  };

  useEffect(() => {
    load();
  }, []);

  const handleArchive = async (id: string) => {
    await api.archiveBook(id);
    load();
  };

  const publishedCount = books.filter((b) => b.status === 'published').length;
  const audioCount = books.filter((b) => b.hasAudio && b.status !== 'archived').length;
  const activeLearners = learners.filter((l) => l.status === 'active').length;

  const filteredBooks = books.filter((b) => {
    if (b.status === 'archived') return false;
    const matchesQuery =
      !query.trim() ||
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase()) ||
      b.category.toLowerCase().includes(query.toLowerCase());
    if (!matchesQuery) return false;
    if (tab === 'ALL') return true;
    if (tab === 'AUDIO') return b.hasAudio;
    if (tab === 'EBOOK') return b.hasEbook;
    if (tab === 'COURSE') return b.contentType === 'course';
    if (tab === 'DRAFT') return b.status === 'draft';
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-headline-lg-mobile sm:text-headline-md text-light-primary">
            {catalogOnly ? 'فهرست کتاب‌ها و کتاب‌های صوتی' : 'نمای کلی کاتالوگ و اشتراک‌ها'}
          </h1>
          <p className="text-body-md text-light-on-surface-variant mt-1">
            مدیریت خلاصه کتاب‌ها، فایل‌های صوتی دوزبانه، متن‌های تعاملی و دوره‌های آینده.
          </p>
        </div>
        <Link
          to="/admin/titles/new"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg shrink-0 transition-colors duration-state"
        >
          <Icon name="add" className="text-[20px]" />
          <span>افزودن عنوان جدید</span>
        </Link>
      </div>

      {/* KPI Cards */}
      {!catalogOnly && (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: 'مشترکین فعال',
              value: `${(14815 + activeLearners).toLocaleString('fa-IR')}`,
              delta: '+۱۲.۴٪',
              icon: 'group',
            },
            {
              label: 'درآمد ماهانه',
              value: '۲.۴ میلیارد',
              delta: '+۸.۱٪',
              icon: 'payments',
            },
            {
              label: 'عناوین منتشرشده',
              value: `${publishedCount}`,
              delta: `${audioCount} صوتی`,
              icon: 'auto_stories',
            },
            {
              label: 'میانگین مطالعه روزانه',
              value: '۲۴ دقیقه',
              delta: '+۳ دقیقه',
              icon: 'schedule',
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-4 space-y-2"
            >
              <div className="flex items-center justify-between text-light-on-surface-variant">
                <span className="text-label-sm font-semibold">{kpi.label}</span>
                <Icon name={kpi.icon} className="text-[20px] text-brand-teal" />
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display text-2xl font-bold text-light-primary">{kpi.value}</p>
                <span className="text-label-sm font-semibold px-2 py-0.5 rounded-full bg-light-secondary-container/60 text-light-on-secondary-container">
                  {kpi.delta}
                </span>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Catalog Table Card */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-light-outline-variant/60 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['ALL', `همه (${books.filter((b) => b.status !== 'archived').length})`],
                ['AUDIO', 'کتاب صوتی'],
                ['EBOOK', 'کتاب الکترونیک'],
                ['COURSE', 'دوره‌ها'],
                ['DRAFT', 'پیش‌نویس'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`px-3.5 py-1.5 rounded-full text-label-sm font-semibold transition-colors duration-state ${
                  tab === key
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <search className="w-full md:w-64">
            <label htmlFor="admin-catalog-search" className="sr-only">
              جستجو در فهرست کتاب‌ها
            </label>
            <input
              id="admin-catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی عنوان یا نویسنده…"
              className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-low px-4 py-1.5 text-body-md focus:bg-white focus:border-brand-teal focus:ring-0"
            />
          </search>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="فهرست کتاب‌ها و کتاب‌های صوتی"
          className="learningo-table-wrapper"
        >
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant/60 text-label-sm text-light-on-surface-variant">
                <th className="py-3 px-4 font-semibold">عنوان</th>
                <th className="py-3 px-4 font-semibold">نوع و سطح</th>
                <th className="py-3 px-4 font-semibold">اجزای آموزشی</th>
                <th className="py-3 px-4 font-semibold">وضعیت</th>
                <th className="py-3 px-4 font-semibold text-left">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-surface-container text-body-md">
              {filteredBooks.map((book) => (
                <tr key={book.id} className="hover:bg-light-surface-container-low/50">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <BookCover book={book} size="xs" />
                      <div className="min-w-0">
                        <p
                          dir="ltr"
                          className="text-right font-english font-semibold text-light-primary truncate max-w-[220px]"
                        >
                          {book.title}
                        </p>
                        <p className="text-label-sm text-light-on-surface-variant">
                          {book.author} • {book.category}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span
                        dir="ltr"
                        className="font-mono text-label-sm font-semibold px-2 py-0.5 rounded bg-light-secondary-container/70 text-light-on-secondary-container"
                      >
                        {book.level}
                      </span>
                      <span className="text-label-sm text-light-on-surface-variant">
                        {book.contentType === 'course' ? 'دوره' : 'کتاب'}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-label-sm text-light-on-surface-variant">
                      <span dir="ltr" className="font-mono">
                        {book.audioDuration}
                      </span>
                      <span>•</span>
                      <span>{book.chapters.length} فصل</span>
                      <span>•</span>
                      <span>{book.exercises.length} سوال</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm font-semibold ${
                        book.status === 'published'
                          ? 'bg-light-secondary-container/60 text-light-on-secondary-container'
                          : 'bg-light-surface-container text-light-on-surface-variant'
                      }`}
                    >
                      {book.status === 'published' ? 'منتشرشده' : 'پیش‌نویس'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-left">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        to={`/admin/titles/${book.id}/edit`}
                        className="px-3 py-1 rounded-full border border-light-outline-variant hover:border-brand-teal text-label-sm font-semibold text-light-primary"
                      >
                        ویرایش
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleArchive(book.id)}
                        className="px-2.5 py-1 rounded-full text-label-sm text-light-outline hover:text-light-error hover:bg-light-error-container/40"
                      >
                        بایگانی
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
