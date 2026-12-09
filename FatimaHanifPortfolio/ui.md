# ui.md — Layout, styling & page architecture

The design source of truth for this portfolio. `CLAUDE.md` holds the facts, stack and build operations; when the two
disagree about anything visual, structural or about on-page copy, **this file wins**.

Every rule has an ID (P2, C3, L4 …) so a review can say exactly which rule a change breaks.
Read §2 and §4 before touching any UI or copy.

---

## 1. What this site is

**Positioning:** *I build the app — and the agent inside it.* One builder, both layers of modern software.

**Not an ordinary portfolio.** The site is evidence, not a brochure: every claim can be watched (video moments),
opened (source code), inspected (system diagrams) or — from Phase 4 — questioned (the portfolio agent).

Three readers, three jobs:

| Reader | Needs in the first screen | Lands on → goes to |
|---|---|---|
| Hiring team | Role, level, proof in 60 seconds, a way to reach her | `/` or `/hire` → a video moment → email / LinkedIn |
| Freelance client | "Can she build my thing?" and "what happens if I write?" | `/services/*` → a case study → `/contact` |
| Search & AI crawlers | Unique, factual, server-rendered pages | every page (metadata, JSON-LD, `llms.txt`) |

---

## 2. Principles (non-negotiable)

- **P1 · Proof over claims.** Every claim links to a video moment, a repo, a case study or the certificate.
  An adjective without evidence gets cut.
- **P2 · One job per page, one idea per section.** If a section can't state its job in one sentence, it goes.
- **P3 · Say it once.** The role line appears once per page at most. No sentence is copy-pasted between pages.
  No list of tools is repeated on the same page.
- **P4 · Plain labels.** A recruiter who doesn't code must understand every label. No code cosplay:
  no `node:` labels, no `step_01`, no `build_agent()`, no `state.now`. Monospace is reserved for real code,
  tool names, timestamps, dates and data.
- **P5 · Emphasis through type, not decoration.** No highlighter bands, no strokes behind words, no gradient text.
  At most one italic (Fraunces) phrase per heading.
- **P6 · The palette is the theme.** Five tokens, tints by opacity only (§5.1).
- **P7 · Motion explains or rewards.** It never loops for decoration (§5.5).
- **P8 · Never invent facts.** Unknowns are `TODO(fatima)` comments in `src/content/*`. A section whose facts
  don't exist yet is not built — no placeholder copy ever ships.
- **P9 · Honest visuals.** Nothing is labelled "live", "real-time" or "AI-powered" unless it is.

---

## 3. Remove list (Phase 1)

| Remove | Where it lived | Replace with |
|---|---|---|
| Section labels `02 · node: work`, `node: memory`, `node: end` … | `NodeLabel` / `SectionHeading` in `ui.tsx`; every page; contact band; 404; OG kicker | A plain H2. An eyebrow only when it informs (§6.3) |
| Highlighter band (`.marker`) | `globals.css`; hero H1, work heading, About H1, Contact H1 | Nothing, or one Fraunces italic phrase (P5) |
| Code-style labels: `build_agent()` badges, `step_01`, `decision_01`, `state.now` | capability cards, service hero, About toolbelt, other-services rows, method, decisions, About | Plain words: "2 case studies", "Right now"; numbers live in the step tile |
| Footer palette hex strip and "Built with Next.js, Tailwind CSS & Firebase" | `site-footer.tsx` | Nothing — the © line only |
| Footer bio that repeats the role | `site-footer.tsx` | Nothing |
| Header subline "MERN · AGENTIC AI" | `site-header.tsx` | The name only |
| "internships" as something she's seeking | `profile.availability`, `llms.txt`, contact metadata, budget options | "Open to full-time roles and freelance projects." The P2P Clouds internship is shown as *completed* experience |
| Fake console on the 404 page ("no node matches this route") | `not-found.tsx` | A plain message and three routes back |
| "● live" on the hero agent card | `agent-trace.tsx` | "Example run", until Phase 4 makes it real (P9) |
| About paragraph repeating the hero's stack sentence | `about/page.tsx` | Trimmed (P3) |
| `fn` field on capabilities | `capabilities.ts` | Deleted — nothing renders it any more |

---

## 4. Copy rules

