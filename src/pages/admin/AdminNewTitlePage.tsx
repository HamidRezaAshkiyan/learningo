import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../api/client';
import { BookCover } from '../../components/BookCover';
import { Icon } from '../../components/Icon';
import { CATEGORIES } from '../../data/seed';
import type { CefrLevel, ContentType } from '../../types/domain';
import { readImageAsDataUrl } from '../../utils/imageUpload';

const GRADIENT_PRESETS: [string, string][] = [
  ['#002B6B', '#006B5D'],
  ['#103766', '#2B6CB0'],
  ['#571B00', '#954928'],
  ['#004D40', '#00897B'],
  ['#001842', '#3F5C9E'],
];

export function AdminNewTitlePage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [contentType, setContentType] = useState<ContentType>('book_summary');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [level, setLevel] = useState<CefrLevel>('B1');
  const [description, setDescription] = useState('');
  const [audioDuration, setAudioDuration] = useState('3h 20m');
  const [pages, setPages] = useState(140);
  const [chapterTitle, setChapterTitle] = useState('Introduction & Core Idea');
  const [transcript, setTranscript] = useState(
    'Consistent daily reading and listening compound into remarkable English fluency over time.'
  );
  const [summaryFa, setSummaryFa] = useState(
    'در این فصل با ایده اصلی کتاب و واژگان کلیدی انگلیسی آن آشنا می‌شویم.'
  );
  const [coverGradient, setCoverGradient] = useState<[string, string]>(GRADIENT_PRESETS[0]);
  const [coverUrl, setCoverUrl] = useState<string>('');
  const [hasAudio, setHasAudio] = useState(true);
  const [hasBilingualTeaching, setHasBilingualTeaching] = useState(true);
  const [hasExercises, setHasExercises] = useState(true);
  const [saving, setSaving] = useState(false);

  const handleSave = async (status: 'published' | 'draft') => {
    if (!title.trim()) return;
    setSaving(true);
    await api.createBook({
      title: title.trim(),
      author: author.trim() || 'Learningo Editorial',
      contentType,
      category,
      level,
      description:
        description.trim() ||
        'خلاصه سطح‌بندی‌شده انگلیسی همراه با فایل صوتی، دیکشنری فارسی و آزمون.',
      audioDuration,
      pages,
      coverGradient,
      coverAccent: '#6EF5DE',
      coverUrl: coverUrl.trim() || undefined,
      hasAudio,
      hasEbook: true,
      hasBilingualTeaching,
      hasExercises,
      status,
      chaptersCount: 1,
      chapters: [
        {
          id: `ch-${Date.now()}`,
          number: 1,
          title: chapterTitle || 'Chapter 1',
          durationMinutes: 12,
          englishTranscript: transcript,
          bilingualTeachingNotes: {
            summaryFa,
            keyExpressions: [
              {
                phrase: 'compound into',
                meaningFa: 'با اثر مرکب تبدیل شدن به',
                example: 'Daily study habits compound into lasting fluency.',
              },
            ],
            scriptEnFa: `Welcome to the bilingual lesson for ${title}.`,
          },
        },
      ],
      exercises: [
        {
          id: `q-${Date.now()}`,
          type: 'true_false',
          prompt: `True or False: ${title} includes interactive Persian dictionary support.`,
          options: ['True', 'False'],
          correctIndex: 0,
          explanation: 'Every Learningo title includes clickable words and Persian meanings.',
        },
      ],
    });
    setSaving(false);
    navigate('/admin');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSave('published');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/admin"
            aria-label="بازگشت به فهرست کتاب‌ها"
            className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-primary hover:bg-light-surface-container-low"
          >
            <Icon name="arrow_forward" />
          </Link>
          <div>
            <h1 className="font-display text-headline-md text-light-primary">
              افزودن کتاب یا کتاب صوتی جدید
            </h1>
            <p className="text-body-md text-light-on-surface-variant">
              ایجاد خلاصه کتاب یا دوره جدید متصل به API کاتالوگ لرنینگو.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={saving || !title.trim()}
            onClick={() => handleSave('draft')}
            className="px-4 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-label-lg text-light-primary disabled:opacity-50"
          >
            ذخیره پیش‌نویس
          </button>
          <button
            type="submit"
            disabled={saving || !title.trim()}
            className="px-5 py-2.5 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg disabled:opacity-50"
          >
            {saving ? 'در حال انتشار…' : 'انتشار عنوان'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
            <h2 className="font-display text-title-lg text-light-primary">مشخصات عنوان</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="new-title" className="block text-label-lg text-light-on-surface mb-1">
                  عنوان انگلیسی <span className="text-light-error">*</span>
                </label>
                <input
                  id="new-title"
                  dir="ltr"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Thinking, Fast and Slow"
                  className="w-full text-left font-english rounded-md border border-light-outline-variant px-3 py-2 text-body-md focus:border-brand-teal focus:ring-0"
                />
              </div>
              <div>
                <label htmlFor="new-author" className="block text-label-lg text-light-on-surface mb-1">
                  نویسنده / مدرس
                </label>
                <input
                  id="new-author"
                  dir="ltr"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Daniel Kahneman"
                  className="w-full text-left font-english rounded-md border border-light-outline-variant px-3 py-2 text-body-md focus:border-brand-teal focus:ring-0"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="new-type" className="block text-label-lg text-light-on-surface mb-1">
                  نوع محتوا
                </label>
                <select
                  id="new-type"
                  value={contentType}
                  onChange={(e) => setContentType(e.target.value as ContentType)}
                  className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md focus:border-brand-teal focus:ring-0"
                >
                  <option value="book_summary">خلاصه کتاب</option>
                  <option value="course">دوره آموزشی</option>
                </select>
              </div>
              <div>
                <label htmlFor="new-category" className="block text-label-lg text-light-on-surface mb-1">
                  دسته‌بندی
                </label>
                <select
                  id="new-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md focus:border-brand-teal focus:ring-0"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="new-level" className="block text-label-lg text-light-on-surface mb-1">
                  سطح زبان (CEFR)
                </label>
                <select
                  id="new-level"
                  dir="ltr"
                  value={level}
                  onChange={(e) => setLevel(e.target.value as CefrLevel)}
                  className="w-full rounded-md border border-light-outline-variant px-3 py-2 font-mono text-body-md focus:border-brand-teal focus:ring-0"
                >
                  {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="new-desc" className="block text-label-lg text-light-on-surface mb-1">
                توضیح کوتاه
              </label>
              <textarea
                id="new-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="توضیح دهید زبان‌آموز از این کتاب چه مهارت‌ها و واژگانی یاد می‌گیرد…"
                className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md focus:border-brand-teal focus:ring-0"
              />
            </div>
          </section>

          <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
            <h2 className="font-display text-title-lg text-light-primary">
              فایل‌های محتوا و فصل اول
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="new-duration" className="block text-label-lg text-light-on-surface mb-1">
                  مدت زمان صوت
                </label>
                <input
                  id="new-duration"
                  dir="ltr"
                  value={audioDuration}
                  onChange={(e) => setAudioDuration(e.target.value)}
                  className="w-full text-left rounded-md border border-light-outline-variant px-3 py-2 font-mono text-body-md"
                />
              </div>
              <div>
                <label htmlFor="new-pages" className="block text-label-lg text-light-on-surface mb-1">
                  تعداد صفحات کتاب
                </label>
                <input
                  id="new-pages"
                  dir="ltr"
                  type="number"
                  value={pages}
                  onChange={(e) => setPages(Number(e.target.value))}
                  className="w-full text-left rounded-md border border-light-outline-variant px-3 py-2 font-mono text-body-md"
                />
              </div>
            </div>

            <div>
              <label htmlFor="new-ch-title" className="block text-label-lg text-light-on-surface mb-1">
                عنوان فصل اول (انگلیسی)
              </label>
              <input
                id="new-ch-title"
                dir="ltr"
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
                className="w-full text-left font-english rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </div>

            <div>
              <label htmlFor="new-transcript" className="block text-label-lg text-light-on-surface mb-1">
                متن انگلیسی (تمام واژگان به‌صورت خودکار به دیکشنری فارسی متصل می‌شوند)
              </label>
              <textarea
                id="new-transcript"
                dir="ltr"
                rows={4}
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                className="w-full text-left font-english rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </div>

            <div>
              <label htmlFor="new-fa-summary" className="block text-label-lg text-light-on-surface mb-1">
                خلاصه فارسی درس دوزبانه
              </label>
              <textarea
                id="new-fa-summary"
                rows={2}
                value={summaryFa}
                onChange={(e) => setSummaryFa(e.target.value)}
                className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </div>
          </section>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
            <h2 className="font-display text-title-lg text-light-primary">تصویر جلد</h2>
            <div className="flex justify-center">
              <BookCover
                size="lg"
                book={{
                  title: title || 'New Learningo Title',
                  author: author || 'Author Name',
                  level,
                  contentType,
                  coverGradient,
                  coverAccent: '#6EF5DE',
                  coverUrl: coverUrl.trim() || undefined,
                }}
              />
            </div>

            {/* Upload Cover Image File */}
            <div className="space-y-2">
              <label
                htmlFor="new-cover-file"
                className="w-full cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-low hover:border-brand-teal text-label-sm font-semibold text-light-primary transition-colors"
              >
                <Icon name="upload" className="text-[18px] text-brand-teal" />
                <span>آپلود تصویر جلد از دستگاه</span>
              </label>
              <input
                id="new-cover-file"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const dataUrl = await readImageAsDataUrl(file);
                  setCoverUrl(dataUrl);
                }}
              />

              <input
                type="url"
                dir="ltr"
                value={coverUrl.startsWith('data:') ? '' : coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                placeholder="یا لینک مستقیم تصویر (https://...)"
                className="w-full text-left rounded-md border border-light-outline-variant px-3 py-1.5 text-label-sm"
              />

              {coverUrl && (
                <button
                  type="button"
                  onClick={() => setCoverUrl('')}
                  className="w-full py-1.5 rounded-full text-label-sm text-light-error hover:bg-light-error-container/40"
                >
                  حذف تصویر جلد سفارشی
                </button>
              )}
            </div>

            <div className="flex items-center justify-center gap-2 pt-1">
              {GRADIENT_PRESETS.map((grad, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`انتخاب رنگ جلد ${idx + 1}`}
                  onClick={() => setCoverGradient(grad)}
                  style={{ background: `linear-gradient(135deg, ${grad[0]}, ${grad[1]})` }}
                  className={`w-8 h-8 rounded-full border-2 ${
                    coverGradient[0] === grad[0] ? 'border-brand-teal scale-110' : 'border-white'
                  }`}
                />
              ))}
            </div>
          </section>

          <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-3">
            <h2 className="font-display text-title-lg text-light-primary">امکانات آموزشی</h2>
            {[
              { id: 'feat-audio', label: 'فایل صوتی انگلیسی', checked: hasAudio, set: setHasAudio },
              {
                id: 'feat-bilingual',
                label: 'آموزش دوزبانه (فارسی + EN)',
                checked: hasBilingualTeaching,
                set: setHasBilingualTeaching,
              },
              {
                id: 'feat-quiz',
                label: 'آزمون و تمرین تعاملی',
                checked: hasExercises,
                set: setHasExercises,
              },
            ].map((item) => (
              <label key={item.id} htmlFor={item.id} className="flex items-center gap-2.5 text-body-md cursor-pointer">
                <input
                  id={item.id}
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => item.set(e.target.checked)}
                  className="rounded border-light-outline-variant text-brand-teal focus:ring-brand-teal"
                />
                <span>{item.label}</span>
              </label>
            ))}
          </section>
        </div>
      </div>
    </form>
  );
}
