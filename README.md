# Zaki Hassan — Portfolio

An animated, editorial-style personal portfolio.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript + Tailwind CSS
- [shadcn/ui](https://ui.shadcn.com) (Base UI primitives) for accessible components
- [Motion](https://motion.dev) (formerly Framer Motion) for gestures, layout, and scroll-reveal animation
- [GSAP](https://gsap.com) + ScrollTrigger for scroll-driven sequencing
- [React Three Fiber](https://r3f.docs.pmnd.rs) + [drei](https://github.com/pmndrs/drei) + Three.js for the 3D hero scene
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- [lucide-react](https://lucide.dev) for icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

All placeholder copy (name, bio, projects, socials) lives in one file: `src/lib/data.ts`. Update that file with real content — the rest of the site reads from it.

## Structure

```
src/
  app/                 App Router entry (layout.tsx, page.tsx, globals.css)
  components/
    sections/          Hero, About, Work, Contact
    three/              React Three Fiber hero scene
    providers/          Lenis smooth-scroll provider
    ui/                shadcn/ui components
    nav.tsx, footer.tsx
  lib/
    data.ts            Single source of truth for site content
    utils.ts
```

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run lint` — ESLint

## Claude Code skills

This repo ships with project-level Claude Code skills under `.claude/skills/` for building this kind of animated, editorial UI: `ui-ux-pro-max`, `motion-framer`, `threejs-webgl`, `gsap-scrolltrigger`, `react-three-fiber`, `web3d-integration-patterns`, plus the design/branding skills bundled with `ui-ux-pro-max`.
