import { useEffect, useRef } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { LangProvider, dictionaries, localize, splitLang } from "./i18n.jsx";
import { SITE_URL, pageFor } from "./utils/seo.js";

// Header, content and footer: the three parts the boot camp brief asks for.
// Changing pages fades the old one out and the new one in; with reduced motion only the fade remains.
// `children` is used by the error page, which has no outlet.
export default function App({ lang = "en", children }) {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const main = useRef(null);

  useEffect(() => {
    document.title = pageFor(splitLang(pathname).path, lang).title;
    document.documentElement.lang = lang;
    // The prerendered tags describe the page that was loaded first; keep them right after in-app navigation.
    const { path } = splitLang(pathname);
    const es = localize(path, "es");
    const setHref = (selector, href) => document.head.querySelector(selector)?.setAttribute("href", SITE_URL + href);
    setHref('link[rel="canonical"]', lang === "es" ? es : path);
    setHref('link[rel="alternate"][hreflang="en"]', path);
    setHref('link[rel="alternate"][hreflang="x-default"]', path);
    setHref('link[rel="alternate"][hreflang="es"]', es);
  }, [pathname, lang]);

  // Once the old page has left: start at the top, and move focus to the new content for screen readers.
  const onSwap = () => {
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  };

  return (
    <LangProvider value={lang}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <a className="skip" href="#main">{dictionaries[lang].ui.skip}</a>
          <Header />
          <main id="main" ref={main} tabIndex={-1}>
            <AnimatePresence mode="wait" initial={false} onExitComplete={onSwap}>
              <m.div
                key={pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.26, ease: [0.2, 0.7, 0.2, 1] } }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
              >
                {children ?? outlet}
              </m.div>
            </AnimatePresence>
          </main>
          <Footer />
        </MotionConfig>
      </LazyMotion>
    </LangProvider>
  );
}
