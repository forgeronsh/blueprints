/** What Blueprints will not do, said on the home page and in the notes. */
const WONT: ReadonlyArray<readonly [string, string]> = [
  ["Not a 3D engine", "One projection (isometric 2:1): boxes, lines, dots, labels and rigs."],
  ["Not a drawing tool", "Scenes are written as text, or generated."],
  ["No design system of its own", "Colours come from the page's CSS variables, or from a palette."],
];

export function Wont() {
  return (
    <div className="fg-b-col bp-gap8">
      <b>What it will not do</b>
      {WONT.map(([t, d]) => (
        <div key={t} className="bp-wont">
          <b>{t}</b>
          <span className="fg-muted">{d}</span>
        </div>
      ))}
    </div>
  );
}
