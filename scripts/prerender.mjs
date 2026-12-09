// Runs after `vite build`. Renders every route, in English and Spanish, to real HTML, so search engines,
// link previews and visitors on slow phones get the full page before any JavaScript runs.
// Then it writes the sitemap (with language alternates) and robots.txt.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssr = path.join(root, "dist-ssr");
const { render, staticPaths, SITE_URL, pageFor, structuredData, localize, splitLang, dictionaries } =
  await import(pathToFileURL(path.join(ssr, "entry-server.js")).href);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Preload the two Latin font files so text appears in its final font without a swap.
const fonts = fs.readdirSync(path.join(dist, "assets"))
  .filter((f) => /^(bricolage-grotesque-latin-opsz|instrument-sans-latin-wght)-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);

const alternates = (base) => [
  `<link rel="alternate" hreflang="en" href="${SITE_URL}${base}" />`,
  `<link rel="alternate" hreflang="es" href="${SITE_URL}${localize(base, "es")}" />`,
  `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${base}" />`,
];

function head(p, { index = true } = {}) {
  const { lang, path: base } = splitLang(p);
  const { title, description } = pageFor(base, lang);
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
      ...alternates(base),
      `<meta property="og:type" content="${base === "/" ? "profile" : "website"}" />`,
      `<meta property="og:site_name" content="Geovany Cardoza" />`,
      `<meta property="og:locale" content="${lang === "es" ? "es_PR" : "en_US"}" />`,
      `<meta property="og:locale:alternate" content="${lang === "es" ? "en_US" : "es_PR"}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:image" content="${SITE_URL}/og-image.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${esc(dictionaries[lang].ogAlt)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<script type="application/ld+json">${JSON.stringify(structuredData(base, lang)).replace(/</g, "\\u003c")}</script>`
    );
  } else {
    tags.push(`<meta name="robots" content="noindex" />`);
  }
  return tags.join("\n    ");
}

async function write(p, file, opts) {
  const { html } = await render(p);
  const { lang } = splitLang(p);
  const page = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace("<!--app-head-->", head(p, opts))
    .replace("<!--app-html-->", html);
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page);
  console.log(`  ${p.padEnd(32)} -> dist/${file}`);
}

console.log("Prerendering:");
// /portfolio is written as portfolio.html and /es as es.html: Vercel (cleanUrls), Netlify and
// `vite preview` all serve them without the extension.
for (const p of staticPaths) await write(p, p === "/" ? "index.html" : `${p.slice(1)}.html`);
await write("/404", "404.html", { index: false });

const today = new Date().toISOString().slice(0, 10);
const entry = (p) => {
  const base = splitLang(p).path;
  const links = ["en", "es"].map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${localize(base, l)}" />`).join("\n");
  return `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${today}</lastmod>\n${links}\n  </url>`;
};
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${staticPaths.map(entry).join("\n")}\n</urlset>\n`
);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
fs.rmSync(ssr, { recursive: true, force: true });
console.log("  sitemap.xml, robots.txt written");
