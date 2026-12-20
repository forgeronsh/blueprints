import { Logo, PixelText } from "@forgeron/ui";

/** The logo as the owner wants it everywhere: "forgeron / blueprints", the project in the pixel face. */
// The pixel face of "blueprints" spans 11 rows (ascenders and the descender of p) where the wordmark spans 7: the same pixel size makes the same visual height.
export function Brand({ size = 20 }: { size?: number }) {
  return (
    <a href="/" className="bp-brand" aria-label="Forgeron Blueprints, home">
      <Logo variant="horizontal" size={size} />
      <span className="bp-sep fg-faint" aria-hidden="true">
        /
      </span>
      <PixelText
        text="blueprints"
        keepCase
        className="bp-word"
        style={{ height: (size / 2) * (11 / 7) }}
      />
    </a>
  );
}
