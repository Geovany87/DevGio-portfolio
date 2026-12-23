import { useLocation } from "react-router-dom";
import { profile } from "../utils/data.js";
import { LLink, splitLang, useT } from "../i18n.jsx";
import { GitHubIcon, FacebookIcon, LinkedInIcon, MailIcon } from "./Icons.jsx";
import Logo from "./Logo.jsx";
import LogoScene from "./LogoScene.jsx";

// Every page ends on the same ink band: one large invitation to talk, the email, and the profiles.
// On the contact page the invitation is left out, because the form is already there.
export default function Footer() {
  const t = useT();
  const onContact = splitLang(useLocation().pathname).path === "/contact";
  return (
    <footer className={`band footer${onContact ? " footer-short" : ""}`}>
      <div className="wrap">
        {!onContact && (
          <section className="cta" aria-labelledby="cta-title">
            <LogoScene variant="mark" decorative />
            <h2 id="cta-title" className="cta-title">{t.cta.title}</h2>
            <p className="cta-text">{t.cta.text}</p>
            <p className="actions">
              <LLink className="btn btn-light" to="/contact">{t.cta.button}</LLink>
              <a className="cta-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
          </section>
        )}
        <div className="footer-row">
          <Logo className="footer-mark" />
          <ul className="social" aria-label={t.ui.profiles}>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub (${t.ui.newTab})`}><GitHubIcon /></a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn (${t.ui.newTab})`}><LinkedInIcon /></a></li>
            <li><a href={profile.facebook} target="_blank" rel="noopener noreferrer" aria-label={`Facebook (${t.ui.newTab})`}><FacebookIcon /></a></li>
            <li><a href={`mailto:${profile.email}`} aria-label={`${t.ui.emailMe} ${profile.email}`}><MailIcon /></a></li>
          </ul>
          <p suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}. {t.ui.footer}</p>
        </div>
      </div>
    </footer>
  );
}
