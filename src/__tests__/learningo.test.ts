import { beforeEach, describe, expect, it } from 'vitest';
import { mockAdapter } from '../api/mockAdapter';
import { cleanWord, PERSIAN_DICTIONARY } from '../data/persianDictionary';
import { formatTime } from '../context/AudioPlayerContext';

// Minimal localStorage shim for Node Vitest environment
const memoryStore = new Map<string, string>();
if (typeof globalThis.localStorage === 'undefined') {
  Object.defineProperty(globalThis, 'localStorage', {
    value: {
      getItem: (k: string) => memoryStore.get(k) ?? null,
      setItem: (k: string, v: string) => memoryStore.set(k, v),
      removeItem: (k: string) => memoryStore.delete(k),
      clear: () => memoryStore.clear(),
    },
  });
}

describe('Learningo MVP Core Logic', () => {
  beforeEach(() => {
    memoryStore.clear();
  });

  it('seeds books, learners, subscriptions, and settings', () => {
    const books = mockAdapter.getBooks();
    expect(books.length).toBeGreaterThanOrEqual(5);
    expect(books.some((b) => b.id === 'atomic-habits')).toBe(true);
    expect(mockAdapter.getLearners().length).toBeGreaterThanOrEqual(5);
    expect(mockAdapter.getSubscriptions().plans.length).toBe(3);
    expect(mockAdapter.getSettings().platformName).toBe('Learningo');
  });

  it('supports Admin CRUD for books, learners, and settings', () => {
    const created = mockAdapter.createBook({
      title: 'Thinking, Fast and Slow',
      author: 'Daniel Kahneman',
      level: 'B2',
      category: 'Psychology',
    });
    expect(created.title).toBe('Thinking, Fast and Slow');
    expect(mockAdapter.getBook(created.id)?.author).toBe('Daniel Kahneman');

    const updated = mockAdapter.updateBook(created.id, { level: 'C1' });
    expect(updated.level).toBe('C1');

    const archived = mockAdapter.archiveBook(created.id);
    expect(archived.status).toBe('archived');

    const learner = mockAdapter.getLearners()[0];
    const toggled = mockAdapter.updateLearner(learner.id, { status: 'inactive' });
    expect(toggled.status).toBe('inactive');

    const nextSettings = mockAdapter.updateSettings({ freeTrialDays: 14 });
    expect(nextSettings.freeTrialDays).toBe(14);
  });

  it('cleans punctuation for clickable transcript words and provides Persian meanings', () => {
    expect(cleanWord('accident.')).toBe('accident');
    expect(cleanWord('"compound,"')).toBe('compound');
    expect(PERSIAN_DICTIONARY.accident.persian).toContain('تصادف');
    expect(PERSIAN_DICTIONARY.achievement.persian).toContain('دستاورد');
  });

  it('formats audio player timestamps cleanly', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(65)).toBe('1:05');
    expect(formatTime(185)).toBe('3:05');
  });
});
