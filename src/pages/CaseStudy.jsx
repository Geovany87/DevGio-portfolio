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
    <article className="case" aria-labelledby="case-title">
      <header className="band page-band case-band">
        <div className="wrap page-band-inner">
          <p className="crumb"><LLink to="/portfolio">{t.ui.backToWork}</LLink></p>
          <h1 id="case-title">{p.title}</h1>
          <p className="lead">{p.summary}</p>
          <dl className="credits">
            <div><dt>{t.work.meta.client}</dt><dd>{p.client}</dd></div>
            <div><dt>{t.work.meta.stack}</dt><dd>{p.stack.join(", ")}</dd></div>
            <div><dt>{t.work.meta.status}</dt><dd>{p.status}</dd></div>
          </dl>
          <p className="actions">
            {external
              ? <a className="btn btn-light" href={p.live} {...newTab}>{liveLabel}<span className="sr-only"> ({t.ui.newTab})</span></a>
              : <LLink className="btn btn-light" to={p.live}>{liveLabel}</LLink>}
            {p.repo && <a className="btn btn-ghost" href={p.repo} {...newTab}>{t.ui.seeCode}<span className="sr-only"> ({t.ui.newTab})</span></a>}
          </p>
          {!p.repo && <p>{t.ui.codePrivate}</p>}
        </div>
      </header>

      <figure className="case-shot">
        <img
          src={`${p.image}-1280.webp`}
          srcSet={`${p.image}-720.webp 720w, ${p.image}-1280.webp 1280w`}
          sizes="(min-width: 1440px) 1360px, calc(100vw - 40px)"
          alt={p.imageAlt} width="1280" height="800" fetchPriority="high"
        />
      </figure>

      <div className="wrap page case-body">
      <div className="case-grid">
        <section aria-labelledby="goal-title">
          <h2 id="goal-title">{t.work.goal}</h2>
          <p className="case-goal">{p.goal}</p>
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
      </div>
    </article>
  );
}
