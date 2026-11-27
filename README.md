# Rajn Wealth

| Folder | What it is | Deploys to |
|---|---|---|
| `frontend/` | Next.js 16 (App Router) | Vercel (root directory `frontend`) |
| `backend/` | NestJS 11 + Prisma 6 + PostgreSQL | Render (`render.yaml`) |

Architecture, deployment steps, environment variables and open launch items: [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md).

## Run locally

Backend (needs PostgreSQL):

```bash
cd backend
cp .env.example .env   # set DATABASE_URL, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD; set FRONTEND_URL=http://localhost:3001
npm install
npx prisma migrate deploy
npm run build
npm run start:prod     # http://localhost:3000/api/v1/health
```

Frontend:

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev            # http://localhost:3001
```

If port 3000 is taken, set `PORT` for the API and match it in `NEXT_PUBLIC_API_URL`.

## Quick local preview (no PostgreSQL install needed)

After `npm install` in both folders and `npm run build` in `backend/`, set
`NEXT_PUBLIC_API_URL=http://localhost:3100/api/v1` in `frontend/.env.local` and run `npm run build` in `frontend/`.
Then, from the repository root, use two terminals:

```bash
node scripts/local-api.mjs        # temporary database + API on :3100; prints the admin sign-in
npm --prefix frontend run start   # site on http://localhost:3001
```

The database is temporary: everything is erased when the API stops.

## Checks

```bash
cd backend && npm run build && npm run test:e2e && npm run test:platforms && npm run test:payments && npm run test:testmode
cd frontend && npm test && npm run build
```

## Where to change things

| Change | File or screen |
|---|---|
| Your name, bio, contact details | `NEXT_PUBLIC_*` variables (`frontend/.env.example`) |
| Policy rates, economic calendar, market shares | `frontend/src/data/market.ts` |
| Books, courses, prices, platforms, reviews, gallery, social links | Admin (`/admin/reading`, `/admin/courses`) |
| Theme | `frontend/src/styles/base.css`, `landing.css` (public site), `app.css` (member pages) |
| Legal text | `frontend/src/app/(legal)/` (drafts: have them reviewed) |
