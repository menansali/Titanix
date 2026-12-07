# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Marketing/portfolio site for **Titanix Studio** (renamed from "Titanix" on 2026-12-07; `SITE_NAME` in `lib/site.ts`), live at https://www.titanix.studio (moved from titanix.dev on 2026-12-07). Positioning: a two-person studio (a designer and a developer) that designs and builds iOS apps and websites. Its own App Store apps and the live websites it built are the proof, shown as a showcase; the paid offers take other people's apps, especially stuck AI-built ones, through App Review to a paying product; hardware + app is the premium side line. Don't drift into a generic "we build iOS, SaaS and IoT" services list: lead with the work. The whole site lives in **`titanix-web/`** — a Next.js 15 App Router app. Run all commands from that directory. (An older Vite site used to sit at the repo root; it was removed and only exists in git history.)

## Commands (in `titanix-web/`)

- `npm run dev` — dev server on port 3000.
- `npm run build` — production build (also type-checks).
- `npm run lint` — eslint.

There is no test runner.

## Deploy

Vercel deploys on push to `master` (Vercel project `titanix`, root `titanix-web`). `www.titanix.studio` is the primary host (DNS on Cloudflare: A `@` and CNAME `www` to Vercel, DNS only); `titanix.studio`, `titanix.dev` and `www.titanix.dev` 308 to it. `lib/site.ts` holds `SITE_URL` — keep canonical/sitemap/JSON-LD URLs on www.titanix.studio. Email stays on titanix.dev (`contact@`, the Resend sender `website@`) and so do the app subdomains (e.g. `memopix.titanix.dev`).

## Architecture

