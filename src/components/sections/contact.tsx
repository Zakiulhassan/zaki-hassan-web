"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { profile, socials } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
            Get in touch
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 block text-4xl font-medium tracking-tight transition-opacity hover:opacity-70 sm:text-6xl"
          >
            {profile.email}
          </a>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {social.label}
                <ArrowUpRight className="size-3.5" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
