import { Title } from "@forgeron/ui";
import type { ReactNode } from "react";

interface Props {
  title: string;
  lead?: ReactNode;
  aside?: ReactNode;
  /** The first band of a page: its title is the h1, and no rule under it. */
  first?: boolean;
  children?: ReactNode;
}

/** A section of a page: a title, a lead, an optional action on the right, then its content. */
export function Band({ title, lead, aside, first, children }: Props) {
  return (
    <section className={first ? "bp-band bp-first" : "bp-band"}>
      <div className="bp-band-h">
        <div className="fg-b-col bp-gap4">
          <Title as={first ? "h1" : "h2"} size={first ? "h2" : "h3"}>
            {title}
          </Title>
          {lead ? <p className="fg-muted bp-lead">{lead}</p> : null}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}
