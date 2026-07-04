"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import type { Mesh } from "three";

function DistortedBlob() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.08;
    meshRef.current.rotation.y += delta * 0.12;
  });

  return (
    <mesh ref={meshRef} scale={2.1}>
      <icosahedronGeometry args={[1, 6]} />
      <MeshDistortMaterial
        color="#7c6cf6"
        speed={1.6}
        distort={0.45}
        radius={1}
        roughness={0.35}
        metalness={0.1}
      />
    </mesh>
  );
}

export function HeroScene() {
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 3, 3]} intensity={1.4} />
        <pointLight position={[-4, -2, 2]} intensity={0.8} color="#7c6cf6" />
        <DistortedBlob />
      </Suspense>
    </Canvas>
  );
}
