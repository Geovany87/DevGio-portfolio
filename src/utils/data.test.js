import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { projects, profile, certifications } from "./data.js";
import { pageFor, structuredData } from "./seo.js";
import { basePaths, staticPaths } from "../routes.jsx";
import { getCertifications, getProjects } from "../i18n.jsx";
import en from "../content/en.js";
import es from "../content/es.js";

const pub = path.resolve(__dirname, "../../public");
const exists = (url) => fs.existsSync(path.join(pub, url));

// Guards against broken images, videos and links when a project is added or edited.
describe("project data", () => {
  it.each(projects.map((p) => [p.slug, p]))("%s has every file and link it needs", (_, p) => {
    if (p.repo) expect(p.repo).toMatch(/^https:\/\/github\.com\/Geovany87\//);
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

  it("links the person to GitHub, LinkedIn and the DevGio Page", () => {
    const person = structuredData("/")["@graph"].find((n) => n["@type"] === "Person");
    expect(person.sameAs).toEqual([profile.github, profile.linkedin, profile.facebook]);
  });
});

describe("certifications", () => {
  it.each(["en", "es"])("each one has an issuer, a year, a short explanation and what it covers in %s", (lang) => {
    for (const c of getCertifications(lang)) {
      expect(c.issuer).toBeTruthy();
      expect(c.badge).toBeTruthy();
      if (c.kind !== "exam") expect(c.year).toMatch(/^(19|20)\d\d$/);
      expect(c.url).toMatch(/^https:\/\//);
      expect(["exam", "training"]).toContain(c.kind);
      if (c.verify) expect(c.verify).toMatch(/^https:\/\//);
      expect(c.summary.length).toBeGreaterThan(40);
      expect(c.summary.length).toBeLessThanOrEqual(220);
      expect(c.covers.length).toBeGreaterThan(0);
    }
  });

  it("lists the Penn LPS boot camp from 2020", () => {
    expect(certifications.find((c) => c.key === "penn")?.year).toBe("2020");
  });

  it("never claims the full CompTIA A+ certification: only the Core 1 exam was passed", () => {
    expect(certifications.find((c) => c.key === "aplus")?.kind).toBe("exam");
    for (const dictionary of [en, es]) {
      const text = JSON.stringify(dictionary);
      expect(text.match(/CompTIA A\+/g).length).toBe(text.match(/CompTIA A\+ Core 1/g).length);
    }
    expect(JSON.stringify(structuredData("/"))).not.toMatch(/CompTIA|hasCredential/);
  });
});

describe("featured client work", () => {
  it("is exactly the three client sites in both languages", () => {
    for (const lang of ["en", "es"]) {
      expect(getProjects(lang).filter((p) => p.forClient).map((p) => p.slug)).toEqual(["maris", "blooming", "blessed"]);
    }
  });

  it("links the DevGio Facebook Page in the profile and the structured data", () => {
    expect(profile.facebook).toBe("https://www.facebook.com/devgio.web");
    expect(JSON.stringify(structuredData("/"))).toContain(profile.facebook);
  });

  it("names HMF Express as the only employer for the 2024 to 2025 job", () => {
    for (const dictionary of [en, es]) {
      const text = JSON.stringify(dictionary.experience);
      expect(text).toContain("HMF Express, ");
      expect(text).not.toContain("Eliason");
    }
  });
});

describe("what a recruiter can open", () => {
  it("links to code only when the repository is public", () => {
    // The three client repositories are private, so a link to them is a 404 for visitors.
    for (const p of projects.filter((x) => x.forClient)) expect(p.repo).toBeUndefined();
    for (const p of projects.filter((x) => x.openSource)) expect(p.repo).toMatch(/^https:\/\/github\.com\//);
  });

  it("says remote work is welcome, in both languages", () => {
    expect(en.resume.location).toMatch(/remote/i);
    expect(es.resume.location).toMatch(/remoto/i);
  });

  it("sends basic security headers", () => {
    const { headers } = JSON.parse(fs.readFileSync(path.join(pub, "../vercel.json"), "utf8"));
    const keys = headers[0].headers.map((h) => h.key);
    expect(keys).toEqual(expect.arrayContaining(["X-Content-Type-Options", "Referrer-Policy", "Content-Security-Policy"]));
  });
});
