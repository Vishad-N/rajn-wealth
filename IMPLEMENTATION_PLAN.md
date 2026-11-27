# Rajn Wealth: Implementation Plan

Next.js frontend on **Vercel**, NestJS API on **Render**, PostgreSQL on **Neon**.
Theme: `waterline-fx.html`. Backend behaviour: `strata-landing/backend`.

## 1. Goal and definition of done

Rajn Wealth is the Waterline FX design under a new name, with every backend feature strata-landing has.
A feature is done when it works against the real API, works at 360px width, enforces access on the server,
and shows no `[bracketed]` placeholder or invented fact.

## 2. Decisions

| Topic | Decision | Why |
|---|---|---|
| Repo shape | `rajn-wealth/backend` and `rajn-wealth/frontend` | Render and Vercel each get their own root directory |
| Backend | Fork of strata's NestJS 11 + Prisma 6 API, same routes and schema | Same behaviour, no rewrite risk on payments and access control |
| Database | New, empty database and new secrets | Nothing is shared with strata |
| Brand data | Seed migrations `0011` (testimonials) and `0014` (referral links) are emptied | They belong to another business |
| "1% Club" | Shown to users as **Inner Circle**. Internal names (`clubOnly`, `CLUB`) unchanged | Rebrand without a schema change |
| Landing page | HTML markup as React, its scripts as isolated client modules with cleanup | Keeps canvas and SVG behaviour exact; no per-frame React renders |
| App pages | strata's React pages ported into Next.js, re-themed through CSS tokens | Lowest-risk route to parity |
| Auth | Bearer JWT held in the browser (as strata) | Same API contract. Signed-in pages render on the client only |
| Contact | No backend endpoint (strata has none). The form opens the visitor's email app; WhatsApp/Telegram links when configured | A form must never claim to have sent something it did not |
| Missing trader details | Set in `NEXT_PUBLIC_*` variables; the matching text is neutral or hidden until set | Never invent a name, licence or result |

## 3. Design system (from the HTML)

- **Colour:** daylight `#f2f4fb`, night `#081037`, water blue `#2b41f0` (data), buoy orange `#ff5a1f` (always "your order"), up `#06734f`, down `#b92d26`. Dark sections use their own up/down tints.
- **Type:** Anybody (variable width, display) and Schibsted Grotesk (body), loaded with `next/font`. Tabular numbers for every figure.
- **Shape:** radius 10px controls, 22px cards.
- **Signature elements:** liquid-fill buttons, sliding segmented controls, chart-shaped section seams, drifting section backgrounds, footer tide.
- **Principles:** one meaning per colour; visible focus (3px orange); `prefers-reduced-motion` honoured; keyboard-operable sliders and planner lines; state never shown by colour alone.

## 4. Architecture

```
Browser ── Vercel (Next.js App Router)
   │            static landing + legal pages, client-rendered app pages
   └── HTTPS + Bearer JWT ──► Render (NestJS /api/v1)
                                 ├── Neon PostgreSQL (pooled; direct URL for migrations)
                                 ├── Cloudinary or S3 bucket (PDFs, page images, uploads)
                                 ├── Razorpay (orders + signed webhook)
                                 └── Telegram Bot API (optional)
```

## 5. Route and feature parity

| Feature | strata route | Rajn Wealth route | API prefix | Phase |
|---|---|---|---|---|
| Landing: planner, sessions, market, calendar, risk, expectancy, learn, FAQ | `/` | `/` | none | 1 |
| Testimonials and profit shots (hidden when empty) | `/` | `/` | `testimonials`, `profit-shots` | 1 |
| Trading platforms (hidden when empty) | `/` | `/` | `platforms`, `go/:slug` | 1 |
| Register, log in, log out | `/login` | `/login` | `auth` | 2 |
| Protected book library and reader | `/read/books` | `/read/books` | `reading` | 2 |
| Courses, lessons, activation, Razorpay | `/courses/*` | `/courses/*` | `courses`, `learn` | 2 |
| 1:1 mentorship (manual USDT TRC20) | `/mentorship` | `/mentorship` | `mentorship` | 2 |
| Inner Circle | `/1-percent-club` | `/inner-circle` | `pricing` | 2 |
| Programme enrolment (free approval or Razorpay, Telegram) | landing button | `/programme` | `enrollment`, `pricing` | 2 |
| Webinar registration | `/tt-1/` | `/webinar` | `webinar` | 2 |
| Gallery | `/gallery` | `/gallery` | `gallery` | 2 |
| Contact | `/contact` | `/#contact` | none | 1 |
| Admin: reading, payments, platforms, pricing, content, enrolments, webinar | `/admin/reading` | `/admin/reading` | `admin/*` | 3 |
| Admin: courses and course editor | `/admin/courses/*` | `/admin/courses/*` | `admin/courses` | 3 |
| Privacy, terms, refunds, risk disclosure | 4 pages | same paths | none | 4 |

Not carried over, because they are strata's marketing content and not backend features: mentor biography,
curriculum sales sections, travel photos, market-news page, the `tt-1` masterclass design (its registration
function lives on at `/webinar`).

## 6. Phases

**Phase 0: Backend fork.** Copy source without `.env`, `dist`, history. Rebrand strings. Empty brand seeds.
Add `render.yaml`. *Verify:* `npm run build`, then the strata e2e suites against embedded Postgres.

**Phase 1: Public site.** Theme, fonts, landing sections, live API sections, SEO metadata.
*Verify:* `next build`; planner, calculators and simulator work; no console errors; 360px has no sideways scroll.

