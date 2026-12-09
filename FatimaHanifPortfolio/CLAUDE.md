# Fatima Muhammad Hanif — Portfolio (Next.js · Tailwind CSS · Firebase)

This file is the single source of truth for building and maintaining this portfolio.
Read it fully before changing anything. Part 1 is the master prompt (what to build and how it should feel).
**Layout, styling, page architecture and on-page copy rules live in [ui.md](ui.md) — it wins on anything visual.**
Part 2 is the build plan and its status. Part 3 is the operating manual.

---

# PART 1 — MASTER PROMPT

## 1. The brief

Build the personal portfolio of **Fatima Muhammad Hanif** — a **MERN Stack Developer & Agentic AI Engineer with 2 years of experience**.

The site has three jobs, in this order:

1. **Rank for her name** (and variants: Fatima Hanif, Fatima Haneef, FMH) and a few niche phrases
   ("agentic AI engineer", "RAG chatbot developer", "MERN stack developer Pakistan", "LangGraph developer").
2. **Convince a recruiter in under 10 seconds** that she ships real, working AI + full-stack products.
3. **Turn freelance visitors (Upwork, LinkedIn) into contact-form messages.**

The previous portfolio (Lovable / Vite SPA) failed at #1 because it was client-rendered, lived on a single URL,
and pointed at an OG image that didn't exist. Everything here is server-rendered or statically generated,
every page is its own URL, and every page has real, unique metadata.

## 2. Positioning & voice

- **Headline idea:** *"I build the app — and the agent inside it."* The MERN/Next.js product and the AI layer
  (RAG, LangGraph agents, ML models, n8n automations) are one craft, not two.
- **Voice:** first person, plain, specific, confident. Short sentences. Show the mechanism ("answers only from
  retrieved context, otherwise says *I don't know*") instead of adjectives ("cutting-edge", "seamless", "passionate").
- **Banned copy:** "passionate developer", "turning ideas into reality", "pixel-perfect", "cutting-edge",
  "seamless experiences", emoji bullets, "fewer bugs than a rainforest", fake stats, fake testimonials.
- **Never invent facts.** If a fact isn't in §6 or in the project videos, don't state it. Use a `TODO(fatima)`
  comment in `src/content/*` instead.

## 3. Concept — "the portfolio is an agent graph" (the anti-generic layer)

The visual metaphor is a LangGraph-style execution graph, because that's literally what she builds.

- **Hero portrait + agent trace:** the hero's right side is Fatima's portrait (`public/images/fatima.webp`) with a
  compact dark agent-run card (`AgentTraceMini`: input → tool → ✓ answer) overlapping its lower-left corner.
  The card must stay below the face veil — keep its lines to one each. Lines appear in sequence with pure CSS
  (no JS); with `prefers-reduced-motion`, everything is shown immediately. All text is real HTML (indexable).
  The full 7-step console (`AgentTrace`, with node graph) still exists in `src/components/agent-trace.tsx` but is
  not on any page.
  `TODO(fatima): replace fatima.webp (511×525, cropped from a screenshot) with the original high-res photo.`
- **Projects are watchable:** every featured project has a real walkthrough video. Cards show a poster and play a
  silent 8-second preview on hover/focus. Case-study pages have a full player with **clickable chapters**.
- **Architecture as pipelines:** each case study shows its system as a stage-by-stage pipeline
  (e.g. `PDF library → chunk & embed → Pinecone (k=3) → guarded prompt → Ollama → Flask → React`).
- **Toolbelt, not logo wall:** skills are grouped into six capabilities (from her own list), each a card with its
  stack and a link to a dedicated service page.

## 4. Design system

### Palette — STRICT. Only these five colours exist.

| Token   | Hex       | Role |
|---------|-----------|------|
| `ink`   | `#142B2F` | Primary text on light; dark section backgrounds |
| `teal`  | `#117480` | Brand colour, links, secondary buttons, decorative lines |
| `clay`  | `#EC7E4A` | Primary CTA fill, highlights, markers, dots |
| `sage`  | `#97D8C6` | Chips/tags fill, accents on dark |
| `cream` | `#FBF8F1` | Page background; text on dark |

*Brightened 2026-10-17 from `#1F6F78 · #D9784A · #93C7B8 · #F4F1E8`: same hues, more saturation, lighter cream.
Teal deliberately keeps its depth — lighter teals (e.g. `#2A9BA8`) drop link/button text to ~3:1.*

- Tailwind's default palette is **removed** (`--color-*: initial` in `globals.css`), so `bg-white`, `text-gray-500`,
  etc. don't exist. Tints/shades are made only with opacity of the five tokens (`text-ink/70`, `bg-sage/30`,
  `border-ink/10`). No other hex values anywhere — including SVGs, OG images and the favicon.
