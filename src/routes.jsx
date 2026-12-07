import App from "./App.jsx";
import About from "./pages/About.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Contact from "./pages/Contact.jsx";
import Resume from "./pages/Resume.jsx";
import NotFound from "./pages/NotFound.jsx";

// One list of routes, shared by the browser (main.jsx) and the build-time prerender (entry-server.jsx).
// About is the index route, so it is the section shown on first load.
export const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <About /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "contact", element: <Contact /> },
      { path: "resume", element: <Resume /> },
    ],
  },
];

// The paths written to static HTML at build time.
export const staticPaths = ["/", "/portfolio", "/contact", "/resume"];
