// Checks the built site in site/dist: head tags, noindex on the Eolent pages (until the public launch),
// links between pages, no third-party scripts, and the claims that must not appear (the claims register of the
// marketing plan). Run after `npm run build`. Exit code 1 lists every problem.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, resolve, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";

const dist = resolve(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(dist)) { console.error("site/dist is missing: run `npm run build` first."); process.exit(1); }

const walk = (d) => readdirSync(d).flatMap((n) => { const f = join(d, n); return statSync(f).isDirectory() ? walk(f) : [f]; });
const files = walk(dist);
const pages = files.filter((f) => f.endsWith(".html"));
const rel = (f) => relative(dist, f).split(sep).join("/");
const problems = [];
const fail = (page, msg) => problems.push(`${page}: ${msg}`);

// The front page is copied from the repository root by the deploy workflow, so it is not in dist.
const external = (u) => /^(https?:)?\/\//.test(u) || u.startsWith("mailto:");
const urlPath = (p) => "/" + rel(p).replace(/index\.html$/, "");
const known = new Set(pages.map(urlPath));
known.add("/");

// Phrases that the claims register keeps out of every page until their moment.
const forbidden = [
  [/django[- ]class/i, "\"Django-class\" is reserved until the stranger test passes"],
  [/production[- ]ready/i, "\"production-ready\" needs four weeks of one application in production"],
  [/\baudited\b/i, "\"audited\": there has been no outside review"],
  [/in a day\b/i, "a claim about a day from an empty folder to a deployed app needs a stranger test"],
  [/[™®]/, "no trademark symbols"],
  [/endorse|partner(ed|ship) with (anthropic|claude)/i, "nothing may suggest endorsement"],
];

for (const f of pages) {
  const page = rel(f);
  const html = readFileSync(f, "utf8");
  const text = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");
  const get = (re) => (html.match(re) || [])[1];
  const title = get(/<title>([^<]*)<\/title>/);
  const desc = get(/<meta name="description" content="([^"]*)"/);
  if (!title) fail(page, "no <title>"); else if (title.length > 90) fail(page, `title is ${title.length} characters (limit 90)`);
  if (!desc) fail(page, "no meta description"); else if (desc.length < 50 || desc.length > 200) fail(page, `description is ${desc.length} characters (50 to 200)`);
  if (!/<link rel="canonical" href="https:\/\/eolentislabs\.com\//.test(html)) fail(page, "no canonical URL on https://eolentislabs.com");
  if (!/property="og:image"/.test(html)) fail(page, "no Open Graph image");
  if (!/<html lang="/.test(html)) fail(page, "no lang attribute");
  if (urlPath(f).startsWith("/eolent/") && !/<meta name="robots" content="noindex"/.test(html)) fail(page, "an Eolent page must be noindex until the public launch");
  if (/<script[^>]+src=/.test(html)) fail(page, "loads an external script");
  if (/<link[^>]+rel="stylesheet"[^>]+href="https?:/.test(html)) fail(page, "loads an external stylesheet");
  for (const [re, why] of forbidden) if (re.test(text)) fail(page, why);
  if (!/<h1[ >]/.test(html)) fail(page, "no <h1>");

  for (const m of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    const href = m[1].split("#")[0];
    if (!href || external(href)) continue;
    if (!href.startsWith("/")) { fail(page, `relative link "${m[1]}" (use absolute paths)`); continue; }
    if (!known.has(href) && !existsSync(join(dist, href))) fail(page, `link to "${href}" does not resolve`);
  }
}

// The sitemap lists only pages that exist and are not noindex.
const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
for (const m of sitemap.matchAll(/<loc>https:\/\/eolentislabs\.com([^<]*)<\/loc>/g)) {
  if (!known.has(m[1])) fail("sitemap.xml", `${m[1]} does not exist`);
  if (m[1].startsWith("/eolent/")) fail("sitemap.xml", `${m[1]} is noindex but listed`);
}

if (problems.length) { console.error(`${problems.length} problem(s):\n- ` + problems.join("\n- ")); process.exit(1); }
console.log(`site check passed: ${pages.length} pages.`);
