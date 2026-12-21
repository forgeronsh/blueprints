import { useEffect, useState } from "react";
import { OPEN_EVENT, START } from "../lib/start";
import { Live, type LiveStatus } from "./Live";

/** The file on the left, its scene on the right: the scene plays again as you type. */
export default function Write() {
  const [text, setText] = useState(START);
  const [status, setStatus] = useState<LiveStatus>({ ok: true });
  useEffect(() => {
    const on = (e: Event) => setText((e as CustomEvent<string>).detail);
    window.addEventListener(OPEN_EVENT, on);
    return () => window.removeEventListener(OPEN_EVENT, on);
  }, []);
  const lines = text.split("\n").length;
  return (
    <div className="bp-write">
      <div className="bp-code">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={false}
          aria-label="The .bp file"
          rows={Math.min(40, lines + 1)}
        />
      </div>
      <div className="bp-out">
        <Live
          className="bp-write-canvas"
          text={text}
          name="scene.bp"
          pixel={2}
          label="The scene of the file"
          onStatus={setStatus}
        />
        <p className="v2-small bp-status" data-bad={status.ok ? undefined : ""}>
          {status.ok ? `${lines} lines · drawn` : status.error}
        </p>
      </div>
    </div>
  );
}
