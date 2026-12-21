import { Button, Logo, PixelText } from "@forgeron/ui";

/** The slash of the banner: a staircase two cells wide on a 14-cell column, one row per cell. */
const SLASH_ROWS = Array.from({ length: 14 }, (_, y) => Math.floor((13 - y) / 2));

function Slash({ size }: { size: number }) {
  return (
    <svg
      className="fg-site-brand-sep"
      width={(size * 8) / 14}
      height={size}
      viewBox="0 0 8 14"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {SLASH_ROWS.map((x, y) => (
        <rect key={y} x={x} y={y} width="2" height="1" fill="currentColor" />
      ))}
    </svg>
  );
}

const NAV = [
  { label: "Write", href: "#write" },
  { label: "Pixels", href: "#pixels" },
  { label: "Motion", href: "#motion" },
  { label: "Library", href: "#library" },
  { label: "Use", href: "#use" },
];

/** The top bar: the anvil / blueprints lockup, the sections of the page, Install. */
/** `base` is "/" on a page other than the home page, so that the sections are still reached. */
export function Header({ base = "" }: { base?: string }) {
  const size = 21;
  const h = Math.max(7, Math.round(size / 7) * 7);
  return (
    <header data-slot="site-header" className="fg-site-head">
      <div className="fg-site-head-in" data-nav="">
        <a
          className="fg-site-brand"
          href={base || "#"}
          aria-label="Forgeron blueprints, home"
          style={{ gap: (size * 6) / 14 }}
        >
          <Logo variant="symbol" size={size} aria-hidden="true" role="presentation" />
          <Slash size={size} />
          <PixelText text="blueprints" bold className="fg-site-brand-name" style={{ height: h }} />
        </a>
        <nav className="fg-site-head-nav" aria-label="Sections">
          {NAV.map((l) => (
            <Button key={l.href} size="sm" variant="ghost" href={base + l.href}>
              {l.label}
            </Button>
          ))}
        </nav>
        <span className="fg-site-head-act">
          <Button size="sm" variant="primary" href={`${base}#use`}>
            Install
          </Button>
        </span>
      </div>
    </header>
  );
}
