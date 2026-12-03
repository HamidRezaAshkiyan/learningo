# AGENTS.md — Learningo Platform (`learningo`)

## Overview
MVP web application for **Learningo** (`learningoapp.com`) — an English-learning platform for Persian-speaking users featuring simplified nonfiction book summaries, audiobooks, bilingual English–Persian teaching audio, interactive tap-to-translate transcripts, exercises, and an Admin CMS.

## Architecture
- **Frontend (`src/`):** React 19 + TypeScript + Vite + Tailwind CSS v3 + React Router v7.
  - **Design System (`tailwind.config.js`, `index.html`):** Exact Learningo palette (`brand-navy` `#002B6B`, `brand-teal` `#00B29D`, `light-*`/`dark-*` Material surface tokens), fonts (`Source Serif 4`, `Instrument Sans`, `Vazirmatn`, `Source Code Pro`), and spacing tokens. Always use the official Learningo typography wordmark (`public/images/learningo-logo.png`).
  - **Shared Mobile Shell (`src/layouts/MobileAppShell.tsx`):** Wraps `/app`, `/app/audiobooks`, `/app/books`, `/app/books/:id`, `/app/profile` with persistent bottom navigation and floating mini audio player synced to `AudioPlayerContext`.
  - **Shared Admin Shell (`src/layouts/AdminShell.tsx`):** Wraps `/admin/*` with a persistent `256px` left sidebar.
  - **Dual-Mode API (`src/api/client.ts`):** Talks to `server/index.mjs` on `localhost:3001` and falls back to `localStorage`-backed `mockAdapter.ts` on static hosts (GitHub Pages).
- **Backend (`server/`):** Express 5 REST API (`/api/books`, `/api/learners`, `/api/subscriptions`, `/api/settings`) persisted to `server/data/db.json`.
- **Future-Ready Content Model:** `ContentItem` supports `contentType: 'book_summary' | 'course'` so future subject courses reuse the same audio, transcript, dictionary, quiz, and subscription infrastructure.

## Commands
- `npm run dev` — Start API (`:3001`) + Vite (`:5173`)
- `npm run build` — Type-check (`tsc -b --noEmit`) + production build
- `npm run build:pages` — Build for GitHub Pages (`/learningo/`)
- `npm test` — Run Vitest test suite
