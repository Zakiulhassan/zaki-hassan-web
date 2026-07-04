---
name: react-three-fiber
description: Use this skill when building 3D scenes declaratively inside a React app with React Three Fiber (R3F) and drei — Canvas setup, useFrame/useThree hooks, asset loading, and performance patterns. Use instead of imperative Three.js whenever the app is already React (e.g. this Next.js portfolio). Source: https://github.com/freshtechbro/claudedesignskills
---

# React Three Fiber

## Overview

React Three Fiber (R3F) is a React renderer for Three.js that enables declarative, component-based 3D development. Instead of imperatively managing Three.js objects (`scene.add(mesh)`, manual render loops), you build 3D scenes using JSX components that map directly to Three.js objects, and get full access to React's hooks, context, and state management alongside the 3D graphics.

Use R3F (not raw Three.js) whenever the surrounding app is React — it composes with the rest of the component tree, keeps 3D state in sync with UI state, and is far easier for both humans and Claude to reason about than an imperative scene graph tucked away in a `useEffect`.

**When to use this skill:**
- Embedding 3D scenes/objects inside a React (Next.js, Vite, Remix) app
- Building product configurators, portfolio hero scenes, data visualizations, or games
- Wanting 3D objects to react to React state (props, context, Zustand store)

For plain Three.js without React, see the **threejs-webgl** skill. For coordinating R3F with GSAP/Motion, see **web3d-integration-patterns**.

## Core Architecture

### The Canvas

`<Canvas>` sets up the scene, camera, WebGL renderer, and render loop. Everything 3D must be a descendant of `<Canvas>`.

```jsx
import { Canvas } from '@react-three/fiber'

function App() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 3]} intensity={1.2} />
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </Canvas>
  )
}
```

Key `Canvas` props:
- `camera` — initial camera props (`position`, `fov`, `near`, `far`)
- `dpr` — device pixel ratio range, e.g. `[1, 2]` to cap on high-DPI screens
- `gl` — passed straight to `THREE.WebGLRenderer` (`{ antialias: true, alpha: true }`)
- `frameloop` — `"always"` (default), `"demand"` (render only when needed), or `"never"` (manual)
- `shadows` — enable shadow maps

### Declarative Objects

Three.js classes become lowercase JSX tags automatically (`THREE.Mesh` → `<mesh>`, `THREE.BoxGeometry` → `<boxGeometry>`). Constructor arguments go in the `args` prop; other props set object properties directly:

```jsx
<mesh position={[1, 0, 0]} rotation={[0, Math.PI / 4, 0]} scale={1.5}>
  <sphereGeometry args={[1, 32, 32]} />
  <meshStandardMaterial color="#7c6cf6" roughness={0.3} metalness={0.1} />
</mesh>
```

Custom/imported classes (e.g. from a library) must be registered with `extend` before use in JSX:

```jsx
import { extend } from '@react-three/fiber'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

extend({ OrbitControls })
```

## Essential Hooks

### useFrame

Runs a callback on every animation frame, receiving `(state, delta)`. This is where per-frame animation logic (rotation, physics, custom uniforms) lives — do not put this logic in `useEffect`.

```jsx
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function SpinningBox() {
  const meshRef = useRef()

  useFrame((state, delta) => {
    meshRef.current.rotation.y += delta * 0.5
  })

  return (
    <mesh ref={meshRef}>
      <boxGeometry />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  )
}
```

**Critical rule:** never call `setState` inside `useFrame` — it re-renders the React component tree every frame (up to 60+ times/sec) and tanks performance. Mutate the ref/Three.js object directly instead; React doesn't need to know about per-frame transform changes.

### useThree

Gives access to the R3F render state: `camera`, `gl` (renderer), `scene`, `size` (canvas dimensions), `viewport`, `clock`, `pointer`. Supports selective subscriptions so a component only re-renders when the selected slice changes:

```jsx
import { useThree } from '@react-three/fiber'

function ResponsiveCamera() {
  const aspect = useThree((state) => state.viewport.aspect)
  // only re-renders when aspect changes, not on every frame
  return null
}
```

`useThree` (and `useFrame`) must be called from a component that is a descendant of `<Canvas>` — they throw if called outside it.

### useLoader

Loads assets (textures, glTF models) with automatic caching and Suspense integration:

