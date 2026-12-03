import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../api/client';
import { BookCover } from '../../components/BookCover';
import { Icon } from '../../components/Icon';
import { CATEGORIES } from '../../data/seed';
import type { CefrLevel, ContentType } from '../../types/domain';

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
        'Simplified English summary with audio narration, Persian dictionary, and practice quiz.',
      audioDuration,
      pages,
      coverGradient,
      coverAccent: '#6EF5DE',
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
          prompt: `True or False: ${title} is available with interactive Persian dictionary support.`,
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
            aria-label="Back to admin catalog"
            className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-primary hover:bg-light-surface-container-low"
          >
            <Icon name="arrow_back" />
          </Link>
          <div>
            <h1 className="font-display text-headline-md text-light-primary">
              Add New Book or Audiobook
            </h1>
            <p className="text-body-md text-light-on-surface-variant">
              Create a new Book Summary or modular Course item wired directly to the catalog API.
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
            Save as draft
          </button>
          <button
            type="submit"
            disabled={saving || !title.trim()}
            className="px-5 py-2.5 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg disabled:opacity-50"
          >
            {saving ? 'Publishing…' : 'Publish title'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left Form Columns */}
        <div className="lg:col-span-8 space-y-6">
          {/* Title Details */}
          <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
            <h2 className="font-display text-title-lg text-light-primary">Title Details</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="new-title" className="block text-label-lg text-light-on-surface mb-1">
                  Title <span className="text-light-error">*</span>
                </label>
                <input
                  id="new-title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Thinking, Fast and Slow"
                  className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md focus:border-brand-teal focus:ring-0"
                />
              </div>
              <div>
                <label htmlFor="new-author" className="block text-label-lg text-light-on-surface mb-1">
                  Author / Instructor
                </label>
                <input
                  id="new-author"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Daniel Kahneman"
                  className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md focus:border-brand-teal focus:ring-0"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="new-type" className="block text-label-lg text-light-on-surface mb-1">
                  Content Type
                </label>
                <select
                  id="new-type"
                  value={contentType}
                  onChange={(e) => setContentType(e.target.value as ContentType)}
                  className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md focus:border-brand-teal focus:ring-0"
                >
                  <option value="book_summary">Book Summary</option>
                  <option value="course">Educational Course</option>
                </select>
              </div>
              <div>
                <label htmlFor="new-category" className="block text-label-lg text-light-on-surface mb-1">
                  Category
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
                  CEFR Level
                </label>
                <select
                  id="new-level"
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
                Short Description
              </label>
              <textarea
                id="new-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what learners will gain in both knowledge and English fluency…"
                className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md focus:border-brand-teal focus:ring-0"
              />
            </div>
          </section>

          {/* Content Files & Transcript */}
          <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
            <h2 className="font-display text-title-lg text-light-primary">
              Content Files &amp; First Chapter
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="new-duration" className="block text-label-lg text-light-on-surface mb-1">
                  Audio Duration
                </label>
                <input
                  id="new-duration"
                  value={audioDuration}
                  onChange={(e) => setAudioDuration(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant px-3 py-2 font-mono text-body-md"
                />
              </div>
              <div>
                <label htmlFor="new-pages" className="block text-label-lg text-light-on-surface mb-1">
                  E-book Pages
                </label>
                <input
                  id="new-pages"
                  type="number"
                  value={pages}
                  onChange={(e) => setPages(Number(e.target.value))}
                  className="w-full rounded-md border border-light-outline-variant px-3 py-2 font-mono text-body-md"
                />
              </div>
            </div>

            <div>
              <label htmlFor="new-ch-title" className="block text-label-lg text-light-on-surface mb-1">
                Chapter 1 Heading
              </label>
              <input
                id="new-ch-title"
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
                className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </div>

            <div>
              <label htmlFor="new-transcript" className="block text-label-lg text-light-on-surface mb-1">
                English Transcript (words automatically become clickable dictionary tokens)
              </label>
              <textarea
                id="new-transcript"
                rows={4}
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </div>

            <div>
              <label htmlFor="new-fa-summary" className="block text-label-lg text-light-on-surface mb-1">
                Bilingual Teaching Persian Summary (RTL)
              </label>
              <textarea
                id="new-fa-summary"
                dir="rtl"
                lang="fa"
                rows={2}
                value={summaryFa}
                onChange={(e) => setSummaryFa(e.target.value)}
                className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </div>
          </section>
        </div>

        {/* Right Sidebar: Cover Preview & Learning Features */}
        <div className="lg:col-span-4 space-y-6">
          <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
            <h2 className="font-display text-title-lg text-light-primary">Cover Art</h2>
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
                }}
              />
            </div>
            <div className="flex items-center justify-center gap-2 pt-1">
              {GRADIENT_PRESETS.map((grad, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Select cover palette ${idx + 1}`}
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
            <h2 className="font-display text-title-lg text-light-primary">Learning Features</h2>
            {[
              { id: 'feat-audio', label: 'English Narration Audio', checked: hasAudio, set: setHasAudio },
              {
                id: 'feat-bilingual',
                label: 'Bilingual Teaching (EN + FA)',
                checked: hasBilingualTeaching,
                set: setHasBilingualTeaching,
              },
              {
                id: 'feat-quiz',
                label: 'Interactive Exercises & Quiz',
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
