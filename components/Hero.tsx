import { Download } from "lucide-react";
import { resumeLink } from "@/data/resume";
import { site } from "@/data/site";
import { Social } from "./Social";

export function Hero() {
  return (
    <section id="home" className="wrap py-20 md:py-36">
      {site.availability && <p className="mb-8 flex items-center gap-2 text-sm text-muted"><span className="size-2 rounded-full bg-green-600" />{site.availability}</p>}
      <h1 className="text-[clamp(2.75rem,8.4vw,6.25rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-balance">
        Building scalable products. <span className="block text-muted">Solving real-world problems.</span>
      </h1>
      <div className="mt-12 grid gap-8 md:grid-cols-[240px_1fr]">
        <Social />
        <div>
          <p className="max-w-2xl text-lg leading-8 text-muted md:text-xl md:leading-9">Hi, I’m Divyanshi Pal — a Full Stack Developer specializing in Next.js, React, Node.js, and TypeScript. I build production-ready applications with a focus on performance, scalability, and user experience.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn bg-ink text-paper hover:bg-accent">View projects</a>
            <a href={resumeLink.href} download={resumeLink.download || undefined} className="btn hover:bg-ink hover:text-paper"><Download className="size-4" />{resumeLink.download ? "Download resume" : "Request resume"}</a>
          </div>
          <p className="mt-10 text-sm text-muted">Next.js, React, TypeScript, Node.js, PostgreSQL, MySQL, MongoDB</p>
        </div>
      </div>
    </section>
  );
}
