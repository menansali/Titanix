# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Marketing/portfolio site for **Titanix**, live at https://www.titanix.dev. Positioning (since 2026-11-24): a two-person iOS product studio (a designer and a developer) whose own App Store apps are the proof; the paid offers take other people's apps, especially stuck AI-built ones, through App Review to a paying product; hardware + app is the premium side line. Don't drift back to the generic "we build iOS, SaaS and IoT" framing. The whole site lives in **`titanix-web/`** — a Next.js 15 App Router app. Run all commands from that directory. (An older Vite site used to sit at the repo root; it was removed and only exists in git history.)

## Commands (in `titanix-web/`)

- `npm run dev` — dev server on port 3000.
- `npm run build` — production build (also type-checks).
- `npm run lint` — eslint.

There is no test runner.

## Deploy

Vercel deploys on push to `master` (project root `titanix-web`). `www.titanix.dev` is the primary host; `lib/site.ts` holds `SITE_URL` — keep canonical/sitemap/JSON-LD URLs on www.

## Architecture

- **Content:** `lib/data.ts` is the single source of truth — pillars, projects, stats, contact. Each project with a `caseStudy` gets a statically generated page at `/work/[slug]` (`app/work/[slug]/page.tsx`), a sitemap entry, and JSON-LD. Project copy mirrors the live App Store listings; screenshots are App Store CDN (`*.mzstatic.com`) URLs.
- **Home page:** kept deliberately short: `app/page.tsx` composes `Hero` (light headline "<N> apps live. Yours is next", with N counted from App Store projects; one primary button to contact, quiet links to the rescue and the risk check; a hairline shelf of App Store icons and the live rating line), `Showreel`, `Work` (light-type index rows with live rating/version/date + cursor-following screenshot), `Proof` (one large review, the rating as a small line), `Offers`, `Guarantee` (rounded band with its own liquid shader; wording comes from the offer's `promise`), `Studio` (founder), `Contact`. Don't add sections back without asking: the owner found the longer page too busy. `components/ui/SectionHead.tsx` is a plain muted label on a hairline over a weight-300 heading (no numbers; its `n` prop is ignored).
- **Founder & lab log:** `FOUNDER` and `LAB_LOG` in `lib/data.ts`. Lab-log entries are real releases (App Store version history, GitHub); add new ones at the top when an app ships an update. The lab log is not shown on the home page right now (`getLabLog()` in `lib/appstore.ts` is kept for when it returns). Nav links use `/#section` so they work from case-study pages too.
- **Showreel:** one step per iOS app on the left (icon + category, name, tagline, case-study link) and a flat phone pinned on the right (`sticky`, height `min(72svh,640px)`) that crossfades each app's first screenshot as its step crosses the middle of the screen (IntersectionObserver; React state only changes when the active step changes), with progress ticks below. Below 900px there is no sticky phone; each step shows its screenshot inline. The background is not tinted per app.
- **Live App Store data:** `lib/appstore.ts` reads Apple's public iTunes lookup + review RSS (no key), cached 6h. It feeds `Proof` (ratings + real written reviews, after `Work`), the right-hand column of the `Work` index (`getLive()`: rating, version and release date per app, passed in from `app/page.tsx`), the case-study "Where it is now" row, and `getLabLog()`: any App Store release newer than `LAB_LOG` is added automatically. Ratings are summed over the `STOREFRONTS` list (Apple has no global count). Everything falls back to static data if Apple is down.
- **Notes:** `lib/notes.ts` (plain block data, no MDX) → `/notes`, `/notes/[slug]` (BlogPosting JSON-LD with `FOUNDER` as author, byline, sitemap) and the RSS feed `/notes/feed.xml`. Keep posts factual.
- **Share images:** `app/_og/render.tsx` builds every OG card (home + per case study) from `terrain.jpg` (a still of the SignalField shader) and static TTFs in `app/_og/` (Satori can't use variable fonts). To re-render the terrain, run the shader headless at 1200×630.
- **Booking:** `CONTACT.booking` lists the Cal.com slots (15/30 min) shown in the Contact card (`#book`) and the footer; an empty list hides both. `components/ui/BookingLink.tsx` opens them in Cal.com's modal (embed loaded on first hover/click, falls back to the plain link) and sends `Booking completed` to Vercel Analytics.
- **Offers & /ship:** `OFFERS` (App Rescue for AI-built/stuck apps, App Launch Audit, Idea to App Store with the approval guarantee; the Offers grid is three columns) and `SHIP_STEPS` (the 7-step launch process) in `lib/data.ts` feed `components/Offers.tsx` (home `#offers`, and on `/ship`) and `app/ship/page.tsx` (steps, pre-submission checklist, FAQ, Service + FAQPage JSON-LD). Offers are fixed price but no prices are published. The audit (`/ship#order`) and the rescue (`/ship#rescue-form`) are ordered via `components/AuditForm.tsx` (`kind` prop; options in `ORDER_KINDS`, `lib/contact.ts`) → `app/api/audit/route.ts` (shares `lib/mail.ts` with the contact route). The Guarantee band uses the first offer with a `promise`, so only Idea to App Store has one. `lib/sampleAudit.ts` holds the real sample audit of Aer for `/ship/sample-audit`; it 404s and every link to it is hidden while `published` is false. Don't mention ios-ship-doctor anywhere on the site.
- **Rejection guides:** `lib/guides.ts` → `/app-review` and `/app-review/[slug]` (one page per guideline, TechArticle + HowTo JSON-LD, sitemap). Quotes are short excerpts of Apple's guidelines; re-check them against Apple's page when editing and update the guide's `checked` date. `/app-review/check` is the free rejection-risk check (`lib/riskCheck.ts` questions → guide slugs, `components/RiskCheck.tsx`, all client-side, nothing sent).
- **Hardware:** `app/hardware/page.tsx` (`/hardware`): firmware, radio, data and the iOS app from one team; lists the `Lab` projects and Aer. Linked from Offers, Studio, footer and the palette.
- **⌘K palette:** `components/CommandPalette.tsx`, mounted in `app/layout.tsx` with its item list built there (actions, pages, case studies, guides, notes; only labels and links reach the client). The navbar's `⌘K` chip and "Search" open it via the `OPEN_PALETTE` event. Add new pages to `paletteItems`.
- **Mobile CTA:** `components/MobileCTA.tsx` (home + case studies, phones only) appears after the hero and hides while `#contact` or the footer is on screen.
- **Case-study video:** set `video` on a project (MP4 under `public/work/`) and the case-study header phone plays it (`components/case/ScreenVideo.tsx`: in view only, poster = first screenshot, paused with controls under reduced motion).
- **App renames:** Tevekkul Vakti (`/work/tevekkul-vakti`) is the same App Store app as the old Qaza Qada; `/work/qaza-qada` redirects in `next.config.mjs`. When an app's listing changes, re-pull name, icon (`public/apps/`), screenshots and copy from the iTunes lookup.
- **Hero icons, contact steps, footer clock:** the hero lists every App Store app's icon (links to its case study). `Contact` opens with the three "what happens next" steps. The footer shows `CONTACT.city` / `CONTACT.timeZone` time via `components/ui/LocalTime.tsx` (client-only, so static HTML never carries a stale time).
- `app/not-found.tsx` is the styled 404 ("Signal lost").
- **Page transitions:** `next-view-transitions` wraps the layout; use its `Link` (or `components/ui/TrackedLink.tsx`) for internal links. App icons/titles share `view-transition-name`s (`icon-<slug>`, `title-<slug>`) between work cards and case-study headers.
- **Contact form:** `components/ContactForm.tsx` → `app/api/contact/route.ts` → Resend (needs `RESEND_API_KEY`). Without the key the route returns 503 and the form opens a pre-filled `mailto:` instead. Shared options/formatting in `lib/contact.ts`.
- **Analytics:** Vercel Analytics + Speed Insights (real-visitor Core Web Vitals; must be enabled in the Vercel dashboard) in `app/layout.tsx`; custom events via `components/ui/TrackedLink.tsx`, `BookingLink` and the form.
- **SEO/GEO:** `app/layout.tsx` (metadata + Organization/WebSite/portfolio JSON-LD), `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, `public/llms.txt`. When project content changes, update `llms.txt` too and re-ping IndexNow (key file in `public/`).

## Styling & motion

One idea carried through: **colour comes from the apps; the page is monochrome**. `components/motion/SignalField.tsx` is a fixed full-screen liquid field behind everything: the WebGL shader in `components/motion/liquid.ts` (domain-warped fbm shaded as a lit grey surface, tint `#BDBBB5`, the mouse cursor as the light; on touch the light drifts). It is strongest in the hero (0.78), dims to ~0.22 behind content and 0.42 over the showreel, draws one still frame under reduced motion, and is absent without WebGL. `components/motion/LiquidCanvas.tsx` puts another instance in a box (the `Guarantee` band, and the footer TITANIX wordmark, masked with `mix-blend-mode: multiply`). Page content sits in a `relative z-10` wrapper above it (`app/layout.tsx`), so sections stay transparent. `lib/signal.ts` only keeps a no-op `setTint`.

- **Type:** Archivo at normal width for everything; headings weight 300 with tight tracking (-0.035em to -0.045em), sentence case. JetBrains Mono only for real code. `.text-outline` (stroke colour via `--stroke`) for outlined type.
- **Colour:** monochrome. Near-black `#0B0B0A`, ink `#F2F1EC`, hairlines (`border-titanix-border`). Primary buttons are ink pills; the highlighted offer is a light tile. Yellow `#EFE200` only in the logo mark (the `titanix-yellow` token now resolves to ink).
- **Motion** (GSAP + plugins registered in `lib/motion.ts`; Lenis smooth scroll in `components/motion/SmoothScroll.tsx`, driven by `gsap.ticker`):
  - `motion/Reveal.tsx` is the single text reveal (SplitText masked lines/chars, `REVEAL` recipe). Use it rather than new fade-ups. Text inside is hidden via `[data-reveal]` until split.
  - `motion/Scramble.tsx` is no longer used on the home page or inner pages (kept for now, can be deleted).
  - `motion/RevealImage.tsx` (clip wipe + parallax), `motion/Cursor.tsx` (ink dot that opens into a sentence-case label over `data-cursor="Label"` elements). The footer wordmark lives in `Footer.tsx` over a `LiquidCanvas`.
  - Every effect checks `prefersReducedMotion()`.
  - Simple scroll-linked effects are pure CSS scroll-driven animations in `globals.css` (`.draw` hairlines, `.wipe` + `.drift` in `RevealImage`), behind `@supports (animation-timeline: view())` and reduced motion. Prefer these over new GSAP triggers for anything that doesn't need SplitText or pinning. Easing for new motion: `cubic-bezier(.19,1,.22,1)` over 0.8–1.2s.
- Same-page hash links are intercepted in `SmoothScroll` and glide via Lenis.

Hero headline animates with pure CSS (`.rise`) and starts partly visible so it paints as the LCP element before JS; don't move it back to `Reveal`. Page transitions: `::view-transition-new(root)` sweeps up behind a soft mask (`globals.css`). Breakpoints: Tailwind's `min-[…]`/`max-[…]` variants don't work with this config (a screen is an object), so use the named screens `s6` (601px) and `s9` (900px).

Avoid: yellow anywhere but the logo mark, wide or uppercase display type, tracked mono eyebrow labels and numbered section labels, gradient text, glass/blur cards, glow shadows, icon-in-rounded-square card grids, magnetic buttons, stacking more effects without a reason. Copy: plain and specific, first person for the founder bio, no stock phrases or em-dash-heavy sentences.

## Other folders

- `.ig-design/` — Instagram post kit (HTML sources + PNG exports). Case-study covers in `titanix-web/public/work/` are exported from `.ig-design/png/`.
