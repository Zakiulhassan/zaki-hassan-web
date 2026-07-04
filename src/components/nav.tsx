"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { motion } from "motion/react";

import { navLinks, profile } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
        <a href="#" className="text-sm font-medium tracking-tight">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-8 text-sm text-muted-foreground sm:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <motion.a
                href={link.href}
                whileHover={{ y: -1 }}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </motion.a>
            </li>
          ))}
        </ul>

        <div className="hidden sm:block">
          <Button
            size="sm"
            variant="outline"
            nativeButton={false}
            render={<a href="#contact">Say hello</a>}
          />
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button size="icon" variant="ghost" className="sm:hidden">
                <Menu className="size-5" />
              </Button>
            }
          />
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>{profile.name}</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-6 px-6 pt-4 text-lg">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)}>
                Say hello
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