- **Contrast rules (WCAG, computed):**
  - Light surfaces (`cream`): body text `ink` (14:1), muted `ink/70` (5.4:1), links `teal` (5.2:1 ✓;
    4.7:1 on `sage/25` boxes). `clay` and `sage` are **never text** on cream (2.6:1 / 1.5:1 ✗) — use them as
    fills, dots, underlines.
  - Dark surfaces (`ink`): text `cream` (14:1), muted `cream/70`, accents `sage` (9.2:1 ✓) and `clay` (5.4:1 ✓).
    `teal` is decorative only on dark (2.7:1 ✗).
  - Buttons: **primary** = `clay` bg + `ink` text (5.4:1 ✓). **Secondary** = `teal` bg + `cream` text (5.2:1 ✓),
    hover → `ink` bg (never `teal/90` — 4.3:1 ✗). **Ghost** = transparent + `ink` text + `ink/20` border.
  - Re-check every pair above (including opacity blends) before changing any token value.
  - Chips: `sage/35` bg + `ink` text on light; `sage/10` bg + `sage` text on dark.
- Light (cream) and dark (ink) sections alternate on the homepage. No theme toggle — the palette *is* the theme.
- Selection colour: `clay` bg, `ink` text. Focus ring: 2px `teal` outline, 3px offset (on dark: `sage`).

### Typography

- **Display:** Fraunces (serif, soft, editorial) — headings, big numbers, the name. Italic for emphasis words.
- **Body:** Geist (sans) — 17px base, 1.65 line-height, max ~68ch.
- **Mono:** Geist Mono — node labels, agent trace, chips, durations, metadata.
- All via `next/font/google` (self-hosted, no layout shift).
- Scale: H1 `clamp(2.6rem, 6vw, 5.25rem)`, H2 `clamp(2rem, 4vw, 3.25rem)`, tight tracking on display text.

### Layout & components

- Container `max-w-6xl`, gutters `px-4 sm:px-6 lg:px-8`. Works at 360px wide with no horizontal scroll.
- **Cards** — one system, built only from `src/components/card.tsx` (never hand-roll a card):
  - Shell `cardBase`: `rounded-[1.75rem]`, `border-ink/10`, cream, soft ink shadow. Clickable cards add `cardHover`
    (lift 6px + deeper shadow); cards on ink sections use `cardDark`.
  - **Full card** (capabilities, writing channels, "moment to watch"): `CardHead` (ink + teal glow + concentric
    sage rings, `card-rings` in globals.css) holding an `IconTile` (ink tile, sage glyph, clay node dot), a display
    title and a dark `Badge` → `CardWave` (teal→sage→clay band with a wavy lower edge) → body → `CardCta`
    (sage/25 pill, teal label, ink `ArrowCircle` that turns clay and swings ↗→ on hover).
  - **Image card** (projects, certificate): image replaces the head; `CardWave` sits under it.
  - **Compact card** (steps, decisions, promises, contact form): `CardTopBar` palette edge + `StepTile` number.
  - **Row card** (socials, other services): small `IconTile` + label + `ArrowCircle`.
  - Card heads in a grid share `min-h-*` so the waves line up. Whole-card links use the title's
    `after:absolute after:inset-0`, so nothing between the link and the shell may be `position: relative`.
  - Motion is CSS only and gated by `motion-safe` / `prefers-reduced-motion`.
- Background texture: faint dot grid (`ink` at 10%) on the hero and contact sections only.
- No highlighter bands or strokes behind words — emphasis is one Fraunces italic phrase (ui.md P5).
- Icons: inline SVG set in `src/components/icons.tsx` (no icon library → no version risk, tiny bundle).
- Motion: CSS only. Scroll reveals use `animation-timeline: view()` behind `@supports` and
  `prefers-reduced-motion: no-preference`. No animation library.

