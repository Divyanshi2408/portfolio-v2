import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { site } from "@/data/site";
import "./globals.css";

const title = "Divyanshi Pal | Full Stack Developer";
const description = "Full Stack Developer with 2+ years of experience building production web applications with Next.js, React, Node.js and TypeScript.";
export const metadata: Metadata = {
  metadataBase: new URL(site.url), title, description,
  openGraph: { title, description, type: "website", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};
// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")})()`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={GeistSans.variable} data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body className="font-sans antialiased">{children}</body></html>;
}
