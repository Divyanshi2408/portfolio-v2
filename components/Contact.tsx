"use client";
import { site } from "@/data/site";
import { Section } from "./Section";
import { Social } from "./Social";

const field = "mt-1 w-full rounded-md border border-line bg-surface px-3 py-2.5";
export function Contact() {
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\n${d.get("name")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
  }
  return (
    <Section id="contact" title="Contact">
      <h3 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">Have a project in mind? Let’s talk.</h3>
      <p className="mt-4 max-w-xl leading-7 text-muted">I’m always interested in connecting with developers, teams, and people building meaningful products.</p>
      <p className="mt-6 flex flex-col gap-1"><a className="link text-lg break-all" href={`mailto:${site.email}`}>{site.email}</a><a className="link" href={`tel:${site.phone.replace(/ /g, "")}`}>{site.phone}</a></p>
      <div className="mt-3 -ml-2"><Social /></div>
      <form onSubmit={send} className="mt-10 max-w-xl space-y-4 rounded-xl border border-line p-5 text-sm md:p-6">
        <label className="block">Your name<input name="name" required autoComplete="name" className={field} /></label>
        <label className="block">Message<textarea name="message" required rows={5} className={field} /></label>
        <button className="btn bg-ink text-paper hover:bg-accent">Open in email app</button>
      </form>
    </Section>
  );
}
