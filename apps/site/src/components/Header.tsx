import { Button, Logo, PixelText } from "@forgeron/ui";
import { useState } from "react";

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

/** [anvil] / BLUEPRINTS, the banner lockup: the anvil as tall as the capitals. */
function Lockup({ size }: { size: number }) {
  const h = Math.max(7, Math.round(size / 7) * 7);
  return (
    <span className="fg-site-brand" style={{ gap: (size * 6) / 14 }}>
      <Logo variant="symbol" size={size} aria-hidden="true" role="presentation" />
      <Slash size={size} />
      <PixelText text="blueprints" bold className="fg-site-brand-name" style={{ height: h }} />
    </span>
  );
}

/** Two pixel bars, or a pixel cross when the menu is open. */
function MenuGlyph({ open }: { open: boolean }) {
  const cells = open
    ? [0, 1, 2, 3, 4, 5, 6].flatMap((i) => [
        [i, i],
        [6 - i, i],
      ])
    : [];
  return (
    <svg width="14" height="14" viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden="true">
      {open ? (
        cells.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
        ))
      ) : (
        <>
          <rect x="0" y="1" width="7" height="1" fill="currentColor" />
          <rect x="0" y="5" width="7" height="1" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

/**
 * The top bar: the anvil / blueprints lockup, the sections of the page, Install.
 * On a phone (640 px and less) the lockup is smaller and the sections open from a Menu key, full screen.
 * `base` is "/" on a page other than the home page, so that the sections are still reached.
 */
export default function Header({ base = "" }: { base?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header data-slot="site-header" className="fg-site-head" data-open={open ? "" : undefined}>
      <div className="fg-site-head-in" data-nav="">
        <a className="sc-brand-link" href={base || "#"} aria-label="Forgeron blueprints, home">
          <span className="sc-lk-big">
            <Lockup size={21} />
          </span>
          <span className="sc-lk-small">
            <Lockup size={14} />
          </span>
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
          <button
            type="button"
            className="sc-menu-key"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            <MenuGlyph open={open} />
          </button>
        </span>
      </div>
      {open ? (
        <nav className="sc-menu" aria-label="Sections">
          {NAV.map((l) => (
            <a key={l.href} href={base + l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
