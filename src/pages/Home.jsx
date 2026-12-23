import { Fragment, useEffect, useRef, useState } from "react";
import LogoScene from "../components/LogoScene.jsx";
import Certification from "../components/Certification.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import LocalTime from "../components/LocalTime.jsx";
import { DownloadIcon, GitHubIcon } from "../components/Icons.jsx";
import { LLink, getCertifications, getProjects, useLang, useT } from "../i18n.jsx";
import { profile } from "../utils/data.js";

// The headline arrives word by word on load (CSS only, skipped with reduced motion).
// Screen readers get the sentence whole from aria-label.
function RevealTitle({ text, id }) {
  return (
    <h1 id={id} className="hero-title" aria-label={text}>
      <span aria-hidden="true">
        {text.split(" ").map((w, i) => (
          <Fragment key={i}><span className="w"><span style={{ "--i": i }}>{w}</span></span>{" "}</Fragment>
        ))}
      </span>
    </h1>
  );
}

// The About section of the brief, and the first page. The hero splits visitors into two paths:
// business owners go to services, process and work; employers go to background, stack and credentials.
export default function Home() {
  const lang = useLang();
  const t = useT();
  const h = t.home;
  const stage = useRef(null);
  // The visitor's choice to pause the moving 3D mark, remembered between visits.
  const [paused, setPaused] = useState(false);
  // Storage can be blocked (private modes, strict settings); the toggle still works for this visit.
  useEffect(() => {
    try { setPaused(localStorage.getItem("motion") === "paused"); } catch { /* storage unavailable */ }
  }, []);
  const toggleMotion = () => {
    const next = !paused;
    setPaused(next);
    try { localStorage.setItem("motion", next ? "paused" : "on"); } catch { /* storage unavailable */ }
  };
  const projects = getProjects(lang);
  const [feature, ...rest] = projects.filter((p) => p.forClient);
  const agentkit = projects.find((p) => p.slug === "devgio-agentkit");

  return (
    <>
      <section className="band hero" ref={stage} aria-labelledby="hero-title">
        <div className="hero-scene">
          <img className="hero-logo-3d" src="/brand/devgio-3d-hero-960.webp" srcSet="/brand/devgio-3d-hero-960.webp 960w, /brand/devgio-3d-hero-1920.webp 1920w" sizes="(min-width: 900px) 56vw, 100vw" alt="" aria-hidden="true" width="1920" height="1080" />
          <LogoScene label={h.logoAlt} stage={stage} paused={paused} />
        </div>
        <div className="wrap hero-inner">
          <div className="hero-top">
            <p className="availability"><span className="dot" aria-hidden="true" /> {h.availability}</p>
            <div className="who">
              <img className="who-photo" src={profile.photo480} alt="" width="480" height="480" fetchPriority="high" />
              <p><strong>{profile.name}</strong> <span className="who-full">{h.byline}</span><span className="who-short">{h.bylineShort}</span></p>
            </div>
          </div>
          <RevealTitle id="hero-title" text={h.title} />
          <p className="lead">{h.lead}</p>
          <nav className="doors" aria-label={h.doorsLabel}>
            <a className="door" href="#for-employers">
              <span className="door-title">{h.doors.hiring.title}</span>
              <span className="door-text">{h.doors.hiring.text}</span>
            </a>
            <a className="door" href="#for-business">
              <span className="door-title">{h.doors.business.title}</span>
              <span className="door-text">{h.doors.business.text}</span>
            </a>
          </nav>
          <div className="hero-foot">
            <LocalTime label={h.timeLabel} />
            <button type="button" className="motion-toggle" onClick={toggleMotion}>
              {paused ? t.ui.playMotion : t.ui.pauseMotion}
            </button>
          </div>
        </div>
      </section>

      <section id="for-business" className="section" aria-labelledby="business-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="business-title">{h.business.title}</h2>
            <p className="lead">{h.business.intro}</p>
          </header>

          <h3 className="sub-title">{h.business.servicesTitle}</h3>
          <div className="catalog">
            {h.business.serviceGroups.map((g) => (
              <div key={g.title}>
                <h4 className="catalog-title">{g.title}</h4>
                <ul>
                  {g.items.map((s) => (
                    <li key={s.title}>
                      <span className="catalog-name">{s.title}</span>
                      <span className="catalog-text">{s.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        <div className="wrap plans-teaser">
          <p>{h.business.plansTeaser}</p>
          <LLink className="btn" to="/plans">{h.business.plansLink}</LLink>
        </div>

        <div className="board">
          <div className="wrap">
            <h3 className="sub-title">{h.business.processTitle}</h3>
            <div className="process-wrap">
              <span className="process-track" aria-hidden="true" />
              <ol className="process">
                {h.business.process.map((step) => (
                  <li key={step.title}>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <p className="actions">
              <LLink className="btn" to="/contact?topic=business">{h.business.cta}</LLink>
            </p>
          </div>
        </div>
      </section>

      <section id="work" className="section wrap" aria-labelledby="work-title">
        <header className="section-head">
          <h2 id="work-title">{h.workTitle}</h2>
          <div className="section-head-side">
            <p className="lead">{h.workLead}</p>
            <LLink className="text-link" to="/portfolio">{h.allWork}</LLink>
          </div>
        </header>
        <div className="feature-grid">
          <ProjectCard project={feature} feature level={3} />
          {rest.map((p) => <ProjectCard key={p.slug} project={p} level={3} />)}
        </div>
      </section>

      <section id="for-employers" className="section wrap" aria-labelledby="hiring-title">
        <header className="section-head">
          <h2 id="hiring-title">{h.hiring.title}</h2>
          <p className="actions">
            <LLink className="btn" to="/resume">{t.ui.viewResume}</LLink>
            <a className="btn btn-quiet" href={t.resume.file} download><DownloadIcon /> {t.ui.download}</a>
            <LLink className="btn btn-quiet" to="/contact?topic=job">{h.hiring.cta}</LLink>
          </p>
        </header>

        <div className="bio">
          <img className="bio-photo" src={profile.photo480} srcSet={`${profile.photo480} 480w, ${profile.photo960} 960w`} sizes="(min-width: 900px) 280px, 160px" alt={h.photoAlt} width="960" height="960" loading="lazy" />
          <div className="bio-text">
            {h.hiring.bio.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <dl className="facts">
              {h.hiring.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        </div>

        <h3 className="sub-title">{h.hiring.stackTitle}</h3>
        <div className="stack-grid">
          {t.proficiencies.map((p) => (
            <div key={p.area}>
              <h4>{p.area}</h4>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>

        <h3 className="sub-title">{h.hiring.openSourceTitle}</h3>
        <ProjectCard project={agentkit} wide />

        <h3 className="sub-title">{h.hiring.credentialsTitle}</h3>
        <div className="cert-list">
          {getCertifications(lang).map((c) => <Certification key={c.key} cert={c} headingLevel={4} />)}
        </div>

        <h3 className="sub-title">{h.hiring.bootcampTitle}</h3>
        <p className="camp-intro">{h.hiring.bootcampIntro}</p>
        <ol className="phases">
          {t.bootcamp.map((b) => (
            <li key={b.phase}>
              <h4>{b.phase}</h4>
              <p className="learned">{b.learned.join(", ")}.</p>
              <p className="applied"><span>{h.hiring.inMyWork}</span> {b.applied}</p>
            </li>
          ))}
        </ol>

        <p className="actions">
          <a className="btn btn-quiet" href={profile.github} target="_blank" rel="noopener noreferrer"><GitHubIcon /> GitHub<span className="sr-only"> ({t.ui.newTab})</span></a>
          <LLink className="btn" to="/contact?topic=job">{h.hiring.cta}</LLink>
        </p>
      </section>
    </>
  );
}
