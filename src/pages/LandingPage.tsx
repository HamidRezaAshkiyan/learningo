import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { BookCover } from '../components/BookCover';
import { Icon } from '../components/Icon';
import { InteractiveTranscript } from '../components/InteractiveTranscript';
import { Logo } from '../components/Logo';
import { ThemeLangToggle } from '../components/ThemeLangToggle';
import { formatTime, useAudioPlayer } from '../context/AudioPlayerContext';
import { usePreferences } from '../context/PreferencesContext';
import type { ContentItem, SubscriptionPlan } from '../types/domain';

function formatCompactMonthlyToman(plan: SubscriptionPlan, isFa: boolean) {
  const months = Math.max(1, Math.round(plan.durationDays / 30));
  const perMonth = plan.priceToman / months;
  const compact = perMonth >= 1000 ? Math.round(perMonth / 1000) : Math.round(perMonth);
  return compact.toLocaleString(isFa ? 'fa-IR' : 'en-US');
}

export function LandingPage() {
  const navigate = useNavigate();
  const { lang, t } = usePreferences();
  const isFa = lang === 'fa';
  const {
    playBook,
    isPlaying,
    togglePlay,
    currentBook,
    currentTime,
    duration,
    seek,
    skip,
  } = useAudioPlayer();

  const [books, setBooks] = useState<ContentItem[]>([]);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'A2' | 'B1' | 'B2'>('ALL');

  useEffect(() => {
    api.getBooks().then((list) => setBooks(list.filter((b) => b.status === 'published')));
    api.getSubscriptions().then((res) => setPlans(res.plans.filter((p) => p.active)));
  }, []);

  const filteredBooks = books.filter((b) =>
    levelFilter === 'ALL' ? true : b.level === levelFilter
  );

  const sampleBook = books[0];
  const isSampling = isPlaying && sampleBook && currentBook.id === sampleBook.id;
  const isSampleLoaded = sampleBook && currentBook.id === sampleBook.id;

  const handleSampleAudio = () => {
    if (!sampleBook) return;
    if (isSampling) togglePlay();
    else playBook(sampleBook, 'english', 0);
  };

  const faqItems = [
    {
      q: t(
        'گوش دادن آفلاین در مترو یا بدون اینترنت چگونه کار می‌کند؟',
        'How does offline listening work on the metro or without internet?'
      ),
      a: t(
        'هنگام اتصال به وای‌فای روی آیکون دانلود هر کتاب یا فصل صوتی بزنید. لرنینگو فایل صوتی و دیکشنری فارسی را در حافظه مرورگر گوشی شما ذخیره می‌کند تا بدون مصرف اینترنت گوش دهید.',
        'Tap the download icon on any book or audiobook chapter while on Wi-Fi. Learningo caches the audio and Persian glossary in browser storage so playback works with zero mobile data.'
      ),
      defaultOpen: true,
    },
    {
      q: t(
        'آیا برای استفاده از لرنینگو نیاز به فیلترشکن یا اپ‌استور دارم؟',
        'Do I need a VPN or App Store account to use Learningo?'
      ),
      a: t(
        'خیر. لرنینگو به‌صورت وب‌اپلیکیشن روی سافاری آیفون، کروم اندروید و دسکتاپ نصب می‌شود و بدون نیاز به فیلترشکن یا اپ‌استور کار می‌کند.',
        'No. Learningo runs as an installable web app on iOS Safari, Android Chrome, and desktop—no VPN or foreign app store required.'
      ),
    },
    {
      q: t(
        'پرداخت تومانی چگونه است و آیا هر زمان می‌توانم اشتراک را لغو کنم؟',
        'How do I pay in Toman and can I cancel anytime?'
      ),
      a: t(
        'پرداخت با تمام کارت‌های عضو شتاب از طریق زرین‌پال انجام می‌شود. ۷ روز تست رایگان بلافاصله فعال می‌شود و لغو تمدید با یک لمس از پروفایل ممکن است.',
        'Pay with any Iranian Shetab bank card via Zarinpal. Your 7-day free trial starts immediately and you can cancel renewal anytime from Profile.'
      ),
    },
    {
      q: t(
        'کتاب‌ها و فایل‌های صوتی آفلاین چقدر حجم از گوشی می‌گیرند؟',
        'How much storage do offline books and audiobooks use?'
      ),
      a: t(
        'یک کتاب الکترونیک کامل کمتر از ۲ مگابایت و هر ساعت کتاب صوتی حدود ۲۵ مگابایت حجم دارد و هر زمان از پروفایل قابل مدیریت است.',
        'A full graded e-book uses under 2 MB, and a 1-hour audiobook chapter uses around 25 MB. Manage storage anytime from Profile → Offline downloads.'
      ),
    },
  ];

  const planMeta = (cycle: string) => {
    if (cycle === 'annual') {
      return {
        name: t('اشتراک سالانه', 'Annual Pass'),
        badge: t('۲۲٪ تخفیف', 'Save 22%'),
        billingNote: t(
          'پرداخت سالانه • همراه با ۷ روز تست رایگان',
          'Billed annually • 7-day free trial included'
        ),
        cta: t('شروع ۷ روز تست رایگان', 'Start 7-day free trial'),
        features: [
          t('تمام امکانات پلن ماهانه + فلش‌کارت لغات', 'Everything in Monthly Pass + flashcards'),
          t('۷ روز استفاده رایگان قبل از اولین پرداخت', '7-day free trial included'),
          t('دسترسی زودهنگام به دوره‌های روان‌شناسی و کسب‌وکار', 'Early access to upcoming courses'),
        ],
      };
    }
    if (cycle === 'quarterly') {
      return {
        name: t('اشتراک سه‌ماهه', 'Quarterly Pass'),
        badge: t('۱۳٪ تخفیف', 'Save 13%'),
        billingNote: t('پرداخت هر ۳ ماه یک‌بار', 'Billed every 3 months'),
        cta: t('انتخاب پلن سه‌ماهه', 'Choose quarterly plan'),
        features: [
          t('تمام امکانات اشتراک ماهانه', 'Everything in Monthly Pass'),
          t('گوش دادن آفلاین در مترو', 'Offline metro audio downloads'),
          t('ذخیره نامحدود فلش‌کارت‌های فارسی', 'Unlimited Persian flashcards'),
        ],
      };
    }
    return {
      name: t('اشتراک ماهانه', 'Monthly Pass'),
      badge: undefined,
      billingNote: undefined,
      cta: t('انتخاب پلن ماهانه', 'Choose monthly plan'),
      features: [
        t('دسترسی کامل به کتاب‌های سطح‌بندی‌شده و صوتی', 'Full library of graded books & audiobooks'),
        t('آموزش دوزبانه فارسی و انگلیسی هر کتاب', 'Bilingual EN + FA teaching audio'),
        t('دیکشنری لمسی فوری با تلفظ صوتی', 'Instant Persian tap-to-translate glossary'),
      ],
    };
  };

  return (
    <div className="min-h-screen bg-light-background text-light-on-background">
      {/* Sticky Header with Larger Logo + FA/EN & Dark Mode Toggles */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 border-b border-light-outline-variant/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center shrink-0" aria-label="Learningo">
            <Logo className="h-10 sm:h-11" />
          </Link>

          <nav
            aria-label={t('منوی اصلی', 'Primary')}
            className="hidden lg:flex items-center gap-6 text-label-lg text-light-on-surface-variant"
          >
            <a href="#catalog" className="hover:text-light-primary transition-colors">
              {t('فهرست کتاب‌ها', 'Catalog')}
            </a>
            <a href="#try-live" className="hover:text-light-primary transition-colors">
              {t('پیش‌نمایش زنده', 'Live Demo')}
            </a>
            <a href="#subscription" className="hover:text-light-primary transition-colors">
              {t('تعرفه اشتراک', 'Pricing')}
            </a>
            <a href="#faq" className="hover:text-light-primary transition-colors">
              {t('سوالات متداول', 'FAQ')}
            </a>
            <Link to="/about" className="hover:text-light-primary transition-colors">
              {t('درباره ما', 'About')}
            </Link>
            <Link to="/admin" className="hover:text-light-primary transition-colors">
              {t('پنل مدیریت', 'Admin')}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeLangToggle compact />
            <Link
              to="/app"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-label-lg text-light-primary transition-colors"
            >
              {t('ورود به وب‌اپ', 'Open App')}
            </Link>
            <Link
              to="/signin"
              className="inline-flex items-center px-4 py-2 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-sm sm:text-label-lg transition-colors"
            >
              {t('شروع رایگان', 'Free Trial')}
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-secondary-container/60 text-light-on-secondary-container text-label-sm font-semibold">
                <Icon name="auto_awesome" className="text-[16px]" />
                <span>
                  {t('انگلیسی بیاموز. چیز تازه‌ای کشف کن.', 'Learn English. Learn Something New.')}
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-primary leading-tight">
                {t(
                  'انگلیسی را سریع‌تر با خواندن و شنیدن روزانه یاد بگیرید.',
                  'Learn English faster by reading and listening every day.'
                )}
              </h1>

              <p className="text-body-lg text-light-on-surface-variant max-w-2xl leading-relaxed">
                {t(
                  'به‌جای حفظ کردن قواعد خشک گرامری، زبان انگلیسی را همراه با خلاصه کتاب‌های مشهور دنیا، کتاب‌های صوتی استودیویی، آموزش دوزبانه فارسی–انگلیسی و دیکشنری لمسی فوری یاد بگیرید.',
                  'Improve your English through simplified nonfiction book summaries, studio audiobooks, bilingual English–Persian teaching lessons, and instant tap-to-translate transcripts.'
                )}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/signin"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors"
                >
                  <span>{t('شروع ۷ روز تست رایگان', 'Start 7-day free trial')}</span>
                  <Icon name={isFa ? 'arrow_back' : 'arrow_forward'} className="text-[18px]" />
                </Link>
                <button
                  type="button"
                  onClick={handleSampleAudio}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-brand-teal text-light-primary text-label-lg transition-colors"
                >
                  <Icon
                    name={isSampling ? 'pause_circle' : 'play_circle'}
                    filled
                    className="text-[22px] text-brand-teal"
                  />
                  <span>
                    {isSampling
                      ? t('توقف نمونه صوتی', 'Pause sample audio')
                      : t('تست زنده کتاب صوتی', 'Sample an audiobook')}
                  </span>
                </button>
              </div>
            </div>

            {/* Hero Editorial Visual Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant/80 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-label-sm text-light-on-surface-variant font-semibold">
                    {t('استودیوی ۴بخشی یادگیری', '4-Pillar Learning Studio')}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-mono-md px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container"
                  >
                    B1 • 5h 35m
                  </span>
                </div>

                {sampleBook && (
                  <div className="flex items-center gap-4 bg-light-surface-container-lowest rounded-lg p-3.5 border border-light-outline-variant/60">
                    <BookCover book={sampleBook} size="sm" />
                    <div className="min-w-0 flex-1">
                      <h2
                        dir="ltr"
                        className={`${isFa ? 'text-right' : 'text-left'} font-english font-bold text-title-lg text-light-primary truncate`}
                      >
                        {sampleBook.title}
                      </h2>
                      <p className="text-body-md text-light-on-surface-variant">
                        {sampleBook.author} • {t('متنی + صوتی', 'E-book + Audio')}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {[
                          t('شنیدن', 'LISTEN'),
                          t('خواندن', 'READ'),
                          t('آموزش دوزبانه', 'LEARN EN+FA'),
                          t('تمرین', 'PRACTICE'),
                        ].map((pillar) => (
                          <span
                            key={pillar}
                            className="text-[11px] font-semibold px-2 py-0.5 rounded bg-light-surface-container text-light-primary"
                          >
                            {pillar}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-md bg-light-surface-container-lowest p-3 border border-light-outline-variant/60">
                    <p className="text-label-sm text-light-on-surface-variant">
                      {t('زبان‌آموزان فعال', 'Active learners')}
                    </p>
                    <p className="font-display text-title-lg text-light-primary mt-0.5">
                      {t('۱۴,۸۲۰+', '14,820+')}
                    </p>
                  </div>
                  <div className="rounded-md bg-light-surface-container-lowest p-3 border border-light-outline-variant/60">
                    <p className="text-label-sm text-light-on-surface-variant">
                      {t('میانگین مطالعه روزانه', 'Avg. daily study')}
                    </p>
                    <p className="font-display text-title-lg text-light-secondary mt-0.5">
                      {t('۲۴ دقیقه', '24 min')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Compact Catalog Section — Horizontal Swipe on Mobile, Compact 5-Col Grid on Desktop */}
        <section
          id="catalog"
          className="bg-light-surface-container-low border-y border-light-outline-variant/60 py-12"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-primary">
                  {t(
                    'متناسب با سطح خودتان بخوانید و بشنوید',
                    'Read and listen at your exact level'
                  )}
                </h2>
                <p className="text-body-md text-light-on-surface-variant mt-1">
                  {t(
                    'در موبایل کتاب‌ها را به چپ و راست بکشید.',
                    'Swipe horizontally on mobile to browse graded titles.'
                  )}
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={t('فیلتر بر اساس سطح زبان', 'Filter by CEFR level')}
              >
                {(
                  [
                    ['ALL', t('همه سطوح', 'All levels')],
                    ['A2', t('A2 مقدماتی', 'A2 Elementary')],
                    ['B1', t('B1 متوسط', 'B1 Intermediate')],
                    ['B2', t('B2 فوق‌متوسط', 'B2 Upper')],
                  ] as const
                ).map(([code, label]) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLevelFilter(code)}
                    className={`px-3.5 py-1.5 rounded-full text-label-sm font-semibold transition-colors ${
                      levelFilter === code
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile: horizontal left/right swipe carousel; Desktop: compact 5-col grid */}
            <div className="flex lg:grid lg:grid-cols-5 gap-3.5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 no-scrollbar">
              {filteredBooks.map((book) => (
                <article
                  key={book.id}
                  onClick={() => navigate(`/app/books/${book.id}`)}
                  className="snap-start shrink-0 w-[160px] sm:w-[180px] lg:w-auto group cursor-pointer rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/80 hover:border-brand-teal p-3 flex flex-col gap-2.5 transition-all duration-state"
                >
                  <BookCover book={book} size="md" className="max-h-44" />
                  <div className="space-y-0.5 flex-1">
                    <div className="flex items-center justify-between gap-1 text-[11px]">
                      <span dir="ltr" className="font-mono font-semibold text-light-secondary">
                        {book.level}
                      </span>
                      <span dir="ltr" className="font-mono text-light-on-surface-variant">
                        {book.audioDuration}
                      </span>
                    </div>
                    <h3
                      dir="ltr"
                      className={`${isFa ? 'text-right' : 'text-left'} font-english font-bold text-body-md text-light-primary group-hover:text-brand-teal line-clamp-1`}
                    >
                      {book.title}
                    </h3>
                    <p className="text-[11px] text-light-on-surface-variant truncate">
                      {book.author}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Live Interactive Try Section WITH Inline Audio Seek & ±10s */}
        <section id="try-live" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-label-sm font-semibold text-light-secondary">
                {t('پیش‌نمایش زنده دیکشنری و صوت', 'Live Interactive Demo')}
              </span>
              <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-primary">
                {t('همین‌جا بخوانید و ترجمه را لمس کنید', 'Try reading and listening right here')}
              </h2>
              <p className="text-body-lg text-light-on-surface-variant leading-relaxed">
                {t(
                  'هم‌زمان با خواندن متن، صدا را عقب و جلو ببرید و روی هر واژه انگلیسی ضربه بزنید تا تلفظ صوتی و معنی فارسی آن را ببینید.',
                  'Scrub or rewind the audio right alongside the transcript and tap any English word for instant IPA pronunciation and Persian translation.'
                )}
              </p>
              <div className="pt-1">
                <Link
                  to="/app/books/atomic-habits"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-brand-navy transition-colors"
                >
                  <Icon name="menu_book" className="text-[18px]" />
                  <span>{t('ورود به محیط کامل مطالعه کتاب', 'Open full 4-pillar book studio')}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 space-y-4">
              {/* Inline Audio Bar inside Transcript Preview */}
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/80 p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-label-sm text-light-on-surface-variant">
                      {t('فصل ۱ • Atomic Habits', 'Chapter 1 • Atomic Habits')}
                    </p>
                  </div>
                  <div dir="ltr" className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => skip(-10)}
                      aria-label="Rewind 10s"
                      className="w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-primary"
                    >
                      <Icon name="replay_10" className="text-[20px]" />
                    </button>
                    <button
                      type="button"
                      onClick={handleSampleAudio}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-brand-teal text-white text-label-sm font-semibold hover:bg-light-secondary"
                    >
                      <Icon name={isSampling ? 'pause' : 'play_arrow'} filled className="text-[18px]" />
                      <span>{isSampling ? t('توقف', 'Pause') : t('پخش', 'Play')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => skip(10)}
                      aria-label="Forward 10s"
                      className="w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-primary"
                    >
                      <Icon name="forward_10" className="text-[20px]" />
                    </button>
                  </div>
                </div>
                <div dir="ltr" className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] text-light-on-surface-variant w-8">
                    {isSampleLoaded ? formatTime(currentTime) : '0:00'}
                  </span>
                  <input
                    type="range"
                    aria-label="Seek sample audio"
                    min={0}
                    max={Math.max(1, isSampleLoaded ? duration : 30)}
                    value={Math.floor(isSampleLoaded ? currentTime : 0)}
                    onChange={(e) => {
                      if (!isSampleLoaded && sampleBook) playBook(sampleBook, 'english', 0);
                      seek(Number(e.target.value));
                    }}
                    className="flex-1 learningo-range"
                    style={{
                      background: `linear-gradient(to right, #00B29D ${((isSampleLoaded ? currentTime : 0) / Math.max(1, isSampleLoaded ? duration : 30)) * 100}%, #E8E7EE ${((isSampleLoaded ? currentTime : 0) / Math.max(1, isSampleLoaded ? duration : 30)) * 100}%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="font-mono text-[11px] text-light-on-surface-variant w-8 text-right">
                    {formatTime(isSampleLoaded ? duration : 30)}
                  </span>
                </div>
              </div>

              <InteractiveTranscript
                bookTitle="Atomic Habits"
                initialSelectedWord="accident"
                text="Great habits are rarely built by accident. When you improve by just one percent every day, those small changes compound into remarkable achievement over time. You do not rise to the level of your goals; you fall to the level of your systems."
              />
            </div>
          </div>
        </section>

        {/* Subscription Plans */}
        <section
          id="subscription"
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8"
        >
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-primary">
              {t('پلن‌های اشتراک ساده و شفاف', 'Simple Toman subscription plans')}
            </h2>
            <p className="text-body-lg text-light-on-surface-variant">
              {t(
                'پرداخت امن با کلیه کارت‌های شتاب (هزار تومان / ماهانه) • لغو اشتراک در هر زمان',
                'Pay securely with any Iranian Shetab bank card (thousand Toman / mo) • Cancel anytime.'
              )}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 items-stretch">
            {plans.map((plan) => {
              const isHighlighted = plan.billingCycle === 'annual';
              const compactPrice = formatCompactMonthlyToman(plan, isFa);
              const meta = planMeta(plan.billingCycle);
              return (
                <article
                  key={plan.id}
                  className={`rounded-lg p-6 flex flex-col justify-between gap-5 bg-light-surface-container-lowest ${
                    isHighlighted
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-title-lg text-light-on-surface">
                        {meta.name}
                      </h3>
                      {meta.badge ? (
                        <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-sm font-semibold">
                          {meta.badge}
                        </span>
                      ) : (
                        <span className="text-label-sm text-light-on-surface-variant">
                          {t('منعطف', 'Flexible')}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <div
                        className={`flex items-baseline gap-1.5 ${isFa ? 'justify-end' : 'justify-start'}`}
                        dir="ltr"
                      >
                        <span
                          className={`font-display text-title-lg ${
                            isHighlighted ? 'text-light-primary' : 'text-light-on-surface-variant'
                          }`}
                        >
                          T
                        </span>
                        <span
                          className={`font-display text-headline-lg-mobile md:text-headline-lg tabular-nums ${
                            isHighlighted ? 'text-light-primary' : 'text-light-on-surface'
                          }`}
                        >
                          {compactPrice}
                        </span>
                        <span className="text-body-md text-light-on-surface-variant">/ mo</span>
                      </div>
                      {meta.billingNote && (
                        <p className="text-label-sm text-light-on-surface-variant">
                          {meta.billingNote}
                        </p>
                      )}
                    </div>

                    <ul className="space-y-2 pt-1 text-body-md text-light-on-surface-variant">
                      {meta.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Icon
                            name="check_circle"
                            className="text-[18px] mt-0.5 shrink-0 text-light-secondary"
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/signin"
                    className={`w-full inline-flex items-center justify-center px-6 py-2.5 min-h-[44px] rounded-full text-label-lg transition-colors ${
                      isHighlighted
                        ? 'bg-light-primary hover:bg-brand-navy text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    {meta.cta}
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        {/* Offline & Subscription FAQ */}
        <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-2 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-surface">
              {t('سوالات متداول اشتراک و استفاده آفلاین', 'Offline & subscription FAQ')}
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {faqItems.map((item) => (
              <details
                key={item.q}
                open={item.defaultOpen}
                className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5"
              >
                <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden font-display text-title-md text-light-on-surface flex items-center justify-between gap-4">
                  <span>{item.q}</span>
                  <Icon
                    name="expand_more"
                    className="text-[22px] text-light-secondary shrink-0 transition-transform duration-state group-open:rotate-180"
                  />
                </summary>
                <p className="pt-3 text-body-md text-light-on-surface-variant leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo className="h-8" />
            <span className="text-body-md text-light-on-surface-variant">
              • {t('کتاب‌ها و کتاب‌های صوتی یادگیری انگلیسی', 'English Books & Audiobooks')}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-label-lg text-light-on-surface-variant">
            <Link to="/about" className="hover:text-light-primary">
              {t('درباره لرنینگو', 'About Learningo')}
            </Link>
            <Link to="/app" className="hover:text-light-primary">
              {t('وب‌اپ', 'Web App')}
            </Link>
            <Link to="/signin" className="hover:text-light-primary">
              {t('ورود', 'Sign In')}
            </Link>
            <Link to="/admin" className="hover:text-light-primary">
              {t('پنل مدیریت', 'Admin')}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
