// The ink band every inner page starts with, so the header and the page title read as one piece.
export default function PageHead({ title, lead, children, id }) {
  return (
    <header className="band page-band">
      <div className="wrap page-band-inner">
        <h1 id={id}>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
