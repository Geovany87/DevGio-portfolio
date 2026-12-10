import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import Work from "./pages/Work.jsx";
import CaseStudy from "./pages/CaseStudy.jsx";
import Contact from "./pages/Contact.jsx";
import Resume from "./pages/Resume.jsx";
import Plans from "./pages/Plans.jsx";
import NotFound from "./pages/NotFound.jsx";
import { projects } from "./utils/data.js";
import { localize } from "./i18n.jsx";

// One list of routes, shared by the browser (main.jsx) and the build-time prerender (entry-server.jsx).
// The same pages are mounted twice: English at / and Spanish at /es. Home (About) is the index route.
const children = [
  { index: true, element: <Home /> },
  { path: "portfolio", element: <Work /> },
  { path: "portfolio/:slug", element: <CaseStudy /> },
  { path: "plans", element: <Plans /> },
  { path: "contact", element: <Contact /> },
  { path: "resume", element: <Resume /> },
  { path: "*", element: <NotFound /> },
];

export const routes = [
  { path: "/es", element: <App lang="es" />, errorElement: <NotFound lang="es" />, children },
  { path: "/", element: <App lang="en" />, errorElement: <NotFound lang="en" />, children },
];

// Language-neutral paths; each is written to static HTML once per language at build time.
export const basePaths = ["/", "/portfolio", ...projects.map((p) => `/portfolio/${p.slug}`), "/plans", "/contact", "/resume"];
export const staticPaths = ["en", "es"].flatMap((lang) => basePaths.map((p) => localize(p, lang)));
