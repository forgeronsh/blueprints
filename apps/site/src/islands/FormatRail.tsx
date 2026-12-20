import { OutlineRail } from "@forgeron/ui";
import { useEffect, useState } from "react";

interface Props {
  headings: ReadonlyArray<{ id: string; label: string; level: 1 | 2 }>;
}

/** The outline of the format page, following the scroll of the window. */
export default function FormatRail({ headings }: Props) {
  const [active, setActive] = useState(headings[0]?.id);
  useEffect(() => {
    const follow = () => {
      let cur = headings[0]?.id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= 120) cur = h.id;
      }
      setActive(cur);
    };
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    return () => window.removeEventListener("scroll", follow);
  }, [headings]);
  return <OutlineRail aria-label="On this page" headings={headings} active={active} />;
}
