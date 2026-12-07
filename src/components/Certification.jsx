// One credential card: name, issuer and year, a one-sentence explanation, what it covers, and links.
export default function Certification({ cert, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <article className="cert">
      <div className="cert-badge" aria-hidden="true">
        <span className="cert-badge-name">{cert.badge}</span>
        <span className="cert-badge-year">{cert.year}</span>
      </div>
      <div className="cert-body">
        <H>{cert.name}</H>
        <p className="meta">{cert.issuer}, {cert.verb.toLowerCase()} {cert.year}</p>
        <p>{cert.summary}</p>
        <ul className="chips" aria-label={`What ${cert.name} covers`}>
          {cert.covers.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <p className="cert-link screen-only">
          {cert.verify && (
            <a href={cert.verify} target="_blank" rel="noopener noreferrer">Verify this credential<span className="sr-only"> (opens in a new tab)</span></a>
          )}
          <a href={cert.url} target="_blank" rel="noopener noreferrer">About {cert.issuer.split(",")[0]}<span className="sr-only"> (opens in a new tab)</span></a>
        </p>
      </div>
    </article>
  );
}