## 5. Information architecture

### Pages (every one is a separate, indexable URL)

| Route | Purpose |
|---|---|
| `/` | Home — the 10-second pitch + proof + featured work |
| `/projects` | Full archive with client-side category filter (all cards server-rendered) |
| `/work/[category]` | One area of work: its projects as video cards (lead / rows of three / halves — no orphans) |
| `/projects/[slug]` | Case study: video + chapters, problem, build, pipeline, decisions/guardrails, stack, repo |
| `/services` | The six capabilities as offers |
| `/services/[slug]` | Service landing page: deliverables, toolbelt, process, related projects, FAQ |
| `/about` | Story, now, experience & education timeline, certificate, full toolbelt, elsewhere |
| `/writing` | Medium articles (RSS, revalidated daily, static fallback) + YouTube + Kaggle |
| `/resume` | Web CV, print-to-PDF friendly |
| `/contact` | Firebase-backed form + direct channels + what happens next |
| `not-found` | Branded 404 with routes back to work/contact |

### Homepage sections (top → bottom)

1. **Hero** (cream, dot grid) — eyebrow (roles · 2 yrs), H1 with her full name + headline, one paragraph,
   CTAs ("Watch the work" clay, "Start a project" ghost), availability line, socials; right: **portrait + mini
   agent trace**.
2. **Proof strip** (ink) — 2 yrs · A+ diploma assessment · 6-month internship at P2P Clouds (completed) · project count
   with source (from `projects.length`) · BSCS student (AI).
3. **Work by category** (cream) — three category cards (AI agents & automation · AI & machine learning ·
   Full-stack web apps), each opening `/work/[category]` with its project video cards → each card opens the case study.
   Categories live in `categories` in `src/content/projects.ts`; a project joins one through its `group` field.
4. **Toolbelt** (cream) — six capability cards → service pages.
5. **Method** (ink) — how she takes an agent from idea to production (5 steps using her real stack).
6. **Journey** (cream) — experience & education timeline + NexSkill certificate card.
7. **Writing** (cream) — latest 3 Medium posts + YouTube/Kaggle.
8. **Contact band** (ink) — final pitch + buttons.

## 6. Content — the only facts we may use

- **Name:** Fatima Muhammad Hanif. Also: Fatima Hanif, Fatima Haneef (GitHub), FMH.
- **Role:** MERN Stack Developer & Agentic AI Engineer. **Experience:** 2 years. **Country:** Pakistan.
- **Education:** 12-month Diploma — "Web Development with AI" Micro Degree Program, **NexSkill** (Branch: ASTP;
  affiliated with PSDA & NAVTTC). Technical assessment **A+**, final project submitted, attendance **97%**.
  Modules: Agentic AI (2 mo), Generative AI (2 mo), Full Stack Web App Developer (2 mo),
  Chatbot & AI Agent (2 mo), Full Stack Web & AI Application Developer (4 mo).
- **Higher education:** **BSCS student (AI specialization)** — started 16 November 2026. Say "BSCS student", never
  "starting" or "admitted".
- **Internship:** 6 months at **P2P Clouds** — completed. `TODO(fatima): 2–3 concrete achievements.`
- **Availability:** open to full-time roles and freelance projects. Never say she is seeking an internship.
- **Experience:** Customer Service Representative, **Arfa Karim Technology Incubator**, 2 months.
- **Story hook:** her Medium article *"From Medical Student to Building Intelligent Systems in Pakistan"* —
  we only state "started in medicine, moved into intelligent systems" and link the article.
  `TODO(fatima): confirm wording.`
- **Socials:** LinkedIn `/in/webdeveloperfatimamuhammadhanif`, GitHub `Fatima-Haneef`, Kaggle `fatimamuhammadhaneef`,
  YouTube `@WebAndAIStudio`, Medium `fatimamuhammadhanif.medium.com`, Instagram `fatimamuhammadhanif_`,
  Facebook `fatimamuhammadhaniff`, Upwork `~01411bcbb0439e13ed`, Email `FatimaMuhammadHanif@outlook.com`.
