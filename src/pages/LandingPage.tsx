import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { BookCover } from '../components/BookCover';
import { Icon } from '../components/Icon';
import { InteractiveTranscript } from '../components/InteractiveTranscript';
import { Logo } from '../components/Logo';
import { useAudioPlayer } from '../context/AudioPlayerContext';
import type { ContentItem, SubscriptionPlan } from '../types/domain';

function formatCompactMonthlyToman(plan: SubscriptionPlan) {
  const months = Math.max(1, Math.round(plan.durationDays / 30));
  const perMonth = plan.priceToman / months;
  const compact = perMonth >= 1000 ? Math.round(perMonth / 1000) : Math.round(perMonth);
  return compact.toLocaleString('fa-IR');
}

const PLAN_LABELS: Record<
  string,
  { name: string; badge?: string; billingNote?: string; cta: string; features: string[] }
> = {
  monthly: {
    name: 'اشتراک ماهانه',
    cta: 'انتخاب پلن ماهانه',
    features: [
      'دسترسی کامل به کتاب‌های سطح‌بندی‌شده و صوتی',
      'آموزش دوزبانه فارسی و انگلیسی هر کتاب',
      'دیکشنری لمسی فوری با تلفظ صوتی',
      'دانلود آفلاین در iOS و اندروید',
    ],
  },
  quarterly: {
    name: 'اشتراک سه‌ماهه',
    badge: '۱۳٪ تخفیف',
    billingNote: 'پرداخت هر ۳ ماه یک‌بار',
    cta: 'انتخاب پلن سه‌ماهه',
    features: [
      'تمام امکانات اشتراک ماهانه',
      'ذخیره نامحدود فلش‌کارت‌های فارسی',
      'گوش دادن آفلاین بدون نیاز به اینترنت در مترو',
      'دسترسی زودهنگام به عناوین جدید',
    ],
  },
  annual: {
    name: 'اشتراک سالانه',
    badge: '۲۲٪ تخفیف',
    billingNote: 'پرداخت سالانه • همراه با ۷ روز تست رایگان',
    cta: 'شروع ۷ روز تست رایگان',
    features: [
      'تمام امکانات پلن ماهانه + فلش‌کارت لغات',
      '۷ روز استفاده رایگان قبل از اولین پرداخت',
      'دسترسی زودهنگام به دوره‌های روان‌شناسی و کسب‌وکار',
      'پرداخت امن با کلیه کارت‌های عضو شتاب',
    ],
  },
};

const FAQ_ITEMS = [
  {
    q: 'گوش دادن آفلاین در مترو یا بدون اینترنت چگونه کار می‌کند؟',
    a: 'هنگام اتصال به وای‌فای روی آیکون دانلود هر کتاب یا فصل صوتی بزنید. لرنینگو فایل صوتی و دیکشنری فارسی را در حافظه مرورگر گوشی شما (iOS یا اندروید) ذخیره می‌کند تا بدون مصرف اینترنت گوش دهید و بخوانید.',
    defaultOpen: true,
  },
  {
    q: 'آیا برای استفاده از لرنینگو نیاز به فیلترشکن یا اپ‌استور دارم؟',
    a: 'خیر. لرنینگو به‌صورت وب‌اپلیکیشن (PWA) روی سافاری آیفون، کروم اندروید و دسکتاپ نصب می‌شود و بدون نیاز به فیلترشکن یا حساب اپ‌استور در ایران کار می‌کند.',
  },
  {
    q: 'پرداخت تومانی چگونه است و آیا هر زمان می‌توانم اشتراک را لغو کنم؟',
    a: 'پرداخت با تمام کارت‌های عضو شبکه شتاب از طریق درگاه امن زرین‌پال انجام می‌شود. ۷ روز تست رایگان بلافاصله پس از ورود با پیامک یا گوگل فعال می‌شود و لغو تمدید با یک لمس از بخش پروفایل ممکن است.',
  },
  {
    q: 'کتاب‌ها و فایل‌های صوتی آفلاین چقدر حجم از گوشی می‌گیرند؟',
    a: 'یک کتاب الکترونیک کامل کمتر از ۲ مگابایت و هر ساعت کتاب صوتی حدود ۲۵ مگابایت حجم دارد. هر زمان می‌توانید فایل‌های مطالعه‌شده را از بخش «پروفایل ← دانلودهای آفلاین» پاک کنید.',
  },
];

