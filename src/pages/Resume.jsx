import { profile } from "../utils/data.js";
import { DownloadIcon } from "../components/Icons.jsx";
import PageHead from "../components/PageHead.jsx";
import { getCertifications, useLang, useT } from "../i18n.jsx";

const bare = (url) => url.replace(/^https:\/\/(www\.)?/, "");

function Projects({ items }) {
  return (
    <ul className="projects">
      {items.map((p) => (
        <li key={p.name}>
          <h4>{p.href ? <a href={p.href}>{p.name}</a> : p.name}</h4>
          <p className="meta">{p.status}</p>
          <p>{p.text}</p>
        </li>
      ))}
    </ul>
  );
}

// The resume a recruiter reads on screen. The downloadable PDF is a separate one-page file, made for
// applicant tracking software and kept in public/.
export default function Resume() {
  const lang = useLang();
  const t = useT();
  const r = t.resume;
  return (
    <div className="resume-doc">
      <PageHead title={profile.name} lead={r.summary} className="resume-head">
        <p className="actions screen-only"><a className="btn btn-light" href={r.file} download><DownloadIcon /> {t.ui.downloadPdf}</a></p>
        <ul className="contact-list" aria-label={r.contactLabel}>
          <li>{r.location}</li>
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><a href={`mailto:${profile.personalEmail}`}>{profile.personalEmail}</a></li>
          <li><a href={profile.github}>{bare(profile.github)}</a></li>
          <li><a href={profile.linkedin}>{bare(profile.linkedin)}</a></li>
          <li><a href={profile.facebook}>{bare(profile.facebook)}</a></li>
        </ul>
      </PageHead>

      <div className="wrap page resume">
        <section aria-labelledby="exp-title">
          <h2 id="exp-title">{r.experience}</h2>
          {t.experience.map((x) => (
            <div className="entry" key={x.title}>
              <h3>{x.title}</h3>
              <p className="meta">{x.place}, {x.when}</p>
              <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
          <p className="meta">{r.fullHistory}</p>
        </section>

        <section aria-labelledby="proj-title">
          <h2 id="proj-title">{r.projects}</h2>
          <h3 className="sub-title">{r.clientGroup}</h3>
          <Projects items={r.clientItems} />
          <h3 className="sub-title">{r.studioGroup}</h3>
          <p className="meta">{r.aiNote}</p>
          <Projects items={r.studioItems} />
        </section>

        <section aria-labelledby="skills-title">
          <h2 id="skills-title">{r.skills}</h2>
          <div className="stack-grid">
            {t.proficiencies.map((p) => (
              <div key={p.area}>
                <h3>{p.area}</h3>
                <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="edu-title">
          <h2 id="edu-title">{r.education}</h2>
          {t.education.map((e) => (
            <div className="entry" key={e.title}>
              <h3>{e.title}</h3>
              <p className="meta">{e.place}, {e.year}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="cert-title">
          <h2 id="cert-title">{r.certifications}</h2>
          {getCertifications(lang).filter((c) => c.kind === "exam").map((c) => (
            <div className="entry" key={c.key}>
              <h3>{c.name}</h3>
              <p className="meta">{[`${c.issuer}, ${c.verb}`, c.year].filter(Boolean).join(" ")}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
