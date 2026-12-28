import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ p, flip = false }: { p: Project; flip?: boolean }) {
  // Show the screenshot only if the file is really there.
  const hasImage = !!p.image && existsSync(join(process.cwd(), "public", p.image));
  return (
    <article className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      <div className={`relative aspect-[17/8] overflow-hidden rounded-xl border border-line bg-accent/10 ${flip ? "md:order-2" : ""}`}>
        {hasImage ? <Image src={p.image!} alt={`${p.short} screenshot`} fill sizes="(min-width: 768px) 540px, 100vw" className="object-cover object-top" />
          : <span aria-hidden className="grid h-full place-items-center text-4xl font-bold text-accent">{p.short}</span>}
      </div>
      <div>
        <h3 className="text-2xl font-bold tracking-tight">{p.title}</h3>
        <p className="mt-3 leading-7 text-muted">{p.description}</p>
        {p.role && <p className="mt-4 leading-7"><strong>My role:</strong> {p.role}</p>}
        <ul className="mt-5 space-y-2 border-l-2 border-accent pl-4 text-sm leading-6">
          {(p.points ?? p.features).map((x) => <li key={x}>{x}</li>)}
        </ul>
        {p.points && p.features.length > 0 && (
          <details className="mt-4 text-sm leading-6">
            <summary className="cursor-pointer font-medium">All features</summary>
            <ul className="mt-2 list-disc pl-5 text-muted">{p.features.map((x) => <li key={x}>{x}</li>)}</ul>
          </details>
        )}
        {p.note && <p className="mt-4 text-sm text-muted">{p.note}</p>}
        <p className="mt-5 text-sm leading-6 text-accent">{p.stack.join(", ")}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn bg-ink text-paper hover:bg-accent">Visit live site<ArrowUpRight className="size-4" /></a>}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="btn hover:bg-ink hover:text-paper">View code<ArrowUpRight className="size-4" /></a>}
        </div>
      </div>
    </article>
  );
}
