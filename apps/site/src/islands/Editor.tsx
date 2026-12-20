import { Led, Textarea } from "@forgeron/ui";
import { useEffect, useState } from "react";
import { EXAMPLE } from "../lib/example";
import { Live, type LiveStatus } from "./Live";

const NAME = "rack.bp";
const INITIAL = JSON.stringify(EXAMPLE, null, 2);

/** A whole file, editable: the scene plays again as you type, and the reader's error is shown. */
export default function Editor() {
  const [text, setText] = useState(INITIAL);
  const [shown, setShown] = useState(INITIAL);
  const [status, setStatus] = useState<LiveStatus>({ ok: true });
  useEffect(() => {
    const t = setTimeout(() => setShown(text), 300);
    return () => clearTimeout(t);
  }, [text]);
  return (
    <div className="bp-editor">
      <div className="bp-pane">
        <div className="bp-pane-bar fg-mono fg-faint">
          <span>{NAME}</span>
          <span className="fg-grow" />
          <button type="button" className="bp-reset" onClick={() => setText(INITIAL)}>
            Reset
          </button>
        </div>
        <Textarea
          mono
          spellCheck={false}
          value={text}
          onChange={(e) => setText(e.currentTarget.value)}
          className="bp-text"
          aria-label={`Text of ${NAME}`}
        />
      </div>
      <div className="bp-pane bp-pane-art">
        <Live
          text={shown}
          name={NAME}
          className="bp-canvas"
          label="The scene of the file, drawn live"
          onStatus={setStatus}
        />
        <StatusBar status={status} ok="drawn" />
      </div>
    </div>
  );
}

/** The line under a canvas: drawn, or the reader's message. */
export function StatusBar({ status, ok }: { status: LiveStatus; ok: string }) {
  return (
    <div className="bp-pane-bar fg-mono">
      {status.ok ? (
        <span className="fg-b-row bp-gap8">
          <Led tone="success" /> {ok}
        </span>
      ) : (
        <span className="fg-b-row bp-gap8 bp-err" role="alert">
          <Led tone="danger" /> {status.error}
        </span>
      )}
    </div>
  );
}
