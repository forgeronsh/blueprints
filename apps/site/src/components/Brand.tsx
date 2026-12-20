import { Logo, PixelText } from "@forgeron/ui";

/** The logo as the owner wants it everywhere: "forgeron / blueprints", the project in the pixel face. */
// The wordmark is 7 pixel rows tall at half the anvil's size; "blueprints" spans 11 rows (ascenders and
// the descender of p). Sizes that are multiples of 14 keep both on whole screen pixels, so they stay crisp.
export function Brand({ size = 28 }: { size?: number }) {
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
        style={{ height: (size / 14) * 11 }}
      />
    </a>
  );
}
