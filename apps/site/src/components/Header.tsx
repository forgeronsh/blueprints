import { SiteHeader } from "@forgeron/ui";

export type Page = "home" | "library" | "playground" | "format" | "notes" | "none";

/** The pages of the site, in the order of the navigation. */
export const NAV = [
  ["library", "/library", "Library"],
  ["playground", "/playground", "Playground"],
  ["format", "/format", "Format"],
  ["notes", "/notes", "Notes"],
] as const;

/** The shared Labs header (kit): the anvil, a slash, BLUEPRINTS, the pages, one primary key. */
export function Header({ page }: { page: Page }) {
  return (
    <SiteHeader
      site="blueprints"
      current={NAV.find(([id]) => id === page)?.[1]}
      nav={NAV.map(([, href, label]) => ({ label, href }))}
      action={{ label: "GitHub", href: "https://github.com/forgeronsh/blueprints", external: true }}
    />
  );
}
