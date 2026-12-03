import type { DictionaryResult } from '../types/domain';

interface LocalWordEntry {
  ipa: string;
  partOfSpeech: string;
  definition: string;
  example: string;
  persian: string[];
}

export const PERSIAN_DICTIONARY: Record<string, LocalWordEntry> = {
  accident: {
    ipa: '/ˈæksɪdənt/',
    partOfSpeech: 'noun',
    definition: 'An unexpected event that happens by chance, without deliberate planning.',
    example: 'Great habits are rarely built by accident; they grow from daily systems.',
    persian: ['تصادف', 'اتفاق', 'حادثه'],
  },
  achievement: {
    ipa: '/əˈtʃiːvmənt/',
    partOfSpeech: 'noun',
    definition: 'Something important that you have successfully done through effort or skill.',
    example: 'Finishing your first English book summary is a great achievement.',
    persian: ['دستاورد', 'موفقیت'],
  },
  atomic: {
    ipa: '/əˈtɒmɪk/',
    partOfSpeech: 'adjective',
    definition: 'Extremely small, yet forming the fundamental building block of a larger system.',
    example: 'Atomic habits are tiny routines that compound into remarkable results.',
    persian: ['اتمی', 'بسیار کوچک و بنیادین'],
  },
  habits: {
    ipa: '/ˈhæbɪts/',
    partOfSpeech: 'noun',
    definition: 'Regular tendencies or practices that become automatic through repetition.',
    example: 'Small daily habits shape who you become over time.',
    persian: ['عادت‌ها', 'رفتارهای روزمره'],
  },
  habit: {
    ipa: '/ˈhæbɪt/',
    partOfSpeech: 'noun',
    definition: 'A settled or regular practice, especially one that is hard to give up.',
    example: 'Reading ten minutes before sleep is a powerful habit.',
    persian: ['عادت', 'خو'],
  },
  compound: {
    ipa: '/kəmˈpaʊnd/',
    partOfSpeech: 'verb',
    definition: 'To grow rapidly as small gains build on top of previous gains.',
    example: 'Improving by one percent each day will compound over a year.',
    persian: ['مرکب شدن', 'انباشته شدن', 'چند برابر شدن'],
  },
  remarkable: {
    ipa: '/rɪˈmɑːrkəbl/',
    partOfSpeech: 'adjective',
    definition: 'Worthy of attention; extraordinary or surprising.',
    example: 'Tiny changes can produce remarkable improvements in fluency.',
    persian: ['چشمگیر', 'قابل توجه', 'فوق‌العاده'],
  },
  identity: {
    ipa: '/aɪˈdentəti/',
    partOfSpeech: 'noun',
    definition: 'Who a person is, or the qualities and beliefs that define them.',
    example: 'True behavior change is identity change.',
    persian: ['هویت', 'شخصیت'],
  },
  systems: {
    ipa: '/ˈsɪstəmz/',
    partOfSpeech: 'noun',
    definition: 'Organized processes or routines that lead to consistent results.',
    example: 'You do not rise to the level of your goals; you fall to the level of your systems.',
    persian: ['سیستم‌ها', 'سازوکارها', 'روش‌های منظم'],
  },
  system: {
    ipa: '/ˈsɪstəm/',
    partOfSpeech: 'noun',
    definition: 'A set of connected steps or principles working together.',
    example: 'A simple study system beats occasional motivation.',
    persian: ['سیستم', 'نظام', 'روش منظم'],
  },
  environment: {
    ipa: '/ɪnˈvaɪrənmənt/',
    partOfSpeech: 'noun',
    definition: 'The surroundings or conditions in which a person lives or works.',
    example: 'Design your environment so good choices are easy and obvious.',
    persian: ['محیط', 'فضای پیرامون'],
  },
  consistent: {
    ipa: '/kənˈsɪstənt/',
    partOfSpeech: 'adjective',
    definition: 'Acting or done in the same steady way over time.',
    example: 'Consistent daily listening builds natural English comprehension.',
    persian: ['پیوسته', 'مداوم', 'ثابت‌قدم'],
  },
  cue: {
    ipa: '/kjuː/',
    partOfSpeech: 'noun',
    definition: 'A signal or trigger that prompts the brain to initiate a behavior.',
    example: 'Make the cue for your reading habit obvious on your desk.',
    persian: ['نشانه', 'محرک', 'سرنخ'],
  },
  craving: {
    ipa: '/ˈkreɪvɪŋ/',
    partOfSpeech: 'noun',
    definition: 'A strong desire or motivational force behind a habit.',
    example: 'Cravings are the motivational force behind every habit.',
    persian: ['اشتیاق شدید', 'میل درونی'],
  },
  reward: {
    ipa: '/rɪˈwɔːrd/',
    partOfSpeech: 'noun',
    definition: 'A positive outcome or feeling that satisfies a craving and teaches the brain.',
    example: 'Immediate rewards help your brain repeat a new routine.',
    persian: ['پاداش', 'نتیجه خوشایند'],
  },
  invisible: {
    ipa: '/ɪnˈvɪzəbl/',
    partOfSpeech: 'adjective',
    definition: 'Unable to be seen with the eyes.',
    example: 'What is essential is invisible to the eye.',
    persian: ['نامرئی', 'ناپیدا'],
  },
  essential: {
    ipa: '/ɪˈsenʃl/',
    partOfSpeech: 'adjective',
    definition: 'Absolutely necessary; extremely important.',
    example: 'Curiosity is essential for meaningful learning.',
    persian: ['ضروری', 'بنیادی', 'اصلی'],
  },
  curiosity: {
    ipa: '/ˌkjʊəriˈɒsəti/',
    partOfSpeech: 'noun',
    definition: 'A strong desire to know or learn something new.',
    example: 'Children explore the world with endless curiosity.',
    persian: ['کنجکاوی', 'اشتیاق به دانستن'],
  },
  tame: {
    ipa: '/teɪm/',
    partOfSpeech: 'verb',
    definition: 'To create a bond of trust and friendship; to make gentle.',
    example: 'In The Little Prince, to tame means to establish ties.',
    persian: ['اهلی کردن', 'انس گرفتن'],
  },
  destiny: {
    ipa: '/ˈdestəni/',
    partOfSpeech: 'noun',
    definition: 'The path or purpose a person is meant to follow in life.',
    example: 'Santiago travels across the desert to discover his Personal Legend.',
    persian: ['سرنوشت', 'تقدیر'],
  },
  treasure: {
    ipa: '/ˈtreʒər/',
    partOfSpeech: 'noun',
    definition: 'Something of great value, often discovered after a long journey.',
    example: 'The real treasure was the wisdom he gained along the way.',
    persian: ['گنج', 'گنجینه'],
  },
  shepherd: {
    ipa: '/ˈʃepərd/',
    partOfSpeech: 'noun',
    definition: 'A person who tends and guards sheep.',
    example: 'The young shepherd dreamed of seeing the wider world.',
    persian: ['چوپان', 'شبان'],
  },
  courage: {
    ipa: '/ˈkʌrɪdʒ/',
    partOfSpeech: 'noun',
    definition: 'The ability to face fear, uncertainty, or difficulty calmly.',
    example: 'Leaving comfort behind takes courage and patience.',
    persian: ['شجاعت', 'دلیری'],
  },
  focus: {
    ipa: '/ˈfəʊkəs/',
    partOfSpeech: 'noun',
    definition: 'Concentrated attention directed toward a single meaningful task.',
    example: 'Deep work requires uninterrupted focus without distractions.',
    persian: ['تمرکز', 'دقت کامل'],
  },
  distraction: {
    ipa: '/dɪˈstrækʃn/',
    partOfSpeech: 'noun',
    definition: 'Something that prevents you from giving full attention to a task.',
    example: 'Constant notifications create distraction and shallow thinking.',
    persian: ['حواس‌پرتی', 'عامل مزاحم'],
  },
  cognitive: {
    ipa: '/ˈkɒɡnətɪv/',
    partOfSpeech: 'adjective',
    definition: 'Related to mental processes such as thinking, learning, and memory.',
    example: 'Deep work pushes your cognitive abilities to their limit.',
    persian: ['شناختی', 'ذهنی'],
  },
  shallow: {
    ipa: '/ˈʃæləʊ/',
    partOfSpeech: 'adjective',
    definition: 'Not deep; requiring little concentration or serious thought.',
    example: 'Checking emails every five minutes is shallow work.',
    persian: ['سطحی', 'کم‌عمق'],
  },
  mastery: {
    ipa: '/ˈmɑːstəri/',
    partOfSpeech: 'noun',
    definition: 'Comprehensive knowledge or great skill in a subject or craft.',
    example: 'Mastery comes from deliberate practice over many months.',
    persian: ['تسلط', 'استادی', 'مهارت کامل'],
  },
  commute: {
    ipa: '/kəˈmjuːt/',
    partOfSpeech: 'noun',
    definition: 'A regular journey between home and work or school.',
    example: 'Turn your daily metro commute into twenty minutes of English listening.',
    persian: ['رفت‌وآمد روزانه', 'مسیر رفت‌وبرگشت'],
  },
  foggy: {
    ipa: '/ˈfɒɡi/',
    partOfSpeech: 'adjective',
    definition: 'Full of or covered with thick mist or fog.',
    example: 'It was a quiet, foggy morning near the River Thames.',
    persian: ['مه‌آلود'],
  },
  platform: {
    ipa: '/ˈplætfɔːrm/',
    partOfSpeech: 'noun',
    definition: 'A raised area beside railway tracks where passengers wait for trains.',
    example: 'She waited calmly on platform four with a warm cup of tea.',
    persian: ['سکو', 'پلتفرم'],
  },
  stranger: {
    ipa: '/ˈstreɪndʒər/',
    partOfSpeech: 'noun',
    definition: 'A person whom one does not know.',
    example: 'A polite stranger returned the notebook she had dropped.',
    persian: ['غریبه', 'ناشناس'],
  },
  psychology: {
    ipa: '/saɪˈkɒlədʒi/',
    partOfSpeech: 'noun',
    definition: 'The scientific study of the human mind and behavior.',
    example: 'Understanding psychology helps you make wiser everyday decisions.',
    persian: ['روان‌شناسی'],
  },
  bias: {
    ipa: '/ˈbaɪəs/',
    partOfSpeech: 'noun',
    definition: 'A systematic tendency in thinking that can affect fair judgment.',
    example: 'Recognizing cognitive bias improves critical thinking.',
    persian: ['سوگیری', 'تعصب ذهنی'],
  },
  small: {
    ipa: '/smɔːl/',
    partOfSpeech: 'adjective',
    definition: 'Of a size that is less than normal or usual.',
    example: 'Small daily improvements add up faster than you think.',
    persian: ['کوچک', 'اندک'],
  },
  daily: {
    ipa: '/ˈdeɪli/',
    partOfSpeech: 'adjective',
    definition: 'Happening or done every day.',
    example: 'Daily listening builds confidence naturally.',
    persian: ['روزانه', 'هرروزه'],
  },
  improve: {
    ipa: '/ɪmˈpruːv/',
    partOfSpeech: 'verb',
    definition: 'To make or become better.',
    example: 'You can improve your English while exploring ideas you love.',
    persian: ['بهبود بخشیدن', 'پیشرفت کردن'],
  },
  journey: {
    ipa: '/ˈdʒɜːrni/',
    partOfSpeech: 'noun',
    definition: 'An act of traveling from one place to another, or a process of growth.',
    example: 'Learning a language is a rewarding journey.',
    persian: ['سفر', 'مسیر'],
  },
  patience: {
    ipa: '/ˈpeɪʃns/',
    partOfSpeech: 'noun',
    definition: 'The capacity to accept delay or difficulty without becoming anxious.',
    example: 'Patience turns small steps into lasting fluency.',
    persian: ['صبر', 'شکیبایی'],
  },
  desert: {
    ipa: '/ˈdezərt/',
    partOfSpeech: 'noun',
    definition: 'A dry, barren area of land, especially one covered with sand.',
    example: 'The desert taught him to listen to silence.',
    persian: ['صحرا', 'بیابان'],
  },
  language: {
    ipa: '/ˈlæŋɡwɪdʒ/',
    partOfSpeech: 'noun',
    definition: 'The method of human communication using spoken or written words.',
    example: 'Learn language through stories rather than isolated rules.',
    persian: ['زبان'],
  },
  attention: {
    ipa: '/əˈtenʃn/',
    partOfSpeech: 'noun',
    definition: 'Notice taken of someone or something; mental concentration.',
    example: 'Guard your attention as carefully as your time.',
    persian: ['توجه', 'تمرکز'],
  },
  memory: {
    ipa: '/ˈmeməri/',
    partOfSpeech: 'noun',
    definition: 'The faculty by which the mind stores and remembers information.',
    example: 'Stories stay in memory far longer than word lists.',
    persian: ['حافظه', 'خاطره'],
  },
  progress: {
    ipa: '/ˈprəʊɡres/',
    partOfSpeech: 'noun',
    definition: 'Forward movement toward a goal or higher level of skill.',
    example: 'Track your listening and reading progress separately.',
    persian: ['پیشرفت', 'رشد'],
  },
};

