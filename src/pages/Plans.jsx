import PageHead from "../components/PageHead.jsx";
import PlanCards from "../components/PlanCards.jsx";
import { LLink, useT } from "../i18n.jsx";

// Plans and prices on their own page, so a business owner can compare them and share the link.
export default function Plans() {
  const t = useT();
  const p = t.plans;
  return (
    <>
      <PageHead title={p.title} lead={p.lead} />
      <section className="band plans plans-page" aria-label={p.title}>
        <div className="wrap">
          <PlanCards plans={p} />
          <p className="plans-foot">{p.care}</p>
          <p className="plans-foot plans-note">{p.note}</p>
          <p className="actions plans-actions">
            <LLink className="btn btn-light" to="/contact?topic=business">{t.home.business.cta}</LLink>
          </p>
        </div>
      </section>
    </>
  );
}
