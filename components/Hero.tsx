import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { Download } from "lucide-react";
import { resumeLink } from "@/data/resume";
import { site } from "@/data/site";
import { Social } from "./Social";

// Put your photo at public/images/profile.png. Until then, the hero shows text only.
const photo = "/images/profile.png";
const hasPhoto = existsSync(join(process.cwd(), "public", photo));

export function Hero() {
  return (
    <section id="home" className="wrap py-16 md:py-24">
      {site.availability && <p className="mb-8 flex items-center gap-2 text-sm text-muted"><span className="size-2 rounded-full bg-green-600" />{site.availability}</p>}
      <div className={`grid items-center gap-12 ${hasPhoto ? "md:grid-cols-[1fr_320px]" : ""}`}>
        <div>
          <h1 className="text-[clamp(2.5rem,5.2vw,4rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-balance">
            <span className="block">Building scalable products.</span>
            <span className="block text-muted">Solving <span className="whitespace-nowrap">real-world</span> problems.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">Hi, I’m Divyanshi Pal, a Full Stack Developer specializing in Next.js, React, Node.js, and TypeScript. I build production-ready applications with a focus on performance, scalability, and user experience.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn bg-ink text-paper hover:bg-accent">View projects</a>
            <a href={resumeLink.href} download={resumeLink.download || undefined} className="btn hover:bg-ink hover:text-paper"><Download className="size-4" />{resumeLink.download ? "Download resume" : "Request resume"}</a>
            <Social />
          </div>
        </div>
        {hasPhoto && (
          <div className="relative order-first aspect-[4/5] w-48 overflow-hidden rounded-t-full rounded-b-2xl border border-line bg-surface md:order-none md:w-full">
            <Image src={photo} alt="Divyanshi Pal" fill priority sizes="(min-width: 768px) 320px, 192px" className="object-cover" />
          </div>
        )}
      </div>
      <ul aria-label="Main technologies" className="mt-14 flex flex-wrap gap-2 border-t border-line pt-8 text-sm">
        {["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MySQL", "MongoDB", "Redis"].map((t) => <li key={t} className="rounded-full border border-line bg-surface px-4 py-1.5">{t}</li>)}
      </ul>
    </section>
  );
}
