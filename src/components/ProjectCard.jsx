import { LLink } from "../i18n.jsx";

// A project in a list: its screenshot, who it is for and one line on what it does.
// The title is the link to the case study; the image repeats that link for pointer users only.
export default function ProjectCard({ project, wide = false, eager = false, level = 4 }) {
  const H = `h${level}`;
  const { slug, title, client, summary, stack, image, imageAlt } = project;
  const to = `/portfolio/${slug}`;
  return (
    <article className={`card${wide ? " card-wide" : ""}`} aria-labelledby={`card-${slug}`}>
      <LLink to={to} className="card-shot" tabIndex={-1} aria-hidden="true">
        <img
          src={`${image}-720.webp`}
          srcSet={`${image}-720.webp 720w, ${image}-1280.webp 1280w`}
          sizes={wide ? "(min-width: 900px) 560px, calc(100vw - 40px)" : "(min-width: 900px) 360px, calc(100vw - 40px)"}
          alt={imageAlt} width="1280" height="800"
          loading={eager ? "eager" : "lazy"} decoding="async"
        />
      </LLink>
      <div className="card-body">
        <p className="card-client">{client}</p>
        <H id={`card-${slug}`} className="card-title"><LLink to={to}>{title}</LLink></H>
        <p>{summary}</p>
        <p className="card-stack">{stack.slice(0, 4).join(", ")}</p>
      </div>
    </article>
  );
}
