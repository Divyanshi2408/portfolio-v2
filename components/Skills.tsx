import { skills } from "@/data/skills";
import { Section } from "./Section";
export const Skills = () => (
  <Section id="skills" title="Technical skills">
    <dl className="divide-y divide-line">
      {Object.entries(skills).map(([k, v]) => <div key={k} className="grid gap-2 py-5 first:pt-0 sm:grid-cols-[190px_1fr]"><dt className="font-medium">{k}</dt><dd className="flex flex-wrap gap-2">{v.split(", ").map((x) => <span key={x} className="rounded-md border border-line px-2.5 py-1 text-sm">{x}</span>)}</dd></div>)}
    </dl>
  </Section>
);
