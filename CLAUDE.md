@AGENTS.md

# VendorScope

AI intelligence platform for European decision-makers. Rates AI tools against EU regulations (AI Act, GDPR, DORA) with structured scoring for compliance, data sovereignty, multilingual quality, and pricing.

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Database**: PostgreSQL via Prisma 7 (`prisma/schema.prisma`, client generated into `src/generated/prisma`)
- **Styling**: Tailwind CSS v4
- **Fonts**: Merriweather (headings), Source Sans 3 (body) — self-hosted via `next/font/google`
- **AI**: Anthropic Claude API (chat widget, compare matching, dictionary translation)
- **Email**: Resend (magic links, digests)
- **Deployment**: Vercel (crons in `vercel.json`)
- **Node**: v22 via nvm

## Project Structure

```
src/
  proxy.ts           # Next 16 middleware: /admin auth guard + locale routing
  app/
    layout.tsx        # Root layout: metadata, metadataBase, fonts
    globals.css       # Tailwind config, brand tokens, base styles
    [lang]/           # All public pages, locale-prefixed (/en, /fr, /de, /es, /it)
      database/        # AI tools database listing
      systems/[slug]/  # Per-system assessment pages
      regulations/     # Regulatory frameworks (+ [slug] detail)
      compare/         # LLM-assisted comparison (pro feature)
      pricing/ about/ methodology/ reports/ ...
    admin/            # Admin panel (JWT session, force-dynamic, English-only)
    api/              # Route handlers: auth, chat, subscribe, webhooks, admin APIs
  components/         # layout/, home/, ui/, chat/, evidence/, charts/
  lib/                # auth, i18n, queries, rate-limit, chat-guard, ...
  dictionaries/       # 14 locale JSON dictionaries (5 active)
  data/               # Seed scripts + per-locale report JSON (see src/data/SEEDS.md)
```

## Brand & Design

- **Name**: VendorScope
- **Tagline**: AI Intelligence for European Decision-Makers
- **Primary**: EU Blue `#003399`
- **Secondary**: Navy `#0d1b3e`
- **Accent**: Gold `#ffc107` (EU flag gold)
- **Headings**: Merriweather serif
- **Body**: Source Sans 3 sans-serif

## Dev Commands

```bash
# Dev server (uses webpack, not Turbopack, due to nvm PATH issue)
./dev.sh
# Or manually:
export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh" && npm run dev

npm run build    # Production build (runs i18n gate as prebuild; needs DATABASE_URL)
npm run lint     # ESLint (CI enforces --max-warnings 0)
npx tsc --noEmit # Type check (CI enforces)
```

## Conventions

- Server components by default; only use `"use client"` when state/interactivity is needed
- Data lives in Postgres; query via helpers in `src/lib/queries.ts`. `src/data/` holds seed scripts, not a runtime data store
- Use Tailwind utility classes; brand colors defined as CSS custom properties in globals.css
- All public pages should include Header and Footer from layout components
- SEO: pages use `generateMetadata({ params })` with `getPageMetadata(locale, pageKey, path)` from `src/lib/i18n.ts` — the `path` argument emits canonical + hreflang alternates. Do not use `export const metadata` on localized pages
- Admin routes are guarded centrally in `src/proxy.ts` (JWT verify); customer/CRM surfaces additionally require `requireAdminRole("owner", "admin")`. Always use `getAdminSession()`/`requireAdminRole()` from `src/lib/auth.ts` — never roll custom cookie checks
- Brute-forceable endpoints (login, TOTP, magic links) use `rateLimit()` from `src/lib/rate-limit.ts`

## Auth

- **Subscribers**: passwordless magic links (`src/lib/subscriber-auth.ts`), 30-day session
- **Admins**: email + password (bcrypt) + optional TOTP 2FA, JWT cookie session (`src/lib/auth.ts`), roles: owner / admin / editor

## Revenue Model

Freemium subscription (Free / Pro €19/mo / Enterprise custom pricing) + education courses.
Payments: LemonSqueezy (Merchant of Record) is the primary checkout; a Stripe integration also exists in `/api/stripe/*` — consolidate before adding payment features.
