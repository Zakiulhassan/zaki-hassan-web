"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { profile, skills } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!marqueeRef.current) return;
      const track = marqueeRef.current;

      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 20,
        ease: "none",
        repeat: -1,
      });

      ScrollTrigger.create({
        trigger: track,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => tween.play(),
        onLeave: () => tween.pause(),
        onEnterBack: () => tween.play(),
        onLeaveBack: () => tween.pause(),
      });
    },
    { scope: marqueeRef }
  );

  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-muted-foreground">About</h2>
          <p className="mt-6 text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            {profile.bio}
          </p>
        </motion.div>
      </div>

      <div className="mt-20 overflow-hidden border-y py-6">
        <div ref={marqueeRef} className="flex w-max gap-12 whitespace-nowrap">
          {[...skills, ...skills].map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="text-2xl font-medium tracking-tight text-muted-foreground/60 sm:text-3xl"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