- **Content:** `lib/data.ts` is the single source of truth — pillars, projects, stats, contact. Each project with a `caseStudy` gets a statically generated page at `/work/[slug]` (`app/work/[slug]/page.tsx`), a sitemap entry, and JSON-LD. Project copy mirrors the live App Store listings; screenshots are App Store CDN (`*.mzstatic.com`) URLs.
- **Home page (Gallery redesign, 2026-12):** `app/page.tsx` composes `Hero` (light canvas; headline "Apps and websites, built by two people." animated with CSS `.rise` as the LCP element; on the right a tilted 3D plane of real work, `components/home/HeroPlane.tsx`: five columns of site captures and raw app screens drifting up/down in CSS, the plane leaning toward the cursor and flattening/lifting with scroll via Motion; on phones it is a band above the headline), `home/Statement` (one large sentence that fills in word by word with scroll, App Store icons set into the line, live rating from `getRatings()`), `home/SelectedWork` (`#work`: filter chips All/Apps/Websites/Hardware with a shared-layout pill, Relate-style media cards in alternating 8/4 and 4/8 columns that re-flow with layout animations, app cards show two raw phone screens on a pale tint of the app's `accent`, site cards a floating capture; then the rest as text rows; data from `lib/showcase.ts`, card order in `FEATURED`), `home/Services` (`#offers`, the dark band: opens from an inset card to full width on scroll; iOS apps, Websites & web apps, App Rescue), `Studio`, `Contact` (a rounded `.band-dark` block, heading via `home/WordsUp`), `Footer` (giant "Titanix" wordmark, `home/Wordmark`, letters rise in) and `Dock` (fixed bottom-centre dark pill: mark, Book a call, WhatsApp; springs in after the hero, hides over contact/footer; also on case studies). Don't add sections back without asking.

- **Founder & lab log:** `FOUNDER` and `LAB_LOG` in `lib/data.ts`. Lab-log entries are real releases (App Store version history, GitHub); add new ones at the top when an app ships an update. The lab log is not shown on the home page right now (`getLabLog()` in `lib/appstore.ts` is kept for when it returns). Nav links use `/#section` so they work from case-study pages too.
- **Websites:** `SITES` in `lib/data.ts` lists the websites and web apps we built (besides skeniraj, which is a full project): name, live URL, category, one factual sentence from the site's own copy, tech, and `shot`, a 1280px capture of the live home page in `public/sites/` (cookie banners dismissed first; capture at 1440×900, resize to 1280px). A site without `url` is offline: shown, linked nowhere, marked "Offline" (Nuos Chairs: its tile is a product photo). Only add sites the owner confirms. `lib/work.ts` has `kindOf` and the live counts.


- **iPhone frame & screens:** `components/ui/IPhone.tsx` (styles `.iphone*` in `globals.css`, all in `cqw` so it scales) is a drawn iPhone Pro in black titanium with Dynamic Island and side buttons. Only put raw, full-screen UI captures in it: `lib/screens.ts` maps a slug to 590px-wide JPEGs and an optional `reel.mp4` (+ `reel.jpg` poster) under `public/screens/<slug>/`. Never put the App Store `screenshots` in it: those are marketing composites with their own phones and headlines; show them as plain rounded cards (the case study's "On the App Store" strip). Pet Portraits and skeniraj have no raw screens yet, so they are not in the showreel. Tevekkul Vakti's screens are the Turkish UI.
- **Live App Store data:** `lib/appstore.ts` reads Apple's public iTunes lookup + review RSS (no key), cached 6h. It feeds the home `Statement` (`getRatings()`), the case-study "Where it is now" row, and `getLabLog()`: any App Store release newer than `LAB_LOG` is added automatically. Ratings are summed over the `STOREFRONTS` list (Apple has no global count). Everything falls back to static data if Apple is down.
- **Notes:** `lib/notes.ts` (plain block data, no MDX) → `/notes`, `/notes/[slug]` (BlogPosting JSON-LD with `FOUNDER` as author, byline, sitemap) and the RSS feed `/notes/feed.xml`. Keep posts factual.
- **Share images:** `app/_og/render.tsx` builds every OG card in the Gallery style: light canvas, Inter Tight / Inter static WOFFs in `app/_og/` (Satori can't use variable fonts; they are the Google Fonts latin subset), real work on the right. The home card shows two site captures and a Lovly screen; a case-study card sits on a pale tint of the app's `accent` with two raw screens from `lib/screens.ts` (skeniraj: its site capture).
- **Booking:** `CONTACT.booking` lists the Cal.com slots (15/30 min) shown in the Contact card (`#book`) and the footer; an empty list hides both. `components/ui/BookingLink.tsx` opens them in Cal.com's modal (embed loaded on first hover/click, falls back to the plain link) and sends `Booking completed` to Vercel Analytics.
- **Offers & /ship:** `OFFERS` (App Rescue for AI-built/stuck apps, App Launch Audit, Idea to App Store with the approval guarantee; the Offers grid is three columns) and `SHIP_STEPS` (the 7-step launch process) in `lib/data.ts` feed `components/Offers.tsx` (home `#offers`, and on `/ship`) and `app/ship/page.tsx` (steps, pre-submission checklist, FAQ, Service + FAQPage JSON-LD). Offers are fixed price but no prices are published. The audit (`/ship#order`) and the rescue (`/ship#rescue-form`) are ordered via `components/AuditForm.tsx` (`kind` prop; options in `ORDER_KINDS`, `lib/contact.ts`) → `app/api/audit/route.ts` (shares `lib/mail.ts` with the contact route). Only Idea to App Store has a `promise` (shown on its offer tile on /ship). `lib/sampleAudit.ts` holds the real sample audit of Aer for `/ship/sample-audit`; it 404s and every link to it is hidden while `published` is false. Don't mention ios-ship-doctor anywhere on the site.
- **Rejection guides:** `lib/guides.ts` → `/app-review` and `/app-review/[slug]` (one page per guideline, TechArticle + HowTo JSON-LD, sitemap). Quotes are short excerpts of Apple's guidelines; re-check them against Apple's page when editing and update the guide's `checked` date. `/app-review/check` is the free rejection-risk check (`lib/riskCheck.ts` questions → guide slugs, `components/RiskCheck.tsx`, all client-side, nothing sent).
- **Hardware:** `app/hardware/page.tsx` (`/hardware`): firmware, radio, data and the iOS app from one team; lists the `Lab` projects and Aer. Linked from Offers, Studio, footer and the palette.
- **⌘K palette:** `components/CommandPalette.tsx`, mounted in `app/layout.tsx` with its item list built there (actions, pages, case studies, guides, notes; only labels and links reach the client). The navbar's `⌘K` chip and "Search" open it via the `OPEN_PALETTE` event. Add new pages to `paletteItems`.

- **Case-study page:** header with the iPhone (raw screens/reel from `lib/screens.ts`; falls back to `video`, then a plain App Store image), then "Where it is now" in numbers (live version, date, rating), then the problem, then "What we built" (`BuildStory`: sticky iPhone when raw screens exist, plain cards otherwise), then the App Store images.
- **Content slots waiting for real data** (all render nothing while unset): `from` on an offer (starting price), `RESCUE_CASE` (one real rescue, before/after, shown under the offers) and `DESIGNER` (second person in Studio, needs a photo in `public/team/`), all in `lib/data.ts`. Don't fill them with invented values.
- **App renames:** Tevekkul Vakti (`/work/tevekkul-vakti`) is the same App Store app as the old Qaza Qada; `/work/qaza-qada` redirects in `next.config.mjs`. When an app's listing changes, re-pull name, icon (`public/apps/`), screenshots and copy from the iTunes lookup.
- **Hero icons, contact steps, footer clock:** the hero lists every App Store app's icon (links to its case study). `Contact` opens with the three "what happens next" steps. The footer shows `CONTACT.city` / `CONTACT.timeZone` time via `components/ui/LocalTime.tsx` (client-only, so static HTML never carries a stale time).
- `app/not-found.tsx` is the styled 404 ("Signal lost").
- **Page transitions:** `next-view-transitions` wraps the layout; use its `Link` (or `components/ui/TrackedLink.tsx`) for internal links. App icons/titles share `view-transition-name`s (`icon-<slug>`, `title-<slug>`) between work cards and case-study headers.
- **Contact form:** `components/ContactForm.tsx` → `app/api/contact/route.ts` → Resend (needs `RESEND_API_KEY`). Without the key the route returns 503 and the form opens a pre-filled `mailto:` instead. Shared options/formatting in `lib/contact.ts`.
- **Analytics:** Vercel Analytics + Speed Insights (real-visitor Core Web Vitals; must be enabled in the Vercel dashboard) in `app/layout.tsx`; custom events via `components/ui/TrackedLink.tsx`, `BookingLink` and the form.
- **SEO/GEO:** `app/layout.tsx` (metadata + Organization/WebSite/portfolio JSON-LD), `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, `public/llms.txt`. When project content changes, update `llms.txt` too and re-ping IndexNow (key file in `public/`).

## Styling & motion

**Gallery direction:** a light warm-grey canvas (`#F2F2EF`), ink `#0E0E0D`; colour comes only from the work (app tints, captures). Tailwind `titanix-*` tokens are CSS variables (`--c-bg`, `--c-ink`, `--c-muted`, `--c-faint`, `--c-tile`, `--hair` in `globals.css`); token names are kept from the old dark design (`void` = canvas, `text`/`yellow` = ink, `light` = the one inverted ink tile). Wrap a block in `.band-dark` to flip every token inside it to ink (Services, Contact, Dock); shared components work there unchanged. The old liquid WebGL field is gone.

- **Type:** Inter for text, Inter Tight for display (`.display`: weight 500, -0.045em, sentence case). JetBrains Mono only for real code.
- **Motion:** [Motion](https://motion.dev) (`motion/react`) for the home page: scroll-linked transforms (`useScroll`/`useTransform`/`useSpring`), `whileInView` reveals, layout animations and `AnimatePresence` for filtering, springs for hover. Easing `[0.19, 1, 0.22, 1]`. Every component checks `useReducedMotion()`. GSAP + SplitText (`motion/Reveal.tsx`) and Lenis (`SmoothScroll`) are still used by inner pages and smooth scrolling; `Cursor.tsx` labels `data-cursor` targets. Cheap looping motion (hero columns) stays in CSS and pauses off screen.
- The hero headline is CSS-animated (`.rise`) so it paints before JS; don't move it to Motion.
- Breakpoints: use the named screens `s6` (601px) and `s9` (900px).
- Page transitions: `next-view-transitions`; `::view-transition-new(root)` sweeps up behind a soft mask.

Avoid: yellow anywhere but the logo mark (its white strokes use `currentColor`), gradient text, glow shadows, icon-in-rounded-square card grids, stacking effects without a reason. Copy: plain and specific, no invented facts or numbers.

## Other folders

- `.ig-design/` — Instagram post kit (HTML sources + PNG exports). Case-study covers in `titanix-web/public/work/` are exported from `.ig-design/png/`.
