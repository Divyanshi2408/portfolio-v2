import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "./site";

// Until the PDF is added, the resume buttons send an email request instead.
const found = existsSync(join(process.cwd(), "public", site.resume));
export const resumeLink = found
  ? { href: site.resume, download: true }
  : { href: `mailto:${site.email}?subject=Resume%20request`, download: false };
