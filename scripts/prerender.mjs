// Runs after `vite build`. Does two things:
//  1. Prerenders the landing page into dist/index.html so crawlers and link previews get real HTML.
//  2. Writes sitemap.xml, robots.txt and llms.txt using the site URL from VITE_SITE_URL.
import { readFile, writeFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { loadEnv } from "vite";

const root = process.cwd();
const siteUrl = (process.env.VITE_SITE_URL || loadEnv("production", root, "VITE_").VITE_SITE_URL || "").replace(/\/$/, "");
if (!siteUrl) throw new Error("prerender: VITE_SITE_URL is not set");

const dist = path.join(root, "dist");
const { render } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);
const html = await readFile(path.join(dist, "index.html"), "utf8");
const app = render("/");
if (!html.includes('<div id="root"></div>')) throw new Error("prerender: root placeholder not found");
await writeFile(path.join(dist, "index.html"), html.replace('<div id="root"></div>', `<div id="root">${app}</div>`));
await rm(path.join(root, "dist-ssr"), { recursive: true, force: true });

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
);
await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
await writeFile(
  path.join(dist, "llms.txt"),
  `# Jannatul Ferdous Jerin — Client Relations Professional

> Client relations professional in Dhaka, Bangladesh with a B.A. in English and experience in customer relationship management, order coordination and English consulting. Source of truth: the CV at ${siteUrl}/Jannatul_Ferdous_Jerin_CV.pdf

## Contact
- Website: ${siteUrl}/
- Email: jarinazaz@gmail.com
- LinkedIn: https://www.linkedin.com/in/jannatul-ferdous-jerin-422759259

## Experience
- **Customer Relationship Officer (CRO), Fatiha Venture Ltd.** (May 2026 – Aug 2026, Dhaka): managed customer relationships and inquiries, processed orders with sales and operations teams, followed up on sales leads, maintained customer records and sales reports, resolved customer concerns.
- **Independent English Consultant** (Jun 2022 – Mar 2026, Dhaka): personalized English guidance for individual clients, regular client communication, progress reports, confidential handling of client information.

## Education
- Bachelor of Arts in English, East West University, Dhaka (2026), CGPA 3.39 / 4.00
- Higher Secondary Certificate, Siddheswari Girls' College, Dhaka (2020), GPA 5.00 / 5.00

## Skills
- Fluent English (verbal and written), Bengali (native), client communication, active listening, relationship management, problem-solving, order processing, lead follow-up, sales reporting, Google Workspace, Microsoft Office
`,
);
console.log(`prerender: injected ${(app.length / 1024).toFixed(1)} kB of HTML, wrote sitemap/robots/llms for ${siteUrl}`);