- **Skills:** six capability groups exactly as she listed them — see `src/content/capabilities.ts`.
- **Projects** (details verified from the walkthrough videos and her repos — see `src/content/projects.ts`):
  Smart Farm Advisor (Google ADK multi-agent + MCP), Reconciliation Review (LangGraph, human-in-the-loop),
  Literature Mapper (LangChain Deep Agents), CodeLoop (AutoGen multi-agent) — all four recorded 22 Nov 2026 —
  MediBot (RAG), RegiClass (ML platform), Vogue AI (computer vision), GreenCart (MERN e-commerce),
  Tracalo AI (n8n + Gemini), FitClub (React front end).
  The four agent builds live in folders of the `evaluation-projects-2026` repo.
- **No live demo URLs exist.** The old site's "live" links were template placeholders — never use them.
  Videos + GitHub are the proof.
- **No testimonials, client counts, ratings or accuracy numbers** unless Fatima provides them.

## 7. Tech stack & conventions

- **Next.js 16 (App Router, Turbopack)**, React 19, TypeScript, **Tailwind CSS v4** (`@tailwindcss/postcss`).
- Server Components by default. `"use client"` only for: header (mobile menu/active link), hover video,
  walkthrough player, project filter, contact form, print button.
- Next 16 specifics: route `params` are **Promises** (`const { slug } = await params`); `generateStaticParams` +
  `dynamicParams = false` for projects/services; lint with `eslint` (not `next lint`).
- Content lives in typed modules under `src/content/` — pages never hard-code facts.
- Images through `next/image`. Videos are plain `<video>` with `preload="none"` + poster.
- No UI kit, no icon library, no animation library.
- Path alias `@/*` → `src/*`.

## 8. SEO spec

- `metadataBase` from `NEXT_PUBLIC_SITE_URL`; title template `%s · Fatima Muhammad Hanif`.
- Every page: unique title + description + canonical + Open Graph + Twitter card.
- OG images generated with `next/og` (root + one per project), palette-only.
- JSON-LD: `Person` + `WebSite` (layout), `ProfilePage` (about), `CreativeWork` + **`VideoObject`** +
  `BreadcrumbList` (case studies), `Service` + `FAQPage` (service pages).
- `sitemap.ts`, `robots.ts`, `manifest.ts`, `icon.svg`, `llms.txt` (a route in `src/app/llms.txt/`, for AI
  crawlers — on brand).
- Google Search Console verification via `GOOGLE_SITE_VERIFICATION` env.
- Performance budget: static pages, minimal client JS, fonts self-hosted, video `preload="none"`.

## 9. Firebase spec

- **Firestore** stores contact messages in `messages` (server-only writes through a Server Action using
  `firebase-admin`; client access fully denied by `firestore.rules`).
- **Email notification:** if `CONTACT_NOTIFY_EMAIL` is set, the action also writes to `mail` — install the
  official *Trigger Email from Firestore* extension and it sends the email.
- **Spam:** honeypot field + minimum time-on-form + zod validation.
- **Credentials:** `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` (service account), or
  automatic default credentials on Firebase App Hosting. Without them the form degrades to a clear
  "email me directly" message — the site still builds and runs.
- **Optional media hosting:** set `NEXT_PUBLIC_MEDIA_BASE_URL` (e.g. a public Firebase Storage / GCS bucket URL)
  to serve `/videos/*` from there instead of `public/`.

---

# PART 2 — BUILD PLAN & STATUS

## Phase 0 — Media pipeline
- [x] Inspect raw videos (ffprobe) and extract frames to understand each project
- [x] Compress walkthroughs → `public/videos/<slug>.mp4` (440 MB raw → ~20 MB total)
- [x] 8-second silent previews → `public/videos/previews/<slug>.mp4` (30–180 KB each)
- [x] Posters → `public/images/projects/<slug>.webp` (frames chosen from timestamp-labelled sheets)
- [x] FitClub + Tracalo screenshots and the NexSkill certificate in `public/images/`
- [x] Chapter timestamps verified against timestamp-labelled frame sheets

Run `bash scripts/media.sh` (needs ffmpeg on PATH or `FFMPEG=/path/to/ffmpeg`). The script passes
`-nostdin` to ffmpeg — without it ffmpeg swallows the job list and only the first video is processed.

