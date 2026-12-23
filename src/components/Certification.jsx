import { useT } from "../i18n.jsx";

// One credential: name, issuer and year, one sentence on what it proves, what it covers, and links.
export default function Certification({ cert, headingLevel = 3 }) {
  const t = useT();
  const H = `h${headingLevel}`;
  return (
    <article className="cert">
      <div className="cert-badge" aria-hidden="true">
        <span className="cert-badge-name">{cert.badge}</span>
        <span className="cert-badge-year">{cert.year || "Core 1"}</span>
      </div>
      <div className="cert-body">
        <H>{cert.name}</H>
        <p className="meta">{[`${cert.issuer}, ${cert.verb}`, cert.year].filter(Boolean).join(" ")}</p>
        <p>{cert.summary}</p>
        <ul className="chips" aria-label={cert.name}>
          {cert.covers.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <p className="cert-link screen-only">
          {cert.verify && (
            <a href={cert.verify} target="_blank" rel="noopener noreferrer">{t.ui.verify}<span className="sr-only"> ({t.ui.newTab})</span></a>
          )}
          <a href={cert.url} target="_blank" rel="noopener noreferrer">{t.ui.about} {cert.issuer.split(",")[0]}<span className="sr-only"> ({t.ui.newTab})</span></a>
        </p>
      </div>
    </article>
  );
}
