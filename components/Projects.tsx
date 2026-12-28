import { featured, other } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
export const Projects = () => (
  <section id="projects" className="wrap border-t border-line py-20 md:py-28">
    <h2 className="mb-12 text-4xl font-medium tracking-tight md:text-5xl">Featured projects</h2>
    <div className="grid items-start gap-8 md:grid-cols-2">{featured.map((p, i) => <ProjectCard key={p.title} p={p} lead={i === 0} />)}</div>
    <h3 className="mt-20 mb-6 text-2xl font-medium tracking-tight">More work</h3>
    <div className="grid items-start gap-5 md:grid-cols-3">{other.map((p) => <ProjectCard key={p.title} p={p} compact />)}</div>
  </section>
);
