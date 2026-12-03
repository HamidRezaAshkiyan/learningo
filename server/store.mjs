import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

const DEFAULT_DB = {
  books: [
    {
      id: 'atomic-habits',
      slug: 'atomic-habits',
      contentType: 'book_summary',
      title: 'Atomic Habits',
      author: 'James Clear',
      category: 'Personal Development',
      level: 'B1',
      description:
        'Discover how tiny daily routines compound into remarkable results. Learn practical English vocabulary around psychology, systems, and personal growth.',
      coverGradient: ['#002B6B', '#006B5D'],
      coverAccent: '#6EF5DE',
      coverBadge: 'Bestseller',
      hasAudio: true,
      hasEbook: true,
      hasBilingualTeaching: true,
      hasExercises: true,
      audioDuration: '5h 35m',
      audioDurationSeconds: 30,
      bilingualDuration: '1h 20m',
      bilingualDurationSeconds: 31,
      audioUrl: 'audio/atomic-habits-en.mp3',
      bilingualAudioUrl: 'audio/atomic-habits-bilingual.mp3',
      readingMinutes: 18,
      pages: 192,
      chaptersCount: 20,
      isFreePreview: true,
      isFeatured: true,
      status: 'published',
      readersCount: 6420,
      rating: 4.9,
      createdAt: '2026-09-12',
      chapters: [
        {
          id: 'ah-ch-1',
          number: 1,
          title: 'The Surprising Power of Atomic Habits',
          durationMinutes: 14,
          englishTranscript:
            'Great habits are rarely built by accident. When you improve by just one percent every day, those small changes compound into remarkable achievement over time. You do not rise to the level of your goals; you fall to the level of your systems. Focus on consistent daily progress rather than overnight perfection.',
          bilingualTeachingNotes: {
            summaryFa:
              'در این فصل، جیمز کلیر توضیح می‌دهد که چرا تغییرات کوچکِ روزانه (حتی ۱ درصد در روز) به مرور زمان اثر مرکب (compound) دارند و چرا سیستم‌های روزانه از اهداف مقطعی مهم‌ترند.',
            keyExpressions: [
              {
                phrase: 'by accident',
                meaningFa: 'به‌طور تصادفی / اتفاقی',
                example: 'Great habits are rarely built by accident.',
              },
              {
                phrase: 'compound into remarkable achievement',
                meaningFa: 'با اثر مرکب به دستاوردی چشمگیر تبدیل شدن',
                example: 'Small daily improvements compound into remarkable achievement.',
              },
            ],
            scriptEnFa:
              'Welcome to the Learningo bilingual lesson for Atomic Habits. Notice the phrase "by accident" — in Persian it means به طور تصادفی.',
          },
        },
        {
          id: 'ah-ch-2',
          number: 2,
          title: 'Identity & Designing Your Environment',
          durationMinutes: 16,
          englishTranscript:
            'True behavior change is identity change. Every small habit is a vote for the type of person you wish to become. Design your environment so the right cue is obvious, the craving feels attractive, and the reward is satisfying.',
          bilingualTeachingNotes: {
            summaryFa:
              'تغییر پایدار از تغییر «هویت» شروع می‌شود. محیط خود را طوری بچینید که نشانه (cue) شروع عادت خوب همیشه جلوی چشم باشد.',
            keyExpressions: [
              {
                phrase: 'identity change',
                meaningFa: 'تغییر هویت',
                example: 'True behavior change is identity change.',
              },
            ],
            scriptEnFa:
              'In Chapter Two, James Clear connects habit loops to identity: cue, craving, response, and reward.',
          },
        },
      ],
      exercises: [
        {
          id: 'ah-q1',
          type: 'multiple_choice',
          prompt: 'According to Chapter 1, what matters more than setting big goals?',
          options: [
            'Waiting for sudden motivation',
            'Building consistent daily systems',
            'Studying once a month for ten hours',
            'Relying on lucky accidents',
          ],
          correctIndex: 1,
          explanation: 'James Clear emphasizes that you fall to the level of your systems, not your goals.',
          explanationFa: 'جیمز کلیر تأکید می‌کند که سیستم‌های منظم روزانه عامل اصلی موفقیت پایدار هستند.',
        },
        {
          id: 'ah-q2',
          type: 'vocabulary',
          prompt: 'What does the verb "compound" mean in "small changes compound over time"?',
          options: [
            'Disappear quickly',
            'Grow rapidly as small gains build on earlier gains',
            'Become more expensive',
            'Stop working after a week',
          ],
          correctIndex: 1,
          explanation: 'In this context, "compound" means small improvements multiply over time (اثر مرکب).',
        },
      ],
    },
    {
      id: 'the-little-prince',
      slug: 'the-little-prince',
      contentType: 'book_summary',
      title: 'The Little Prince',
      author: 'Antoine de Saint-Exupéry',
      category: 'Philosophy',
      level: 'A2',
      description:
        'A gentle, poetic A2 graded adaptation about friendship, curiosity, and seeing what is truly essential with the heart.',
      coverGradient: ['#103766', '#2B6CB0'],
      coverAccent: '#F6E05E',
      hasAudio: true,
      hasEbook: true,
      hasBilingualTeaching: true,
      hasExercises: true,
      audioDuration: '1h 45m',
      audioDurationSeconds: 30,
      bilingualDuration: '45m',
      bilingualDurationSeconds: 31,
      audioUrl: 'audio/the-little-prince-en.mp3',
      bilingualAudioUrl: 'audio/atomic-habits-bilingual.mp3',
      readingMinutes: 12,
      pages: 96,
      chaptersCount: 8,
      isFreePreview: true,
      isFeatured: true,
      status: 'published',
      readersCount: 5180,
      rating: 4.9,
      createdAt: '2026-09-20',
      chapters: [
        {
          id: 'lp-ch-1',
          number: 1,
          title: 'The Fox and the Secret',
          durationMinutes: 11,
          englishTranscript:
            'One sees clearly only with the heart. What is essential is invisible to the eye. The fox asked the prince to tame him with patience and daily visits.',
          bilingualTeachingNotes: {
            summaryFa: 'روباه راز مهم خود را به شازده کوچولو می‌گوید: چیزهای اساسی با چشم دیده نمی‌شوند.',
            keyExpressions: [
              {
                phrase: 'invisible to the eye',
                meaningFa: 'نامرئی برای چشم',
                example: 'What is essential is invisible to the eye.',
              },
            ],
            scriptEnFa: 'Listen to this timeless sentence: "What is essential is invisible to the eye."',
          },
        },
      ],
      exercises: [
        {
          id: 'lp-q1',
          type: 'vocabulary',
          prompt: 'What does "invisible" mean in the fox’s secret?',
          options: ['Very loud', 'Unable to be seen', 'Extremely heavy', 'Easy to forget'],
          correctIndex: 1,
          explanation: 'Invisible means unable to be seen with the eyes (نامرئی).',
        },
      ],
    },
    {
      id: 'the-alchemist',
      slug: 'the-alchemist',
      contentType: 'book_summary',
      title: 'The Alchemist',
      author: 'Paulo Coelho',
      category: 'Philosophy',
      level: 'B1',
      description:
        'Follow Santiago, a young shepherd, across the desert in search of his treasure and destiny—adapted in clear B1 English.',
      coverGradient: ['#571B00', '#954928'],
      coverAccent: '#FFB599',
      hasAudio: true,
      hasEbook: true,
      hasBilingualTeaching: true,
      hasExercises: true,
      audioDuration: '4h 10m',
      audioDurationSeconds: 23,
      bilingualDuration: '1h 05m',
      bilingualDurationSeconds: 31,
      audioUrl: 'audio/the-alchemist-en.mp3',
      bilingualAudioUrl: 'audio/atomic-habits-bilingual.mp3',
      readingMinutes: 16,
      pages: 168,
      chaptersCount: 12,
      isFreePreview: false,
      isFeatured: true,
      status: 'published',
      readersCount: 4890,
      rating: 4.8,
      createdAt: '2026-10-01',
      chapters: [
        {
          id: 'al-ch-1',
          number: 1,
          title: 'Leaving Home for the Desert',
          durationMinutes: 15,
          englishTranscript:
            'Santiago was a young shepherd who loved to travel. One night he dreamed of a hidden treasure near the pyramids. Following your destiny requires courage, patience, and attention.',
          bilingualTeachingNotes: {
            summaryFa: 'سانتیاگو، چوپان جوان، تصمیم می‌گیرد با شجاعت به دنبال گنج و سرنوشت شخصی خود راهی صحرا شود.',
            keyExpressions: [
              {
                phrase: 'follow your destiny',
                meaningFa: 'دنبال کردن سرنوشت',
                example: 'Following your destiny requires courage.',
              },
            ],
            scriptEnFa: 'In The Alchemist, notice shepherd, treasure, and courage.',
          },
        },
      ],
      exercises: [
        {
          id: 'al-q1',
          type: 'multiple_choice',
          prompt: 'What is Santiago’s profession at the beginning of the story?',
          options: ['A baker', 'A shepherd', 'A sailor', 'A merchant'],
          correctIndex: 1,
          explanation: 'Santiago begins the journey as a young Andalusian shepherd.',
        },
      ],
    },
    {
      id: 'london-stories',
      slug: 'london-stories',
      contentType: 'book_summary',
      title: 'London Short Stories',
      author: 'Learningo Editorial',
      category: 'Society',
      level: 'A2',
      description:
        'Six warm, everyday stories set on London trains, cafes, and rainy streets—ideal for building natural British English listening skills.',
      coverGradient: ['#004D40', '#00897B'],
      coverAccent: '#A7FFEB',
      hasAudio: true,
      hasEbook: true,
      hasBilingualTeaching: true,
      hasExercises: true,
      audioDuration: '2h 15m',
      audioDurationSeconds: 19,
      bilingualDuration: '50m',
      bilingualDurationSeconds: 31,
      audioUrl: 'audio/london-stories-en.mp3',
      bilingualAudioUrl: 'audio/atomic-habits-bilingual.mp3',
      readingMinutes: 10,
      pages: 84,
      chaptersCount: 6,
      isFreePreview: true,
      isFeatured: true,
      status: 'published',
      readersCount: 3940,
      rating: 4.8,
      createdAt: '2026-10-08',
      chapters: [
        {
          id: 'ls-ch-1',
          number: 1,
          title: 'The Notebook on Platform Four',
          durationMinutes: 10,
          englishTranscript:
            'On a foggy Tuesday morning, Mina stood on platform four waiting for her daily commute. A polite stranger tapped her shoulder and handed back the blue notebook she had dropped by accident.',
          bilingualTeachingNotes: {
            summaryFa: 'در یک صبح مه‌آلود در ایستگاه قطار لندن، غریبه‌ای مؤدب دفترچه یادداشت مینا را برمی‌گرداند.',
            keyExpressions: [
              {
                phrase: 'daily commute',
                meaningFa: 'رفت‌وآمد روزانه',
                example: 'She listened to audiobooks during her daily commute.',
              },
            ],
            scriptEnFa: 'Everyday British English: foggy, platform, and commute.',
          },
        },
      ],
      exercises: [
        {
          id: 'ls-q1',
          type: 'vocabulary',
          prompt: 'What does "commute" refer to?',
          options: [
            'A weekend holiday',
            'A regular journey between home and work or school',
            'A type of hot tea',
            'A quiet library room',
          ],
          correctIndex: 1,
          explanation: 'A commute is the regular trip between home and work or university.',
        },
      ],
    },
    {
      id: 'deep-work',
      slug: 'deep-work',
      contentType: 'book_summary',
      title: 'Deep Work',
      author: 'Cal Newport',
      category: 'Business',
      level: 'B2',
      description:
        'Rules for focused success in a distracted world. Master upper-intermediate B2 English while learning how to protect deep cognitive focus.',
      coverGradient: ['#001842', '#3F5C9E'],
      coverAccent: '#B0C6FF',
      hasAudio: true,
      hasEbook: true,
      hasBilingualTeaching: true,
      hasExercises: true,
      audioDuration: '4h 40m',
      audioDurationSeconds: 24,
      bilingualDuration: '1h 10m',
      bilingualDurationSeconds: 31,
      audioUrl: 'audio/deep-work-en.mp3',
      bilingualAudioUrl: 'audio/atomic-habits-bilingual.mp3',
      readingMinutes: 22,
      pages: 240,
      chaptersCount: 14,
      isFreePreview: false,
      isFeatured: false,
      status: 'published',
      readersCount: 3120,
      rating: 4.9,
      createdAt: '2026-10-14',
      chapters: [
        {
          id: 'dw-ch-1',
          number: 1,
          title: 'Why Deep Focus Is Rare and Valuable',
          durationMinutes: 18,
          englishTranscript:
            'Deep work is the ability to focus without distraction on a cognitively demanding task. Unlike shallow tasks such as checking messages, deep cognitive attention creates mastery.',
          bilingualTeachingNotes: {
            summaryFa: 'کار عمیق یعنی تمرکز بدون حواس‌پرتی روی فعالیت‌های شناختی ارزشمند.',
            keyExpressions: [
              {
                phrase: 'shallow work',
                meaningFa: 'کارهای سطحی و کم‌عمق',
                example: 'Replying to endless notifications is shallow work.',
              },
            ],
            scriptEnFa: 'Contrast shallow work with deep cognitive mastery.',
          },
        },
      ],
      exercises: [
        {
          id: 'dw-q1',
          type: 'multiple_choice',
          prompt: 'Which of the following is an example of "shallow work"?',
          options: [
            'Writing a technical architecture plan without interruptions',
            'Checking chat notifications every two minutes',
            'Studying a complex chapter with full attention',
            'Practicing a difficult skill deliberately',
          ],
          correctIndex: 1,
          explanation: 'Frequent notification checking fragments attention and counts as shallow work.',
        },
      ],
    },
  ],
  learners: [
    {
      id: 'lrn-1',
      name: 'Ali Mohammadi',
      phone: '+98 912 345 6789',
      email: 'ali.mohammadi@example.com',
      plan: 'Annual Pass',
      status: 'active',
      level: 'B1',
      streakDays: 14,
      minutesThisWeek: 145,
      booksCompleted: 6,
      joinedAt: '2026-06-15',
      lastActiveAt: 'Today, 09:42',
    },
    {
      id: 'lrn-2',
      name: 'Sara Rezaei',
      phone: '+98 919 882 1104',
      email: 'sara.rezaei@example.com',
      plan: 'Annual Pass',
      status: 'active',
      level: 'B2',
      streakDays: 29,
      minutesThisWeek: 210,
      booksCompleted: 11,
      joinedAt: '2026-04-02',
      lastActiveAt: 'Today, 08:15',
    },
    {
      id: 'lrn-3',
      name: 'Reza Karimi',
      phone: '+98 935 410 2290',
      email: 'reza.karimi@example.com',
      plan: '7-Day Trial',
      status: 'active',
      level: 'A2',
      streakDays: 4,
      minutesThisWeek: 65,
      booksCompleted: 1,
      joinedAt: '2026-11-29',
      lastActiveAt: 'Yesterday',
    },
    {
      id: 'lrn-4',
      name: 'Mina Hosseini',
      phone: '+98 912 771 3340',
      email: 'mina.hosseini@example.com',
      plan: 'Monthly',
      status: 'active',
      level: 'B1',
      streakDays: 9,
      minutesThisWeek: 120,
      booksCompleted: 4,
      joinedAt: '2026-08-21',
      lastActiveAt: 'Today, 07:30',
    },
    {
      id: 'lrn-5',
      name: 'Amirhossein Tehrani',
      phone: '+98 901 552 8891',
      email: 'amir.tehrani@example.com',
      plan: '7-Day Trial',
      status: 'inactive',
      level: 'A2',
      streakDays: 0,
      minutesThisWeek: 15,
      booksCompleted: 0,
      joinedAt: '2026-11-18',
      lastActiveAt: '6 days ago',
    },
  ],
  plans: [
    {
      id: 'plan-monthly',
      name: 'Monthly Pass',
      billingCycle: 'monthly',
      priceToman: 190000,
      durationDays: 30,
      features: [
        'Full library of graded book summaries & audiobooks',
        'Bilingual English + Persian teaching audio',
        'Instant Persian vocabulary lookup',
        'Offline downloads on iOS & Android web',
      ],
      active: true,
    },
    {
      id: 'plan-quarterly',
      name: 'Quarterly Pass',
      billingCycle: 'quarterly',
      priceToman: 495000,
      durationDays: 90,
      badge: 'Save 13%',
      features: [
        'Everything in Monthly Pass',
        'Offline metro audio downloads',
        'Personal Persian flashcard deck',
        'Priority access to new releases',
      ],
      active: true,
    },
    {
      id: 'plan-annual',
      name: 'Annual Pass',
      billingCycle: 'annual',
      priceToman: 1788000,
      durationDays: 365,
      badge: 'Save 22%',
      features: [
        'Everything in Monthly Pass for 12 months',
        '7-day free trial included • Shetab payment',
        'Personal vocabulary flashcard export',
        'Early access to upcoming Psychology & Business courses',
      ],
      active: true,
    },
  ],
  transactions: [
    {
      id: 'tx-1001',
      learnerName: 'Ali Mohammadi',
      planName: 'Annual Pass',
      amountToman: 1490000,
      gateway: 'ZarinPal',
      refId: 'ZP-88492014',
      status: 'verified',
      createdAt: '2026-12-02 18:24',
    },
    {
      id: 'tx-1002',
      learnerName: 'Mina Hosseini',
      planName: 'Monthly Plan',
      amountToman: 195000,
      gateway: 'ZarinPal',
      refId: 'ZP-88491902',
      status: 'verified',
      createdAt: '2026-12-02 14:10',
    },
  ],
  settings: {
    platformName: 'Learningo',
    domain: 'learningoapp.com',
    freeTrialDays: 7,
    paymentGateway: 'ZarinPal',
    merchantId: 'xxxxxxxx-xxxx-4xxx-yxxx-learningo01',
    callbackUrl: 'https://learningoapp.com/api/payments/verify',
    smsProvider: 'Kavenegar',
    smsOtpEnabled: true,
    googleOAuthEnabled: true,
    dictionaryProvider: 'Free Dictionary API + Learningo FA',
    maintenanceMode: false,
  },
};

export function readDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
    return structuredClone(DEFAULT_DB);
  }
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  } catch {
    return structuredClone(DEFAULT_DB);
  }
}

export function writeDb(data) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}
