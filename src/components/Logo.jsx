// The mark: one stroke on a 3 x 3 grid that draws a G (its first three sides are a C, for Cardoza)
// and ends on the centre point, marked in the accent color. Separate points joined into one line:
// separate pieces connected into one working thing. LogoScene.jsx builds the same grid in 3D.
// "line" is the everyday mark; "dots" shows the grid points and is for large sizes only.
const MARK_PATH = "M38 10H10v28h28V24H24";
const GRID = [10, 24, 38];

export default function Logo({ size = 28, variant = "line", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {variant === "dots" ? (
        <>
          <path d={MARK_PATH} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          {GRID.flatMap((y) => GRID.filter((x) => !(x === 24 && y === 24)).map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="currentColor" />))}
          <circle cx="24" cy="24" r="4.2" fill="var(--logo-accent, #3048E0)" />
        </>
      ) : (
        <>
          <path d={MARK_PATH} fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="5.2" fill="var(--logo-accent, #3048E0)" />
        </>
      )}
    </svg>
  );
}
