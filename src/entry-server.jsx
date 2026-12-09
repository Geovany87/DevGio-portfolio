import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router-dom";
import { routes, staticPaths } from "./routes.jsx";

export { staticPaths };
export { SITE_URL, pageFor, structuredData } from "./utils/seo.js";
export { localize, splitLang, dictionaries } from "./i18n.jsx";

// Renders one path to HTML at build time. Used only by scripts/prerender.mjs, never in the browser.
export async function render(path) {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`http://localhost${path}`));
  const router = createStaticRouter(handler.dataRoutes, context);
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>
  );
  return { html, status: context.statusCode };
}
