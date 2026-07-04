---
name: web3d-integration-patterns
description: Meta-skill for combining Three.js, GSAP ScrollTrigger, React Three Fiber, and Motion in one app without them fighting over the same properties or render loop. Consult this BEFORE wiring a 3D scene to scroll or gesture animation — it picks the architecture so the other library-specific skills (threejs-webgl, gsap-scrolltrigger, react-three-fiber, motion-framer) can be applied correctly. Source: https://github.com/freshtechbro/claudedesignskills
---

# Web 3D Integration Patterns

## Overview

This is an architectural, decision-making skill — not a library API reference. Its job is to answer *which libraries should own which part of the scene, and how do they hand off to each other* before you write any animation code. Three.js, GSAP/ScrollTrigger, React Three Fiber, and Motion each have their own idea of "the current frame," and running them uncoordinated is the single most common cause of jank, dropped frames, and battery drain in animated 3D web apps.

Read the library-specific skills (**threejs-webgl**, **gsap-scrolltrigger**, **react-three-fiber**, **motion-framer**) for API details. Read this one first to decide the shape of the system.

## The Core Problem: One Render Loop, Multiple Owners

A browser tab has exactly one rendering pipeline. Three.js's `requestAnimationFrame` loop, GSAP's internal ticker, and React's render/commit cycle are three separate schedulers that all want to touch the DOM/WebGL canvas on every frame. If two of them animate the *same property* on the *same object*, whichever wrote last that frame wins — the other's write is silently discarded, producing stutter or a frozen-looking animation.

**Rule #1: one library owns one property, always.** Never let GSAP and R3F's `useFrame` both drive `mesh.position.x`. Decide per-property, not per-library.

## Four Architectural Patterns

### 1. Layered Separation (Three.js + GSAP + React UI)

Three distinct layers with a hard boundary: a Three.js canvas for 3D, GSAP/ScrollTrigger for driving that canvas's camera/mesh properties from scroll, and ordinary React/DOM for UI chrome (nav, text, buttons) laid over the top.

- Use when: marketing/landing pages, scrollytelling case studies, hero sections where the 3D scene is a background/set-piece rather than an interactive object.
- The Three.js scene is typically created once (imperatively or via a thin R3F wrapper) and GSAP's `scrollTrigger.onUpdate` writes directly into `camera.position` / `mesh.rotation` — React never re-renders because of scroll.

```jsx
// 3D layer: created once, mutated by GSAP, never re-rendered by React
useGSAP(() => {
  gsap.to(camera.position, {
    z: 2,
    scrollTrigger: { trigger: '#scene', start: 'top top', end: 'bottom top', scrub: 1 },
  })
}, [])
```

### 2. Unified React Components (React Three Fiber + Motion)

Everything — 3D objects and their animations — lives as React components. Motion drives DOM/SVG micro-interactions (hover, tap, layout) alongside R3F objects whose transforms are driven by React state, springs, or `useFrame`.

- Use when: the 3D content is interactive and stateful (a product configurator, a card that flips in 3D on click) and you want one mental model (React) for both the 2D UI and the 3D scene.
- Sync a Motion value into a Three.js object with `useFrame`, as shown in the **motion-framer** skill's R3F integration section.

### 3. Hybrid Method (R3F + GSAP Timelines)

R3F owns the scene graph declaratively; GSAP timelines (not ScrollTrigger's scrub-to-scrollbar mode, but sequenced/labeled timelines) choreograph multi-step sequences that are hard to express as simple state transitions — e.g. "camera dollies in, then the object explodes into fragments, then fragments assemble into text."

- Use `useGSAP` scoped to a ref inside an R3F component so GSAP context is cleaned up on unmount, same as any other React effect.
- GSAP mutates `.current` refs to Three.js objects (`meshRef.current.rotation`, `groupRef.current.position`) directly; it does not go through React state, so there's no re-render cost.

### 4. Physics-Driven 3D (R3F + React Spring)

Spring physics (`@react-spring/three`) drives natural, momentum-carrying interactions — drag-and-release, gesture-based rotation, magnetic hover — where a fixed-duration tween would feel mechanical.

- Use when: the interaction has velocity/momentum semantics (throwing, dragging, snapping) rather than a fixed A→B transition.
- Springs and GSAP tweens should not target the same property on the same object in the same pattern; pick one per property as in Rule #1.

## Decision Matrix

| Scenario | Recommended pattern |
|---|---|
| Marketing/portfolio site, 3D as scroll-driven set dressing | Layered Separation (Three.js + GSAP) |
| Interactive product viewer / configurator | Unified React Components (R3F + Motion) |
| Multi-step cinematic sequence (dolly, explode, reassemble) | Hybrid (R3F + GSAP timelines) |
| Drag/throw/gesture-driven 3D object | Physics-Driven (R3F + React Spring) |
| Simple scroll-reveal of 2D cards/text (no 3D) | Skip this skill — use **motion-framer**'s `whileInView` or **gsap-scrolltrigger** alone |

## Practical Integration Rules

1. **One owner per property.** If GSAP is scrubbing `camera.position.z` on scroll, nothing else (R3F `useFrame`, a Motion value, React Spring) should also write to `camera.position.z`.
2. **Keep cross-library state in a single source of truth.** When Three.js scene data needs to reflect React state (e.g. active project index), store it in a ref or a small store (Zustand/Jotai) that both the R3F render tree and any imperative GSAP/Three.js code read from — don't let each library keep its own copy that can drift out of sync.
3. **Coordinate the render loop, don't triple it.** If you're driving a Three.js canvas from scroll and the rest of the page uses Lenis for smooth scrolling, keep Lenis's `raf` loop as the single top-level ticker: call `ScrollTrigger.update()` from Lenis's `scroll`/`raf` callback rather than letting ScrollTrigger and Lenis each run independent RAF loops that fight over scroll position.
4. **Prefer `frameloop="demand"` in R3F** for scenes that are mostly idle (e.g. only animate on hover/scroll), and manually `invalidate()` when GSAP or Motion updates a value the scene depends on — this avoids a continuous 60fps R3F loop running underneath a page that's otherwise event-driven.
5. **Clean up on unmount, every time.** GSAP tweens/ScrollTriggers, R3F disposables, and Motion animation controls all need explicit teardown (`tween.kill()`, `trigger.kill()`, `useGSAP`'s automatic `gsap.context` cleanup, R3F's automatic dispose-on-unmount for owned objects) — leaked tickers are the most common cause of a 3D page that gets slower the longer it's open.
6. **Don't animate the same visual outcome two ways.** E.g. don't fade a mesh's material opacity with GSAP while also fading its parent DOM wrapper with Motion's `whileInView` — pick the layer (3D material vs. DOM) that actually needs the fade.

## When to Use This Skill

Consult this skill first whenever a task involves **more than one** of: Three.js/R3F, GSAP/ScrollTrigger, Motion, React Spring — in the same view. It tells you which pattern fits, then hand off to the specific library skill(s) for implementation:

- Pure 3D scene, no scroll/animation library coordination needed → **threejs-webgl** or **react-three-fiber** alone
- Pure scroll-driven DOM animation, no 3D → **gsap-scrolltrigger** or **motion-framer** alone
- 3D + scroll, 3D + gesture, or 3D + multiple animation libraries → this skill's decision matrix, then the relevant library skill(s)
