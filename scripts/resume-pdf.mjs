// Prints /resume and /es/resume from the built site to the two downloadable PDFs.
// Playwright is not a dependency of this site: point NODE_PATH at a folder that has it.
//   npm run build && NODE_PATH=<folder>/node_modules node scripts/resume-pdf.mjs && npm run build
import { createRequire } from "node:module";
import { preview } from "vite";
import en from "../src/content/en.js";
import es from "../src/content/es.js";

const { chromium } = createRequire(import.meta.url)("playwright");
const server = await preview({ preview: { port: 4178, strictPort: true }, appType: "mpa" });
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || "msedge" });
try {
  const page = await browser.newPage();
  for (const [route, t] of [["/resume", en], ["/es/resume", es]]) {
    await page.goto(`http://localhost:4178${route}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    // tagged: a structured PDF for screen readers; its title is the page's <title>.
    await page.pdf({ path: `public${t.resume.file}`, preferCSSPageSize: true, tagged: true, outline: true, printBackground: false });
    console.log(`${route} -> public${t.resume.file}`);
  }
} finally {
  await browser.close();
  await server.close();
}
