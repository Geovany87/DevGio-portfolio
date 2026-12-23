import { profile, certifications } from "./data.js";
import { dictionaries, getProjects, localize } from "../i18n.jsx";

// The public address of the site. Set VITE_SITE_URL in the hosting settings once the final domain is
// known; canonical links, the sitemap and social previews are all built from it.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://geovany-portfolio.vercel.app").replace(/\/$/, "");

// Title and description for a language-neutral path ("/portfolio/maris") in one language.
// The same text is used in the browser tab, in search results and in link previews.
export function pageFor(path, lang = "en") {
  const t = dictionaries[lang];
  if (t.pages[path]) return t.pages[path];
  const slug = path.match(/^\/portfolio\/([^/]+)$/)?.[1];
  const project = slug && getProjects(lang).find((p) => p.slug === slug);
  if (project) return { title: t.caseStudyTitle(project.title), description: project.summary };
  return t.notFoundPage;
}

// Structured data for search engines: who Geovany is, linked to his profiles, and the site itself.
export function structuredData(path, lang = "en") {
  const url = `${SITE_URL}${localize(path, lang)}`;
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: profile.name,
    jobTitle: "Full-stack developer",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}${profile.photo}`,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Philadelphia", addressRegion: "PA", addressCountry: "US" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Pennsylvania" },
    hasCredential: certifications.filter((c) => c.kind === "certification").map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: dictionaries.en.certifications[c.key].name,
      credentialCategory: "certification",
      dateCreated: c.year,
      recognizedBy: { "@type": "Organization", name: "CompTIA", url: "https://www.comptia.org" },
    })),
    knowsLanguage: ["English", "Spanish"],
    knowsAbout: ["IT support", "Windows troubleshooting", "React", "Next.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "Three.js", "Progressive web apps", "Responsive web design"],
    sameAs: [profile.github, profile.linkedin, profile.facebook],
  };
  const site = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: profile.name,
    alternateName: ["Geovany Cardoza", "Geovany Cardoza Portfolio", "Geovany Cardoza, full-stack developer"],
    inLanguage: ["en", "es"],
    publisher: { "@id": `${SITE_URL}/#person` },
  };
  const home = path === "/";
  const page = {
    "@type": home ? "ProfilePage" : "WebPage",
    "@id": `${url}#page`,
    url,
    name: pageFor(path, lang).title,
    inLanguage: lang,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    ...(home ? { mainEntity: { "@id": `${SITE_URL}/#person` } } : { about: { "@id": `${SITE_URL}/#person` } }),
  };
  return { "@context": "https://schema.org", "@graph": [person, site, page] };
}
