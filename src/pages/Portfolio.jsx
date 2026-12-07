import Project from "../components/Project.jsx";
import { projects } from "../utils/data.js";

export default function Portfolio() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>Portfolio</h1>
        <p className="lead">
          Work for real clients, live on the web. Each image opens the site, and each project links to its code
          on GitHub. The videos are recordings of the real sites and admin panels.
        </p>
      </header>
      <div className="projects">
        {projects.map((p, i) => <Project key={p.slug} project={p} first={i === 0} />)}
      </div>
    </div>
  );
}
