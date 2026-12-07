import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { projects, profile, certifications } from "./data.js";
import { pages, structuredData } from "./seo.js";
import { staticPaths } from "../routes.jsx";

const pub = path.resolve(__dirname, "../../public");
const exists = (url) => fs.existsSync(path.join(pub, url));

// Guards against broken images, videos and links when a project is added or edited.
describe("project data", () => {
  it.each(projects.map((p) => [p.title, p]))("%s has every file and link it needs", (_, p) => {
    expect(p.repo).toMatch(/^https:\/\/github\.com\/Geovany87\//);
    expect(p.live === "/" || p.live.startsWith("https://")).toBe(true);
    expect(exists(`${p.image}-720.webp`)).toBe(true);
    expect(exists(`${p.image}-1280.webp`)).toBe(true);
    for (const m of p.media) {
      expect(exists(m.src)).toBe(true);
      expect(exists(m.poster)).toBe(true);
    }
  });

  it("uses unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has the photo and resume files", () => {
    for (const f of [profile.photo, profile.photo400, profile.photo756, profile.resume]) expect(exists(f)).toBe(true);
  });
});

describe("SEO data", () => {
  it.each(staticPaths)("%s has a title and a description of search-friendly length", (p) => {
    expect(pages[p].title.length).toBeLessThanOrEqual(60);
    const d = pages[p].description.length;
    expect(d).toBeGreaterThanOrEqual(70);
    expect(d).toBeLessThanOrEqual(170);
  });

  it("links the person to GitHub and LinkedIn", () => {
    const person = structuredData("/")["@graph"].find((n) => n["@type"] === "Person");
    expect(person.sameAs).toEqual([profile.github, profile.linkedin]);
  });
});

describe("certifications", () => {
  it.each(certifications.map((c) => [c.name, c]))("%s has an issuer, a year, a short explanation and what it covers", (_, c) => {
    expect(c.issuer).toBeTruthy();
    expect(c.badge).toBeTruthy();
    expect(c.year).toMatch(/^(19|20)\d\d$/);
    expect(c.url).toMatch(/^https:\/\//);
    expect(["certification", "training"]).toContain(c.kind);
    expect(c.verb).toBeTruthy();
    if (c.verify) expect(c.verify).toMatch(/^https:\/\//);
    expect(c.summary.length).toBeGreaterThan(40);
    expect(c.summary.length).toBeLessThanOrEqual(220);
    expect(c.covers.length).toBeGreaterThan(0);
  });

  it("lists CompTIA A+ and the Penn LPS boot camp, both from 2020", () => {
    expect(certifications.find((c) => c.name === "CompTIA A+")?.year).toBe("2020");
    expect(certifications.find((c) => c.issuer.startsWith("Penn LPS"))?.year).toBe("2020");
  });
});
