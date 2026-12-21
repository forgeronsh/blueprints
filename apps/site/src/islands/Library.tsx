import { labs, pretty } from "../lib/labs";
import { OPEN_EVENT } from "../lib/start";
import { Live } from "./Live";

const SHOWN = [
  "database.bp",
  "files.bp",
  "cache.bp",
  "secrets.bp",
  "queue-block.bp",
  "cron.bp",
  "observability.bp",
  "realtime.bp",
  "server.bp",
  "organization.bp",
  "gateway.bp",
  "phone.bp",
].map(labs);

/** The scenes of the library: a click opens the file in the editor. */
export default function Library() {
  const open = (text: string) => {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: pretty(text) }));
    document.getElementById("write")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="bp-lib">
      {SHOWN.map((f) => (
        <button key={f.name} type="button" className="bp-lib-item" onClick={() => open(f.text)}>
          <Live
            className="bp-lib-canvas"
            text={f.text}
            name={f.name}
            pixel={2}
            still
            label={f.name}
          />
          <span className="bp-lib-name">
            <b>{f.title}</b>
            <span className="v2-small">{f.lines} lines</span>
          </span>
        </button>
      ))}
    </div>
  );
}
