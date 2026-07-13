# bhavik.id — BHAVIK.OS

A personal engineering operating system. The portfolio of **Bhavik Panchal**, Senior Software Engineer — built as a running system, not a brochure: boot sequence, live telemetry, ⌘K command palette, and a real terminal wired to the same data layer that renders every section.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS · GSAP + ScrollTrigger · Framer Motion · Lenis

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

## Deploy (Vercel — recommended)

1. Push this folder to a GitHub repo.
2. Import the repo at vercel.com → framework auto-detects Next.js → Deploy.
3. Add `bhavik.id` under Project → Settings → Domains and point the domain's DNS at Vercel.

No environment variables required.

---

## What's inside

```
app/
  layout.tsx          fonts, SEO metadata, JSON-LD Person, system chrome
  page.tsx            the single-scroll narrative
  globals.css         design tokens in use: grid field, HUD cards, noise, type
  opengraph-image.tsx generated 1200×630 OG card
  sitemap / robots / manifest / icon.svg
components/
  system/             Preloader · StatusBar (w/ scroll progress) · Cursor ·
                      SectionNav · CommandPalette · SmoothScroll (Lenis + GSAP)
  sections/           Hero (+ canvas field) · About (holo portrait) ·
                      Capabilities · Stack · OpenSource (Frozzer) ·
                      Experience · Terminal · Contact · Footer
  ui/                 Reveal · Magnetic · Button · SectionHeading · TiltCard ·
                      CountUp · Scramble · Marquee · Spot(light)
lib/
  data/profile.ts     ← THE single source of truth (all CV content)
  data/projects.ts    typed placeholder — populate to add case studies
  utils.ts            cn, scrollToId (Lenis-aware), clipboard, event bus
  gsap.ts             plugin registration
public/
  bhavik-portrait.jpg (+@2x)   portrait used in ~/profile
  Bhavik-Panchal-CV.pdf        generated ATS-friendly CV (see scripts/)
scripts/
  make_cv.py          regenerates the CV PDF from scratch (reportlab)
```

## Editing content

Everything a visitor reads lives in **`lib/data/profile.ts`** — name, tagline, summary, experience, stack, capabilities, links, education. Edit there; every section, the palette, and the terminal update together. `yearsSince()` keeps the uptime figure current automatically.

- **New job?** Add an entry to `EXPERIENCE` (newest first) with the next `version`.
- **Case studies?** Fill `lib/data/projects.ts` and wire a section into `page.tsx`.
- **New photo?** Replace `public/bhavik-portrait.jpg` and `public/bhavik-portrait@2x.jpg` (square, ≥700px).
- **New CV?** Either replace `public/Bhavik-Panchal-CV.pdf`, or edit `scripts/make_cv.py` and run `python3 scripts/make_cv.py` to regenerate it.

## The system layer

- **Boot sequence** — ~1.4 s terminal boot, once per session (`sessionStorage`), skipped for reduced-motion users. Emits `os:booted`; the hero entrance waits for it.
- **⌘K / Ctrl+K palette** — navigate sections, copy email/phone, download the CV, open profiles, focus the terminal, toggle the background field.
- **Terminal (section 06)** — `help`, `whoami`, `neofetch`, `uptime`, `stack`, `history`, `contact`, `cv`, `frozzer`, `ls`, `ping`, `open github|linkedin|x|mastodon|wordpress|site|plugin`, `echo`, `date`, `clear`, and `sudo hire-bhavik`. Command history on ↑/↓.
- **Hero field** — Canvas 2D node network that links to the cursor; pauses offscreen and on hidden tabs; renders one static frame under reduced motion; removable via the palette.

## Performance & accessibility notes

- Homepage is statically prerendered; first-load JS ≈ 218 kB including the full motion stack.
- All motion respects `prefers-reduced-motion` (global CSS kill + per-component guards).
- Custom cursor and magnetic effects mount only on fine pointers.
- Skip link, focus-visible rings, aria-live terminal log, combobox semantics in the palette, `aria-label`ed split headline.
- JSON-LD `Person`, Open Graph + Twitter cards, sitemap, robots, manifest included. `metadataBase` is set to `https://bhavik.id`.

## The interaction layer (v2)

- Pointer-parallax headline + scroll-driven hero exit
- Kinetic stack marquee dividing hero from the story
- Holographic portrait: 3D tilt, scanline sweep, live status chips
- Count-up telemetry, text-scramble decrypt labels
- Cursor-tracked spotlight + shine sweeps on every card
- Animated conic ring on the featured Frozzer card
- Page scroll progress in the status bar; glitch-hover contact email

## Honesty guarantee

Nothing on this site is invented. Every company, date, skill, and claim traces back to Bhavik's CV plus his published, verifiable work (Frozzer on WordPress.org). The CV lists no individual client projects, so there is no projects section — `lib/data/projects.ts` is ready the day that changes.
