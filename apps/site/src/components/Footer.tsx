import { Brand } from "./Brand";
import { NAV } from "./Header";

/** The foot of every page: the logo, the pages, llms.txt and the licence. */
export function Footer() {
  return (
    <footer className="bp-foot">
      <span className="fg-b-row bp-gap8">
        <Brand size={14} />
        <span className="fg-faint">Labs</span>
      </span>
      <span className="fg-grow" />
      {NAV.map(([id, href, label]) => (
        <a key={id} className="bp-flink" href={href}>
          {label}
        </a>
      ))}
      <a className="bp-flink" href="/llms.txt">
        llms.txt
      </a>
      <span className="fg-faint">Apache-2.0</span>
    </footer>
  );
}
