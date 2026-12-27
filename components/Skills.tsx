import { skills } from "@/data/skills";
import { Section } from "./Section";
export const Skills = () => (
  <Section id="skills" title="Technical skills">
    <dl className="divide-y divide-line">
      {Object.entries(skills).map(([k, v]) => <div key={k} className="grid gap-2 py-5 first:pt-0 sm:grid-cols-[190px_1fr]"><dt className="font-medium">{k}</dt><dd className="leading-7 text-muted">{v}</dd></div>)}
    </dl>
  </Section>
);
