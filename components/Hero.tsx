import { Download } from "lucide-react";
import { resumeLink } from "@/data/resume";
import { site } from "@/data/site";
import { Social } from "./Social";

export function Hero() {
  return (
    <section id="home" className="wrap py-20 md:py-36">
      {site.availability && <p className="mb-8 flex items-center gap-2 text-sm text-muted"><span className="size-2 rounded-full bg-green-600" />{site.availability}</p>}
      <h1 className="text-[clamp(2.5rem,6.4vw,5rem)] font-semibold leading-[1.08] tracking-[-0.04em]">
        <span className="block">Building scalable products.</span>
        <span className="block text-muted">Solving <span className="whitespace-nowrap">real-world</span> problems.</span>
      </h1>
      <div className="mt-12 grid gap-12 border-t border-line pt-10 md:grid-cols-[1fr_300px]">
        <div>
          <p className="max-w-2xl text-lg leading-8 text-muted">Hi, I’m Divyanshi Pal, a Full Stack Developer specializing in Next.js, React, Node.js, and TypeScript. I build production-ready applications with a focus on performance, scalability, and user experience.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn bg-ink text-paper hover:bg-accent">View projects</a>
            <a href={resumeLink.href} download={resumeLink.download || undefined} className="btn hover:bg-ink hover:text-paper"><Download className="size-4" />{resumeLink.download ? "Download resume" : "Request resume"}</a>
            <Social />
          </div>
        </div>
        <ul aria-label="Main technologies" className="grid grid-cols-2 content-start gap-2 text-sm">
          {["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MySQL", "MongoDB", "Redis"].map((t) => <li key={t} className="rounded-md border border-line bg-surface px-3 py-2">{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
