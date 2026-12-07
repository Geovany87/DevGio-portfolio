// Runs after `vite build`. Renders every route to real HTML, so search engines, link previews and
// visitors on slow phones get the full page before any JavaScript runs. Then it writes the
// sitemap and robots.txt.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssr = path.join(root, "dist-ssr");
const { render, staticPaths, SITE_URL, pageFor, structuredData } = await import(pathToFileURL(path.join(ssr, "entry-server.js")).href);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Preload the two Latin font files so text appears in its final font without a swap.
const fonts = fs.readdirSync(path.join(dist, "assets"))
  .filter((f) => /^(bricolage-grotesque|instrument-sans)-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);

function head(p, { index = true } = {}) {
  const { title, description } = pageFor(p);
  const url = `${SITE_URL}${p}`;
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    ...fonts,
  ];
  // Search Console and Bing Webmaster Tools ownership codes, set as environment variables in Vercel.
  if (process.env.GOOGLE_SITE_VERIFICATION) tags.push(`<meta name="google-site-verification" content="${esc(process.env.GOOGLE_SITE_VERIFICATION)}" />`);
  if (process.env.BING_SITE_VERIFICATION) tags.push(`<meta name="msvalidate.01" content="${esc(process.env.BING_SITE_VERIFICATION)}" />`);
  if (index) {
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="${p === "/" ? "profile" : "website"}" />`,
      `<meta property="og:site_name" content="Geovany Cardoza" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:image" content="${SITE_URL}/og-image.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="Geovany Cardoza, full stack developer: a portrait drawn in dots beside the words I build websites that small businesses run themselves" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<script type="application/ld+json">${JSON.stringify(structuredData(p)).replace(/</g, "\u003c")}</script>`
    );
  } else {
    tags.push(`<meta name="robots" content="noindex" />`);
  }
  return tags.join("\n    ");
}

async function write(p, file, opts) {
  const { html } = await render(p);
  const page = template.replace("<!--app-head-->", head(p, opts)).replace("<!--app-html-->", html);
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page);
  console.log(`  ${p.padEnd(12)} -> dist/${file}`);
}

console.log("Prerendering:");
// /portfolio is written as portfolio.html: Vercel (cleanUrls), Netlify and `vite preview` all serve it at /portfolio.
for (const p of staticPaths) await write(p, p === "/" ? "index.html" : `${p.slice(1)}.html`);
await write("/404", "404.html", { index: false });

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${staticPaths
    .map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`
);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
fs.rmSync(ssr, { recursive: true, force: true });
console.log("  sitemap.xml, robots.txt written");