export function LandingPage() {
  const navigate = useNavigate();
  const { playBook, isPlaying, togglePlay, currentBook } = useAudioPlayer();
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

  const handleSampleAudio = () => {
    if (!sampleBook) return;
    if (isSampling) {
      togglePlay();
    } else {
      playBook(sampleBook, 'english', 0);
    }
  };

  return (
    <div className="min-h-screen bg-light-background text-light-on-background">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 border-b border-light-outline-variant/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="صفحه اصلی لرنینگو">
            <Logo className="h-7 sm:h-8" />
          </Link>

          <nav
            aria-label="منوی اصلی"
            className="hidden md:flex items-center gap-7 text-label-lg text-light-on-surface-variant"
          >
            <a href="#catalog" className="hover:text-light-primary transition-colors duration-state">
              فهرست کتاب‌ها
            </a>
            <a href="#try-live" className="hover:text-light-primary transition-colors duration-state">
              پیش‌نمایش زنده
            </a>
            <a
              href="#subscription"
              className="hover:text-light-primary transition-colors duration-state"
            >
              تعرفه اشتراک
            </a>
            <a href="#faq" className="hover:text-light-primary transition-colors duration-state">
              سوالات متداول
            </a>
            <Link to="/admin" className="hover:text-light-primary transition-colors duration-state">
              پنل مدیریت
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/app"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-label-lg text-light-primary transition-colors duration-state"
            >
              ورود به وب‌اپ
            </Link>
            <Link
              to="/signin"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors duration-state"
            >
              شروع ۷ روز رایگان
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-secondary-container/60 text-light-on-secondary-container text-label-sm font-semibold">
                <Icon name="auto_awesome" className="text-[16px]" />
                <span>انگلیسی بیاموز. چیز تازه‌ای کشف کن.</span>
              </div>

              <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-primary leading-tight">
                انگلیسی را سریع‌تر با خواندن و شنیدن روزانه یاد بگیرید.
              </h1>

              <p className="text-body-lg text-light-on-surface-variant max-w-2xl leading-relaxed">
                به‌جای حفظ کردن قواعد خشک گرامری، زبان انگلیسی را همراه با خلاصه کتاب‌های مشهور دنیا،
                کتاب‌های صوتی استودیویی، آموزش دوزبانه فارسی–انگلیسی و دیکشنری لمسی فوری یاد بگیرید.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/signin"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors duration-state"
                >
                  <span>شروع ۷ روز تست رایگان</span>
                  <Icon name="arrow_back" className="text-[18px]" />
                </Link>
                <button
                  type="button"
                  onClick={handleSampleAudio}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-brand-teal text-light-primary text-label-lg transition-colors duration-state"
                >
                  <Icon
                    name={isSampling ? 'pause_circle' : 'play_circle'}
                    filled
                    className="text-[22px] text-brand-teal"
                  />
                  <span>{isSampling ? 'توقف نمونه صوتی' : 'تست زنده کتاب صوتی'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-body-md text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check_circle" className="text-[18px] text-light-secondary" />
                  سطح‌بندی استاندارد CEFR (A2 تا B2)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check_circle" className="text-[18px] text-light-secondary" />
                  دیکشنری لمسی فارسی
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check_circle" className="text-[18px] text-light-secondary" />
                  پرداخت امن شتاب
                </span>
              </div>
            </div>

            {/* Hero Editorial Visual Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant/80 p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-label-sm text-light-on-surface-variant font-semibold">
                    استودیوی ۴بخشی یادگیری
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-mono-md px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container"
                  >
                    B1 • 5h 35m
                  </span>
                </div>

                {sampleBook && (
                  <div className="flex items-center gap-4 bg-light-surface-container-lowest rounded-lg p-4 border border-light-outline-variant/60">
                    <BookCover book={sampleBook} size="sm" />
                    <div className="min-w-0 flex-1">
                      <h2
                        dir="ltr"
                        className="text-right font-english font-bold text-title-lg text-light-primary truncate"
                      >
                        {sampleBook.title}
                      </h2>
                      <p className="text-body-md text-light-on-surface-variant">
                        {sampleBook.author} • متنی + صوتی
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {['شنیدن', 'خواندن', 'آموزش دوزبانه', 'تمرین'].map((pillar) => (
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
                  <div className="rounded-md bg-light-surface-container-lowest p-3.5 border border-light-outline-variant/60">
                    <p className="text-label-sm text-light-on-surface-variant">زبان‌آموزان فعال</p>
                    <p className="font-display text-title-lg text-light-primary mt-1">۱۴,۸۲۰+</p>
                  </div>
                  <div className="rounded-md bg-light-surface-container-lowest p-3.5 border border-light-outline-variant/60">
                    <p className="text-label-sm text-light-on-surface-variant">میانگین مطالعه روزانه</p>
                    <p className="font-display text-title-lg text-light-secondary mt-1">۲۴ دقیقه</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Section */}
        <section
          id="catalog"
          className="bg-light-surface-container-low border-y border-light-outline-variant/60 py-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-primary">
                  متناسب با سطح خودتان بخوانید و بشنوید
                </h2>
                <p className="text-body-lg text-light-on-surface-variant mt-2">
                  با خلاصه کتاب‌های پرفروش شروع کنید — با زیرساختی آماده برای دوره‌های روان‌شناسی،
                  کسب‌وکار و علوم.
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="فیلتر بر اساس سطح زبان"
              >
                {(
                  [
                    ['ALL', 'همه سطوح'],
                    ['A2', 'A2 مقدماتی'],
                    ['B1', 'B1 متوسط'],
                    ['B2', 'B2 فوق‌متوسط'],
                  ] as const
                ).map(([code, label]) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLevelFilter(code)}
                    className={`px-4 py-2 rounded-full text-label-lg transition-colors duration-state ${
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredBooks.map((book) => (
                <article
                  key={book.id}
                  onClick={() => navigate(`/app/books/${book.id}`)}
                  className="group cursor-pointer rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/80 hover:border-brand-teal p-4 flex flex-col gap-3.5 transition-all duration-state"
                >
                  <BookCover book={book} size="md" />
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span dir="ltr" className="font-mono text-mono-md text-light-secondary">
                        {book.level}
                      </span>
                      <span dir="ltr" className="font-mono text-label-sm text-light-on-surface-variant">
                        {book.audioDuration}
                      </span>
                    </div>
                    <h3
                      dir="ltr"
                      className="text-right font-english font-bold text-title-lg text-light-primary group-hover:text-brand-teal transition-colors duration-state"
                    >
                      {book.title}
                    </h3>
                    <p className="text-body-md text-light-on-surface-variant">{book.author}</p>
                  </div>
                  <div className="pt-2 border-t border-light-surface-container flex items-center justify-between text-label-sm text-light-on-surface-variant">
                    <span className="inline-flex items-center gap-1">
                      <Icon name="headphones" className="text-[16px] text-brand-teal" />
                      متنی + صوتی
                    </span>
                    <span className="text-light-primary font-semibold">مشاهده ←</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Live Interactive Try Section */}
        <section id="try-live" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-label-sm font-semibold text-light-secondary">
                پیش‌نمایش زنده دیکشنری و صوت
              </span>
              <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-primary">
                همین‌جا بخوانید و ترجمه را لمس کنید
              </h2>
              <p className="text-body-lg text-light-on-surface-variant leading-relaxed">
                روی هر واژه انگلیسی در متن زیر ضربه بزنید تا تلفظ صوتی، فونتیک (IPA)، تعریف انگلیسی
                و معنی دقیق فارسی آن را بدون خروج از صفحه ببینید.
              </p>
              <div className="pt-2">
                <Link
                  to="/app/books/atomic-habits"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-brand-navy transition-colors duration-state"
                >
                  <Icon name="menu_book" className="text-[18px]" />
                  <span>ورود به محیط کامل مطالعه کتاب</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-light-outline-variant/60">
                <div>
                  <p className="text-label-sm text-light-on-surface-variant">فصل ۱ • Atomic Habits</p>
                  <p dir="ltr" className="text-right font-english font-bold text-title-lg text-light-primary">
                    The Surprising Power of Atomic Habits
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSampleAudio}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-brand-teal text-white text-label-sm font-semibold hover:bg-light-secondary transition-colors duration-state shrink-0"
                >
                  <Icon name={isSampling ? 'pause' : 'play_arrow'} filled className="text-[18px]" />
                  <span>{isSampling ? 'توقف' : 'شنیدن نمونه'}</span>
                </button>
              </div>

              <InteractiveTranscript
                bookTitle="Atomic Habits"
                initialSelectedWord="accident"
                text="Great habits are rarely built by accident. When you improve by just one percent every day, those small changes compound into remarkable achievement over time. You do not rise to the level of your goals; you fall to the level of your systems."
              />
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="bg-light-surface-container-low border-y border-light-outline-variant/60 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-primary">
                ساخته‌شده برای رفت‌وآمد روزانه و مطالعه عمیق
              </h2>
              <p className="text-body-lg text-light-on-surface-variant mt-2">
                هر کتاب در لرنینگو شامل ۴ بخش مستقل است: صوت انگلیسی، متن تعاملی، درس دوزبانه
                فارسی–انگلیسی و آزمون تمرین.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: 'translate',
                  title: 'دیکشنری لمسی فارسی',
                  desc: 'با لمس هر واژه، تلفظ صوتی، فونتیک و معنی فارسی آن را همان‌جا ببینید و در فلش‌کارت ذخیره کنید.',
                },
                {
                  icon: 'speed',
                  title: 'تنظیم سرعت پخش صوتی',
                  desc: 'سرعت گوینده را از ۰.۷۵x تا ۲x تنظیم کنید و با دکمه‌های ۱۰ ثانیه عقب و جلو، راحت تمرین کنید.',
                },
                {
                  icon: 'record_voice_over',
                  title: 'آموزش دوزبانه فارسی–انگلیسی',
                  desc: 'فایل صوتی مدرس با توضیح اصطلاحات، ساختار جملات و ترجمه کاربردی به زبان فارسی.',
                },
                {
                  icon: 'download_for_offline',
                  title: 'گوش دادن آفلاین در مترو',
                  desc: 'کتاب‌های صوتی و فلش‌کارت‌های خود را ذخیره کنید و بدون نیاز به اینترنت مطالعه کنید.',
                },
              ].map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/80 p-5 space-y-3"
                >
                  <div className="w-11 h-11 rounded-md bg-light-secondary-container/60 text-light-on-secondary-container flex items-center justify-center">
                    <Icon name={feat.icon} className="text-[24px]" />
                  </div>
                  <h3 className="font-display text-title-lg text-light-primary">{feat.title}</h3>
                  <p className="text-body-md text-light-on-surface-variant leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subscription Plans */}
        <section
          id="subscription"
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10"
        >
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-primary">
              پلن‌های اشتراک ساده و شفاف
            </h2>
            <p className="text-body-lg text-light-on-surface-variant">
              پرداخت امن با کلیه کارت‌های شتاب (هزار تومان / ماهانه) • لغو اشتراک در هر زمان
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan) => {
              const isHighlighted = plan.billingCycle === 'annual';
              const compactPrice = formatCompactMonthlyToman(plan);
              const meta = PLAN_LABELS[plan.billingCycle] || PLAN_LABELS.monthly;
              return (
                <article
                  key={plan.id}
                  className={`rounded-lg p-6 flex flex-col justify-between gap-6 bg-light-surface-container-lowest ${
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
                        <span className="text-label-sm text-light-on-surface-variant">منعطف</span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-baseline gap-1.5 justify-end" dir="ltr">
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

                    <ul className="space-y-2.5 pt-1 text-body-md text-light-on-surface-variant">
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
                    className={`w-full inline-flex items-center justify-center px-6 py-2.5 min-h-[44px] rounded-full text-label-lg transition-colors duration-state ${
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
        <section
          id="faq"
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-4 space-y-8"
        >
          <div className="text-center space-y-2">
            <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-surface">
              سوالات متداول اشتراک و استفاده آفلاین
            </h2>
            <p className="text-body-lg text-light-on-surface-variant max-w-prose mx-auto">
              هر آنچه درباره گوش دادن آفلاین، نصب وب‌اپ روی آیفون و اندروید و پرداخت شتاب نیاز
              دارید.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item) => (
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

      {/* Footer */}
      <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo className="h-6" />
            <span className="text-body-md text-light-on-surface-variant">
              • کتاب‌ها و کتاب‌های صوتی یادگیری انگلیسی
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-label-lg text-light-on-surface-variant">
            <Link to="/app" className="hover:text-light-primary">
              وب‌اپ موبایل
            </Link>
            <Link to="/signin" className="hover:text-light-primary">
              ورود به حساب
            </Link>
            <Link to="/admin" className="hover:text-light-primary">
              پنل مدیریت
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
