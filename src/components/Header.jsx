import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import { LLink, LNavLink, localize, splitLang, useLang, useT } from "../i18n.jsx";
import { profile } from "../utils/data.js";

const links = [
  { to: "/", key: "about", end: true },
  { to: "/portfolio", key: "work" },
  { to: "/contact", key: "contact" },
  { to: "/resume", key: "resume" },
];

// Name and role, the four sections of the brief, and a switch to the same page in the other language.
// The current section is bold and sits on a dot in the accent color, the same dot that ends the logo's G.
export default function Header() {
  const t = useT();
  const lang = useLang();
  const { pathname, hash } = useLocation();
  const other = lang === "en" ? "es" : "en";
  const switchTo = localize(splitLang(pathname).path, other) + hash;

  return (
    <header className="header wrap">
      <LLink to="/" className="brand">
        <Logo className="brand-mark" />
        <span className="brand-text">
          <span className="brand-name">{profile.name}</span>
          <span className="brand-role">{t.role}</span>
        </span>
      </LLink>
      <nav className="nav" aria-label={t.ui.navLabel}>
        <ul>
          {links.map((l) => (
            <li key={l.key}>
              <LNavLink to={l.to} end={l.end}>{t.ui.nav[l.key]}</LNavLink>
            </li>
          ))}
        </ul>
      </nav>
      <Link className="lang-switch" to={switchTo} hrefLang={other} lang={other} aria-label={t.ui.switchLabel}>
        {t.ui.switchTo}
      </Link>
    </header>
  );
}