## Phase 1 — Foundation
- [x] Next.js 16 + Tailwind v4 config, strict palette tokens, fonts, globals
- [x] Content modules: profile, projects, capabilities, posts
- [x] Layout, header, footer, icons, JSON-LD helper

## Phase 2 — Pages
- [x] Home (all 8 sections)
- [x] Projects archive + case studies (video + chapters + pipeline)
- [x] Services + service pages
- [x] About, Writing, Resume, Contact, 404

## Phase 3 — Firebase
- [x] Server Action + firebase-admin + rules + `firebase.json` + `apphosting.yaml`
- [ ] Create Firebase project, Firestore (production mode), service account → `.env.local`
- [ ] (Optional) Install *Trigger Email from Firestore* extension, set `CONTACT_NOTIFY_EMAIL`

## Phase 4 — SEO & launch
- [x] Metadata, OG images, sitemap, robots, manifest, llms.txt, JSON-LD
- [x] `npm install` → `npm run typecheck` → `npm run lint` → `npm run build` clean (26 static pages)
- [x] Browser-verified: no horizontal overflow at 360/390/768/1280px on every page, project filter,
      `?t=` video deep links, mobile menu, contact-form validation + value preservation + no-Firebase fallback
- [ ] Confirm the domain and set `NEXT_PUBLIC_SITE_URL` (default assumes `https://fatimahanif.dev`)
- [ ] Deploy (Vercel recommended; Firebase App Hosting supported), add domain, submit sitemap in Search Console
- [ ] Update LinkedIn, GitHub, Upwork, Medium, YouTube bios to link the new domain (backlinks = ranking)

## Phase 5 — Portfolio agent (`/ask`, ui.md §10)
- [x] `/api/ask` (Gemini Interactions API, streaming, `store: false`), corpus from `src/content/*`, guarded prompt,
      Firestore rate limit + monthly cap, `/ask` page + chat, hero question box, header/footer/sitemap/llms.txt gating
- [x] Off by default; verified against a mock provider (streaming, citations, invented paths dropped, Origin check)
- [ ] Fatima: confirm Gemini + the monthly cap (`ASK_MONTHLY_CAP`, default 500 answers)
- [ ] Set `ASK_ENABLED=true` + `ASK_API_KEY` (see `.env.example` / `apphosting.yaml`), run `npm run ask:eval` → 20/20
- [ ] (Optional) Firestore TTL policy on `ask_usage.expireAt` so hourly visitor counters clean themselves up

## Later (v2+)
- Headshot (`public/images/fatima.webp`, already on the home hero) on About + OG image + `Person.image` JSON-LD
- Testimonials section once real quotes exist
- Blog on-site (MDX) for long-form build logs, cross-posted to Medium with canonical pointing here
- Firestore view counters; guestbook with Firebase Auth
- Live AI demos in a `/lab` route (needs hosted model endpoints)

## Maintenance
- New project → add to `src/content/projects.ts`, run the media script for its video, done.

---

# PART 3 — OPERATING MANUAL

## Commands
```bash
npm install          # install deps
npm run dev          # http://localhost:3000
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm run build        # production build (must pass before deploy)
npm run ask:eval     # /ask eval — 20 questions against a running `next dev` with ASK_ENABLED=true + ASK_API_KEY
bash scripts/media.sh  # rebuild videos/posters/previews from raw recordings
```

## Machine notes (this PC)
- **C: drive was full (0 GB)** during the initial build, which broke npm and shell tooling. Use D: for caches:
  `npm config set cache D:\fmh-portfolio\.tooling\npm-cache` and set `TEMP`/`TMP` to a D: folder if needed.
- Raw recordings (`*.mp4` in the project root, ~970 MB) are **git-ignored** — never commit them. New raw videos
  go in the project root, not `public/videos/` (that folder ships). ffmpeg lives at
  `D:\fmh-portfolio\.tooling\ff\node_modules\ffmpeg-static\ffmpeg.exe` (pass it as `FFMPEG=`).
  Only the compressed files in `public/videos/` ship.

## Rules for future changes
- Read ui.md (§2 principles, §4 copy rules), §4 here (palette) and §6 (facts) before writing any UI or copy.
- No new colours, no new fonts, no UI/icon/animation libraries without a strong reason.
- Every new page needs: metadata, canonical, a sitemap entry, and JSON-LD if a schema type fits.
