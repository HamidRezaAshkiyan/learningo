import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../../api/client';
import { BookCover } from '../../components/BookCover';
import { Icon } from '../../components/Icon';
import { CATEGORIES } from '../../data/seed';
import type { CefrLevel, Chapter, ContentItem, PublicationStatus } from '../../types/domain';
import { readImageAsDataUrl } from '../../utils/imageUpload';

export function AdminEditTitlePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [book, setBook] = useState<ContentItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (!id) return;
    api.getBook(id).then((found) => setBook(found || null));
  }, [id]);

  if (!book) {
    return (
      <div className="py-12 text-center space-y-3">
        <p className="text-body-lg text-light-on-surface-variant">در حال بارگذاری عنوان…</p>
        <Link to="/admin" className="text-label-lg text-light-secondary hover:underline">
          بازگشت به نمای کلی مدیریت
        </Link>
      </div>
    );
  }

  const handleAddChapter = () => {
    const nextNum = book.chapters.length + 1;
    const newCh: Chapter = {
      id: `ch-${Date.now()}`,
      number: nextNum,
      title: `Chapter ${nextNum}: New Section`,
      durationMinutes: 12,
      englishTranscript:
        'Add simplified English transcript text here. Every word automatically connects to the interactive Persian dictionary.',
      bilingualTeachingNotes: {
        summaryFa: 'توضیح فارسی این فصل را اینجا وارد کنید.',
        keyExpressions: [],
        scriptEnFa: `Bilingual teaching notes for chapter ${nextNum}.`,
      },
    };
    setBook({
      ...book,
      chapters: [...book.chapters, newCh],
      chaptersCount: book.chapters.length + 1,
    });
  };

  const handleUpdateChapter = (idx: number, patch: Partial<Chapter>) => {
    const next = [...book.chapters];
    next[idx] = { ...next[idx], ...patch };
    setBook({ ...book, chapters: next });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const updated = await api.updateBook(book.id, book);
    setBook(updated);
    setSaving(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const handleArchive = async () => {
    await api.archiveBook(book.id);
    navigate('/admin');
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/admin"
            aria-label="بازگشت به فهرست کتاب‌ها"
            className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-primary"
          >
            <Icon name="arrow_forward" />
          </Link>
          <div>
            <h1 className="font-display text-headline-md text-light-primary">
              ویرایش: <span dir="ltr" className="inline-block font-english">{book.title}</span>
            </h1>
            <p className="text-body-md text-light-on-surface-variant">
              ویرایش مشخصات کتاب، فصل‌های صوتی و متن‌های تعاملی.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {savedToast && (
            <span className="text-label-sm font-semibold text-light-secondary bg-light-secondary-container/60 px-3 py-1.5 rounded-full">
              ذخیره شد!
            </span>
          )}
          <button
            type="button"
            onClick={handleArchive}
            className="px-4 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-error-container/40 hover:text-light-error text-label-lg text-light-on-surface"
          >
            بایگانی عنوان
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg"
          >
            {saving ? 'در حال ذخیره…' : 'ذخیره تغییرات'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
            <h2 className="font-display text-title-lg text-light-primary">اطلاعات کتاب و صوت</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="edit-title" className="block text-label-lg mb-1">
                  عنوان
                </label>
                <input
                  id="edit-title"
                  dir="ltr"
                  value={book.title}
                  onChange={(e) => setBook({ ...book, title: e.target.value })}
                  className="w-full text-left font-english rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
                />
              </div>
              <div>
                <label htmlFor="edit-author" className="block text-label-lg mb-1">
                  نویسنده
                </label>
                <input
                  id="edit-author"
                  dir="ltr"
                  value={book.author}
                  onChange={(e) => setBook({ ...book, author: e.target.value })}
                  className="w-full text-left font-english rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="edit-cat" className="block text-label-lg mb-1">
                  دسته‌بندی
                </label>
                <select
                  id="edit-cat"
                  value={book.category}
                  onChange={(e) => setBook({ ...book, category: e.target.value })}
                  className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="edit-lvl" className="block text-label-lg mb-1">
                  سطح زبان
                </label>
                <select
                  id="edit-lvl"
                  dir="ltr"
                  value={book.level}
                  onChange={(e) => setBook({ ...book, level: e.target.value as CefrLevel })}
                  className="w-full rounded-md border border-light-outline-variant px-3 py-2 font-mono text-body-md"
                >
                  {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="edit-status" className="block text-label-lg mb-1">
                  وضعیت انتشار
                </label>
                <select
                  id="edit-status"
                  value={book.status}
                  onChange={(e) =>
                    setBook({ ...book, status: e.target.value as PublicationStatus })
                  }
                  className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
                >
                  <option value="published">منتشرشده</option>
                  <option value="draft">پیش‌نویس</option>
                  <option value="archived">بایگانی</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="edit-desc" className="block text-label-lg mb-1">
                توضیحات
              </label>
              <textarea
                id="edit-desc"
                rows={3}
                value={book.description}
                onChange={(e) => setBook({ ...book, description: e.target.value })}
                className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </div>
          </section>

          <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-title-lg text-light-primary">
                فصل‌های صوتی (
                <span dir="ltr" className="font-mono inline-block">
                  {book.audioDuration}
                </span>
                )
              </h2>
              <button
                type="button"
                onClick={handleAddChapter}
                className="px-3.5 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-sm font-semibold"
              >
                + افزودن فصل
              </button>
            </div>

            <div className="space-y-4">
              {book.chapters.map((ch, idx) => (
                <div
                  key={ch.id}
                  className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 p-4 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-label-sm font-semibold px-2.5 py-0.5 rounded bg-light-primary text-white shrink-0">
                      فصل {ch.number}
                    </span>
                    <input
                      dir="ltr"
                      aria-label={`عنوان فصل ${ch.number}`}
                      value={ch.title}
                      onChange={(e) => handleUpdateChapter(idx, { title: e.target.value })}
                      className="flex-1 text-left font-english rounded-md border border-light-outline-variant bg-white px-3 py-1.5 text-body-md font-semibold"
                    />
                  </div>
                  <textarea
                    dir="ltr"
                    aria-label={`متن انگلیسی فصل ${ch.number}`}
                    rows={3}
                    value={ch.englishTranscript}
                    onChange={(e) =>
                      handleUpdateChapter(idx, { englishTranscript: e.target.value })
                    }
                    className="w-full text-left font-english rounded-md border border-light-outline-variant bg-white px-3 py-2 text-body-md"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-4 space-y-5">
          <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
            <h2 className="font-display text-title-lg text-light-primary">تصویر جلد</h2>
            <div className="flex justify-center">
              <BookCover book={book} size="lg" />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="edit-cover-file"
                className="w-full cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-low hover:border-brand-teal text-label-sm font-semibold text-light-primary transition-colors"
              >
                <Icon name="upload" className="text-[18px] text-brand-teal" />
                <span>تغییر / آپلود تصویر جلد</span>
              </label>
              <input
                id="edit-cover-file"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const dataUrl = await readImageAsDataUrl(file);
                  setBook({ ...book, coverUrl: dataUrl });
                }}
              />

              <input
                type="url"
                dir="ltr"
                value={book.coverUrl && !book.coverUrl.startsWith('data:') ? book.coverUrl : ''}
                onChange={(e) => setBook({ ...book, coverUrl: e.target.value || undefined })}
                placeholder="یا لینک مستقیم تصویر (https://...)"
                className="w-full text-left rounded-md border border-light-outline-variant px-3 py-1.5 text-label-sm"
              />

              {book.coverUrl && (
                <button
                  type="button"
                  onClick={() => setBook({ ...book, coverUrl: undefined })}
                  className="w-full py-1.5 rounded-full text-label-sm text-light-error hover:bg-light-error-container/40"
                >
                  حذف تصویر جلد سفارشی
                </button>
              )}
            </div>

            <Link
              to={`/app/books/${book.id}`}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full border border-light-outline-variant hover:border-brand-teal text-label-lg text-light-primary"
            >
              <Icon name="visibility" className="text-[18px] text-brand-teal" />
              <span>پیش‌نمایش در وب‌اپ زبان‌آموز</span>
            </Link>
          </section>
        </div>
      </div>
    </form>
  );
}
