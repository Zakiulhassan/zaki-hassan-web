---
name: motion-framer
description: Use this skill when building animations and interactive UI in React with Motion (formerly Framer Motion) — micro-interactions, gestures (hover/tap/drag), page/route transitions, scroll-based reveals, shared layout/element transitions, and spring physics. Source: https://github.com/freshtechbro/claudedesignskills
---

# Motion & Framer Motion

## Overview

Motion (formerly Framer Motion) is a production-ready animation library for React and JavaScript that enables declarative, performant animations with minimal code. It provides `motion` components that wrap HTML elements with animation superpowers, supports gesture recognition (hover, tap, drag, focus), and includes advanced features like layout animations, exit animations, and spring physics.

**When to use this skill:**
- Building interactive UI components (buttons, cards, menus)
- Creating micro-interactions and hover effects
- Implementing page transitions and route animations
- Adding scroll-based animations and parallax effects
- Animating layout changes (resizing, reordering, shared element transitions)
- Drag-and-drop interfaces
- Complex animation sequences and state-based animations
- Replacing CSS transitions with more powerful, controllable animations

**Technology:**
- **Motion** (v11+) - The modern, smaller library from Framer Motion creators
- **Framer Motion** - The full-featured predecessor (still widely used)
- React 18+ compatible, also supports Vue
- Supports TypeScript
- Works with Next.js, Vite, Remix, and all modern React frameworks

## Core Concepts

### 1. Motion Components

Convert any HTML/SVG element into an animatable component by prefixing with `motion.`:

```jsx
import { motion } from "framer-motion"

// Regular HTML becomes motion component
<motion.div />
<motion.button />
<motion.svg />
<motion.path />
```

Every motion component accepts animation props like `animate`, `initial`, `transition`, and gesture props like `whileHover`, `whileTap`, etc.

### 2. Animate Prop

The `animate` prop defines the target animation state. When values change, Motion automatically animates to them:

```jsx
// Simple animation - x position changes
<motion.div animate={{ x: 100 }} />

// Multiple properties
<motion.div animate={{ x: 100, opacity: 1, scale: 1.2 }} />

// Animates when state changes
const [isOpen, setIsOpen] = useState(false)
<motion.div animate={{ width: isOpen ? 300 : 100 }} />
```

### 3. Initial State

Set the initial state before animation using the `initial` prop:

```jsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
/>
```

Set `initial={false}` to disable initial animations on mount.

### 4. Transitions

Control how animations move between states using the `transition` prop:

```jsx
// Duration-based
<motion.div
  animate={{ x: 100 }}
  transition={{ duration: 0.5, ease: "easeInOut" }}
/>

// Spring physics
<motion.div
  animate={{ scale: 1.2 }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
/>

// Different transitions for different properties
<motion.div
  animate={{ x: 100, opacity: 1 }}
  transition={{
    x: { type: "spring", stiffness: 300 },
    opacity: { duration: 0.2 }
  }}
/>
```

**Transition types:**
- `"tween"` (default) - Duration-based with easing
- `"spring"` - Physics-based spring animation
- `"inertia"` - Decelerating animation (used in drag)

### 5. Variants

Organize animation states using named variants for cleaner code and propagation to children:

```jsx
const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, scale: 0.9 }
}

<motion.div
  variants={variants}
  initial="hidden"
  animate="visible"
  exit="exit"
/>
```

**Variant propagation** - Children automatically inherit parent variant states:

```jsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1  // Stagger child animations
    }
  }
}

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: { x: 0, opacity: 1 }
}

<motion.ul variants={containerVariants} initial="hidden" animate="visible">
  <motion.li variants={itemVariants} />
  <motion.li variants={itemVariants} />
  <motion.li variants={itemVariants} />
</motion.ul>
```

## Common Patterns

### 1. Hover Animations

