# Learningo — Learn English. Learn Something New.

MVP web platform for **Learningo**, an English-learning platform for Persian-speaking learners combining simplified nonfiction book summaries, studio audiobooks, bilingual English–Persian teaching lessons, interactive tap-to-translate transcripts, exercises, and a full Admin CMS.

## Live Demo

- **Public Demo URL:** `https://hamidrezaashkiyan.github.io/learningo/`
- **Routes:**
  - `/` — Marketing Landing Page with live tap-to-translate demo, CEFR catalog filter, and Iranian Toman subscription plans
  - `/signin` — Iranian SMS OTP & Google Sign In (+ one-click Demo Learner / Admin shortcuts)
  - `/app` — Mobile Web App (`Library`, `Audiobooks`, `Books`, `Profile`) sharing one `MobileAppShell` and persistent `AudioPlayerContext`
  - `/app/books/:id` — 4-Pillar Book Learning Studio (**LISTEN**, **READ + Persian Dictionary**, **LEARN Bilingual EN+FA**, **PRACTICE Quizzes**)
  - `/admin` — Admin Panel (`Overview`, `Books & Audio`, `Add/Edit Title`, `Learners`, `Subscriptions`, `Settings`) sharing one persistent `256px` sidebar shell

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, React Router 7, Tailwind CSS 3 (exact Learningo Design System tokens: `#002B6B` Navy, `#00B29D` Teal, `Source Serif 4`, `Instrument Sans`, `Vazirmatn`, `Source Code Pro`)
- **Backend API:** Express 5 REST API (`server/index.mjs`) with JSON persistence (`server/data/db.json`) + automatic `localStorage` demo adapter when hosted statically on GitHub Pages
- **Interactive Dictionary:** Free Dictionary API (`dictionaryapi.dev`) + built-in RTL Persian translation glossary + local cache

## Quick Start

### macOS / Linux
```bash
chmod +x start.sh
./start.sh
```

### Windows (PowerShell 7)
```powershell
pwsh ./start.ps1
```

Or run manually:
```bash
npm install
npm run dev
```

- Web App: `http://localhost:5173`
- REST API: `http://localhost:3001/api/health`

## Scripts

- `npm run dev` — Run Express API and Vite frontend concurrently
- `npm run build` — Type-check and build production bundle
- `npm run build:pages` — Build with GitHub Pages base path (`/learningo/`)
- `npm test` — Run Vitest unit & API adapter tests
