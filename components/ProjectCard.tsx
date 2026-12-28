import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Project } from "@/data/projects";

const tag = "rounded-full border border-line px-2.5 py-1 text-xs text-muted";

export function ProjectCard({ p, lead = false, compact = false }: { p: Project; lead?: boolean; compact?: boolean }) {
  // Show the screenshot only if the file is really there, so there is never a broken image.
  const hasImage = !!p.image && existsSync(join(process.cwd(), "public", p.image));
  const shown = compact ? p.stack : p.stack.slice(0, 5);
  const rest = p.stack.slice(shown.length);
  return (
    <article className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:border-accent hover:shadow-xl ${lead ? "md:col-span-2" : ""}`}>
      {!compact && (
        <div className="border-b border-line bg-paper px-4 pt-3">
          <div aria-hidden className="mb-3 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-line" />)}</div>
          <div className={`relative grid place-items-center overflow-hidden rounded-t-lg border border-b-0 border-line bg-surface ${lead ? "aspect-[2/1]" : "aspect-[16/10]"}`}>
            {hasImage ? <Image src={p.image!} alt={`${p.short} screenshot`} fill sizes={lead ? "(min-width: 768px) 1100px, 100vw" : "(min-width: 768px) 540px, 100vw"} className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
              : <span aria-hidden className="text-4xl font-semibold tracking-tighter text-muted">{p.short}</span>}
          </div>
        </div>
      )}
      <div className={`flex flex-1 flex-col ${lead ? "p-6 md:p-8" : "p-5 md:p-6"}`}>
        <p className="text-xs font-medium uppercase tracking-wider text-accent">{p.company}</p>
        <h3 className={`mt-2 font-semibold tracking-tight ${lead ? "text-2xl md:text-3xl" : "text-lg"}`}>{p.title}</h3>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{p.description}</p>
        <ul aria-label="Technology stack" className="mt-4 flex flex-wrap gap-1.5">
          {shown.map((t) => <li key={t} className={tag}>{t}</li>)}
          {rest.length > 0 && <li className={tag}>+{rest.length} more</li>}
        </ul>
        {p.features.length > 0 && (
          <details className="mt-5 border-t border-line pt-4 [&[open]_summary_svg]:rotate-45">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium hover:text-accent"><Plus className="size-4 transition-transform" />Features and full stack</summary>
            <ul className={`mt-3 grid list-disc gap-x-10 gap-y-2 pl-5 text-sm leading-6 text-muted ${lead ? "sm:grid-cols-2" : ""}`}>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            {rest.length > 0 && <p className="mt-3 text-sm leading-6 text-muted">Also built with {rest.join(", ")}.</p>}
          </details>
        )}
        {(p.live || p.github) && (
          <div className="mt-5 flex gap-5 text-sm font-medium">
            {([["Live demo", p.live], ["GitHub", p.github]] as const).map(([label, href]) => href && <a key={label} href={href} target="_blank" rel="noreferrer" className="link flex items-center gap-1">{label}<ArrowUpRight className="size-4" /></a>)}
          </div>
        )}
      </div>
    </article>
  );
}
