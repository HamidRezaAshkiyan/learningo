import {
  SEED_BOOKS,
  SEED_LEARNERS,
  SEED_PLANS,
  SEED_SETTINGS,
  SEED_TRANSACTIONS,
} from '../data/seed';
import type {
  ContentItem,
  Learner,
  PlatformSettings,
  SubscriptionPlan,
  Transaction,
} from '../types/domain';

const STORAGE_KEY = 'learningo_demo_db_v2';

interface DemoDb {
  books: ContentItem[];
  learners: Learner[];
  plans: SubscriptionPlan[];
  transactions: Transaction[];
  settings: PlatformSettings;
}

function loadDb(): DemoDb {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as DemoDb;
    }
  } catch {
    // Fallback to seed
  }
  const seeded: DemoDb = {
    books: structuredClone(SEED_BOOKS),
    learners: structuredClone(SEED_LEARNERS),
    plans: structuredClone(SEED_PLANS),
    transactions: structuredClone(SEED_TRANSACTIONS),
    settings: structuredClone(SEED_SETTINGS),
  };
  saveDb(seeded);
  return seeded;
}

function saveDb(db: DemoDb) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage errors
  }
}

export const mockAdapter = {
  getBooks(): ContentItem[] {
    return loadDb().books;
  },
  getBook(id: string): ContentItem | undefined {
    return loadDb().books.find((b) => b.id === id || b.slug === id);
  },
  createBook(payload: Partial<ContentItem>): ContentItem {
    const db = loadDb();
    const slug = (payload.title || 'untitled')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const id = payload.id || `${slug}-${Date.now().toString(36)}`;
    const newBook: ContentItem = {
      contentType: 'book_summary',
      title: 'Untitled',
      author: 'Learningo Editorial',
      category: 'Personal Development',
      level: 'B1',
      description: '',
      coverGradient: ['#002B6B', '#006B5D'],
      coverAccent: '#6EF5DE',
      hasAudio: true,
      hasEbook: true,
      hasBilingualTeaching: true,
      hasExercises: true,
      audioDuration: '2h 00m',
      audioDurationSeconds: 150,
      bilingualDuration: '45m',
      bilingualDurationSeconds: 120,
      readingMinutes: 15,
      pages: 120,
      chaptersCount: payload.chapters?.length || 1,
      isFreePreview: false,
      isFeatured: false,
      status: 'published',
      readersCount: 0,
      rating: 5.0,
      createdAt: new Date().toISOString().slice(0, 10),
      chapters: [],
      exercises: [],
      ...payload,
      id,
      slug,
    };
    db.books.unshift(newBook);
    saveDb(db);
    return newBook;
  },
  updateBook(id: string, patch: Partial<ContentItem>): ContentItem {
    const db = loadDb();
    const idx = db.books.findIndex((b) => b.id === id);
    if (idx === -1) throw new Error('Title not found');
    db.books[idx] = { ...db.books[idx], ...patch, id };
    saveDb(db);
    return db.books[idx];
  },
  archiveBook(id: string): ContentItem {
    return this.updateBook(id, { status: 'archived' });
  },
  getLearners(): Learner[] {
    return loadDb().learners;
  },
  updateLearner(id: string, patch: Partial<Learner>): Learner {
    const db = loadDb();
    const idx = db.learners.findIndex((l) => l.id === id);
    if (idx === -1) throw new Error('Learner not found');
    db.learners[idx] = { ...db.learners[idx], ...patch, id };
    saveDb(db);
    return db.learners[idx];
  },
  getSubscriptions(): { plans: SubscriptionPlan[]; transactions: Transaction[] } {
    const db = loadDb();
    return { plans: db.plans, transactions: db.transactions };
  },
  updatePlan(id: string, patch: Partial<SubscriptionPlan>): SubscriptionPlan {
    const db = loadDb();
    const idx = db.plans.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error('Plan not found');
    db.plans[idx] = { ...db.plans[idx], ...patch, id };
    saveDb(db);
    return db.plans[idx];
  },
  getSettings(): PlatformSettings {
    return loadDb().settings;
  },
  updateSettings(patch: Partial<PlatformSettings>): PlatformSettings {
    const db = loadDb();
    db.settings = { ...db.settings, ...patch };
    saveDb(db);
    return db.settings;
  },
  resetDemo() {
    localStorage.removeItem(STORAGE_KEY);
  },
};
