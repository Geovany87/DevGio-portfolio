import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { projects, profile, certifications } from "./data.js";
import { pageFor, structuredData } from "./seo.js";
import { basePaths, staticPaths } from "../routes.jsx";
import { getCertifications, getProjects } from "../i18n.jsx";

const pub = path.resolve(__dirname, "../../public");
const exists = (url) => fs.existsSync(path.join(pub, url));

// Guards against broken images, videos and links when a project is added or edited.
describe("project data", () => {
  it.each(projects.map((p) => [p.slug, p]))("%s has every file and link it needs", (_, p) => {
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
    for (const f of [profile.photo, profile.photo480, profile.photo960, profile.resume]) expect(exists(f)).toBe(true);
  });

  it.each(["en", "es"])("has the words for every project and recording in %s", (lang) => {
    for (const p of getProjects(lang)) {
      for (const k of ["title", "client", "status", "summary", "goal", "imageAlt"]) expect(p[k], `${p.slug}.${k}`).toBeTruthy();
      expect(p.built.length).toBeGreaterThan(0);
      for (const m of p.media) expect(m.label && m.note, `${p.slug} ${m.key}`).toBeTruthy();
    }
  });
});

describe("SEO data", () => {
  const cases = ["en", "es"].flatMap((lang) => basePaths.map((p) => [lang, p]));
  it.each(cases)("%s %s has a title and a description of search-friendly length", (lang, p) => {
    const { title, description } = pageFor(p, lang);
    expect(title.length).toBeLessThanOrEqual(65);
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(240);
  });

  it("prerenders every page in both languages", () => {
    expect(staticPaths).toHaveLength(basePaths.length * 2);
    expect(staticPaths).toContain("/es");
    expect(staticPaths).toContain("/es/portfolio/maris");
  });

  it("links the person to GitHub and LinkedIn", () => {
    const person = structuredData("/")["@graph"].find((n) => n["@type"] === "Person");
    expect(person.sameAs).toEqual([profile.github, profile.linkedin]);
  });
});

describe("certifications", () => {
  it.each(["en", "es"])("each one has an issuer, a year, a short explanation and what it covers in %s", (lang) => {
    for (const c of getCertifications(lang)) {
      expect(c.issuer).toBeTruthy();
      expect(c.badge).toBeTruthy();
      expect(c.year).toMatch(/^(19|20)\d\d$/);
      expect(c.url).toMatch(/^https:\/\//);
      expect(["certification", "training"]).toContain(c.kind);
      if (c.verify) expect(c.verify).toMatch(/^https:\/\//);
      expect(c.summary.length).toBeGreaterThan(40);
      expect(c.summary.length).toBeLessThanOrEqual(220);
      expect(c.covers.length).toBeGreaterThan(0);
    }
  });

  it("lists CompTIA A+ from 2020 and the Penn LPS boot camp from 2021", () => {
    expect(certifications.find((c) => c.key === "aplus")?.year).toBe("2020");
    expect(certifications.find((c) => c.key === "penn")?.year).toBe("2021");
  });
});

describe("featured client work", () => {
  it("is exactly the three client sites in both languages", () => {
    for (const lang of ["en", "es"]) {
      expect(getProjects(lang).filter((p) => p.forClient).map((p) => p.slug)).toEqual(["maris", "blooming", "blessed"]);
    }
  });
});
