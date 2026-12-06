import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

const titles = {
  "/": "Geovany Cardoza, full stack developer",
  "/portfolio": "Portfolio | Geovany Cardoza",
  "/contact": "Contact | Geovany Cardoza",
  "/resume": "Resume | Geovany Cardoza",
};

// Header, content and footer: the three parts the boot camp brief asks for.
export default function App() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    document.title = titles[pathname] || titles["/"];
    if (first.current) { first.current = false; return; }
    // After a section change, start at the top and move focus to the new content for screen readers.
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
