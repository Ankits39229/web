# Hyping · Redesign V1

Next.js 15 (App Router) + TypeScript + Tailwind v4. Mobile-first. Light mode primary.
Ported from the `claude-design` React/Babel prototype in the parent folder.

## Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript strict
- **Styling**: Tailwind v4 + design tokens in `app/globals.css`
- **Icons**: Lucide-style hand-traced set in `components/ui/Icons.tsx`

## Setup

```bash
cd site
npm install
npm run dev          # http://localhost:3000  (auto-redirects to /fr)
npm run build        # production build
npm start            # serve production build
```

## Routes

| URL | Status | Brief zone |
| --- | --- | --- |
| `/` → `/fr` | redirect | — |
| `/fr` | full | #2 Home |
| `/fr/shop` | full | #4 Shop (server picker + 4 catalog tabs, cart) |
| `/fr/vote` | full | #3 Vote (live cooldowns, sites, MVPs) |
| `/fr/ranking` | full | #10 Rankings (3D podium, categories, detail) |
| `/fr/gamemode/[mode]` | full | #6 Gamemode template (pvp/skyblock/oneblock/earth) |
| `/fr/connect/[platform]` | full | #7 Platform landings (java/bedrock/mobile/ps/xbox/switch) |
| `/fr/wiki` | stub | #8 Wiki (XL — scheduled) |
| `/fr/blog` | stub | #9 Blog (L — scheduled) |
| `/fr/checkout` | stub | #5 Checkout (M — scheduled) |
| `/fr/legal/[slug]` | stub | #11 Legal (terms/privacy/refund/notice) |
| `/404` | full | #15 Transverse state |

Header + mega menu (zone #12), Footer (#13), Banner, PseudoModal (#14) and MiniDashboard (#16) are wired globally via `app/layout.tsx`.

## Project layout

```
site/
├── app/
│   ├── layout.tsx           # AppProvider + Header/Banner/Footer + modals
│   ├── globals.css          # Design tokens + utility classes
│   ├── not-found.tsx        # 404
│   └── fr/...               # All FR routes
├── components/
│   ├── ui/                  # Icons, Voxel, VideoLoop, Pill, Tabs, Stat, Avatar
│   ├── layout/              # Header, Footer, Banner
│   ├── modals/              # PseudoModal, MiniDashboard
│   └── pages/               # One client component per page
└── lib/
    ├── constants.ts         # GAMEMODES, PLATFORMS, ONLINE_COUNTS
    └── AppContext.tsx       # user state, modal open/close
```

## Design tokens

All tokens live as CSS custom properties in `app/globals.css`:
- Colors: `--ink`, `--blue`, `--lime`, `--bg`, `--surface`, etc.
- Radii: `--r-xs` through `--r-2xl` + `--r-pill`
- Shadows: `--sh-1/2/3` + `--sh-glass/blue/lime`
- Type: `--f-display`, `--f-body`, `--f-mono` (Geist + Geist Mono)

Mobile-first responsive: grid templates use `auto-fit, minmax(...)`. Breakpoints assumed 375 / 768 / 1024 / 1440 per brief.

## Out of scope (per brief)

- Storybook 8+ — set up before Phase 4 code integration
- Real CMS integration with Alex's admin dashboard — exposes endpoints in Phase 0
- i18n EN routes — V2
- Real payment flow — Phase 4 integration
- Dark mode pass — secondary in brief, scheduled after light mode polish

## Brief reference

`brief-refonte-playhyping-EN-light.pdf` in the parent folder. Identity rules: max 60% blue / 40% light, liquid glass kept, voxel illustrations preserved, lime accent.