```jsx
<motion.button
  whileHover={{ scale: 1.1 }}
  transition={{ duration: 0.2 }}
>
  Hover me
</motion.button>

<motion.div
  whileHover={{
    scale: 1.05,
    backgroundColor: "#f0f0f0",
    boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.2)"
  }}
>
  Hover card
</motion.div>
```

### 2. Tap/Press Animations

```jsx
<motion.button whileTap={{ scale: 0.9 }}>Click me</motion.button>

const buttonVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.1 },
  pressed: { scale: 0.95 }
}

<motion.button
  variants={buttonVariants}
  initial="rest"
  whileHover="hover"
  whileTap="pressed"
>
  Button
</motion.button>
```

### 3. Drag Interactions

```jsx
<motion.div drag />
<motion.div drag="x" />

<motion.div
  drag
  dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
/>

<motion.div ref={constraintsRef}>
  <motion.div drag dragConstraints={constraintsRef} />
</motion.div>

<motion.div
  drag
  whileDrag={{ scale: 1.1, boxShadow: "0px 10px 20px rgba(0,0,0,0.2)", cursor: "grabbing" }}
  dragElastic={0.1}
  dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
/>
```

### 4. Exit Animations (AnimatePresence)

```jsx
import { AnimatePresence } from "framer-motion"

<AnimatePresence>
  {isVisible && (
    <motion.div
      key="modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    />
  )}
</AnimatePresence>
```

Requirements: component must be a direct child of `<AnimatePresence>`, have a unique `key`, and use `exit`.

**Staggered exit:**

```jsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { when: "beforeChildren", staggerChildren: 0.1 } },
  exit: { opacity: 0, transition: { when: "afterChildren", staggerChildren: 0.05, staggerDirection: -1 } }
}
```

### 5. Layout Animations

```jsx
<motion.div layout />
<motion.div layout="position" />
<motion.div layout="size" />
```

**Shared layout (`layoutId`):**

```jsx
{activeTab === tab.id && (
  <motion.div layoutId="underline" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2 }} />
)}

<motion.img src={thumbnail} layoutId="product-image" onClick={() => setExpanded(true)} />
<AnimatePresence>
  {expanded && <motion.div layoutId="product-image"><img src={fullsize} /></motion.div>}
</AnimatePresence>
```

### 6. Scroll-Based Animations

```jsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.8 }}
  transition={{ duration: 0.5 }}
>
  Animates when scrolled into view
</motion.div>
```

Viewport options: `once`, `amount` (0-1 or "some"/"all"), `margin`.

**Staggered scroll animations:**

```jsx
<motion.ul
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  variants={{
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
    hidden: { opacity: 0 }
  }}
>
  <motion.li variants={itemVariants} />
</motion.ul>
```

### 7. Spring Animations

```jsx
<motion.div animate={{ scale: 1.2 }} transition={{ type: "spring" }} />

<motion.div
  animate={{ x: 100 }}
  transition={{ type: "spring", stiffness: 300, damping: 20, mass: 1 }}
/>

<motion.div
  animate={{ rotate: 90 }}
  transition={{ type: "spring", visualDuration: 0.5, bounce: 0.25 }}
/>
```

**Spring presets:** Gentle `stiffness: 100, damping: 20` · Wobbly `stiffness: 200, damping: 10` · Stiff `stiffness: 400, damping: 30` · Slow `stiffness: 50, damping: 20`

## Gesture Recognition

```jsx
<motion.div
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
  whileFocus={{ outline: "2px" }}
  whileDrag={{ scale: 1.1 }}
  whileInView={{ opacity: 1 }}
  onHoverStart={(event, info) => {}}
  onHoverEnd={(event, info) => {}}
  onTap={(event, info) => {}}
  onDragStart={(event, info) => {}}
  onDrag={(event, info) => {}}
  onDragEnd={(event, info) => {}}
  onViewportEnter={(entry) => {}}
  onViewportLeave={(entry) => {}}
/>
```

Event info objects contain `point` (page coords), `offset` (from drag start), `velocity`.

