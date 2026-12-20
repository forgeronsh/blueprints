import { SiteFooter } from "@forgeron/ui";

/** The shared Labs footer (kit). One component, so the chosen footer design replaces it in one place. */
export function Footer() {
  return (
    <SiteFooter
      current="blueprints"
      copyright="Blueprints · Apache-2.0"
      links={[{ label: "llms.txt", href: "/llms.txt" }]}
    />
  );
}
