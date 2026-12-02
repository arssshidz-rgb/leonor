# LEONORBET (لئونوربت) — The Royal Standard of Gaming

A complete, bilingual (**English LTR / Persian RTL**) international sports prediction and virtual entertainment simulation platform engineered with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Next-intl**, **PostgreSQL**, **Prisma ORM**, **Redis**, and **WebSockets (`ws`)**.

> **Important Simulation Notice**: LEONORBET operates strictly with **non-monetary Virtual Royal Credits (VRC)**. Virtual credits cannot be purchased, transferred, withdrawn, or redeemed for money or prizes. All simulated live feeds are transparently labeled with `SIMULATED FEED` / `داده شبیه‌سازی‌شده` indicators when licensed external sports APIs are on standby.

---

## Core Highlights

- **Royal Brand Identity**: Custom Royal Crown + Geometric Lion crest SVG (`public/logo.svg`), Midnight Black (`#08090C`), Royal Navy (`#081426`), Imperial Gold (`#C9A45C`), Emerald Green (`#00C878`), Royal Burgundy (`#650F24`), and Ivory White (`#F5F1E8`) design system with bespoke cinematic stadium, esports, and VIP lounge artwork.
- **Complete Zero-Reload Bilingual i18n (`EN` / `FA`)**:
  - Instant `LTR ↔ RTL` switching without page reload (`next-intl` + database-backed live translation overrides).
  - **Vazirmatn** typography for Persian and **Inter** for English.
  - **Persian (Solar Hijri / Jalali)** and **Gregorian** calendars + **Persian (`۰-۹`)** and **English (`0-9`)** numeral formatting.
- **Dynamic Zero-Hardcode Sports & Esports Architecture**:
  - **109+ seeded sports & esports** (all 94+ international/traditional/Olympic/winter/combat/motorsport/water/precision sports + all **15 dedicated esports titles**: CS2, Dota 2, League of Legends, Valorant, PUBG, Fortnite, EA Sports FC, eFootball, Call of Duty, Rainbow Six Siege, Rocket League, Overwatch, Mobile Legends, Honor of Kings, StarCraft II).
  - **28+ International Competitions**: FIFA World Cup, UEFA Champions League, Europa League, Premier League, La Liga, Bundesliga, Serie A, Ligue 1, AFC Champions League, Persian Gulf Pro League, NBA, WNBA, EuroLeague, NFL, NHL, MLB, ATP, WTA, Grand Slams, UFC, Formula 1, Olympic Games, Asian Games, Cricket World Cup, and Esports Majors.
  - Administrators can add unlimited new sports, esports, countries, leagues, teams, athletes, and events from `/admin` with zero source-code changes.
- **Real-Time Live Sports System**:
  - Custom HTTP + WebSocket server (`/api/ws`) with automatic SSE fallback (`/api/live/stream`) and Redis Pub/Sub.
  - Modular `SportsDataProvider` architecture (`SimulatedRoyalFeedProvider` + configurable `ExternalSportsApiProvider`).
  - Match detail pages with live scoreboards, timelines, statistics bars, team lineups, player ratings, H2H history, and full markets.
- **Virtual Prediction System**:
  - Persistent Single & Multiple (Accumulator) Prediction Slip drawer + dedicated `/prediction-slip` history & simulated settlement engine.
- **12 Interactive Virtual Entertainment Simulations (`/virtual-gaming`)**:
  - **Crash, Mines, Plinko, Roulette, Blackjack, Baccarat, Dice, Royal Slots, Fortune Wheel, Hi-Lo, Virtual Football, Virtual Basketball** — each executed server-side with cryptographic round hashes.
- **Enterprise Security & Account Controls**:
  - Salted `bcrypt` password hashing, HMAC-SHA256 hashed HTTP-only session cookies, active session management & revocation, RFC 6238 **TOTP Two-Factor Authentication (2FA)**, 18+ age verification, anti-bot challenge + honeypot, CSRF origin validation, Redis/memory rate limiting, RBAC, immutable `AuditLog`, and server-enforced Responsible Gaming limits & self-exclusion.
- **Bilingual 18-Module Administration Panel (`/admin`)**:
  - Analytics, Users & RBAC, Dynamic Sports, Countries, Competitions, Teams/Athletes, Events & Live Score Broadcast, Simulated Odds, Sports API Configs, Virtual Credits, CMS/FAQ, Hero Banners, Live Translations, Support Tickets, Audit Logs, System Health, and Database Backup Export.

---

## Demo Accounts

| Role | Email | Password | Virtual Balance |
| --- | --- | --- | --- |
| **Super Admin** | `admin@leonorbet.com` | `RoyalAdmin!2026` | 50,000 VRC |
| **Demo Player** | `player@leonorbet.com` | `RoyalPlayer!2026` | 10,850 VRC |

---

## Quick Start (Local Development)

```bash
cp .env.example .env
npm install
npx prisma db push
npm run db:seed
npm run build
npm run start
```

Run automated tests:

```bash
npm test
```
