import ProjectCard from "../components/ProjectCard.jsx";
import PageHead from "../components/PageHead.jsx";
import { getProjects, useLang, useT } from "../i18n.jsx";

// The Portfolio section of the brief: every project, each opening its own case study.
export default function Work() {
  const t = useT().work;
  const projects = getProjects(useLang());
  return (
    <>
      <PageHead title={t.title} lead={t.lead} />
      <div className="wrap page">
      <h2 className="sub-title first">{t.clientWork}</h2>
      <div className="cards">
        {projects.filter((p) => p.forClient).map((p, i) => <ProjectCard key={p.slug} project={p} eager={i === 0} level={3} />)}
      </div>
      <h2 className="sub-title">{t.otherWork}</h2>
      <div className="cards cards-two">
        {projects.filter((p) => !p.forClient).map((p) => <ProjectCard key={p.slug} project={p} level={3} />)}
      </div>
      </div>
    </>
  );
}
