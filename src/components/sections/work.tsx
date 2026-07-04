"use client";

import { motion, type Variants } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { projects } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Work() {
  return (
    <section id="work" className="py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <h2 className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Selected Work</h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid gap-6 sm:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.a
              key={project.slug}
              href={project.href}
              variants={item}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-card p-8 min-h-72"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs text-muted-foreground">{project.year}</span>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>

              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {project.category}
                </p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
