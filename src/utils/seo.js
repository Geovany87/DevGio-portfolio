import { profile, projects, certifications } from "./data.js";

// The public address of the site. Set VITE_SITE_URL in the hosting settings once the final domain is
// known; canonical links, the sitemap and social previews are all built from it.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://geovany-portfolio.vercel.app").replace(/\/$/, "");

// Title and description for each route. The same text is used in the browser tab, in search results
// and in link previews.
export const pages = {
  "/": {
    title: "Geovany Cardoza, full stack developer in Philadelphia",
    description:
      "Full stack developer in Philadelphia with an IT support background (CompTIA A+, 2020). Fast, mobile-first websites and admin panels for small businesses.",
  },
  "/portfolio": {
    title: "Portfolio | Geovany Cardoza",
    description: `Live client work by Geovany Cardoza: ${projects.filter((p) => p.live.startsWith("http") && !p.openSource).map((p) => p.title).join(", ")}. Each project links to the live site and its code on GitHub.`,
  },
  "/contact": {
    title: "Contact | Geovany Cardoza",
    description: "Tell Geovany Cardoza about your business and the website you need. He answers within one business day.",
  },
  "/resume": {
    title: "Resume | Geovany Cardoza",
    description:
      "Resume of Geovany Cardoza: React, Next.js, Node.js, Express and MongoDB, CompTIA A+ (2020), Penn LPS Coding Boot Camp graduate. Download the PDF.",
  },
};

export const notFound = { title: "Page not found | Geovany Cardoza", description: "This page does not exist." };

export const pageFor = (path) => pages[path] || notFound;

// Structured data for search engines: who Geovany is, linked to his profiles, and the site itself.
export function structuredData(path) {
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: profile.name,
    jobTitle: "Full stack developer",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}${profile.photo}`,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Philadelphia", addressRegion: "PA", addressCountry: "US" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Pennsylvania" },
    hasCredential: certifications.filter((c) => c.kind === "certification").map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      credentialCategory: "certification",
      dateCreated: c.year,
      recognizedBy: { "@type": "Organization", name: c.issuer, url: "https://www.comptia.org" },
    })),
    knowsLanguage: ["English", "Spanish"],
    knowsAbout: ["IT support", "Windows troubleshooting", "React", "Next.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "Three.js", "Progressive web apps", "Responsive web design"],
    sameAs: [profile.github, profile.linkedin],
  };
  const site = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: profile.name,
    alternateName: ["Geovany Cardoza Portfolio", "Geovany Cardoza, full stack developer"],
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#person` },
  };
  const page = {
    "@type": path === "/" ? "ProfilePage" : "WebPage",
    "@id": `${SITE_URL}${path === "/" ? "/" : path}#page`,
    url: `${SITE_URL}${path === "/" ? "/" : path}`,
    name: pageFor(path).title,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    ...(path === "/" ? { mainEntity: { "@id": `${SITE_URL}/#person` } } : { about: { "@id": `${SITE_URL}/#person` } }),
  };
  return { "@context": "https://schema.org", "@graph": [person, site, page] };
}
