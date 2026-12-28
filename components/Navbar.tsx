"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const links = ["Home", "About", "Experience", "Projects", "Skills", "Education", "Contact"];
export function Navbar({ resume }: { resume: { href: string; download: boolean } }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-20 border-b transition-colors ${scrolled || open ? "border-line bg-paper/90 backdrop-blur" : "border-transparent"}`}>
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <a href="#home" className="font-semibold tracking-tight"><span aria-hidden className="mr-2 text-xl text-accent">✦</span>Divyanshi Pal</a>
        <div className="flex items-center gap-2 md:gap-5">
          <ul id="menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-4 border-b border-line bg-paper p-5 text-sm lg:static lg:flex lg:flex-row md:gap-4 lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}>
            {links.map((l) => <li key={l}><a className="border-b-2 border-transparent pb-1 text-muted hover:border-accent hover:text-accent" href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>)}
          </ul>
          <ThemeToggle />
          <a className="btn !border-accent/40 bg-accent/10 !py-1.5 hover:bg-accent hover:text-paper" href={resume.href} target="_blank" rel="noreferrer">Resume</a>
          <button className="p-1 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} aria-controls="menu">{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
    </header>
  );
}
