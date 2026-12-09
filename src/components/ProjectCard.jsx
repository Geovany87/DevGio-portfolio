import { LLink } from "../i18n.jsx";
import { canTilt, tiltLeave, tiltMove } from "./tilt.js";

// A project in a list: its screenshot, who it is for and one line on what it does.
// The title is the link to the case study; the image repeats that link for pointer users only.
// The screenshot leans toward a mouse pointer with a light on it (see tilt.js).
// `feature` is the large first card on the home page; `wide` puts image and text side by side.
export default function ProjectCard({ project, wide = false, feature = false, eager = false, level = 4 }) {
  const { slug, title, client, summary, stack, image, imageAlt } = project;
  const H = `h${level}`;
  const to = `/portfolio/${slug}`;
  const sizes = feature || wide ? "(min-width: 1200px) 1100px, calc(100vw - 40px)" : "(min-width: 900px) 540px, calc(100vw - 40px)";
  return (
    <article className={`card${wide ? " card-wide" : ""}${feature ? " card-feature" : ""}`} aria-labelledby={`card-${slug}`}>
      <LLink
        to={to} className="card-shot reveal" tabIndex={-1} aria-hidden="true"
        onPointerMove={(e) => canTilt() && tiltMove(e, 0.6)} onPointerLeave={tiltLeave}
      >
        <img
          src={`${image}-1280.webp`}
          srcSet={`${image}-720.webp 720w, ${image}-1280.webp 1280w`}
          sizes={sizes} alt={imageAlt} width="1280" height="800"
          loading={eager ? "eager" : "lazy"} decoding="async"
        />
      </LLink>
      <div className="card-body">
        <p className="card-client">{client}</p>
        <H id={`card-${slug}`} className="card-title"><LLink to={to}>{title}</LLink></H>
        <p className="card-summary">{summary}</p>
        <p className="card-stack">{stack.slice(0, 4).join(", ")}</p>
      </div>
    </article>
  );
}
