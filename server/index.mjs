import express from 'express';
import cors from 'cors';
import { readDb, writeDb } from './store.mjs';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'learningo-api', timestamp: new Date().toISOString() });
  });

  // --- Books / Content Items ---
  app.get('/api/books', (_req, res) => {
    const db = readDb();
    res.json(db.books);
  });

  app.get('/api/books/:id', (req, res) => {
    const db = readDb();
    const book = db.books.find((b) => b.id === req.params.id || b.slug === req.params.id);
    if (!book) return res.status(404).json({ error: 'Title not found' });
    res.json(book);
  });

  app.post('/api/books', (req, res) => {
    const db = readDb();
    const payload = req.body || {};
    const slug = (payload.title || 'untitled')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const id = payload.id || `${slug}-${Date.now().toString(36)}`;
    const newBook = {
      contentType: 'book_summary',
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
    writeDb(db);
    res.status(201).json(newBook);
  });

  app.put('/api/books/:id', (req, res) => {
    const db = readDb();
    const idx = db.books.findIndex((b) => b.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Title not found' });
    db.books[idx] = { ...db.books[idx], ...req.body, id: req.params.id };
    writeDb(db);
    res.json(db.books[idx]);
  });

  app.delete('/api/books/:id', (req, res) => {
    const db = readDb();
    const idx = db.books.findIndex((b) => b.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Title not found' });
    db.books[idx].status = 'archived';
    writeDb(db);
    res.json(db.books[idx]);
  });

  // --- Learners ---
  app.get('/api/learners', (_req, res) => {
    const db = readDb();
    res.json(db.learners);
  });

  app.patch('/api/learners/:id', (req, res) => {
    const db = readDb();
    const idx = db.learners.findIndex((l) => l.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Learner not found' });
    db.learners[idx] = { ...db.learners[idx], ...req.body, id: req.params.id };
    writeDb(db);
    res.json(db.learners[idx]);
  });

  // --- Subscriptions ---
  app.get('/api/subscriptions', (_req, res) => {
    const db = readDb();
    res.json({ plans: db.plans, transactions: db.transactions });
  });

  app.put('/api/subscriptions/plans/:id', (req, res) => {
    const db = readDb();
    const idx = db.plans.findIndex((p) => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Plan not found' });
    db.plans[idx] = { ...db.plans[idx], ...req.body, id: req.params.id };
    writeDb(db);
    res.json(db.plans[idx]);
  });

  // --- Settings ---
  app.get('/api/settings', (_req, res) => {
    const db = readDb();
    res.json(db.settings);
  });

  app.put('/api/settings', (req, res) => {
    const db = readDb();
    db.settings = { ...db.settings, ...req.body };
    writeDb(db);
    res.json(db.settings);
  });

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const PORT = process.env.PORT || 3001;
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Learningo REST API listening on http://localhost:${PORT}`);
  });
}