## Hooks

### useAnimate

```jsx
import { useAnimate } from "framer-motion"

function Component() {
  const [scope, animate] = useAnimate()

  useEffect(() => {
    animate([
      [scope.current, { opacity: 1 }],
      ["li", { x: 0, opacity: 1 }, { delay: stagger(0.1) }],
      [".button", { scale: 1.2 }]
    ])
  }, [])

  return <div ref={scope}>...</div>
}
```

Controls: `controls.play()`, `.pause()`, `.stop()`, `.speed = 0.5`, `.time = 0`.

### useSpring

```jsx
import { useSpring } from "framer-motion"

const x = useSpring(0, { stiffness: 300, damping: 20 })
<motion.div style={{ x }}><button onClick={() => x.set(100)}>Move</button></motion.div>
```

### useInView

```jsx
import { useInView } from "framer-motion"

const ref = useRef(null)
const isInView = useInView(ref, { once: true, amount: 0.5 })
```

## Integration Patterns

### With GSAP

Use Motion for state-based/gesture animations and GSAP for complex timelines:

```jsx
const handleClick = () => {
  const tl = gsap.timeline()
  tl.to(boxRef.current, { rotation: 360, duration: 1 })
    .to(boxRef.current, { scale: 1.5, duration: 0.5 })
}

<motion.div ref={boxRef} whileHover={{ scale: 1.1 }} onClick={handleClick} />
```

### With React Three Fiber

```jsx
const x = useMotionValue(0)
useFrame(() => { meshRef.current.position.x = x.get() })

<motion.div style={{ x }} drag="x" dragConstraints={{ left: -5, right: 5 }} />
```

### With Form Libraries

```jsx
<motion.input
  animate={{
    borderColor: error ? "#ff0000" : "#cccccc",
    x: error ? [0, -10, 10, -10, 10, 0] : 0
  }}
  transition={{ duration: 0.4 }}
/>
<AnimatePresence>
  {error && (
    <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
      {error}
    </motion.p>
  )}
</AnimatePresence>
```

## Performance Optimization

1. **Use transform properties** (`x`, `y`, `scale`, `rotate`) — hardware accelerated. Avoid animating `left`, `top`, `width` directly.
2. **Individual transform properties** in `style` (`{ x: 100, rotate: 45 }`) for cleaner code.
3. **Respect reduced motion:**

```jsx
import { useReducedMotion } from "framer-motion"
const shouldReduceMotion = useReducedMotion()
<motion.div animate={{ x: 100 }} transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5 }} />
```

4. **Layout animation cost** — prefer `layout="position"` over full `layout` where only position changes; tune with `transition={{ layout: { duration: 0.3, ease: "easeOut" } }}`.
5. **Use `layoutId` sparingly** — it tracks elements globally.

## Common Pitfalls

1. **Forgetting `AnimatePresence`** — exit animations silently do nothing without it.
2. **Missing `key` in lists** — `AnimatePresence` can't track elements without unique keys.
3. **Animating non-transform properties** (`top`, `left`, `width`) — causes jank; use `x`, `y`, `scaleX` instead.
4. **Overusing `layout`** on many elements — expensive; prefer plain `animate`/`exit` opacity where layout tracking isn't needed.
5. **Not using variants** for repeated animation states — leads to duplication and no child orchestration.
6. **Transition placed incorrectly** — a top-level `transition` prop applies to `animate`, not to `whileHover`/`whileTap`; nest a `transition` inside the gesture prop itself to control gesture-specific timing.

## Resources

- [Motion Docs](https://motion.dev/) - Official Motion documentation
- [Framer Motion Docs](https://www.framer.com/motion/) - Framer Motion (legacy)
- [Motion GitHub](https://github.com/framer/motion) - Source code & examples
- Source skill: https://github.com/freshtechbro/claudedesignskills/blob/main/.claude/skills/motion-framer/SKILL.md
