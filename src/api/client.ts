import { mockAdapter } from './mockAdapter';
import type {
  ContentItem,
  Learner,
  PlatformSettings,
  SubscriptionPlan,
  Transaction,
} from '../types/domain';

let apiMode: 'unknown' | 'live' | 'demo' = 'unknown';

async function detectApiMode(): Promise<'live' | 'demo'> {
  if (apiMode !== 'unknown') return apiMode;
  if (typeof window === 'undefined') {
    apiMode = 'demo';
    return apiMode;
  }
  const isLocal =
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  if (!isLocal) {
    apiMode = 'demo';
    return apiMode;
  }
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 900);
    const res = await fetch('/api/health', { signal: controller.signal });
    clearTimeout(t);
    apiMode = res.ok ? 'live' : 'demo';
  } catch {
    apiMode = 'demo';
  }
  return apiMode;
}

export function getApiModeLabel(): string {
  return apiMode === 'live' ? 'REST API (localhost:3001)' : 'Interactive Demo Store';
}

export const api = {
  async getBooks(): Promise<ContentItem[]> {
    if ((await detectApiMode()) === 'live') {
      const res = await fetch('/api/books');
      if (res.ok) return res.json();
    }
    return mockAdapter.getBooks();
  },

  async getBook(id: string): Promise<ContentItem | undefined> {
    if ((await detectApiMode()) === 'live') {
      const res = await fetch(`/api/books/${encodeURIComponent(id)}`);
      if (res.ok) return res.json();
      if (res.status === 404) return undefined;
    }
    return mockAdapter.getBook(id);
  },

  async createBook(payload: Partial<ContentItem>): Promise<ContentItem> {
    if ((await detectApiMode()) === 'live') {
      const res = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) return res.json();
    }
    return mockAdapter.createBook(payload);
  },

  async updateBook(id: string, patch: Partial<ContentItem>): Promise<ContentItem> {
    if ((await detectApiMode()) === 'live') {
      const res = await fetch(`/api/books/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (res.ok) return res.json();
    }
    return mockAdapter.updateBook(id, patch);
  },

  async archiveBook(id: string): Promise<ContentItem> {
    if ((await detectApiMode()) === 'live') {
      const res = await fetch(`/api/books/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) return res.json();
    }
    return mockAdapter.archiveBook(id);
  },

  async getLearners(): Promise<Learner[]> {
    if ((await detectApiMode()) === 'live') {
      const res = await fetch('/api/learners');
      if (res.ok) return res.json();
    }
    return mockAdapter.getLearners();
  },

  async updateLearner(id: string, patch: Partial<Learner>): Promise<Learner> {
    if ((await detectApiMode()) === 'live') {
      const res = await fetch(`/api/learners/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (res.ok) return res.json();
    }
    return mockAdapter.updateLearner(id, patch);
  },

  async getSubscriptions(): Promise<{ plans: SubscriptionPlan[]; transactions: Transaction[] }> {
    if ((await detectApiMode()) === 'live') {
      const res = await fetch('/api/subscriptions');
      if (res.ok) return res.json();
    }
    return mockAdapter.getSubscriptions();
  },

  async updatePlan(id: string, patch: Partial<SubscriptionPlan>): Promise<SubscriptionPlan> {
    if ((await detectApiMode()) === 'live') {
      const res = await fetch(`/api/subscriptions/plans/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (res.ok) return res.json();
    }
    return mockAdapter.updatePlan(id, patch);
  },

  async getSettings(): Promise<PlatformSettings> {
    if ((await detectApiMode()) === 'live') {
      const res = await fetch('/api/settings');
      if (res.ok) return res.json();
    }
    return mockAdapter.getSettings();
  },

  async updateSettings(patch: Partial<PlatformSettings>): Promise<PlatformSettings> {
    if ((await detectApiMode()) === 'live') {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (res.ok) return res.json();
    }
    return mockAdapter.updateSettings(patch);
  },
};
