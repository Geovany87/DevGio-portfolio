import { profile } from "../utils/data.js";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons.jsx";

export default function Footer() {
  return (
    <footer className="footer wrap">
      <ul className="social" aria-label="Profiles">
        <li><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><GitHubIcon /></a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><LinkedInIcon /></a></li>
        <li><a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}><MailIcon /></a></li>
      </ul>
      <p suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}. Built with React, Three.js, Paper.js and Motion.</p>
    </footer>
  );
}