- **C1 · Voice.** First person, plain, specific, short sentences. Show the mechanism ("answers only from retrieved
  context") instead of the adjective ("intelligent").
- **C2 · Role line** ("MERN stack developer & agentic AI engineer"): visible once on Home (hero), About, Resume and
  `/hire`. Never in the header, footer, cards or section headings.
- **C3 · Keywords live in metadata.** Each page gets one natural phrasing in its title and description, and every
  description is unique. Visible copy talks about the work, not the search terms.
- **C4 · Headlines promise what the reader gets.** "Projects you can watch" ✓ — "Passionate developer" ✗.
- **C5 · Banned words**, in addition to the CLAUDE.md list: *node, input/output* (as section names), *state*,
  function-call labels, *unlock, leverage, elevate, innovative, cutting-edge, seamless, passionate*.
- **C6 · Numbers** come only from `src/content/*`.
- **C7 · Availability** has one source: `profile.availability` = "Open to full-time roles and freelance projects".
- **C8 · Names.** The full name is the H1 on Home and About; "Fatima Hanif" in the header; "I" everywhere else.
  No "by Fatima Muhammad Hanif" in visible copy (that belongs in metadata).
- **C9 · Sentence case** for every heading, button, badge and label.
- **C10 · Buttons** say what happens: "Watch the walkthrough", "Read the case study", "Email me". Never
  "Click here" or "Learn more".

---

## 5. Visual system

### 5.1 Palette — five tokens, unchanged

| Token | Hex | Use | Never |
|---|---|---|---|
| `ink` | `#142B2F` | Body text on light, dark surfaces, icon tiles | — |
| `teal` | `#117480` | Links, secondary buttons, focus ring, data labels on light | Text on ink (2.7:1) |
| `clay` | `#EC7E4A` | Primary button fill, node dots, the one warm accent per view | Text on cream (2.6:1) |
| `sage` | `#97D8C6` | Chips, badges and accents on ink, stat values on ink | Text on cream (1.5:1) |
| `cream` | `#FBF8F1` | Page background, text on ink | — |

The contrast table lives in `CLAUDE.md §4`. Any new text/background pair is checked before merge (≥ 4.5:1 text,
≥ 3:1 UI).

**Surfaces.** Three only:
- **Paper** — `cream`, the default.
- **Ink** — `surface-dark`, for proof, method and closing bands.
- **Mist** — `bg-sage/15` on cream, for one "thesis" band per page at most.

**L1 · Rhythm.** Never two ink sections back to back. Every page ends in one ink block (contact band + footer).

### 5.2 Typography

| Style | Font | Size / line-height / tracking | Use |
|---|---|---|---|
| Display | Fraunces | `clamp(2.75rem, 6vw, 5.5rem)` / 1.02 / −0.03em | Home H1 only |
| H1 | Fraunces | `clamp(2.4rem, 5vw, 4.25rem)` / 1.05 / −0.02em | Page titles |
| H2 | Fraunces | `clamp(2rem, 3.6vw, 3rem)` / 1.08 / −0.02em | Section titles |
| H3 | Fraunces | 1.5rem / 1.2 | Card titles |
| Lead | Geist | 1.25rem / 1.6 | One paragraph under a title |
| Body | Geist | 1.0625rem / 1.65, max 68ch | Everything else |
| Small | Geist | 0.875rem / 1.5 | Meta, captions |
| Data | Geist Mono | 0.72rem, uppercase only for badges | Tool chips, timestamps, dates, durations |

- **T1** One italic phrase per heading at most; no colour changes inside headings except one `text-sage` /
  `text-clay` phrase on ink.
- **T2** Display text is never wider than about 22 characters per line (`text-wrap: balance`).
- **T3** Eyebrows (§6.3) use Geist 0.8rem medium, teal, +0.08em tracking — never mono.

### 5.3 Space & grid

- Container `max-w-6xl` (72rem); gutters `px-4 sm:px-6 lg:px-8`; must work at 360px.
- 12-column grid from `lg`. Spacing scale: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 px.
- **S1** Section padding: standard `py-20 md:py-28`; compact `py-14 md:py-20` (bands, rails).
- **S2** Heading → content gap: `mb-10 md:mb-14`. Card grid gap: `gap-5` (`gap-6` for image cards).
- **S3** Never more than eight sections on a page. If a ninth is needed, a page is missing.

### 5.4 Shape & elevation

| Element | Radius |
|---|---|
| Buttons, chips, badges, CTA pills | full |
| Cards and panels | 28px (`rounded-[1.75rem]`) |
| Icon and step tiles | 16–18px |
| Inputs | 12px |

| Level | Use | Shadow (ink only) |
|---|---|---|
| e0 | Rows, inputs | none — border `ink/10` |
| e1 | Cards at rest | `0 18px 50px -30px ink/40` |
| e2 | Cards on hover | `0 34px 70px -30px ink/55` + 6px lift |
| e3 | Floating (hero card, dialogs) | `0 30px 80px -30px ink/55` |

### 5.5 Motion

| Motion | Duration | Where |
|---|---|---|
| Colour / border change | 150–200ms | Links, buttons |
| Card lift, icon-tile tilt, arrow swing | 300ms | Clickable cards |
| Ring widen | 700ms | Card heads |
| Palette wave slide | 900ms | Card waves and top bars |
| Scroll reveal | once, ≤ 28px rise + fade | Section content |
| Hero agent card | sequenced once on load | Hero only |

- **M1** Banned: decorative infinite loops (only the availability pulse and the typing cursor loop), parallax,
  scroll-jacking, text scramble, typewriter headings, cursor followers.
- **M2** Every transform sits behind `motion-safe:` / `prefers-reduced-motion: no-preference`.
- **M3** CSS only. No animation library.

### 5.6 Icons & imagery

- Inline SVG on a 24px grid, 1.75 stroke (`icons.tsx`). Icons live inside icon tiles, never floating in text.
- Photos: Fatima's portrait on Home, About and `/hire` only. Project imagery is real frames from her videos.
- No stock photos, no AI-generated people, no emoji, no logo walls.

### 5.7 Texture — each in exactly one place

- Dot grid: hero and 404 only.
- Concentric rings: card heads only.
- Palette wave: card waves and card top bars only.
- Nothing else is decorative.

---

## 6. Components

### 6.1 Header
- Logo mark + "Fatima Hanif". Nav: **Work · Systems · Services · About · Writing**.
  CTA "Hire me" → `/hire` (primary button).
- Sticky, `bg-cream/85` + blur, hairline border. Active item: ink pill.
- Mobile: a full-width sheet with the same items plus Resume and Contact.
- Phase 4 adds an **Ask** button (ghost, with a chat icon) left of the CTA.

### 6.2 Footer (ink)
- Identity column: logo, full name, professional social icons. No bio, no role line, no stack credits, no palette.
- Link columns: **Site** (Home, Work, Systems, Services, About, Writing, Now, Resume, Contact) · **Case studies** ·
  **Services**.
- Bottom line: `© {year} Fatima Muhammad Hanif`. Nothing else.

### 6.3 Section header (replaces `NodeLabel` + `SectionHeading`)
- Anatomy: optional **eyebrow** → H2 → optional **lead** (≤ 2 sentences).
- The eyebrow appears only when it adds information the title doesn't
  (e.g. "Case study · RAG chatbot", "Updated October 2026"). Never a number, never a code token.

### 6.4 Buttons
- **Primary** — clay fill, ink text (one per view). **Secondary** — teal fill, cream text, hover → ink.
  **Ghost** — ink/20 border. **Ghost-dark** on ink.
- A trailing arrow only when the button navigates. A leading icon only for Email / GitHub / Play.

### 6.5 Card system — `src/components/card.tsx` (built)

| Type | Anatomy | Used for |
|---|---|---|
| Full card | Ringed ink head (icon tile, title, badge) → palette wave → body → CTA pill | Services, writing channels, "moment to watch", Ask |
| Image card | Real image/video head → wave → body → CTA pill | Projects, certificate, `/hire` moments |
| Compact card | Palette top bar → step tile → title → text | Method steps, decisions, promises, forms |
| Row card | Small icon tile → label + meta → arrow circle | Socials, other services, tool index |
| Stat tile | Value (Fraunces) + plain label, links to its proof | Proof rail, `/hire` credentials |

- **K1** Badges carry information in plain words ("RAG chatbot", "2 case studies", "1 year").
- **K2** Card heads in one grid share a `min-h-*` so their waves align.
- **K3** A whole-card link uses the title's `after:absolute after:inset-0`; nothing between that link and the
  card shell may be `position: relative`.
- **K4** Non-clickable cards never lift on hover (only tiles may tilt).

### 6.6 Chips
Tool names only, `bg-sage/35 text-ink` on light, `bg-sage/10 text-sage` on ink. At most 4 chips on a card and
7 in a case-study hero.

### 6.7 Video moment link
`▶ 1:10 · Refuses an out-of-scope question` → `/projects/<slug>?t=70`. Built from `chapters` + a new
`keyMoment` field (§9). This is the site's main proof unit.

### 6.8 System diagram
Pipeline stages as connected nodes (horizontal from `lg`, vertical below). Each stage expands to show its detail,
tools and — when mapped — a moment link into the video. Shared by case studies and `/systems`.

### 6.9 Forms
Labels above fields, 12px radius, teal focus border, clay error border + message in ink on `clay/15`.

### 6.10 Services rail — `src/components/services-rail.tsx` (Home only)
Deliberately **not** the card system, so Home's services don't read like its project cards.
- Six solid colour panels in palette order ink · teal · clay · sage · ink · teal (clay once — the one warm accent).
  Text pairs: cream on ink/teal, ink on clay/sage; muted text only on ink and sage.
- **From `lg`:** one row, 32rem tall. Closed panel = icon tile, vertical title, the case-study count as a big
  Fraunces numeral. The hovered or focused panel widens (flex-grow 4.2, 550ms) and fades in its detail: count,
  title, one line, four tools, and a real screenshot of its lead project peeking up from the bottom edge.
  With nothing hovered, the first panel stays open. CSS only (`:has()`), see "Services rail" in `globals.css`.
- **Below `lg`:** every panel open, as bands in a 1- or 2-column grid — touch has no hover.
- Whole panel links to `/services/[slug]`; focus shows an ink outline around the panel. Reduced motion: no transitions.

---

## 7. Layout patterns

- **L2 · Hero split** — text 7 columns / visual 5 columns on `lg`; stacked (text first) below.
- **L3 · Proof rail** — 5 stat tiles on ink; each links to its proof (certificate, timeline, project list).
- **L4 · Bento** (featured work) — 12-column: lead project 8×2; others 4×1. On `md`: lead full width, others
  2-up. On mobile: one column.
- **L5 · Thesis split** (Mist) — two panels joined by a connector line: *The app* | *The agent*, each grounded in a
  real project.
- **L6 · Card grid** — 3-up on `lg`, 2-up on `sm`, 1-up on mobile.
- **L7 · Sticky aside** — main column + a 1/3 sticky card on `lg` (case studies, About).
- **L8 · Stepper** — numbered compact cards; 5-up on `lg`, horizontal scroll-snap on `md`, stacked on mobile.
- **L9 · Hero stage** — the signature composition (§7.1).
- **L10 · Straddle bar** — a floating ink card that sits half in the hero and half in the next section, so the
  hero hands over to the page instead of ending in a hard line. Used once: the proof rail.

### 7.1 Hero stage (L9)

What the reference heroes do well, and what we keep:
- The person is the anchor, framed by a bold brand shape rather than a plain rectangle.
- Proof floats around the photo as small badges, so credibility reads before the first scroll.
- Stats sit at the hero's edge instead of in a separate band further down.

What we don't take from corporate templates: invented numbers ("500+ clients"), generic copy ("We grow your
business"), stock gradients, and rows of decorative dots or blobs that mean nothing.

**Anatomy (`lg`, 12 columns)**

```
┌──────────────── text · 7 cols ─────────────────┬──────────── stage · 5 cols ────────────┐
│ Fatima Muhammad Hanif    ● Available (pill)    │        ╭───────────────────╮           │
│                                                │   ●A+  │   arch (ink, rings)│  ●6 builds│
│ I build the app —                              │        │                   │           │
│ and the agent inside it.   (one italic phrase) │        │     portrait      │           │
│                                                │  ╭─────┴──────╮            │           │
│ One paragraph (role line once).                │  │ agent card │  ▶ 1:10    │           │
│ [Watch the work]  [Start a project]  in gh up  │  ╰────────────╯  moment    │           │
└────────────────────────────────────────────────┴───────────────────────────────────────┘
        ╭──────────── proof rail · ink straddle bar (L10) ─────────────╮
        │ 2 years │ A+ diploma │ internship ✓ │ N builds │ BSCS student │
        ╰───────────────────────────────────────────────────────────────╯
```

- **Arch** — an ink panel with a fully rounded top (`rounded-t-full`), concentric rings centred behind the
  head, and a clay node dot where the arch meets the baseline. It is the card-head language at hero scale, so
  the hero and the cards read as one system.
- **Portrait** — cropped to the arch. With a transparent cut-out (open question §13), the head rises past the
  arch's top edge for depth; until then the existing photo fills the arch (`object-cover`).
- **Orbit** — one thin teal arc traced around the arch, carrying exactly three proof badges (cream pills,
  e1 shadow), each a link:
  `A+ · Web Dev with AI diploma` → certificate · `N builds · public source` → `/projects` ·
  `▶ 0:56 · GreenCart: a new product goes live` → that video moment.
  **H1 · The first screen sells outcomes.** Every hero element must read as a win to a client with zero context
  (a result, a credential, a number). Guardrails and refusals ("says I don't know", "declines to answer") are
  strengths only once explained — they belong on their case study, never in the hero or a page's first section.
- **Agent card** — overlaps the arch's lower-left, as it does now (Phase 4 makes it the Ask entry).
- **Availability pill** — teal dot (the only pulse on the page) + `profile.availability`, next to the name.
- **Proof rail** — becomes the straddle bar (L10): `-mb-16` into the next section, `rounded-[1.75rem]`, e3
  shadow, five stat tiles divided by hairlines.
- **Below `lg`** — text first; then the arch at 80% width, centred; badges sit in a row under the arch instead
  of orbiting; the agent card overlaps the arch's bottom edge; the proof rail becomes a 2-column grid.
- **Motion** — on load, the arch rings widen once, the badges fade up one after another (120ms apart) and the
  agent card runs its sequence. Nothing loops except the availability pulse and the cursor. Reduced motion:
  everything is shown at once.

---

## 8. Information architecture

### 8.1 Sitemap

| Route | Job (one sentence) | Status |
|---|---|---|
| `/` | Convince in 10 seconds and route each reader to proof | Rework (Phase 2) |
| `/projects` | Let any reader find the build closest to their need | Keep |
| `/work/[category]` | Show one area of work as video cards, each opening its case study | **New** |
| `/projects/[slug]` | Prove one build end to end: watch it, inspect it, read the decisions | Rework (Phase 2) |
| `/systems` | Show engineering depth: every build as the system it is, plus a tool index | **New** |
| `/services` | Let a client pick the capability that matches their problem | Keep |
| `/services/[slug]` | Turn a client with a specific need into a message | Polish |
| `/hire` | Let a hiring team decide in 60 seconds and reach out | **New** |
| `/about` | The person: story, path, right now | Polish |
| `/now` | Show momentum: what she's building, learning and writing this month | **New** |
| `/writing` | Show she can explain what she builds | Keep |
| `/resume` | A printable CV | Keep (out of the main nav) |
| `/contact` | Take the message | Keep |
| `/ask` | Let anyone question the portfolio and get sourced answers | **New** (Phase 4) |

**Pages considered and rejected:** `/work-with-me` (repeats `/services` + the contact page's "what happens next"),
`/uses` (no facts supplied), `/testimonials` (none yet), an on-site blog (Medium already holds the writing),
`/lab` (folded into `/ask` — no demos without real endpoints, P9).

### 8.2 Page blueprints

**Home `/`** (maximum eight sections)
1. **Hero** (Paper, dot grid fading out at the edges) — the hero stage (§7.1): name + availability pill, display
   H1 (one italic phrase), one paragraph (the role line, once), "Watch the work" (primary) + "Start a project"
   (ghost), socials | arch + portrait + orbit badges + agent card.
2. **Proof rail** (Ink straddle bar, L10) — stat tiles: 2 years · A+ diploma · 6-month internship (completed) ·
   project count with source · BSCS student. Each tile links to its proof.
3. **Work by category** (Paper) — three category cards (cover poster + hover preview, project list) → `/work/[category]`,
   where every project card carries a video moment link (§6.7).
4. **The app and the agent** (Mist) — thesis split (L5): GreenCart's product layer | MediBot's AI layer →
   "See every system" (`/systems`).
5. **Services** (Paper) — the six full cards.
6. **How I build an agent** (Ink) — stepper (L8), the five method steps.
7. **Writing** (Paper) — three post cards (date, title, two-line excerpt, "Read on Medium").
8. **Contact band** (Ink) + footer.

The experience timeline leaves Home: it lives on About and `/hire` (P3). The proof rail covers credentials here.

**Case study `/projects/[slug]`**
Hero (category badge, H1, tagline, Source + Walkthrough buttons, ≤ 7 chips) → player + chapters →
two-column: problem + what I built | sticky "moment to watch" card → **System diagram** (Ink, §6.8) →
decisions (3 compact cards) → next case study as an image card → contact band.

**`/systems`** — new
1. Header: H1 "Systems", lead "Every build, drawn as the system it is."
2. A legend of layers: App · AI · Data · Automation (badges).
3. One block per project: name, category badge, links (case study, source) + its system diagram, with stage
   moments linking into the video.
4. **Tool index:** every tool from `projects[].stack`, A–Z, as row cards listing which systems use it.
   Generated from data, so it can never drift.
JSON-LD: `CollectionPage` + `ItemList`.

**`/hire`** — new
1. Snapshot (Paper): small portrait, H1 name, role line, availability, country, buttons:
   "View resume" · "Email me" · "LinkedIn".
2. Proof in 60 seconds: 3–4 image cards, one video moment each (§6.7).
3. What I'd own on a team: 3 full cards drawn from capabilities, each with its case-study count.
4. Credentials: stat tiles (A+ · 97% · 6-month internship, completed · BSCS student) + certificate card.
5. Path: the condensed timeline.
6. Hiring FAQ — only questions Fatima has answered (start date, remote/on-site, time zone). Hidden until then.
7. A closing band variant: "Hiring? Let's talk."
JSON-LD: `ProfilePage` + `Person`.

**`/now`** — new
Eyebrow "Updated {date}"; three compact cards (Building · Learning · Writing) from a `now` content module;
links to the latest post and to `/hire`. `TODO(fatima)`: refresh monthly. Pattern borrowed from nownownow.com.

**About** — story with portrait | "Right now" card (links to `/now`); timeline + certificate; the full toolbelt
moves to the `/systems` tool index (About links there, P3); "Find me elsewhere" row cards.

**`/ask`** — new, Phase 4 (see §10).

### 8.3 Navigation map
- Header: Work · Systems · Services · About · Writing + "Hire me" (+ Ask in Phase 4).
- Footer: everything, including Now, Resume and Contact.
- Contextual links: About → Now, Systems; Services → case studies; case studies → Systems, services; `/hire` →
  Resume.

---

## 9. Content model changes

| Field | Where | Purpose |
|---|---|---|
| `keyMoment: { t: number; label: string }` | `Project` | The video moment links (§6.7). Chosen from existing chapters |
| `pipeline[].layer: "app" \| "ai" \| "data" \| "automation"` | `Project` | Diagram colouring and the `/systems` legend |
| `pipeline[].t?: number` | `Project` | A stage → video moment link, only where a chapter shows that stage |
| `now: { building; learning; writing; updated }` | new `src/content/now.ts` | `/now` and About's "Right now" card |
| `hire: { startDate?; workMode?; timezone? }` | `profile.ts` | `/hire` FAQ — rendered only when filled |
| `fn` | `Capability` | **Deleted** (P4) |

---

## 10. The portfolio agent (`/ask`, Phase 4)

The literal version of the headline: the portfolio has an agent inside it, built on the MediBot principle.

**Behaviour contract**
- Answers only from the site's own content (`src/content/*`, case studies, post titles). Every answer ends with
  source links to the pages it used.
- Not in the corpus → "I don't know that — Fatima can answer directly" + a contact link. It never guesses.
- Refuses unrelated jobs (general coding help, essays) in one polite line. No opinions about other people.
- Answers in at most 120 words. No memory across sessions.

**Build**
- `POST /api/ask` (Route Handler, Node runtime), streaming.
- The corpus is a build-time JSON of the content modules with a source URL per chunk. It's small, so the
  whole thing goes in the system prompt — no vector database.
- Provider: `TODO(fatima)` — Gemini fits her existing stack. Key in `ASK_API_KEY`; on/off switch `ASK_ENABLED`.
- Rate limit per IP (a Firestore counter), a max-token cap and a monthly budget cap. No chat logs by default.
- Evaluation: 20 fixed questions with expected sources, run before every deploy.

**UI**
- A full card: ink head ("Ask the portfolio" + badge "Answers from this site only") → chat body →
  suggested-question chips.
- Answer bubbles end with citation chips that link to pages.
- The hero agent card becomes the entry point: its input sends the question to `/ask?q=…`, and the
  "Example run" label disappears because the run is now real.

---

## 11. Accessibility, performance, SEO

- **A1** WCAG 2.2 AA. Visible focus (teal, sage on ink). One H1 per page. Headings in order.
- **A2** Every interactive diagram stage is a `<button>` or `<details>`; nothing works on hover only.
- **A3** Video moments say the timestamp *and* what happens ("1:10 · refuses an out-of-scope question").
- **R1** Server components by default. New client JS is allowed only for: the system diagram, the `/systems` tool
  filter and the `/ask` chat.
- **R2** The hero portrait is the LCP image (`priority`). Videos `preload="none"`. Fonts self-hosted.
- **R3** Every new page: unique title + description (C3), canonical, OG image, sitemap entry, JSON-LD
  where a type fits, a line in `llms.txt` (`src/app/llms.txt/route.ts`).

---

## 12. Phases & acceptance

- [x] **Phase 0 — Card system** (`card.tsx`, rings, wave, CTA pill)
- [x] **Phase 1 — Clean-up:** everything in §3
- [x] **Phase 2 — Layout:** hero stage + straddle proof rail (§7.1), section header (6.3), header/footer
      (6.1–6.2), Home blueprint, video moment links, system diagram on case studies, writing post cards,
      About polish
- [x] **Phase 3 — New pages:** `/systems`, `/hire`, `/now` (+ the content fields in §9).
      Held back until Fatima answers (P8): the `/hire` FAQ and the `/now` "Learning" card (§13)
- [ ] **Phase 4 — Portfolio agent:** `/ask` (needs a provider key and a budget).
      Built and **off by default** — the page, `/api/ask`, the header/footer links, the hero question box and the
      sitemap/`llms.txt` lines appear only when `ASK_ENABLED=true` + `ASK_API_KEY` are set (and Firebase, outside
      `next dev`). Gates 1–5 pass in both states; the UI was verified against a mock of the Gemini Interactions API.
      Ticked once Fatima confirms the provider and monthly cap and `npm run ask:eval` passes 20/20 on the real model

**Every phase is accepted only when:**
1. `npm run typecheck`, `npm run lint` and `npm run build` pass.
2. Screenshots at 360 / 768 / 1280px show no horizontal scroll and no overlapping elements.
3. New colour pairs pass the contrast check (§5.1).
4. This banned-pattern search returns nothing in `src/`:
   `rg -n "node:|NodeLabel|step_|decision_|state\.now|\.marker|internships?\b.*open|Built with|● live" src`
5. The rules in §2 and §4 are re-read against the diff.

---

## 13. Open questions for Fatima

- **Availability:** full-time roles and freelance projects — remote only, or on-site too? Which city or time zone?
- **`/hire`:** earliest start date; notice period, if any.
- **P2P Clouds:** two or three concrete things you shipped (still a `TODO` in `profile.ts`).
- **`/now`:** what you're building, learning and writing this month.
- **`/ask`:** which model provider, and the monthly budget cap.
- **Portrait:** the original high-resolution photo — ideally also a transparent-background cut-out (PNG,
  ≥ 1200px tall) so the hero portrait can break out of the arch (§7.1).
- **Hero references:** the four magnific.com links block automated access. Screenshots of them would let §7.1
  match any specific detail you liked.
