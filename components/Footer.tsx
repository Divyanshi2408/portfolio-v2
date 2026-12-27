import { Social } from "./Social";
export const Footer = () => (
  <footer className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-line py-10 text-sm text-muted">
    <p><span className="text-ink">Divyanshi Pal</span>, Full Stack Developer<br />© {new Date().getFullYear()}. Designed &amp; built with Next.js.</p>
    <Social />
  </footer>
);
