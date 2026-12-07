import { useEffect, useRef } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { pageFor } from "./utils/seo.js";

// Header, content and footer: the three parts the boot camp brief asks for.
// Changing sections fades the old one out and the new one in. With reduced motion, Motion keeps
// only the fade and drops the movement.
export default function App() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const main = useRef(null);

  useEffect(() => { document.title = pageFor(pathname).title; }, [pathname]);

  // Once the old section has left: start at the top, and move focus to the new content for screen readers.
  const onSwap = () => {
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main" ref={main} tabIndex={-1}>
          <AnimatePresence mode="wait" initial={false} onExitComplete={onSwap}>
            <m.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.2, 0.7, 0.2, 1] } }}
              exit={{ opacity: 0, transition: { duration: 0.14 } }}
            >
              {outlet}
            </m.div>
          </AnimatePresence>
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
