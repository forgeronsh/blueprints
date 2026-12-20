import { SearchBox, Segmented } from "@forgeron/ui";
import { useEffect, useState } from "react";

interface Props {
  total: number;
  moving: number;
}

/**
 * Search and kind filter of the library page. The cards are drawn at build time (static HTML,
 * `[data-card]`); this island only hides the ones that do not match.
 */
export default function LibraryFilter({ total, moving }: Props) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("all");
  const [shown, setShown] = useState(total);
  useEffect(() => {
    const needle = q.trim().toLowerCase();
    let n = 0;
    for (const card of document.querySelectorAll<HTMLElement>("[data-card]")) {
      const ok =
        (kind === "all" || (kind === "moving") === (card.dataset.moves === "true")) &&
        (card.dataset.card ?? "").includes(needle);
      card.hidden = !ok;
      if (ok) n++;
    }
    setShown(n);
  }, [q, kind]);
  return (
    <>
      <div className="fg-b-row bp-gap8 bp-wrap">
        <SearchBox
          placeholder="Search a file"
          aria-label="Search a file"
          value={q}
          onChange={(e) => setQ(e.currentTarget.value)}
          className="bp-search"
        />
        <Segmented
          label="Kind"
          value={kind}
          onChange={setKind}
          options={[
            { value: "all", label: `All ${total}` },
            { value: "moving", label: `Moving ${moving}` },
            { value: "still", label: `Still ${total - moving}` },
          ]}
        />
      </div>
      <p className="fg-muted" role="status" hidden={shown > 0}>
        No file matches “{q}”.
      </p>
    </>
  );
}