```jsx
import { useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

function TexturedPlane() {
  const texture = useLoader(TextureLoader, '/textures/grain.jpg')
  return (
    <mesh>
      <planeGeometry args={[4, 4]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  )
}

function Model() {
  const { scene } = useLoader(GLTFLoader, '/models/scene.glb')
  return <primitive object={scene} />
}
```

Wrap consumers in `<Suspense fallback={...}>` — loading is thrown as a promise and caught by Suspense, same as any other React Suspense boundary.

## drei: The Essential Helper Library

`@react-three/drei` provides ready-made abstractions on top of R3F — almost always worth reaching for before hand-rolling something:

```jsx
import { OrbitControls, Environment, MeshDistortMaterial, Text, Html } from '@react-three/drei'

<Canvas>
  <MeshDistortMaterial color="#7c6cf6" distort={0.4} speed={2} />
  <OrbitControls enableZoom={false} enableDamping />
  <Environment preset="city" /> {/* fetches an HDRI from an external CDN — avoid in offline/sandboxed dev, self-host the HDRI instead */}
  <Text fontSize={0.5}>Hello 3D</Text>
  <Html position={[0, 1, 0]}><div>DOM overlay anchored in 3D space</div></Html>
</Canvas>
```

Other high-value drei exports: `PerformanceMonitor`, `AdaptiveDpr`, `AdaptiveEvents`, `Preload`, `useGLTF` (glTF loader + Suspense + draco), `Sparkles`, `Float`, `ScrollControls`.

## Server Components / Next.js App Router

R3F is entirely client-side (it uses hooks, refs, and a WebGL canvas). In Next.js App Router:

1. Mark any file that imports `@react-three/fiber` with `"use client"`.
2. Dynamically import the 3D component with `ssr: false` so it never runs (or fails) during server rendering:

```jsx
const HeroScene = dynamic(() => import('@/components/three/hero-scene').then(m => m.HeroScene), {
  ssr: false,
})
```

## Performance Strategies

1. **`frameloop="demand"`** — only re-render when something changes (state update, control interaction) instead of a continuous 60fps loop. Combine with `invalidate()` from `useThree` to manually request a frame.
2. **Instancing** — use `<instancedMesh>` (or drei's `<Instances>`/`<Instance>`) for many repeated objects instead of one `<mesh>` per item.
3. **Avoid allocating in render or `useFrame`** — create geometries/materials/vectors once (via `useMemo` or module scope), then mutate them in `useFrame`.
4. **`useThree` selectors** — select only the slice of state you need (`useThree((s) => s.viewport)`) rather than destructuring the whole store, to avoid unnecessary re-renders.
5. **Dispose on unmount** — R3F automatically disposes geometries/materials for objects it manages when they unmount; for manually created Three.js objects, dispose them yourself in a cleanup function.
6. **Cap `dpr`** — `dpr={[1, 1.5]}` or `[1, 2]` avoids full retina resolution rendering cost on high-DPI mobile devices.

## Common Pitfalls

1. **`setState` inside `useFrame`** — causes a full React re-render every frame; mutate refs instead.
2. **Creating objects during render** — `new THREE.Vector3()` or `new THREE.Color()` inline in JSX/render runs on every re-render; hoist to module scope or `useMemo`.
3. **Conditionally mounting expensive components** — mounting/unmounting a heavy scene repeatedly re-triggers asset loads and GC pressure; prefer toggling `visible` or scale-to-zero over unmounting.
4. **Calling `useThree`/`useFrame` outside `<Canvas>`** — these hooks only work inside the R3F render tree.
5. **Forgetting `Suspense`** around `useLoader`/`useGLTF` consumers — the component throws a promise that must be caught.
6. **External asset fetches (HDRIs, huge glTFs) blocking first paint** — self-host and lazy-load large assets; don't rely on `drei`'s CDN-backed `Environment` presets in latency-sensitive or offline contexts.

## When to Use This Skill

- The project is React/Next.js and needs 3D content embedded in the component tree
- 3D objects need to react to React/app state (hover, route, form data)
- Building a portfolio hero scene, product viewer, or interactive background

For non-React Three.js, use **threejs-webgl**. For scroll-driven and multi-library choreography, use **web3d-integration-patterns**. For 2D UI micro-interactions around the 3D canvas, use **motion-framer**.