const DICTIONARY_CACHE_KEY = 'learningo_dict_cache_v1';

function getCache(): Record<string, DictionaryResult> {
  try {
    const raw = localStorage.getItem(DICTIONARY_CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCache(word: string, result: DictionaryResult) {
  try {
    const cache = getCache();
    cache[word] = result;
    localStorage.setItem(DICTIONARY_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota errors
  }
}

export function cleanWord(raw: string): string {
  return raw.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, '').toLowerCase();
}

export async function lookupEnglishWord(rawWord: string): Promise<DictionaryResult> {
  const word = cleanWord(rawWord);
  if (!word) {
    return {
      word: rawWord,
      ipa: '',
      partOfSpeech: 'word',
      definition: 'Select an English word to view its meaning.',
      persian: ['لطفاً یک واژه انگلیسی انتخاب کنید'],
      source: 'local',
    };
  }

  const cache = getCache();
  if (cache[word]) {
    return cache[word];
  }

  const local = PERSIAN_DICTIONARY[word] || PERSIAN_DICTIONARY[word.replace(/(s|ed|ing)$/, '')];

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, {
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (res.ok) {
      const data = await res.json();
      const first = Array.isArray(data) ? data[0] : null;
      const phoneticObj = first?.phonetics?.find((p: { text?: string; audio?: string }) => p.audio || p.text);
      const audioObj = first?.phonetics?.find((p: { audio?: string }) => p.audio);
      const meaning = first?.meanings?.[0];
      const def = meaning?.definitions?.[0];

      const result: DictionaryResult = {
        word: first?.word || word,
        ipa: first?.phonetic || phoneticObj?.text || local?.ipa || '',
        partOfSpeech: meaning?.partOfSpeech || local?.partOfSpeech || 'noun',
        definition: def?.definition || local?.definition || 'English vocabulary term.',
        example: def?.example || local?.example,
        audioUrl: audioObj?.audio || undefined,
        persian: local?.persian || ['معنی فارسی در حال تکمیل (از دیکشنری انگلیسی استفاده کنید)'],
        source: 'api',
      };
      saveCache(word, result);
      return result;
    }
  } catch {
    // Offline or API rate limit — fall back gracefully to local dictionary
  }

  if (local) {
    const fallback: DictionaryResult = {
      word,
      ipa: local.ipa,
      partOfSpeech: local.partOfSpeech,
      definition: local.definition,
      example: local.example,
      persian: local.persian,
      source: 'local',
    };
    saveCache(word, fallback);
    return fallback;
  }

  return {
    word,
    ipa: `/${word}/`,
    partOfSpeech: 'word',
    definition: `Common English word used in context ("${word}").`,
    persian: ['ترجمه فارسی برای این واژه ثبت نشده است'],
    source: 'local',
  };
}

export function speakPronunciation(word: string, audioUrl?: string) {
  if (audioUrl) {
    const audio = new Audio(audioUrl);
    audio.play().catch(() => speakViaSynthesis(word));
    return;
  }
  speakViaSynthesis(word);
}

function speakViaSynthesis(text: string) {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  }
}
