import { profile } from "../utils/data.js";
import { DownloadIcon } from "../components/Icons.jsx";
import Certification from "../components/Certification.jsx";
import PageHead from "../components/PageHead.jsx";
import { getCertifications, useLang, useT } from "../i18n.jsx";

export default function Resume() {
  const lang = useLang();
  const t = useT();
  const r = t.resume;
  return (
    <>
      <PageHead title={r.title} lead={r.lead}>
        <p className="actions"><a className="btn btn-light" href={profile.resume} download><DownloadIcon /> {t.ui.downloadPdf}</a></p>
      </PageHead>
      <div className="wrap page resume">
      <header className="print-only print-head">
        <p className="print-name">{profile.name}</p>
        <p className="contact-line">{profile.city}, {profile.email}, github.com/Geovany87, linkedin.com/in/geovany-cardoza-b4b251317</p>
        <p>{r.lead}</p>
      </header>

      <section aria-labelledby="prof-title">
        <h2 id="prof-title">{r.proficiencies}</h2>
        <div className="stack-grid">
          {t.proficiencies.map((p) => (
            <div key={p.area}>
              <h3>{p.area}</h3>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="exp-title">
        <h2 id="exp-title">{r.experience}</h2>
        {t.experience.map((x) => (
          <div className="entry" key={x.title}>
            <h3>{x.title}</h3>
            <p className="meta">{x.place}, {x.when}</p>
            <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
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
        {getCertifications(lang).filter((c) => c.kind === "certification").map((c) => <Certification key={c.key} cert={c} />)}
      </section>
      </div>
    </>
  );
}
