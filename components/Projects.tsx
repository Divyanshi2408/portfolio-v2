import { featured, other } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
export const Projects = () => (
  <section id="projects" className="wrap border-t border-line py-20 md:py-28">
    <h2 className="mb-14 text-4xl font-bold tracking-tight md:text-5xl">Selected projects</h2>
    <div className="space-y-20">{featured.map((p, i) => <ProjectCard key={p.title} p={p} flip={i % 2 === 1} />)}</div>
    <h3 className="mt-24 mb-4 text-2xl font-bold tracking-tight">Other work</h3>
    <ul className="divide-y divide-line border-y border-line">
      {other.map((p) => (
        <li key={p.title} className="grid gap-2 py-6 md:grid-cols-[1fr_1.5fr] md:gap-10">
          <h4 className="font-semibold">{p.live ? <a className="link" href={p.live} target="_blank" rel="noreferrer">{p.title}</a> : p.title}</h4>
          <div><p className="leading-7 text-muted">{p.description}</p><p className="mt-2 text-sm text-accent">{p.stack.join(", ")}</p>{p.role && <p className="mt-2 text-sm">{p.role}</p>}{p.note && <p className="mt-1 text-sm text-muted">{p.note}</p>}{p.live && <a className="link mt-2 inline-block text-sm font-medium" href={p.live} target="_blank" rel="noreferrer">Visit live site</a>}</div>
        </li>
      ))}
    </ul>
  </section>
);
