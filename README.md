# Yahaya Hudu Garba — Portfolio

A production-ready personal portfolio site, rebuilt as a proper Next.js app
from the original static HTML mockup. The visual design is unchanged —
same glassmorphism cards, gradient hero, dark/light theme, particle
background, and section layout — only the implementation moved from a
single CDN-script HTML file to a typed, componentized Next.js app.

## Stack (all latest, as of July 2026)

| Package          | Version | Purpose                                   |
| ----------------- | ------- | ------------------------------------------ |
| next               | 16.2.x  | App Router, Turbopack build                |
| react / react-dom  | 19.2.x  | UI runtime                                 |
| tailwindcss (v4)   | 4.x     | CSS-first styling (`@theme`, no config.js) |
| motion             | 12.x    | Scroll reveals + hero micro-animations (replaces AOS/GSAP) |
| next-themes        | 0.4.x   | Dark/light mode with the `class` strategy  |
| lucide-react       | 1.x     | UI icon set                                |
| @tsparticles/react | 4.x     | Hero particle background                   |
| @icons-pack/react-simple-icons | latest | GitHub / X brand marks in the footer |
| TypeScript         | 5.x     | Type safety                                |

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build (Turbopack)
npm run start   # serve the production build
npm run lint    # ESLint
```

> The build fetches `Inter` and `Fira Code` from Google Fonts via
> `next/font/google` at build time, so an internet connection is required
> the first time you run `npm run build` (fonts are then self-hosted from
> `.next` — no runtime requests to Google).

## Editing content

All CV/portfolio content — name, bio, skills, projects, experience,
education, testimonials, contact details — lives in one place:

```
src/data/profile.ts
```

Update that file and every section on the page updates automatically.
No JSX editing required for routine content changes.

## Project structure

```
src/
  app/
    layout.tsx        Root layout, fonts, theme provider, metadata
    page.tsx           Assembles all sections
    globals.css         Tailwind v4 theme + ported custom CSS (glass, gradients, etc.)
  components/
    navbar.tsx           Sticky nav, mobile menu, active-section highlighting
    footer.tsx
    theme-provider.tsx    next-themes wrapper
    theme-toggle.tsx      Sun/moon toggle
    loading-screen.tsx    Splash screen on first load
    scroll-progress.tsx   Top progress bar
    hero-particles.tsx    tsParticles background
    typed-text.tsx        Rotating-title typewriter effect
    reveal.tsx             Scroll-triggered reveal wrapper (motion)
    social-icon.tsx        GitHub / X / LinkedIn / globe icons
    sections/               One component per page section (Hero, About, Skills, …)
  data/
    profile.ts            All content
  lib/
    icon-map.ts            String → lucide icon lookup used by data-driven sections
```

## Notes on parity with the original design

- All colors, spacing, copy, section order, and card layouts are unchanged.
- AOS scroll animations → replaced with `motion`'s `whileInView`, tuned to
  match the original durations/delays/directions.
- GSAP hero entrance → replaced with a `motion` `initial`/`animate` tween.
- Typed.js rotating title → replaced with a small custom typewriter hook
  (same timings: 50ms type / 35ms delete / 2s pause).
- tsParticles CDN bundle → replaced with the official `@tsparticles/react`
  + `@tsparticles/slim` packages, same particle configuration.
- `data-lucide` icon strings → replaced with `lucide-react` components.
- Two brand icons Lucide no longer ships (GitHub, X) come from
  `@icons-pack/react-simple-icons`; LinkedIn's mark was withdrawn from that
  library at LinkedIn's request, so the footer uses a small generic "in"
  glyph in its place — swap in your own SVG if you'd like the exact mark.
- Dark/light theme toggling now goes through `next-themes` instead of a
  manual `localStorage` script, but keeps the same `class="dark"` /
  `class="light"` strategy the original CSS expects.
