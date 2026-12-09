import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/instrument-sans";
import "./index.css";
import { routes } from "./routes.jsx";
import { splitLang } from "./i18n.jsx";

const router = createBrowserRouter(routes);
const root = document.getElementById("root");
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

// Built pages arrive as finished HTML (see scripts/prerender.mjs), so React attaches to it instead of
// drawing the page again. In development the page starts empty and React draws it.
// The one exception is the shared 404.html, which is English: on a Spanish address that does not exist,
// React draws the Spanish page fresh instead of attaching to HTML in the wrong language.
const prerenderedFor = document.documentElement.lang === splitLang(location.pathname).lang;
if (root.hasChildNodes() && prerenderedFor) hydrateRoot(root, app);
else {
  root.replaceChildren();
  createRoot(root).render(app);
}
