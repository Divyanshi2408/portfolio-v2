import { site } from "@/data/site";
const icons = [
  ["Email", `mailto:${site.email}`, "M3 5h18v14H3zm2 3.2V17h14V8.2l-7 5zM6.4 7l5.6 4 5.6-4z"],
  ["GitHub", site.github, "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.1.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2z"],
  ["LinkedIn", site.linkedin, "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.55h.05c.53-.95 1.83-1.95 3.76-1.95 4 0 4.89 2.5 4.89 5.9V21h-4v-5.1c0-1.22-.02-2.78-1.8-2.78-1.8 0-2.07 1.32-2.07 2.7V21h-4z"],
];
export const Social = () => (
  <div className="flex gap-2">
    {icons.map(([label, href, d]) => (
      <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="rounded-full border border-line bg-surface p-3 text-ink shadow-sm hover:border-accent hover:text-accent">
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden><path d={d} /></svg>
      </a>
    ))}
  </div>
);
