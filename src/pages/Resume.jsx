import { profile, proficiencies, experience, education, certifications } from "../utils/data.js";
import { DownloadIcon } from "../components/Icons.jsx";
import Certification from "../components/Certification.jsx";

export default function Resume() {
  return (
    <div className="wrap page resume">
      <header className="page-head">
        <p className="print-only print-name" aria-hidden="true">{profile.name}</p>
        <h1 className="screen-only">Resume</h1>
        <p className="print-only contact-line">{profile.city}, {profile.email}, github.com/Geovany87, linkedin.com/in/geovany-cardoza-b4b251317</p>
        <p className="lead">Full stack developer with an IT support background (CompTIA A+, 2020), trained at the University of Pennsylvania.</p>
        <p><a className="btn" href={profile.resume} download><DownloadIcon /> Download my resume (PDF)</a></p>
      </header>

      <section aria-labelledby="prof-title">
        <h2 id="prof-title">Proficiencies</h2>
        <div className="prof">
          {proficiencies.map((p) => (
            <div key={p.area}>
              <h3>{p.area}</h3>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="exp-title">
        <h2 id="exp-title">Experience</h2>
        {experience.map((x) => (
          <div className="entry" key={x.title}>
            <h3>{x.title}</h3>
            <p className="meta">{x.place}, {x.when}</p>
            <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </section>

      <section className="edu" aria-labelledby="edu-title">
        <h2 id="edu-title">Education</h2>
        {education.map((e) => (
          <div className="entry" key={e.title}>
            <h3>{e.title}</h3>
            <p className="meta">{e.place}, {e.year}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="cert-title">
        <h2 id="cert-title">Certifications</h2>
        {certifications.filter((c) => c.kind === "certification").map((c) => <Certification key={c.name} cert={c} />)}
      </section>
    </div>
  );
}
