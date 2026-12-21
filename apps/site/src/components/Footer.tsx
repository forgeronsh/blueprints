import { SiteFooter } from "@forgeron/ui";

/** The foot of the page: the Forgeron kit's footer, with the sites of the toolkit. */
export function Footer({ base = "" }: { base?: string }) {
  return (
    <SiteFooter
      current="blueprints"
      own={{
        title: "Blueprints",
        links: [
          { label: "Library", href: `${base}#library` },
          {
            label: "Format",
            href: "https://github.com/forgeronsh/blueprints/blob/main/docs/format.md",
            external: true,
          },
          { label: "Source", href: "https://github.com/forgeronsh/blueprints", external: true },
        ],
      }}
    />
  );
}
