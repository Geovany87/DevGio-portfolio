import { useParams } from "react-router-dom";
import NotFound from "./NotFound.jsx";
import { LLink, getProjects, useLang, useT } from "../i18n.jsx";

// One project in depth: who it is for, the goal, what I built, the stack, recordings and links.
export default function CaseStudy() {
  const { slug } = useParams();
  const lang = useLang();
  const t = useT();
  const projects = getProjects(lang);
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return <NotFound />;

  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const external = p.live.startsWith("http");
  const newTab = { target: "_blank", rel: "noopener noreferrer" };
  const liveLabel = p.liveLabel || t.ui.visitLive;

  return (
    <article className="wrap page case" aria-labelledby="case-title">
      <p className="crumb"><LLink to="/portfolio">{t.ui.backToWork}</LLink></p>
      <header className="case-head">
        <p className="card-client">{p.client}</p>
        <h1 id="case-title">{p.title}</h1>
        <p className="lead">{p.summary}</p>
        <p className="status">{p.status}</p>
        <p className="actions">
          {external
            ? <a className="btn" href={p.live} {...newTab}>{liveLabel}<span className="sr-only"> ({t.ui.newTab})</span></a>
            : <LLink className="btn" to={p.live}>{liveLabel}</LLink>}
          <a className="btn btn-quiet" href={p.repo} {...newTab}>{t.ui.seeCode}<span className="sr-only"> ({t.ui.newTab})</span></a>
        </p>
      </header>

      <figure className="case-shot">
        <img
          src={`${p.image}-1280.webp`}
          srcSet={`${p.image}-720.webp 720w, ${p.image}-1280.webp 1280w`}
          sizes="(min-width: 1200px) 1140px, calc(100vw - 40px)"
          alt={p.imageAlt} width="1280" height="800" fetchPriority="high"
        />
      </figure>

      <div className="case-grid">
        <section aria-labelledby="goal-title">
          <h2 id="goal-title">{t.work.goal}</h2>
          <p>{p.goal}</p>
          <p className="card-stack"><span>{t.ui.builtWith}</span> {p.stack.join(", ")}</p>
        </section>
        <section aria-labelledby="built-title">
          <h2 id="built-title">{t.work.built}</h2>
          <ul className="ticks">{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
        </section>
      </div>

      {p.media.length > 0 && (
        <section className="media-block" aria-labelledby="media-title">
          <h2 id="media-title">{t.work.recordings}</h2>
          <div className="media">
            {p.media.map((m) => (
              <figure key={m.src} className={`clip clip-${m.shape}`}>
                <video src={m.src} poster={m.poster} style={m.ratio ? { aspectRatio: m.ratio } : undefined} controls muted playsInline preload="none" aria-label={`${p.title}: ${m.label}`} />
                <figcaption><strong>{m.label}.</strong> {m.note}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav className="next" aria-label={t.ui.nextProject}>
        <LLink to={`/portfolio/${next.slug}`}>
          <span className="next-label">{t.ui.nextProject}</span>
          <span className="next-title">{next.title}</span>
        </LLink>
      </nav>
    </article>
  );
}
