import { createContext, useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import en from "./content/en.js";
import es from "./content/es.js";
import { projects, certifications } from "./utils/data.js";

// English lives at /, Spanish at /es. Every page exists in both.
export const dictionaries = { en, es };

const LangContext = createContext("en");
export const LangProvider = LangContext.Provider;
export const useLang = () => useContext(LangContext);
export const useT = () => dictionaries[useLang()];

// "/portfolio" -> "/es/portfolio" in Spanish; unchanged in English.
export function localize(path, lang) {
  if (lang !== "es") return path;
  return path === "/" ? "/es" : `/es${path}`;
}

// "/es/portfolio/maris" -> { lang: "es", path: "/portfolio/maris" }
export function splitLang(pathname) {
  if (pathname === "/es" || pathname.startsWith("/es/")) return { lang: "es", path: pathname.slice(3) || "/" };
  return { lang: "en", path: pathname };
}

// Shared facts from data.js merged with the words for one language.
export function getProjects(lang) {
  const t = dictionaries[lang].projects;
  return projects.map((p) => ({
    ...p,
    ...t[p.slug],
    media: p.media.map((m) => ({ ...m, ...t[p.slug].media[m.key] })),
  }));
}

export function getCertifications(lang) {
  const t = dictionaries[lang].certifications;
  return certifications.map((c) => ({ ...c, ...t[c.key] }));
}

// Links that stay in the visitor's language.
export function LLink({ to, ...props }) {
  return <Link to={localize(to, useLang())} {...props} />;
}

export function LNavLink({ to, ...props }) {
  return <NavLink to={localize(to, useLang())} {...props} />;
}
