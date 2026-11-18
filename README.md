# AJAYVERSE

Spider-Man comic book × PS5 cinematic UI × modern developer portfolio for **Ajay Kumar Naroliya**.

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Motion · React Hook Form + Zod · MongoDB Atlas (Mongoose) · optional Resend email.
One project, one deployment: the backend lives in `src/app/api/*` as serverless route handlers, so there is no separate Express server.

---

## 1. Run it locally

Requires Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local      # then fill in what you need (see below)
npm run dev                     # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

The site runs without any environment variables. Only the contact form needs configuration; until it is configured it tells visitors honestly that the message was **not** sent.

## 2. Environment variables

Copy `.env.example` to `.env.local`. **Never commit `.env.local`** (it is in `.gitignore`). None of these use the `NEXT_PUBLIC_` prefix except the site URL, so no secret reaches the browser.

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | one of Mongo / Resend | Stores contact messages in MongoDB Atlas |
| `RESEND_API_KEY` | optional | Sends you an email for each message |
| `CONTACT_EMAIL` | with Resend | Where notifications are delivered |
| `CONTACT_FROM_EMAIL` | optional | Verified sender, e.g. `AJAYVERSE <contact@yourdomain.com>` (defaults to Resend's test sender) |
| `NEXT_PUBLIC_SITE_URL` | recommended in production | Canonical URL for SEO, sitemap and OG tags |
| `RATE_LIMIT_SALT` | recommended | Random string used to hash IPs for rate limiting |

You need **at least one** of MongoDB or Resend (+ `CONTACT_EMAIL`) for the form to work. Using both is best: the message is stored and you get an email.

### MongoDB Atlas

1. Create a free cluster at <https://www.mongodb.com/atlas>.
2. **Database Access** → add a database user with a strong password.
3. **Network Access** → add `0.0.0.0/0` (Vercel's serverless IPs are not fixed). The database user's password is what protects it.
4. **Connect → Drivers** → copy the connection string, replace `<password>`, and optionally add a database name (`.../ajayverse?retryWrites=true&w=majority`).
5. Paste it into `MONGODB_URI`. Messages go to the `contact_messages` collection.

### Resend (optional)

1. Create an account at <https://resend.com> and generate an API key → `RESEND_API_KEY`.
2. Set `CONTACT_EMAIL` to your inbox.
3. For production, verify a domain in Resend and set `CONTACT_FROM_EMAIL`. Without one, Resend's test sender only delivers to your own account email.

## 3. API routes

| Route | Description |
| --- | --- |
| `GET /api/health` | Liveness plus whether the database/email are *configured* (never exposes credentials, env values or internal errors) |
| `GET /api/meta` | Public site metadata |
| `GET /api/projects` | Project data |
| `POST /api/contact` | Validated, spam-protected contact submission |

`/api/contact` protections: same-origin check, JSON-only, body size limit, Zod validation (server side too), input sanitisation, hidden honeypot field, minimum fill time, link/keyword spam heuristics, in-memory plus MongoDB IP-hash rate limiting (5 per 10 minutes). It returns honest errors: `503 NOT_CONFIGURED`, `502 DELIVERY_FAILED`, `422` field errors, `429` rate limited. Success is only reported when a message was actually stored or emailed.

## 4. Edit your content

All content is in `src/data/` — no component edits needed:

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, role, bio, education, **GitHub / LinkedIn / email**, resume file name |
| `projects.ts` | Projects: links, status, tech, screenshots |
| `skills.ts` | Skill categories |
| `journey.ts` | Journey timeline and **achievements** (empty by default → honest "Mission log: empty" state) |
| `site.ts` | SEO title/description, preloader timing, brand colours |
| `images.ts` | Which image file feeds which slot, with fallbacks |

Buttons and links whose URL isn't set (GitHub, LinkedIn, live demo, repo, resume) are **hidden automatically**. Nothing is invented: statuses, links, achievements and percentages stay empty until you add them.

## 5. Images you should add

Everything works with the supplied images. For the best result drop these files into `public/` (they are picked up automatically, no code change):

| File | Used for |
| --- | --- |
| `public/images/spiderman/hero-spiderman.png` | Hero art (transparent PNG recommended) |
| `public/images/spiderman/spiderman-about.png` | About section art |
| `public/images/spiderman/spiderman-web-shooting.png` | Contact section art |
| `public/images/projects/<slug>.jpg` | Project covers, e.g. `careerpilot-ai.jpg` (placeholders are SVGs until then) |
| `public/resume/ajay-resume.pdf` | Enables the Download Resume button |
| `public/images/og-image.jpg` | Social share card (1200×630) — a default is included |

Only use images you own or are licensed to reuse.

## 6. Push to GitHub

```bash
git init
git add .
git commit -m "AJAYVERSE portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/ajayverse.git
git push -u origin main
```

Check `git status` first: `.env.local` must not be listed.

## 7. Deploy on Vercel

1. Go to <https://vercel.com/new> and import the GitHub repository (framework is detected as Next.js; keep the defaults).
2. Under **Environment Variables**, add `MONGODB_URI`, `RESEND_API_KEY`, `CONTACT_EMAIL`, `CONTACT_FROM_EMAIL`, `RATE_LIMIT_SALT` and `NEXT_PUBLIC_SITE_URL` (your production URL).
3. Deploy. Every push to `main` redeploys automatically.
4. After deploying, open `/api/health` and confirm `database` / `email` read `configured`, then send a test message from the contact form.

## 8. Features checklist

- 7.5 s one-time cinematic preloader with synchronised % and progress bar (respects reduced motion)
- Dark / light / system theme with no flash, logos switch with the theme
- Fixed navbar with active-section highlighting and an accessible mobile menu
- Projects carousel with detail modal (keyboard, focus trap, Esc, ← →)
- Skills filter, scroll-drawn journey timeline, resume summary + PDF download
- Accessible, responsive layout with `prefers-reduced-motion` support
- SEO: metadata, Open Graph, sitemap, robots, icons

## 9. Security notes

- No secrets in client code; server-only env vars; security headers in `next.config.ts`.
- No login or admin system; contact messages are read in MongoDB Atlas / your inbox.
- Never commit `.env`, `.env.local` or `.env.*.local`.