**Phase 2: Member features.** API client, auth context, feature pages.
*Verify:* register, log in, open each page against the local API.

**Phase 3: Admin.** Port the admin tabs and course editor.
*Verify:* the admin can create a task, a course and a platform; a normal user gets 403 from `admin/*`.

**Phase 4: Legal and launch.** Draft legal pages, environment setup, deploy, smoke test.

### Build status (27 Nov 2026)

Phases 0 to 3 are built; phase 4 has draft legal pages only. **Nothing is deployed.**

- **Passed:** backend build; 45 end-to-end, 15 platform, 16 payment and 3 test-mode checks (the platform and
  test-mode suites needed a phone number added to their test users); 5 calculator tests; `next build`.
- **Checked in a browser against a local API and database:** landing page at desktop and 375px, leaving and
  returning to it, admin login, all 13 admin tabs, course editor, task approval through to the protected reader,
  webinar registration, platform card on the landing page.
- **Not tested:** real Razorpay, Telegram, Cloudinary or Vimeo; the mentorship payment form with a wallet set;
  the lesson player with a video; keyboard-only and reduced-motion use; the calculators side by side with the original HTML.
- **Dependencies:** the frontend audit reports none. The backend still reports 4 high advisories through Prisma 6
  (`deepmerge-ts`, `effect`); clearing them means upgrading to Prisma 7, a breaking change.

## 7. Deploy

### 7.1 Database (Neon)
Create a project. Copy the **pooled** URL to `DATABASE_URL` and the **direct** URL to `DATABASE_URL_UNPOOLED`.

### 7.2 Backend (Render)
New → Blueprint → this repo (`render.yaml`; root directory `backend`). Health check `/api/v1/health/live`.

| Variable | Needed | Notes |
|---|---|---|
| `DATABASE_URL`, `DATABASE_URL_UNPOOLED` | yes | from Neon |
| `JWT_SECRET` | yes | new random value, 32+ characters |
| `FRONTEND_URL` | yes | exact Vercel and custom origins, comma-separated, no trailing slash |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | yes | first admin; use a long unique password |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (or S3 `STORAGE_*`) | yes | Render's disk is wiped on every deploy |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | for payments | webhook `POST <API>/api/v1/enrollment/webhook`; events `payment.captured`, `order.paid`, `refund.processed`; auto-capture on |
| `MENTORSHIP_PRICE_USDT`, `MENTORSHIP_WALLET_ADDRESS` | for mentorship | your own TRC20 wallet |
| `TELEGRAM_URL`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_BOT_USERNAME`, `TELEGRAM_CHANNEL_ID`, `TELEGRAM_WEBHOOK_URL`, `TELEGRAM_WEBHOOK_SECRET` | optional | your own bot and channel |

### 7.3 Frontend (Vercel)
Import the repo, set **Root Directory** to `frontend` (framework: Next.js). Set `NEXT_PUBLIC_API_URL`
(`https://<service>.onrender.com/api/v1`) and `NEXT_PUBLIC_SITE_URL`. Optional site details are listed in
`frontend/.env.example`. `NEXT_PUBLIC_*` values are public and fixed at build time: redeploy after changing one,
and never put a secret in one.

### 7.4 Order
1. Neon. 2. Render. 3. Vercel with the Render URL. 4. Put the Vercel origin in `FRONTEND_URL` and redeploy Render.
5. Razorpay and Telegram webhooks. 6. Smoke test: register, admin login, upload a book, approve a task, read a page, test-mode payment.

## 8. Test and acceptance checklist

- [ ] Backend e2e, platform and payment unit suites pass.
- [ ] Every `admin/*` route returns 401 without a token and 403 for a normal user.
- [ ] A book page is refused without approval, without a session header, and after the session is replaced.
- [ ] Razorpay webhook: bad signature rejected; replayed event does not grant twice; refund ends access.
- [ ] A reused USDT transaction hash is refused.
- [ ] Calculators match the original HTML (USD/JPY, USD-base pairs, lot rounding down, zero stop).
- [ ] Calendar hides past events and says when its data runs out.
- [ ] Keyboard-only use of planner, calculators and forms; reduced motion respected.

## 9. Risks and open items (owner decisions before launch)

| Risk | Action |
|---|---|
| **Legal:** Indian residents may trade forex only through authorised platforms (RBI). Selling forex education, USDT payments, referral links to offshore brokers and published profit screenshots may all be restricted | Get legal advice before taking money or publishing referral links |
| Razorpay may not accept this business category | Confirm with Razorpay before building a launch plan on it |
| MuPDF (the PDF renderer) is AGPL-licensed | Open the source, buy a commercial licence, or replace it |
| Render free tier sleeps: slow first request, late webhooks, little memory for large PDFs | Use an always-on paid instance before taking real payments |
| Login token is readable by scripts in the page | Keep third-party scripts to Razorpay and Vimeo; add a Content-Security-Policy |
| Rate limits live in memory | Keep one API instance |
| Rates and calendar are fixed data (as of 25 Nov 2026) | Name an owner; update `frontend/src/data/market.ts` monthly |
| Policy rates, events and BIS figures come from the HTML concept and were not independently re-checked | Verify against the linked sources before launch |
| Legal pages are drafts | Have them reviewed |

### Needed from the owner
Trader name, city, start year, pairs, timeframes, style, holding time, licence number (or "none held"),
broker and affiliations, contact email and socials, what is offered and at what fee, domain, wallet,
Razorpay account, storage account, Telegram channel.
