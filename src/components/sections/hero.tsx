"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

import { profile } from "@/lib/data";

const HeroScene = dynamic(
  () => import("@/components/three/hero-scene").then((mod) => mod.HeroScene),
  { ssr: false }
);

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]">
        <HeroScene />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:px-10"
      >
        <motion.p variants={item} className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
          {profile.role}
        </motion.p>

        <motion.h1
          variants={item}
          className="max-w-3xl text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl"
        >
          {profile.name}
          <span className="block text-muted-foreground">{profile.tagline}</span>
        </motion.h1>

        <motion.p variants={item} className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          {profile.bio}
        </motion.p>

        <motion.div variants={item} className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowDown className="size-4 animate-bounce" />
          Scroll to explore
        </motion.div>
      </motion.div>
    </section>
  );
}
