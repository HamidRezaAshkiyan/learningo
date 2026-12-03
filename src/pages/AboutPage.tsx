import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { ThemeLangToggle } from '../components/ThemeLangToggle';
import { usePreferences } from '../context/PreferencesContext';

export function AboutPage() {
  const { t, isRtl } = usePreferences();

  const pillars = [
    {
      num: t('۱', '1'),
      icon: 'headphones',
      title: t('شنیدن (Listen)', 'LISTEN — English Audio'),
      desc: t(
        'روایت صوتی طبیعی و واضح انگلیسی با سرعت قابل تنظیم (۰.۷۵x تا ۲x) برای تقویت درک شنیداری در مسیر روزانه.',
        'Natural, studio-clear English narration with adjustable speed (0.75x–2x) and resume tracking to build real listening fluency.'
      ),
    },
    {
      num: t('۲', '2'),
      icon: 'menu_book',
      title: t('خواندن (Read)', 'READ — Interactive Transcript'),
      desc: t(
        'متن کامل فصل‌بندی‌شده با دیکشنری لمسی فارسی؛ با ضربه روی هر واژه، تلفظ صوتی، فونتیک و معنی دقیق فارسی را ببینید.',
        'Chaptered English transcripts with an integrated tap-to-translate dictionary showing IPA, audio pronunciation, and Persian meanings.'
      ),
    },
    {
      num: t('۳', '3'),
      icon: 'record_voice_over',
      title: t('آموزش دوزبانه (Learn)', 'LEARN — Bilingual Teaching'),
      desc: t(
        'فایل صوتی آموزشی مستقل به زبان انگلیسی و فارسی برای درک عمیق اصطلاحات، ساختار جملات و کاربرد واقعی واژگان.',
        'A dedicated English + Persian teaching audio lesson that breaks down idioms, key vocabulary, and natural sentence patterns.'
      ),
    },
    {
      num: t('۴', '4'),
      icon: 'quiz',
      title: t('تمرین (Practice)', 'PRACTICE — Exercises & Tests'),
      desc: t(
        'آزمون‌های درک مطلب و واژگان با تصحیح خودکار، توضیح فارسی و ثبت پیشرفت مستقل برای تثبیت یادگیری.',
        'Interactive comprehension and vocabulary quizzes with instant grading, explanations, and independent progress tracking.'
      ),
    },
  ];

  const categories = [
    { icon: 'auto_stories', label: t('خلاصه کتاب‌های غیرداستانی', 'Nonfiction Book Summaries') },
    { icon: 'psychology', label: t('دوره‌های روان‌شناسی به انگلیسی', 'Psychology Courses') },
    { icon: 'business_center', label: t('کسب‌وکار و کارآفرینی', 'Business & Entrepreneurship') },
    { icon: 'science', label: t('علوم و فناوری', 'Science & Technology') },
    { icon: 'history_edu', label: t('تاریخ و فلسفه', 'History & Philosophy') },
    { icon: 'trending_up', label: t('توسعه فردی', 'Personal Development') },
  ];

  return (
    <div className="min-h-screen bg-light-background text-light-on-background flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 border-b border-light-outline-variant/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center shrink-0" aria-label="Learningo">
            <Logo className="h-10 sm:h-11" />
          </Link>

          <nav
            aria-label={t('منوی اصلی', 'Primary')}
            className="hidden md:flex items-center gap-6 text-label-lg text-light-on-surface-variant"
          >
            <Link to="/" className="hover:text-light-primary transition-colors">
              {t('صفحه اصلی', 'Home')}
            </Link>
            <Link to="/about" className="text-light-primary font-semibold">
              {t('درباره لرنینگو', 'About Learningo')}
            </Link>
            <Link to="/app" className="hover:text-light-primary transition-colors">
              {t('وب‌اپ', 'Web App')}
            </Link>
            <Link to="/admin" className="hover:text-light-primary transition-colors">
              {t('پنل مدیریت', 'Admin')}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeLangToggle compact />
            <Link
              to="/signin"
              className="inline-flex items-center px-4 py-2 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-sm sm:text-label-lg transition-colors"
            >
              {t('شروع رایگان', 'Free Trial')}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Vision */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-16 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-light-secondary-container/60 text-light-on-secondary-container text-label-sm font-semibold">
            <Icon name="school" className="text-[17px]" />
            <span>{t('درباره لرنینگو • learningoapp.com', 'About Learningo • learningoapp.com')}</span>
          </div>

          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-primary leading-tight">
            {t('انگلیسی بیاموز. چیز تازه‌ای کشف کن.', 'Learn English. Learn Something New.')}
          </h1>

          <p className="text-body-lg text-light-on-surface-variant max-w-3xl mx-auto leading-relaxed">
            {t(
              'لرنینگو یک پلتفرم آموزش آنلاین زبان انگلیسی برای فارسی‌زبانان است که به‌جای تمرین‌های پراکنده و قواعد خشک گرامری، یادگیری زبان را بر پایه محتوای معنادار و جذاب می‌سازد: کتاب‌های مشهور دنیا، روان‌شناسی، کسب‌وکار، علم و توسعه فردی.',
              'Learningo is an online English-learning platform for Persian-speaking learners. Instead of disconnected grammar drills, Learningo uses meaningful knowledge—famous nonfiction books, psychology, business, science, and personal development—as the foundation for lasting fluency.'
            )}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/app"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors"
            >
              <span>{t('ورود به وب‌اپ لرنینگو', 'Explore Learningo App')}</span>
              <Icon name={isRtl ? 'arrow_back' : 'arrow_forward'} className="text-[18px]" />
            </Link>
            <Link
              to="/signin"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:border-brand-teal text-light-primary text-label-lg transition-colors"
            >
              <span>{t('شروع ۷ روز تست رایگان', 'Start 7-day free trial')}</span>
            </Link>
          </div>
        </section>

        {/* Core Values Strip */}
        <section className="bg-light-surface-container-low border-y border-light-outline-variant/60 py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-display text-headline-lg-mobile sm:text-headline-md text-light-primary">
                {t('چرا لرنینگو متفاوت است؟', 'Our Philosophy')}
              </h2>
              <p className="text-body-md text-light-on-surface-variant mt-2">
                {t(
                  'ما یک آموزشگاه زبان سنتی یا صرفاً سایت خلاصه کتاب نیستیم؛ لرنینگو اکوسیستمی برای رشد دانش و تسلط هم‌زمان بر زبان انگلیسی است.',
                  'Learningo is neither a traditional language institute nor just a book-summary site—it is a modern educational ecosystem designed around curiosity, growth, and daily progress.'
                )}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: 'lightbulb',
                  title: t('یادگیری معنادار', 'Meaningful Content'),
                  desc: t(
                    'در حین کشف ایده‌های بزرگ کتاب‌ها و علوم، واژگان انگلیسی به‌طور طبیعی در ذهن ماندگار می‌شوند.',
                    'Acquire English naturally while exploring ideas worth remembering.'
                  ),
                },
                {
                  icon: 'translate',
                  title: t('ساخته‌شده برای فارسی‌زبانان', 'Built for Persian Learners'),
                  desc: t(
                    'دیکشنری لمسی فارسی، تدریس دوزبانه فارسی–انگلیسی و پرداخت امن با کارت‌های شتاب.',
                    'Native Persian RTL glossary, bilingual teaching audio, and local Shetab billing.'
                  ),
                },
                {
                  icon: 'smartphone',
                  title: t('همیشه همراه، حتی آفلاین', 'Mobile-First & Offline'),
                  desc: t(
                    'قابل نصب روی آیفون و اندروید بدون فیلترشکن؛ ایده‌آل برای مسیر مترو و زمان‌های کوتاه روزانه.',
                    'Installable PWA on iOS & Android with offline audio for commutes and daily study.'
                  ),
                },
                {
                  icon: 'layers',
                  title: t('معماری ماژولار آینده‌نگر', 'Built to Grow'),
                  desc: t(
                    'از خلاصه کتاب‌های سطح‌بندی‌شده تا دوره‌های تخصصی آینده با یک تجربه یادگیری یکپارچه.',
                    'One unified learning engine powering book summaries today and full subject courses tomorrow.'
                  ),
                },
              ].map((val) => (
                <div
                  key={val.title}
                  className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-md bg-light-secondary-container/60 text-light-on-secondary-container flex items-center justify-center">
                    <Icon name={val.icon} className="text-[22px]" />
                  </div>
                  <h3 className="font-display text-title-md text-light-primary">{val.title}</h3>
                  <p className="text-body-md text-light-on-surface-variant leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Pillar System */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-primary">
              {t('سیستم ۴بخشی یادگیری در هر عنوان', 'The 4-Pillar Learning System')}
            </h2>
            <p className="text-body-md text-light-on-surface-variant">
              {t(
                'هر کتاب در لرنینگو یک بسته کامل یادگیری انگلیسی با پیگیری پیشرفت مستقل برای هر مهارت است.',
                'Every title on Learningo is crafted into four independent, progress-tracked learning experiences.'
              )}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex gap-4 items-start"
              >
                <div className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <Icon name={p.icon} className="text-[22px]" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-title-lg text-light-primary">{p.title}</h3>
                  <p className="text-body-md text-light-on-surface-variant leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Roadmap / Future Categories */}
        <section className="bg-light-surface-container-low border-t border-light-outline-variant/60 py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="font-display text-headline-lg-mobile sm:text-headline-md text-light-primary">
                {t('چشم‌انداز محتوایی لرنینگو', 'Beyond Book Summaries')}
              </h2>
              <p className="text-body-md text-light-on-surface-variant">
                {t(
                  'نقطه شروع ما خلاصه سطح‌بندی‌شده کتاب‌های برتر دنیاست و در گام‌های بعدی دوره‌های آموزشی موضوعی به زبان انگلیسی اضافه می‌شوند.',
                  'We launch with graded nonfiction book summaries and expand seamlessly into full subject courses taught through English.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {categories.map((cat) => (
                <div
                  key={cat.label}
                  className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-4 flex items-center gap-3"
                >
                  <Icon name={cat.icon} className="text-[22px] text-brand-teal shrink-0" />
                  <span className="text-label-lg text-light-primary">{cat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo className="h-8" />
            <span className="text-body-md text-light-on-surface-variant">
              • {t('انگلیسی بیاموز. چیز تازه‌ای کشف کن.', 'Learn English. Learn Something New.')}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-label-lg text-light-on-surface-variant">
            <Link to="/" className="hover:text-light-primary">
              {t('صفحه اصلی', 'Home')}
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
