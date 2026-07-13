# Suvarshan Muntha — 3D Creator-Style Portfolio

A dark-theme, motion-rich portfolio built with **React + TypeScript + Tailwind CSS + Framer Motion**, adapted from a "3D Creator" landing page template — restyled entirely around Suvarshan's real skills, experience, and projects.

---

## Tech Stack

| Layer      | Technology                          |
|------------|--------------------------------------|
| Framework  | React 18 + TypeScript                |
| Build tool | Vite 5                               |
| Styling    | Tailwind CSS 3                       |
| Animation  | Framer Motion 12                     |
| Icons      | lucide-react                         |
| Font       | Kanit (Google Fonts, weights 300–900)|

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

```bash
npm run build      # production build → dist/
npm run preview    # preview the production build locally
```

---

## Project Structure

```
suvarshan-3d/
├── index.html                  ← Kanit font import, page title
├── tailwind.config.js          ← Kanit font family, base/ink colors
├── src/
│   ├── main.tsx                ← React root
│   ├── App.tsx                 ← Assembles all 5 sections in order
│   ├── index.css               ← Global reset, .hero-heading gradient class
│   ├── assets/
│   │   └── profile.jpg         ← Suvarshan's photo (hero portrait)
│   ├── data/
│   │   └── portfolioData.ts    ← ALL content lives here (see below)
│   ├── components/
│   │   ├── FadeIn.tsx          ← Scroll/mount reveal wrapper
│   │   ├── Magnet.tsx          ← Mouse-following hover effect (hero photo)
│   │   ├── AnimatedText.tsx    ← Character-by-character scroll reveal
│   │   ├── ContactButton.tsx   ← Signature gradient pill CTA
│   │   └── LiveProjectButton.tsx ← Ghost pill CTA (project cards)
│   └── sections/
│       ├── HeroSection.tsx     ← Nav + "Hi, i'm suvarshan" + portrait
│       ├── MarqueeSection.tsx  ← Scroll-driven tech-stack marquee
│       ├── AboutSection.tsx    ← Bio + 4 decorative corner icons
│       ├── ServicesSection.tsx ← White section, 5 numbered services
│       └── ProjectsSection.tsx ← Dark sticky-stacking project cards
```

---

## What Changed From the Original Template

The brief was a generic "Jack — 3D Creator" template. Every structural
and animation behaviour was kept **exactly** as specified — same layout,
same Framer Motion mechanics, same scroll physics — but all content was
replaced with Suvarshan's real profile:

| Original                          | Replaced With                                      |
|------------------------------------|-----------------------------------------------------|
| "Hi, i'm jack" / 3D Creator tagline | "Hi, i'm suvarshan" / Full Stack AI Developer tagline |
| Nav: About / Price / Projects / Contact | About / Skills / Projects / Contact             |
| 21 studio screenshot GIFs (marquee)| 21 real tech-stack tiles (Angular, AWS, Claude API, etc.) generated as gradient cards — no fabricated screenshots |
| 4 bespoke 3D render PNGs (About)   | 4 lucide-react icons (Cloud / Cpu / Database / Box) in gradient discs — mirrors his cloud + AI + data stack |
| 5 generic creative services        | 5 real services: Frontend, Backend & APIs, Cloud & DevOps, Generative AI Integration, Database Architecture |
| 3 fictional client projects with CDN screenshots | 3 real projects from his resume: RSI Waste Management, HRMS with Generative AI, Enterprise Cloud Migration — with placeholder gradient art in place of unavailable real screenshots |

**Why placeholder art instead of real screenshots?** The tech-stack
marquee and project cards need visual tiles, but no real screenshots of
Suvarshan's enterprise projects (they're internal client systems) were
available to embed. Rather than invent fake screenshot URLs, each tile
is a generated gradient + label/emoji that's honest about what it is —
swap these for real screenshots any time by editing the `gradient` /
`icon` fields in `portfolioData.ts`, or replacing the placeholder `<div>`
blocks in `ProjectsSection.tsx` / `MarqueeSection.tsx` with `<img>` tags.

---

## Editing Content

**Everything text-based lives in one file:** `src/data/portfolioData.ts`

| To change...                  | Edit...                                  |
|--------------------------------|-------------------------------------------|
| Tech stack marquee tiles      | `TECH_STACK` array                        |
| Bio paragraph                 | `ABOUT_TEXT`                              |
| Services list                 | `SERVICES` array                          |
| Projects (name, desc, stack)  | `PROJECTS` array                          |
| Contact details               | `CONTACT_INFO`                            |

**To swap the hero photo:** replace `src/assets/profile.jpg` with a new
image of the same filename (or update the import in `HeroSection.tsx`).

**To use real project screenshots:** in `ProjectsSection.tsx`, replace
the gradient `<div>` blocks inside the image grid with:
```tsx
<img src={project.imageUrl} className="rounded-[..] object-cover" />
```
and add an `imageUrl` field to each `ProjectItem` in `portfolioData.ts`.

---

## Component Behaviour Reference

### FadeIn
Generic reveal wrapper. Animates `opacity` + `x`/`y` offset → 0 the
first time the element scrolls into view (`viewport={{ once: true }}`).
Used for every heading, nav item, and card across all 5 sections.

### Magnet
Wraps the hero portrait. Tracks mouse position; while the cursor is
within `padding` (150px) of the image's bounding box, the image
translates toward the cursor, divided by `strength` (3) for resistance.
Eases back out over 0.6s when the cursor leaves.

### AnimatedText
Used once, in the About section bio. Splits the paragraph into words,
each wrapped in its own `motion.span`. As the paragraph scrolls through
the viewport, each word's opacity ramps `0.2 → 1` based on its position
in the string mapped onto scroll progress.

### MarqueeSection scroll physics
Two rows of tiles. A `scroll` listener (passive, cleaned up on unmount)
computes `offset = (window.scrollY - sectionTop + innerHeight) * 0.3`.
Row 1 translates by `offset - 200` (drifts right as you scroll down);
Row 2 translates by the negative of that (drifts left).

### ProjectsSection sticky-stack
Each card is `position: sticky` inside an `85vh` container, offset by
`index * 28px` from the top so cards stack visually. Framer Motion's
`useScroll` + `useTransform` scales each card down slightly
(`1 - (totalCards - 1 - index) * 0.03`) as the next card scrolls over it,
producing a "flipping through a deck" effect.

---

## Responsive Breakpoints

Follows Tailwind defaults (`sm: 640px`, `md: 768px`, `lg: 1024px`),
mobile-first. Headings use `clamp()` for fluid type scaling across all
viewport sizes — from small phones up to ultra-wide monitors.

---

## Known Limitations / Notes

- **No live npm install was run** in this environment (sandboxed, no
  network access) — the code has been manually reviewed for syntax and
  structural correctness, but run `npm install && npm run dev` locally
  to do a final visual pass before deploying.
- **Project card images are generated placeholders**, not real product
  screenshots (see "What Changed" above for why, and how to swap them).
- **Contact form is not wired to a backend** — `ContactButton` and
  `LiveProjectButton` currently link to `mailto:` by default. Wire up a
  real form/API if you want in-page submission instead of opening the
  visitor's email client.
