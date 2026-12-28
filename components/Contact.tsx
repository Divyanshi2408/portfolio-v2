"use client";
import { useState } from "react";
import { site } from "@/data/site";
import { Section } from "./Section";
import { Social } from "./Social";

const field = "mt-1 w-full rounded-md border border-line bg-surface px-3 py-2.5";
export function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    // Without a key, fall back to the visitor's email app.
    if (!site.web3formsKey) {
      const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
      return;
    }
    d.append("access_key", site.web3formsKey);
    d.append("subject", "Portfolio enquiry");
    setSending(true);
    setStatus("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: d });
      const data = await res.json();
      if (!data.success) throw new Error();
      form.reset();
      setStatus("Message sent. I’ll reply by email.");
    } catch {
      setStatus(`Message not sent. Please email ${site.email}.`);
    } finally {
      setSending(false);
    }
  }
  return (
    <Section id="contact" title="Contact">
      <h3 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">Have a project in mind? Let’s talk.</h3>
      <p className="mt-4 max-w-xl leading-7 text-muted">I’m always interested in connecting with developers, teams, and people building meaningful products.</p>
      <p className="mt-6 flex flex-col gap-1"><a className="link text-lg break-all" href={`mailto:${site.email}`}>{site.email}</a><a className="link" href={`tel:${site.phone.replace(/ /g, "")}`}>{site.phone}</a></p>
      <div className="mt-3 -ml-2"><Social /></div>
      <form onSubmit={send} className="mt-10 max-w-xl space-y-4 rounded-xl border border-line p-5 text-sm md:p-6">
        <label className="block">Your name<input name="name" required autoComplete="name" className={field} /></label>
        <label className="block">Your email<input type="email" name="email" required autoComplete="email" className={field} /></label>
        <label className="block">Message<textarea name="message" required rows={5} className={field} /></label>
        <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />
        <button disabled={sending} className="btn bg-ink text-paper hover:bg-accent disabled:opacity-60">{sending ? "Sending" : site.web3formsKey ? "Send message" : "Open in email app"}</button>
        <p role="status">{status}</p>
      </form>
    </Section>
  );
}
