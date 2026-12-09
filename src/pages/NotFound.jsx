import App from "../App.jsx";
import { LLink, useT } from "../i18n.jsx";

function Missing() {
  const t = useT().notFound;
  return (
    <div className="wrap page">
      <h1>{t.title}</h1>
      <p className="lead">{t.lead}</p>
      <p className="actions"><LLink className="btn" to="/">{t.home}</LLink></p>
    </div>
  );
}

// Used inside the layout for unknown paths and unknown case studies. As a route's errorElement
// (when `lang` is passed) it brings its own layout, because there is no parent page to render into.
export default function NotFound({ lang }) {
  return lang ? <App lang={lang}><Missing /></App> : <Missing />;
}
