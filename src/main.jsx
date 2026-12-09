import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/instrument-sans";
import "./index.css";
import { routes } from "./routes.jsx";

const router = createBrowserRouter(routes);
const root = document.getElementById("root");
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

// Built pages arrive as finished HTML (see scripts/prerender.mjs), so React attaches to it instead of
// drawing the page again. In development the page starts empty and React draws it.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
