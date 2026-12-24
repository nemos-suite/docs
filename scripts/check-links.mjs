// Fails the build when an internal link, image or #anchor of dist/ leads nowhere.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import config from "../astro.config.mjs";

const base = (config.base || "").replace(/\/$/, "");
const pages = readdirSync("dist", { recursive: true }).filter((f) => f.endsWith(".html"));
const html = new Map();
const read = (f) => html.get(f) ?? html.set(f, readFileSync(f, "utf8")).get(f);
const bad = new Set();
let checked = 0;

for (const page of pages) {
  const url = new URL(`${base}/${page.replace(/index\.html$/, "")}`, "http://local");
  for (const [, raw] of read(join("dist", page)).matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const to = new URL(raw.replaceAll("&amp;", "&"), url);
    if (to.origin !== url.origin) continue;
    checked++;
    const path = decodeURIComponent(to.pathname);
    let file = join("dist", path.slice(base.length));
    if (existsSync(file) && statSync(file).isDirectory()) file = path.endsWith("/") ? join(file, "index.html") : "";
    if (!path.startsWith(`${base}/`) || !file || !existsSync(file)) bad.add(`${page} -> ${raw}`);
    else if (to.hash && file.endsWith(".html") && !read(file).includes(`id="${decodeURIComponent(to.hash.slice(1))}"`)) bad.add(`${page} -> ${raw} (ancre absente)`);
  }
}
console.log(`${pages.length} pages, ${checked} liens internes, ${bad.size} cassés`);
if (bad.size) { console.error([...bad].join("\n")); process.exit(1); }
