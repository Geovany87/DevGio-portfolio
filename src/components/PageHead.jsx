// The ink band every inner page starts with, so the header and the page title read as one piece.
// On wide screens the DevGio G draws itself once on the right, over its 3 x 3 grid of points.
const MARK_PATH = "M38 10H10v28h28V24H24";
// The grid points in the order the stroke reaches them, so each one lights as the line arrives.
const POINTS = [[38, 10], [24, 10], [10, 10], [10, 24], [10, 38], [24, 38], [38, 38], [38, 24]];

function BandMark() {
  return (
    <svg className="band-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <g className="band-mark-grid">
        {POINTS.map(([x, y], i) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" style={{ "--i": i }} />)}
      </g>
      <path className="band-mark-line" d={MARK_PATH} pathLength="1" />
      <circle className="band-mark-core" cx="24" cy="24" r="3.6" />
    </svg>
  );
}

export default function PageHead({ title, lead, children, id, className = "" }) {
  return (
    <header className={`band page-band ${className}`.trim()}>
      <div className="wrap page-band-inner">
        <h1 id={id}>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
        <BandMark />
      </div>
    </header>
  );
}
