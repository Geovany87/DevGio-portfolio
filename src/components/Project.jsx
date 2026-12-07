import { Link } from "react-router-dom";

// One project. The boot camp brief uses a single Project component, repeated for each piece of work:
// a titled image that opens the deployed app, plus a link to its GitHub repository.
export default function Project({ project }) {
  const { slug, title, status, summary, built, stack, live, repo, image, imageAlt, media } = project;
  const external = live.startsWith("http");
  const linkProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  // Outside sites open in a new tab; a link back into this site stays in the app, with no reload.
  const go = (props, children) => external
    ? <a href={live} {...linkProps} {...props}>{children}</a>
    : <Link to={live} {...props}>{children}</Link>;

  return (
    <article className="project" id={slug} aria-labelledby={`${slug}-title`}>
      {go(
        { className: "project-shot", "aria-label": `Open ${title}${external ? " (new tab)" : ""}` },
        <img src={image} alt={imageAlt} width="1440" height="900" loading="lazy" decoding="async" />
      )}

      <div className="project-body">
        <h2 id={`${slug}-title`}>{title}</h2>
        <p className="status">{status}</p>
        <p className="summary">{summary}</p>

        <h3>What I built</h3>
        <ul className="built">
          {built.map((b) => <li key={b}>{b}</li>)}
        </ul>
        <p className="stack"><span>Built with</span> {stack.join(", ")}</p>

        <p className="project-links">
          {go({ className: "btn" }, external ? "Visit the live site" : "Back to About Me")}
          <a className="btn btn-quiet" href={repo} target="_blank" rel="noopener noreferrer">See the code on GitHub</a>
        </p>
      </div>

      {media.length > 0 && (
        <div className="media">
          {media.map((m) => (
            <figure key={m.src} className={`clip clip-${m.shape}`}>
              <video src={m.src} poster={m.poster} style={m.ratio ? { aspectRatio: m.ratio } : undefined} controls muted playsInline preload="none" aria-label={`${title}: ${m.label}`} />
              <figcaption><strong>{m.label}.</strong> {m.note}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </article>
  );
}
