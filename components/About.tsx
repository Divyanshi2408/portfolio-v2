import { Section } from "./Section";
const facts = [["2+", "years of development experience"], ["5+", "production applications"], ["25,000+", "registered students on CATMock"], ["4", "domains: education, healthcare, agriculture, and business"]];
export const About = () => (
  <Section id="about" title="A little about me.">
    <p className="max-w-2xl text-xl leading-9">I’m a Full Stack Developer with 2+ years of experience building production web applications across education, healthcare, agriculture, and business domains. I enjoy building scalable applications, designing reliable backend systems, and creating intuitive user experiences.</p>
    <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
      {facts.map(([n, t]) => <div key={t} className="flex flex-col-reverse justify-end rounded-xl border border-line bg-surface p-4"><dt className="mt-1 text-sm text-muted">{t}</dt><dd className="text-3xl font-medium tracking-tight">{n}</dd></div>)}
    </dl>
  </Section>
);
