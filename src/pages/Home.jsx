import PortraitField from "../components/PortraitField.jsx";
import Certification from "../components/Certification.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { DownloadIcon, GitHubIcon } from "../components/Icons.jsx";
import { LLink, getCertifications, getProjects, useLang, useT } from "../i18n.jsx";
import { profile } from "../utils/data.js";

// The About section of the brief, and the first page. The hero splits visitors into two paths:
// business owners go to services and client work, employers go to background, stack and credentials.
export default function Home() {
  const lang = useLang();
  const t = useT();
  const h = t.home;
  const projects = getProjects(lang);
  const clientWork = projects.filter((p) => p.forClient);
  const agentkit = projects.find((p) => p.slug === "devgio-agentkit");

  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="availability"><span className="dot" aria-hidden="true" /> {h.availability}</p>
          <h1 id="hero-title">{h.title}</h1>
          <p className="lead">{h.lead}</p>
          <nav className="doors" aria-label={h.doorsLabel}>
            <a className="door door-business" href="#for-business">
              <span className="door-title">{h.doors.business.title}</span>
              <span className="door-text">{h.doors.business.text}</span>
            </a>
            <a className="door door-hiring" href="#for-employers">
              <span className="door-title">{h.doors.hiring.title}</span>
              <span className="door-text">{h.doors.hiring.text}</span>
            </a>
          </nav>
        </div>
        <PortraitField src={profile.photo756} alt={h.portraitAlt} />
      </section>

      <section id="for-business" className="path path-business" aria-labelledby="business-title">
        <div className="wrap">
          <header className="path-head">
            <h2 id="business-title">{h.business.title}</h2>
            <p className="lead">{h.business.intro}</p>
          </header>

          <div className="services">
            {h.business.services.map((s) => (
              <article className="service" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="ticks">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </article>
            ))}
          </div>

          <h3 className="sub-title">{h.business.processTitle}</h3>
          <ol className="process">
            {h.business.process.map((step) => (
              <li key={step.title}>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <h3 className="sub-title">{h.business.workTitle}</h3>
          <div className="cards">
            {clientWork.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>

          <p className="actions">
            <LLink className="btn" to="/contact?topic=business">{h.business.cta}</LLink>
          </p>
        </div>
      </section>

      <section id="for-employers" className="path path-hiring wrap" aria-labelledby="hiring-title">
        <header className="path-head">
          <h2 id="hiring-title">{h.hiring.title}</h2>
        </header>

        <div className="bio">
          <img className="bio-photo" src={profile.photo400} srcSet={`${profile.photo400} 400w, ${profile.photo756} 756w`} sizes="(min-width: 900px) 220px, 160px" alt="" width="756" height="781" loading="lazy" />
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
          <a className="btn" href={profile.resume} download><DownloadIcon /> {t.ui.download}</a>
          <a className="btn btn-quiet" href={profile.github} target="_blank" rel="noopener noreferrer"><GitHubIcon /> GitHub<span className="sr-only"> ({t.ui.newTab})</span></a>
          <LLink className="btn btn-quiet" to="/contact?topic=job">{h.hiring.cta}</LLink>
        </p>
      </section>
    </>
  );
}
