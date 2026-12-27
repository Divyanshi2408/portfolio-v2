import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ p, lead = false, compact = false }: { p: Project; lead?: boolean; compact?: boolean }) {
  return (
    <article className={`group ${lead ? "md:col-span-2" : ""} ${compact ? "border-t border-line py-7" : ""}`}>
      {!compact && (
        <div className={`relative mb-6 grid place-items-center overflow-hidden rounded-lg border border-line bg-[#f0f0ec] transition-colors group-hover:border-accent ${lead ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
          {p.image ? <Image src={p.image} alt={`${p.short} screenshot`} fill sizes="(min-width: 768px) 860px, 100vw" className="object-cover object-top" />
            : <span aria-hidden className={`font-semibold tracking-tighter text-ink/80 ${lead ? "text-6xl md:text-8xl" : "text-4xl"}`}>{p.short}</span>}
        </div>
      )}
      <h3 className={`font-medium tracking-tight ${lead ? "text-3xl" : "text-xl"}`}>{p.title}</h3>
      <p className="mt-1 text-sm text-muted">{p.company}</p>
      <p className="mt-3 max-w-2xl leading-7 text-muted">{p.description}</p>
      <ul aria-label="Technology stack" className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((t) => <li key={t} className="rounded border border-line px-2 py-0.5 text-xs">{t}</li>)}</ul>
      {p.features.length > 0 && (
        <details className="mt-4 [&[open]_summary_svg]:rotate-45">
          <summary className="flex cursor-pointer list-none items-center gap-2 py-1 text-sm font-medium hover:text-accent"><Plus className="size-4 transition-transform" />Key features</summary>
          <ul className={`mt-3 grid list-disc gap-x-10 gap-y-2 pl-5 text-sm leading-6 text-muted ${lead ? "sm:grid-cols-2" : ""}`}>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        </details>
      )}
      {(p.live || p.github) && (
        <div className="mt-4 flex gap-5 text-sm font-medium">
          {([["Live demo", p.live], ["GitHub", p.github]] as const).map(([label, href]) => href && <a key={label} href={href} target="_blank" rel="noreferrer" className="link flex items-center gap-1">{label}<ArrowUpRight className="size-4" /></a>)}
        </div>
      )}
    </article>
  );
}
