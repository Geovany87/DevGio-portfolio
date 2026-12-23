import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import fs from "node:fs";
import path from "node:path";
import Resume from "./Resume.jsx";
import { LangProvider, dictionaries } from "../i18n.jsx";

const root = path.resolve(__dirname, "../..");
const renderResume = (lang = "en") =>
  render(<LangProvider value={lang}><MemoryRouter><Resume /></MemoryRouter></LangProvider>);

describe("Resume page", () => {
  it("opens with the name, a one-line summary and contact links, and no phone number", () => {
    const { container } = renderResume();
    expect(screen.getByRole("heading", { level: 1, name: "Geovany Cardoza Vélez" })).toBeInTheDocument();
    expect(screen.getByText(/^Full-stack and front-end developer/)).toBeInTheDocument();
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("mailto:devgio2026@gmail.com");
    expect(hrefs).toContain("mailto:yovapr87@gmail.com");
    expect(hrefs).toContain("https://github.com/Geovany87");
    expect(hrefs).toContain("https://www.linkedin.com/in/geovany-cardoza-b4b251317");
    expect(hrefs.some((h) => h.startsWith("tel:"))).toBe(false);
  });

  it("shows experience first, then skills and projects", () => {
    renderResume();
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent))
      .toEqual(["Experience", "Skills", "Selected projects", "Education", "Certifications"]);
  });

  it("groups the skills", () => {
    renderResume();
    for (const name of ["Languages", "Front end", "Back end and tooling", "Testing and accessibility", "Design and media", "AI-assisted workflow"]) {
      expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
    }
  });

  it("lists selected projects with an honest status and says how they were built", () => {
    renderResume();
    const projects = screen.getByRole("region", { name: "Selected projects" });
    for (const name of ["Maris Nails Studio", "Blooming Grace Studio", "Blessed Bakes", "DevGio AgentKit", "DevGio AgentKit Pro", "Aether Studio", "DevGio brand system", "DevGio promo video"]) {
      expect(within(projects).getByRole("heading", { level: 4, name })).toBeInTheDocument();
    }
    expect(within(projects).getByText("Prototype, not yet sold")).toBeInTheDocument();
    expect(within(projects).getByText("Private preview, not deployed")).toBeInTheDocument();
    expect(within(projects).getByText(/AI-assisted engineering workflow/)).toBeInTheDocument();
  });

  it.each(["en", "es"])("never skips a heading level and shows no placeholders (%s)", (lang) => {
    const { container } = renderResume(lang);
    const levels = [...container.querySelectorAll("h1,h2,h3,h4")].map((h) => Number(h.tagName[1]));
    levels.reduce((prev, level) => { expect(level).toBeLessThanOrEqual(prev + 1); return level; }, 0);
    expect(container.textContent).not.toMatch(/TODO|TBD|lorem|\[.*\]/i);
  });

  it.each(["en", "es"])("links a PDF that exists (%s)", (lang) => {
    const { container } = renderResume(lang);
    const file = dictionaries[lang].resume.file;
    expect(container.querySelector("a[download]").getAttribute("href")).toBe(file);
    expect(fs.existsSync(path.join(root, "public", file))).toBe(true);
  });

  it("describes accessibility work as checks it passed, never as a conformance claim", () => {
    for (const lang of ["en", "es"]) {
      const text = JSON.stringify(dictionaries[lang]);
      expect(text).not.toMatch(/built to WCAG|construida para WCAG|WCAG[- ]conformant|conforme a WCAG/i);
      expect(text).toMatch(lang === "en" ? /checked against WCAG 2\.2 AA/ : /revisada según WCAG 2\.2 AA/);
    }
  });

  it("prints on Letter paper", () => {
    const css = fs.readFileSync(path.join(root, "src/index.css"), "utf8");
    expect(css).toMatch(/@media print[\s\S]*size:\s*letter/);
  });

  it("prints dark contact links, with the name first in the PDF's reading order", () => {
    const css = fs.readFileSync(path.join(root, "src/index.css"), "utf8").split("@media print")[1];
    // .band a:not(.btn):not(.door) is light text for the ink band; the print rule has to outrank it.
    expect(css).toMatch(/\.resume-head\.band a:not\(\.btn\):not\(\.door\)\s*\{[^}]*color: var\(--ink\)/);
    // A positioned, isolated header is painted, and so read, after the body text.
    expect(css).toMatch(/\.resume-head\s*\{[^}]*position: static; isolation: auto/);
  });
});

describe("what a recruiter sees first", () => {
  it("names the role and the stack in the hero and the hiring door", () => {
    const { home } = dictionaries.en;
    expect(home.byline).toMatch(/Full-stack developer.*React.*Next\.js/);
    expect(home.doors.hiring.text).toMatch(/resume/i);
    expect(home.hiring.bio[0]).toMatch(/AI-assisted/);
  });

  it.each([["en", /installable app, plus an open-source Claude Code plugin with 66 automated tests\. /], ["es", /66 pruebas automáticas\. /]])("keeps the whole first bio paragraph (%s)", (lang, rest) => {
    expect(dictionaries[lang].home.hiring.bio[0]).toMatch(rest);
  });
});
