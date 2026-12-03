import React, { createContext, useContext, useState } from 'react';
import type { BookProgress, DictionaryResult, SavedWord } from '../types/domain';

const PROGRESS_KEY = 'learningo_progress_v1';
const VOCAB_KEY = 'learningo_vocab_v1';
const PREFS_KEY = 'learningo_prefs_v1';

const INITIAL_PROGRESS: Record<string, BookProgress> = {
  'atomic-habits': {
    bookId: 'atomic-habits',
    audioPercent: 64,
    audioPositionSeconds: 115,
    transcriptPercent: 80,
    teachingPercent: 40,
    teachingPositionSeconds: 60,
    exercisesPercent: 67,
    lastQuizScore: 67,
    lastUpdatedAt: '2026-12-03',
  },
  'the-little-prince': {
    bookId: 'the-little-prince',
    audioPercent: 100,
    audioPositionSeconds: 140,
    transcriptPercent: 100,
    teachingPercent: 85,
    teachingPositionSeconds: 102,
    exercisesPercent: 100,
    lastQuizScore: 100,
    lastUpdatedAt: '2026-12-01',
  },
};

const INITIAL_SAVED_WORDS: SavedWord[] = [
  {
    word: 'compound',
    ipa: '/kəmˈpaʊnd/',
    partOfSpeech: 'verb',
    definition: 'To grow rapidly as small gains build on top of previous gains.',
    persian: ['مرکب شدن', 'انباشته شدن', 'چند برابر شدن'],
    example: 'Improving by one percent each day will compound over a year.',
    bookTitle: 'Atomic Habits',
    savedAt: '2026-12-02',
  },
  {
    word: 'accident',
    ipa: '/ˈæksɪdənt/',
    partOfSpeech: 'noun',
    definition: 'An unexpected event that happens by chance, without deliberate planning.',
    persian: ['تصادف', 'اتفاق', 'حادثه'],
    example: 'Great habits are rarely built by accident.',
    bookTitle: 'Atomic Habits',
    savedAt: '2026-12-02',
  },
  {
    word: 'essential',
    ipa: '/ɪˈsenʃl/',
    partOfSpeech: 'adjective',
    definition: 'Absolutely necessary; extremely important.',
    persian: ['ضروری', 'بنیادی', 'اصلی'],
    example: 'What is essential is invisible to the eye.',
    bookTitle: 'The Little Prince',
    savedAt: '2026-12-01',
  },
];

interface UserPrefs {
  dailyGoalMinutes: number;
  offlineBookIds: string[];
}

const INITIAL_PREFS: UserPrefs = {
  dailyGoalMinutes: 20,
  offlineBookIds: ['atomic-habits', 'the-little-prince'],
};

interface LearningProgressContextValue {
  progressMap: Record<string, BookProgress>;
  savedWords: SavedWord[];
  prefs: UserPrefs;
  getBookProgress: (bookId: string) => BookProgress;
  updateBookProgress: (bookId: string, patch: Partial<BookProgress>) => void;
  saveWord: (entry: DictionaryResult, bookTitle?: string) => void;
  removeWord: (word: string) => void;
  isWordSaved: (word: string) => boolean;
  setDailyGoalMinutes: (minutes: number) => void;
  toggleOfflineBook: (bookId: string) => void;
}

const LearningProgressContext = createContext<LearningProgressContextValue | null>(null);

export function LearningProgressProvider({ children }: { children: React.ReactNode }) {
  const [progressMap, setProgressMap] = useState<Record<string, BookProgress>>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      return raw ? JSON.parse(raw) : INITIAL_PROGRESS;
    } catch {
      return INITIAL_PROGRESS;
    }
  });

  const [savedWords, setSavedWords] = useState<SavedWord[]>(() => {
    try {
      const raw = localStorage.getItem(VOCAB_KEY);
      return raw ? JSON.parse(raw) : INITIAL_SAVED_WORDS;
    } catch {
      return INITIAL_SAVED_WORDS;
    }
  });

  const [prefs, setPrefs] = useState<UserPrefs>(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      return raw ? JSON.parse(raw) : INITIAL_PREFS;
    } catch {
      return INITIAL_PREFS;
    }
  });

  const getBookProgress = (bookId: string): BookProgress => {
    return (
      progressMap[bookId] || {
        bookId,
        audioPercent: 0,
        audioPositionSeconds: 0,
        transcriptPercent: 0,
        teachingPercent: 0,
        teachingPositionSeconds: 0,
        exercisesPercent: 0,
        lastUpdatedAt: new Date().toISOString().slice(0, 10),
      }
    );
  };

  const updateBookProgress = (bookId: string, patch: Partial<BookProgress>) => {
    setProgressMap((prev) => {
      const existing = prev[bookId] || {
        bookId,
        audioPercent: 0,
        audioPositionSeconds: 0,
        transcriptPercent: 0,
        teachingPercent: 0,
        teachingPositionSeconds: 0,
        exercisesPercent: 0,
        lastUpdatedAt: new Date().toISOString().slice(0, 10),
      };
      const next = {
        ...prev,
        [bookId]: {
          ...existing,
          ...patch,
          lastUpdatedAt: new Date().toISOString().slice(0, 10),
        },
      };
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const saveWord = (entry: DictionaryResult, bookTitle?: string) => {
    setSavedWords((prev) => {
      const normalized = entry.word.toLowerCase();
      if (prev.some((w) => w.word.toLowerCase() === normalized)) return prev;
      const next: SavedWord[] = [
        {
          word: entry.word,
          ipa: entry.ipa,
          partOfSpeech: entry.partOfSpeech,
          definition: entry.definition,
          persian: entry.persian,
          example: entry.example,
          audioUrl: entry.audioUrl,
          bookTitle,
          savedAt: new Date().toISOString().slice(0, 10),
        },
        ...prev,
      ];
      try {
        localStorage.setItem(VOCAB_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const removeWord = (word: string) => {
    setSavedWords((prev) => {
      const next = prev.filter((w) => w.word.toLowerCase() !== word.toLowerCase());
      try {
        localStorage.setItem(VOCAB_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const isWordSaved = (word: string) =>
    savedWords.some((w) => w.word.toLowerCase() === word.toLowerCase());

  const setDailyGoalMinutes = (minutes: number) => {
    setPrefs((prev) => {
      const next = { ...prev, dailyGoalMinutes: minutes };
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleOfflineBook = (bookId: string) => {
    setPrefs((prev) => {
      const exists = prev.offlineBookIds.includes(bookId);
      const nextIds = exists
        ? prev.offlineBookIds.filter((id) => id !== bookId)
        : [...prev.offlineBookIds, bookId];
      const next = { ...prev, offlineBookIds: nextIds };
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <LearningProgressContext.Provider
      value={{
        progressMap,
        savedWords,
        prefs,
        getBookProgress,
        updateBookProgress,
        saveWord,
        removeWord,
        isWordSaved,
        setDailyGoalMinutes,
        toggleOfflineBook,
      }}
    >
      {children}
    </LearningProgressContext.Provider>
  );
}

export function useLearningProgress() {
  const ctx = useContext(LearningProgressContext);
  if (!ctx) throw new Error('useLearningProgress must be used within LearningProgressProvider');
  return ctx;
}
