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
  return compact.toLocaleString('en-US');
}

const FAQ_ITEMS = [
  {
    q: 'How does offline listening work on the metro or without internet?',
    a: 'Tap the download icon on any book or audiobook chapter while on Wi-Fi. Learningo caches the audio and Persian glossary directly inside your browser storage on iOS and Android so playback and word lookup work with zero mobile data.',
    defaultOpen: true,
  },
  {
    q: 'Do I need a VPN or App Store account to use Learningo?',
    a: 'No. Learningo is hosted on local Iranian servers and runs as an installable web app on iOS Safari, Android Chrome, and desktop—no VPN or foreign app store required.',
  },
  {
    q: 'How do I pay in Toman and can I cancel anytime?',
    a: 'You can pay with any Iranian Shetab bank card via Zarinpal. Your 7-day free trial starts immediately after SMS or Google sign-in, and you can cancel renewal in one tap from your Profile tab.',
  },
  {
    q: 'How much storage do offline books and audiobooks use?',
    a: 'A full graded e-book uses under 2 MB, and a typical 1-hour audiobook chapter uses around 25 MB. You can clear finished downloads anytime from Profile → Offline downloads.',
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
          <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="Learningo Home">
            <Logo className="h-7 sm:h-8" />
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-label-lg text-light-on-surface-variant">
            <a href="#catalog" className="hover:text-light-primary transition-colors duration-state">
              Catalog
            </a>
            <a href="#try-live" className="hover:text-light-primary transition-colors duration-state">
              How it works
            </a>
            <a href="#subscription" className="hover:text-light-primary transition-colors duration-state">
              Subscription
            </a>
            <a href="#faq" className="hover:text-light-primary transition-colors duration-state">
              FAQ
            </a>
            <Link to="/admin" className="hover:text-light-primary transition-colors duration-state">
              Admin CMS
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/app"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-label-lg text-light-primary transition-colors duration-state"
            >
              Open web app
            </Link>
            <Link
              to="/signin"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors duration-state"
            >
              Start 7-day free trial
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
                <span>Learn English. Learn Something New.</span>
              </div>

              <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-primary tracking-tight">
                Learn English faster by reading and listening every day.
              </h1>

              <p className="text-body-lg text-light-on-surface-variant max-w-2xl">
                Improve your English through simplified nonfiction book summaries, studio audiobooks,
                bilingual English–Persian teaching lessons, and instant tap-to-translate transcripts
                built for learners in Iran.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/signin"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors duration-state"
                >
                  <span>Start 7-day free trial</span>
                  <Icon name="arrow_forward" className="text-[18px]" />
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
                  <span>{isSampling ? 'Pause sample audio' : 'Sample an audiobook'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-body-md text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check_circle" className="text-[18px] text-light-secondary" />
                  CEFR A2–B2 graded library
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check_circle" className="text-[18px] text-light-secondary" />
                  Persian RTL dictionary
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check_circle" className="text-[18px] text-light-secondary" />
                  Shetab Toman plans
                </span>
              </div>
            </div>

            {/* Hero Editorial Visual Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant/80 p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-label-sm uppercase tracking-wider text-light-on-surface-variant font-semibold">
                    4-Pillar Learning Studio
                  </span>
                  <span className="font-mono text-mono-md px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container">
                    B1 • 5h 35m
                  </span>
                </div>

                {sampleBook && (
                  <div className="flex items-center gap-4 bg-light-surface-container-lowest rounded-lg p-4 border border-light-outline-variant/60">
                    <BookCover book={sampleBook} size="sm" />
                    <div className="min-w-0 flex-1">
                      <h2 className="font-display text-title-lg text-light-primary truncate">
                        {sampleBook.title}
                      </h2>
                      <p className="text-body-md text-light-on-surface-variant">
                        {sampleBook.author} • E-book + Audio
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {['LISTEN', 'READ', 'LEARN EN+FA', 'PRACTICE'].map((pillar) => (
                          <span
                            key={pillar}
                            className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-light-surface-container text-light-primary"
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
                    <p className="text-label-sm text-light-on-surface-variant">Active learners</p>
                    <p className="font-mono text-title-lg text-light-primary mt-1">14,820+</p>
                  </div>
                  <div className="rounded-md bg-light-surface-container-lowest p-3.5 border border-light-outline-variant/60">
                    <p className="text-label-sm text-light-on-surface-variant">Avg. daily study</p>
                    <p className="font-mono text-title-lg text-light-secondary mt-1">24 min</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Section */}
        <section id="catalog" className="bg-light-surface-container-low border-y border-light-outline-variant/60 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-primary">
                  Read and listen at your exact level
                </h2>
                <p className="text-body-lg text-light-on-surface-variant mt-2">
                  Start with simplified nonfiction book summaries — built on a modular platform ready for Psychology, Business, and Science courses.
                </p>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter catalog by CEFR level">
                {(
                  [
                    ['ALL', 'All levels'],
                    ['A2', 'A2 Elementary'],
                    ['B1', 'B1 Intermediate'],
                    ['B2', 'B2 Upper'],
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
                      <span className="font-mono text-mono-md text-light-secondary">
                        {book.level}
                      </span>
                      <span className="font-mono text-label-sm text-light-on-surface-variant">
                        {book.audioDuration}
                      </span>
                    </div>
                    <h3 className="font-display text-title-lg text-light-primary group-hover:text-brand-teal transition-colors duration-state">
                      {book.title}
                    </h3>
                    <p className="text-body-md text-light-on-surface-variant">
                      {book.author} • {book.category}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-light-surface-container flex items-center justify-between text-label-sm text-light-on-surface-variant">
                    <span className="inline-flex items-center gap-1">
                      <Icon name="headphones" className="text-[16px] text-brand-teal" />
                      E-book + Audio
                    </span>
                    <span className="text-light-primary font-semibold group-hover:translate-x-0.5 transition-transform">
                      Open →
                    </span>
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
              <span className="font-mono text-mono-md uppercase tracking-wider text-light-secondary">
                Live Interactive Demo
              </span>
              <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-primary">
                Try reading and listening right here
              </h2>
              <p className="text-body-lg text-light-on-surface-variant">
                Tap any English word in the passage to inspect its IPA pronunciation, English
                definition, audio speaker, and Persian translation — without leaving the page.
              </p>
              <div className="pt-2">
                <Link
                  to="/app/books/atomic-habits"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-brand-navy transition-colors duration-state"
                >
                  <Icon name="menu_book" className="text-[18px]" />
                  <span>Open full 4-pillar book studio</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-light-outline-variant/60">
                <div>
                  <p className="text-label-sm text-light-on-surface-variant">Chapter 1 • Atomic Habits</p>
                  <p className="font-display text-title-lg text-light-primary">
                    The Surprising Power of Atomic Habits
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSampleAudio}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-brand-teal text-white text-label-sm font-semibold hover:bg-light-secondary transition-colors duration-state shrink-0"
                >
                  <Icon name={isSampling ? 'pause' : 'play_arrow'} filled className="text-[18px]" />
                  <span>{isSampling ? 'Pause' : 'Listen'}</span>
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
                Built for daily commutes and focused study
              </h2>
              <p className="text-body-lg text-light-on-surface-variant mt-2">
                Every title combines four independent learning tracks—English Audio, Interactive Transcript, Bilingual Teaching, and Exercises.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: 'translate',
                  title: 'Tap-to-translate glossary',
                  desc: 'Click any English word for IPA pronunciation, Free Dictionary API definitions, audio, and RTL Persian meanings.',
                },
                {
                  icon: 'speed',
                  title: 'Adjustable speed audio',
                  desc: 'Listen comfortably from 0.75x to 2.0x with ±10s skip controls and automatic resume across tabs.',
                },
                {
                  icon: 'record_voice_over',
                  title: 'Bilingual teaching audio',
                  desc: 'Dedicated English + Persian teaching audio explains idioms, vocabulary, and natural sentence structures.',
                },
                {
                  icon: 'download_for_offline',
                  title: 'Offline metro listening',
                  desc: 'Download graded audiobooks and review saved Persian flashcards anytime on your daily commute.',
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
                  <p className="text-body-md text-light-on-surface-variant">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subscription Plans */}
        <section id="subscription" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-primary">
              Simple Toman subscription plans
            </h2>
            <p className="text-body-lg text-light-on-surface-variant">
              Pay securely with any Iranian Shetab bank card. Cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan) => {
              const isHighlighted = plan.billingCycle === 'annual';
              const compactPrice = formatCompactMonthlyToman(plan);
              return (
                <article
                  key={plan.id}
                  className={`rounded-lg p-7 flex flex-col justify-between gap-6 bg-light-surface-container-lowest ${
                    isHighlighted
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-title-lg text-light-on-surface">{plan.name}</h3>
                      {plan.badge ? (
                        <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-sm font-semibold">
                          {plan.badge}
                        </span>
                      ) : (
                        <span className="text-label-sm text-light-on-surface-variant">Flexible</span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-baseline gap-1.5">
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
                      {plan.billingCycle === 'annual' && (
                        <p className="text-label-sm text-light-on-surface-variant">
                          Billed annually • 7-day free trial included
                        </p>
                      )}
                      {plan.billingCycle === 'quarterly' && (
                        <p className="text-label-sm text-light-on-surface-variant">
                          Billed every 3 months
                        </p>
                      )}
                    </div>

                    <ul className="space-y-2.5 pt-1 text-body-md text-light-on-surface-variant">
                      {plan.features.map((f) => (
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
                    {isHighlighted ? 'Start 7-day free trial' : `Choose ${plan.name.toLowerCase()}`}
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
              Offline &amp; subscription FAQ
            </h2>
            <p className="text-body-lg text-light-on-surface-variant max-w-prose mx-auto">
              Everything you need to know about listening offline, installing on iOS or Android, and Shetab billing.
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
              • learningoapp.com
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-label-lg text-light-on-surface-variant">
            <Link to="/app" className="hover:text-light-primary">
              Mobile Web App
            </Link>
            <Link to="/signin" className="hover:text-light-primary">
              Sign In
            </Link>
            <Link to="/admin" className="hover:text-light-primary">
              Admin Panel
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
