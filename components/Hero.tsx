import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { ArrowRight, Code, Download } from "lucide-react";
import { resumeLink } from "@/data/resume";
import { Social } from "./Social";

const photo = "/images/profile.png";
const stack = ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Tailwind CSS"];

export function Hero() {
  const hasPhoto = existsSync(join(process.cwd(), "public", photo));
  return (
    <section id="home" className="wrap overflow-x-clip py-12 md:py-20">
      <div className={`grid items-center gap-12 ${hasPhoto ? "md:grid-cols-[1fr_360px]" : ""}`}>
        <div>
          <p className="mb-4 font-medium text-accent">Divyanshi Pal, Full Stack Developer</p>
          <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)] font-bold leading-[1.05] tracking-[-0.04em] text-balance">I build web apps that real users depend on.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">2+ years shipping production applications with Next.js, React, Node.js and TypeScript, including an exam platform with 20,000+ registered students.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn !border-accent bg-accent text-paper hover:!border-ink hover:bg-ink">View my projects<ArrowRight className="size-4" /></a>
            <a href={resumeLink.href} download={resumeLink.download || undefined} className="btn hover:bg-ink hover:text-paper"><Download className="size-4" />{resumeLink.download ? "Download resume" : "Request resume"}</a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Social />
            <p className="text-sm text-muted">Currently a Full Stack Developer at Pingmedia Tech Solutions</p>
          </div>
        </div>
        {hasPhoto && (
          <div className="relative mx-auto my-4 w-60 md:w-80">
            <div aria-hidden className="absolute -inset-5 -rotate-6 rounded-[2.5rem] bg-accent/20" />
            <div className="relative rotate-6 rounded-xl bg-white p-2.5 shadow-2xl">
              <div className="relative aspect-[3/4] overflow-hidden rounded-md">
                <Image src={photo} alt="Divyanshi Pal" fill priority sizes="(min-width: 768px) 320px, 240px" className="object-cover" />
              </div>
            </div>
          </div>
        )}
      </div>
      <ul aria-label="Main technologies" className="mt-16 flex flex-wrap gap-2 border-t border-line pt-6">
        {stack.map((name) => <li key={name} className="rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium">{name}</li>)}
      </ul>
    </section>
  );
}
