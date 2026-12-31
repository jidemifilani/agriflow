# AgriFlow 🌾

Full-stack agriculture & farm-product-processing platform — a marketplace and
operations dashboard connecting Nigerian farms, processors, and buyers.

**Live demo:** https://agriflow-drab.vercel.app

> ⚠️ This is a **demo build**. Data lives in memory (no database yet), so
> anything you create resets on redeploy. See [Roadmap](#roadmap).

---

## Stack

- **Next.js 16.4.5** (App Router, React Server Components) · **React 19.3.1** · **TypeScript 5.9** (`strict`)
- **Tailwind CSS 4** — CSS-first `@theme`, OKLCH design tokens, no `tailwind.config` colors
- **Radix UI** primitives wrapped in `components/ui/*` · **Lucide** icons · **Recharts** dashboards
- **Zod** validation shared client/server
- HMAC-signed stateless admin sessions (`lib/auth.ts`), no DB dependency
- Design language: "Year 2036" holo-glass aesthetic, dark-first, reduced-motion aware

## Features

- **Marketplace & catalogue** — products with detail pages, unique imagery, ₦ pricing
- **Farms directory** — farm profiles with detail pages
- **Operations** — dashboard (Recharts), orders, inventory, processing, weather
- **Content** — blog with per-post pages, pricing, about, FAQ, contact
- **Auth** — login / register, HMAC session cookie, redirect-protected `/admin`
- **Admin panel** — manage products, orders, farms, and messages
- **API route handlers** — auth, products, orders, farms, contact, newsletter, quote
- **Polish** — autoplay/swipe hero slider, loading skeletons, custom 404, `sitemap.ts` + `robots.ts`

## Getting started

```bash
pnpm install
cp .env.example .env.local   # optional locally; see Environment below
pnpm dev                     # http://localhost:3000
```

Other scripts:

```bash
pnpm build    # production build
pnpm start    # serve the production build
pnpm lint     # eslint
```

## Environment

Copy `.env.example` to `.env.local`. All values are optional for local
development (sensible dev defaults are used), but `SESSION_SECRET` is
**required in production** — the app refuses to start without it.

| Variable         | Required         | Purpose                                                        |
| ---------------- | ---------------- | -------------------------------------------------------------- |
| `SESSION_SECRET` | prod only        | Signs the admin session cookie. `openssl rand -base64 32`      |
| `ADMIN_EMAIL`    | no               | Demo admin login (defaults to the public demo value)           |
| `ADMIN_PASSWORD` | no               | Demo admin password (defaults to the public demo value)        |

`.env*` files are gitignored and never committed.

## Demo admin login

The sign-in page displays these publicly — the admin panel is read-only demo data:

- **Email:** `admin@agriflow.com`
- **Password:** `AgriFlow@2026`

Override them with `ADMIN_EMAIL` / `ADMIN_PASSWORD` to lock the panel to your account.

## Deployment

Deployed on Vercel. Set `SESSION_SECRET` in the project's environment
variables, then:

```bash
vercel --prod
```

## Roadmap

- [ ] Prisma + PostgreSQL (Neon) to replace the in-memory data layer
- [ ] DB-backed users with bcrypt + opaque sessions, RBAC, audit log
- [ ] CSRF protection, rate limiting, login lockout (per `CLAUDE.md`)
- [ ] Vitest + Playwright coverage
