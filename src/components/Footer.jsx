import { profile } from "../utils/data.js";
import { useT } from "../i18n.jsx";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons.jsx";

export default function Footer() {
  const t = useT();
  return (
    <footer className="footer wrap">
      <ul className="social" aria-label={t.ui.profiles}>
        <li><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub (${t.ui.newTab})`}><GitHubIcon /></a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn (${t.ui.newTab})`}><LinkedInIcon /></a></li>
        <li><a href={`mailto:${profile.email}`} aria-label={`${t.ui.emailMe} ${profile.email}`}><MailIcon /></a></li>
      </ul>
      <p suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}. {t.ui.footer}</p>
    </footer>
  );
}
