import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-4 px-6 text-xs text-muted-foreground sm:flex-row sm:px-10">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Built with Next.js, Motion, GSAP &amp; Three.js</p>
      </div>
    </footer>
  );
}
