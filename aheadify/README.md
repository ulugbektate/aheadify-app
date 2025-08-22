# Aheadify (One's English)

MVP exam-prep app with a personalized 30-day roadmap, daily challenges, AI feedback, and leaderboard.

## Tech
- Next.js 14 (App Router, TypeScript)
- Tailwind CSS (dark aesthetic)
- Prisma + SQLite

## Quick Start
1. Install deps:
```
npm install
```
2. Create env:
```
cp .env.example .env
```
3. Init DB and generate client:
```
npx prisma migrate dev --name init
```
4. Seed questions (100 total):
```
npm run prisma:seed
```
5. Dev server:
```
npm run dev
```

## Env
- `NEXT_PUBLIC_BASE_URL`: e.g., http://localhost:3000
- `NEXT_PUBLIC_TELEGRAM_BOT_URL`: payment → Telegram bot/channel
- `DATABASE_URL`: sqlite path

## API Endpoints
- `POST /api/session` → create cookie session by email
- `POST /api/users` → upsert user; `GET /api/users` → leaderboard
- `POST /api/roadmap` → generate 30-day roadmap; `GET /api/roadmap?userId=` → today tasks
- `GET /api/tasks?category=` → 5 quiz questions; `POST /api/tasks` → submit completion (XP)
- `POST /api/feedback` → AI feedback (mock)
- `POST /api/admin/question` → create question

## Notes
- Dark theme colors in `tailwind.config.js`
- Premium button uses `NEXT_PUBLIC_TELEGRAM_BOT_URL`
- Simple session via `POST /api/session` storing httpOnly cookie