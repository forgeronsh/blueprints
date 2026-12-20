import { Badge } from "@forgeron/ui";
import { type LibraryEntry, playgroundHref } from "../lib/library";

/** A file of the library: its still, drawn at build time, and a link to the playground. */
export function SceneCard({ entry }: { entry: LibraryEntry }) {
  const label = entry.name.replace(/\.bp$/, "");
  return (
    <a
      className="bp-card fg-slab"
      href={playgroundHref(entry.name)}
      data-card={entry.name.toLowerCase()}
      data-moves={entry.moves}
    >
      {entry.svg ? (
        <span
          className="bp-thumb"
          role="img"
          aria-label={`A still of ${entry.name}`}
          dangerouslySetInnerHTML={{ __html: entry.svg }}
        />
      ) : (
        <span className="bp-thumb bp-thumb-empty fg-faint fg-mono">drawn by the page's script</span>
      )}
      <span className="bp-card-t">
        <b>{label}</b>
        {entry.moves ? <Badge tone="info">moves</Badge> : null}
      </span>
      <span className="fg-faint fg-mono bp-card-m">
        {entry.lines.toLocaleString("en")} lines · {entry.parts}{" "}
        {entry.parts === 1 ? "part" : "parts"}
      </span>
    </a>
  );
}
