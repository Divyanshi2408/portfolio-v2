import { Section } from "./Section";
const certs = ["Microsoft Certified: Azure Fundamentals (AZ-900)", "Oracle Cloud Infrastructure Certification", "Hacktoberfest 2023: 4+ pull requests", "GirlScript Summer of Code: open-source contributions"];
export const Education = () => (
  <Section id="education" title="Education and certifications">
    <h3 className="text-xl font-medium">B.Tech in Computer Science and Engineering</h3>
    <p className="mt-2 max-w-2xl leading-7 text-muted">Eshan College of Engineering, Dr. APJ Abdul Kalam Technical University, Lucknow<br />September 2020 – July 2024. CGPA: 8.5/10</p>
    <ul className="mt-10 divide-y divide-line border-y border-line">{certs.map((c) => <li key={c} className="py-3">{c}</li>)}</ul>
  </Section>
);
