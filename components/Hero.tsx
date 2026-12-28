import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { ArrowRight, Code, Download } from "lucide-react";
import { resumeLink } from "@/data/resume";
import { Social } from "./Social";

const photo = "/images/profile.png";
const stack = [
  ["N", "Next.js", "#111111"], ["Re", "React", "#087ea4"], ["TS", "TypeScript", "#3178c6"], ["No", "Node.js", "#3c873a"],
  ["Pg", "PostgreSQL", "#336791"], ["Mo", "MongoDB", "#118d4d"], ["My", "MySQL", "#00758f"], ["Rd", "Redis", "#c6302b"], ["Tw", "Tailwind CSS", "#0e7490"],
];

export function Hero() {
  const hasPhoto = existsSync(join(process.cwd(), "public", photo));
  return (
    <section id="home" className="wrap overflow-x-clip py-10 md:py-16">
      <div className={`grid items-center gap-12 ${hasPhoto ? "md:grid-cols-[1fr_340px]" : ""}`}>
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm"><Code className="size-4" />Full Stack Developer<span className="size-2 rounded-full bg-accent" /></p>
          <h1 className="text-[clamp(2.25rem,4.4vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.04em]">
            <span className="block">Building scalable products.</span>
            <span className="block">Solving <em className="whitespace-nowrap pr-1 text-accent underline decoration-2 underline-offset-8">real-world</em> problems.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">Hi, I’m <strong className="text-ink">Divyanshi Pal</strong>, a Full Stack Developer specializing in Next.js, React, Node.js, and TypeScript. I build production-ready applications with a focus on performance, scalability, and user experience.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn bg-ink text-paper hover:bg-accent">View my projects<ArrowRight className="size-4" /></a>
            <a href={resumeLink.href} download={resumeLink.download || undefined} className="btn hover:bg-ink hover:text-paper"><Download className="size-4" />{resumeLink.download ? "Download resume" : "Request resume"}</a>
            <Social />
          </div>
        </div>
        {hasPhoto && (
          <div className="relative mx-auto w-60 md:w-72">
            <div aria-hidden className="absolute -inset-5 -rotate-6 rounded-[2.5rem] bg-accent/20" />
            <div className="relative rotate-6 rounded-xl bg-white p-2.5 shadow-2xl">
              <div className="relative aspect-[3/4] overflow-hidden rounded-md">
                <Image src={photo} alt="Divyanshi Pal" fill priority sizes="(min-width: 768px) 288px, 240px" className="object-cover" />
              </div>
            </div>
            <span aria-hidden className="absolute -top-10 -right-2 text-3xl text-accent">✦</span>
            <span aria-hidden className="absolute -bottom-8 -left-8 text-2xl text-accent">✦</span>
            <p aria-hidden className="absolute -bottom-12 right-0 -rotate-6 text-xl italic text-accent" style={{ fontFamily: "'Segoe Script', cursive" }}>Dream · Build · Grow ♡</p>
          </div>
        )}
      </div>
      <div className="mt-20 flex flex-col gap-5 rounded-3xl border border-line bg-surface/80 p-5 shadow-sm md:flex-row md:items-center">
        <p className="shrink-0 font-semibold md:border-r md:border-line md:pr-6">Tech stack<br />I work with</p>
        <ul className="flex flex-1 flex-wrap justify-between gap-4">
          {stack.map(([mark, name, color]) => (
            <li key={name} className="flex flex-col items-center gap-2 text-xs font-medium">
              <span aria-hidden className="grid size-10 place-items-center rounded-xl text-sm font-bold text-white" style={{ background: color }}>{mark}</span>{name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
