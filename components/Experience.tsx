import { experience } from "@/data/experience";
import { Section } from "./Section";
export const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="space-y-14 border-l border-line pl-6 md:pl-10">
      {experience.map((e) => (
        <li key={e.company} className="relative rounded-xl border border-line bg-surface p-5 md:p-6">
          <span aria-hidden className="absolute top-8 -left-[29px] size-2 rounded-full bg-accent md:-left-[45px]" />
          <h3 className="text-xl font-medium">{e.role}</h3>
          <p className="mt-1">{e.company}</p>
          <p className="text-sm text-muted">{e.period}</p>
          <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-4 leading-7 text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </li>
      ))}
    </ol>
  </Section>
);
