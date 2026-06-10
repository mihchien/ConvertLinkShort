# MediaConvert

A modern social media video/audio downloader built with Next.js 15. Paste a Facebook,
Instagram, TikTok or YouTube link and get back MP4/MP3 download options — fast,
free, with no registration required.

> **Demo / educational project.** The "analyze" and "download" APIs in this repo
> generate **mock data and placeholder files** (deterministic per-URL via hashing),
> so the app can be fully demoed without calling any third-party scraping service.
> See [Replacing the mock conversion engine](#replacing-the-mock-conversion-engine)
> before using this in production.

## Features

- **Landing page** — hero with URL input, supported platforms grid, feature
  highlights, and a "how it works" walkthrough (Framer Motion animations).
- **Result page** — thumbnail, title, author, duration, and a tabbed list of
  video (MP4 360p/720p/1080p) and audio (MP3 128/320kbps) download options.
- **Admin dashboard** — conversion/download stats, daily trend line chart,
  platform popularity pie chart, and downloads-by-format bar chart (Recharts).
- **Ad management** — toggle and configure AdSense / native ad slots
  (banner top/middle/bottom, desktop sidebar) from the admin panel.
- **Legal pages** — About, Contact, Privacy Policy, Terms of Service, DMCA.
- **Dark/light theme**, responsive layout, SEO metadata, sitemap, robots.txt,
  and a web manifest.

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router, Turbopack)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Recharts](https://recharts.org/) for admin dashboard charts
- [Sonner](https://sonner.emilkowal.ski/) for toast notifications
- [Prisma](https://www.prisma.io/) + SQLite for the database schema/seed data
- [next-themes](https://github.com/pacocoursey/next-themes) for dark/light mode

## Project structure

```
src/
├── app/
│   ├── page.tsx                # Homepage (hero, platforms, features, how it works)
│   ├── result/page.tsx         # Conversion result page (?url=...)
│   ├── about/, contact/        # Static info pages
│   ├── privacy-policy/, terms-of-service/, dmca/  # Legal pages
│   ├── admin/
│   │   ├── page.tsx            # Dashboard overview (stats + charts)
│   │   ├── ads/page.tsx        # Ad slot management
│   │   └── layout.tsx          # Admin sidebar layout
│   ├── api/
│   │   ├── analyze/route.ts    # POST: detect platform + return mock media info
│   │   ├── download/route.ts   # GET: stream a placeholder file for a format
│   │   ├── contact/route.ts    # POST: contact form submission
│   │   └── admin/
│   │       ├── stats/route.ts  # GET: dashboard stats (sample + runtime)
│   │       └── ads/route.ts    # GET/PATCH: ad slot config
│   ├── sitemap.ts, robots.ts, manifest.ts
│   └── layout.tsx              # Root layout, metadata, theme provider
├── components/
│   ├── home/                   # Hero, SupportedPlatforms, Features, HowItWorks, URL form
│   ├── result/                 # ResultView, FormatList, ResultSkeleton
│   ├── admin/                  # Sidebar, StatCard, AdsManager, charts/
│   ├── ads/                    # AdSlot placeholder, AdSense script loader
│   ├── layout/                 # Header, Footer, ThemeToggle
│   ├── legal/                  # Shared legal page wrapper
│   ├── icons/                  # Brand icons (Facebook/Instagram/TikTok/YouTube)
│   └── ui/                     # shadcn/ui primitives
└── lib/
    ├── platforms.ts            # Platform metadata, URL detection
    ├── mock-media.ts           # Deterministic mock media info generator
    ├── placeholder.ts          # SVG data-URI thumbnail generator
    ├── dashboard-data.ts        # Sample dashboard stats
    ├── ads-store.ts            # In-memory ad slot store
    ├── stats-store.ts          # In-memory runtime conversion/download counters
    ├── types.ts                # Shared TypeScript types
    └── utils.ts                # cn(), formatting helpers, hashing

prisma/
├── schema.prisma               # Database schema (SQLite)
└── seed.ts                     # Seed script (ad slots + sample requests)
```

## Getting started

### Prerequisites

- Node.js 20+
- npm

### Install

```bash
npm install
```

### Environment variables

Copy the example env file and adjust as needed:

```bash
cp .env.example .env
```

| Variable                    | Description                                              | Default            |
| ---------------------------- | --------------------------------------------------------- | ------------------- |
| `DATABASE_URL`              | SQLite connection string for Prisma                       | `file:./dev.db`     |
| `NEXT_PUBLIC_SITE_URL`       | Public site URL, used in metadata/sitemap                  | —                  |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | Google AdSense client ID. Leave empty to disable AdSense. | _(empty)_           |

### Database (optional for the demo)

The app runs entirely on in-memory mock data without a database. The Prisma
schema and seed script are provided as a starting point for persisting real
conversion history, download events, ad configuration, and contact messages.

```bash
npm run db:push     # create the SQLite database from schema.prisma
npm run db:seed     # populate sample ad slots + media requests
npm run db:studio   # browse the database with Prisma Studio
```

### Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- Homepage: `/`
- Result page: `/result?url=https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- Admin dashboard: `/admin`
- Ad management: `/admin/ads`

### Lint & build

```bash
npm run lint
npm run build
npm run start   # serve the production build
```

## Replacing the mock conversion engine

The two API routes that drive the core feature are intentionally mocked so the
project can run standalone:

- **`src/app/api/analyze/route.ts`** — validates the submitted URL, detects the
  platform (`src/lib/platforms.ts`), and calls
  `generateMockMediaInfo()` (`src/lib/mock-media.ts`) to produce a
  deterministic title/author/thumbnail/format list for that URL.
- **`src/app/api/download/route.ts`** — returns a placeholder text file with
  the correct filename/Content-Type for the chosen format instead of a real
  media file.

To go to production, replace the bodies of these two routes with calls to your
own media-extraction backend (e.g. a `yt-dlp`-based service), keeping the same
`AnalyzeRequest`/`AnalyzeResponse`/`MediaInfo` shapes defined in
`src/lib/types.ts` so the frontend keeps working unchanged. Also replace
`src/lib/ads-store.ts` and `src/lib/stats-store.ts` (currently in-memory) with
Prisma-backed persistence using the provided `schema.prisma` models.

## Deployment (Vercel)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Set the environment variables from `.env.example` in the Vercel project
   settings (at minimum `NEXT_PUBLIC_SITE_URL`; add `DATABASE_URL` and
   `NEXT_PUBLIC_ADSENSE_CLIENT_ID` if you wired up Prisma/AdSense).
4. Deploy — Vercel will run `npm run build` automatically.

> If you connect a real database, use a hosted Postgres/MySQL/SQLite-compatible
> provider (e.g. Neon, Turso, PlanetScale) and update `prisma/schema.prisma`'s
> `datasource` accordingly, since SQLite files don't persist on Vercel's
> serverless filesystem.

## Legal

This project includes Privacy Policy, Terms of Service, and DMCA pages
(`src/app/privacy-policy`, `src/app/terms-of-service`, `src/app/dmca`)
clarifying that the site does not host copyrighted content and is intended for
downloading content you own, that is in the public domain, or that you have
permission to download per each platform's terms of service.
