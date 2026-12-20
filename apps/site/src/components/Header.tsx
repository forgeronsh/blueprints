import { Badge, Button, Tag } from "@forgeron/ui";
import { Brand } from "./Brand";

export type Page = "home" | "library" | "playground" | "format" | "notes" | "none";

/** The pages of the site, in the order of the navigation. */
export const NAV = [
  ["library", "/library", "Library"],
  ["playground", "/playground", "Playground"],
  ["format", "/format", "Format"],
  ["notes", "/notes", "Notes"],
] as const;

/** The top bar: the logo, the Labs badge, the pages, the version and GitHub. */
export function Header({ page, version }: { page: Page; version: string }) {
  return (
    <header className="bp-nav">
      <Brand />
      <Badge tone="violet" variant="outline">
        Labs
      </Badge>
      <nav className="bp-links" aria-label="Site">
        {NAV.map(([id, href, label]) => (
          <Button
            key={id}
            size="sm"
            variant="ghost"
            href={href}
            aria-current={page === id ? "page" : undefined}
          >
            {label}
          </Button>
        ))}
      </nav>
      <span className="fg-grow" />
      <Tag>v{version}</Tag>
      <Button size="sm" href="https://github.com/forgeronsh/blueprints">
        GitHub
      </Button>
    </header>
  );
}
