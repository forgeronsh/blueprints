import { Segmented, Select, Switch, Textarea } from "@forgeron/ui";
import { library } from "@forgeronsh/blueprints/scenes";
import { useEffect, useState } from "react";
import { StatusBar } from "./Editor";
import { Live, type LiveStatus } from "./Live";

const DEFAULT = "erp-village.bp";

/** `?file=name.bp` opens that file of the library; the first one of the page otherwise. */
function initialFile(): string {
  const asked = new URLSearchParams(window.location.search).get("file");
  return asked && library.some((f) => f.name === asked) ? asked : DEFAULT;
}

/** Pretty-prints a file as the playground edits it. */
function pretty(text: string): string {
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

/** The playground: the files, the text of one, and its scene playing again as you type. */
export default function Playground() {
  const [name, setName] = useState(initialFile);
  const [text, setText] = useState("");
  const [shown, setShown] = useState("");
  const [scene, setScene] = useState<string | undefined>();
  const [pixel, setPixel] = useState("2");
  const [dith, setDith] = useState(true);
  const [status, setStatus] = useState<LiveStatus>({ ok: true });
  const [scenes, setScenes] = useState<string[]>([]);

  const open = (next: string) => {
    setName(next);
    const url = new URL(window.location.href);
    url.searchParams.set("file", next);
    window.history.replaceState(null, "", url);
  };

  useEffect(() => {
    let live = true;
    void library
      .find((f) => f.name === name)
      ?.load()
      .then((t) => {
        if (!live) return;
        const p = pretty(t);
        setText(p);
        setShown(p);
        setScene(undefined);
      });
    return () => {
      live = false;
    };
  }, [name]);

  useEffect(() => {
    const t = setTimeout(() => setShown(text), 300);
    return () => clearTimeout(t);
  }, [text]);

  const onStatus = (s: LiveStatus) => {
    setStatus(s);
    if (s.scenes) setScenes(s.scenes);
  };

  const onDrop = async (event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (!file) return;
    const t = pretty(await file.text());
    setName(file.name);
    setText(t);
    setShown(t);
    setScene(undefined);
  };

  const inLibrary = library.some((f) => f.name === name);
  return (
    <section
      className="bp-play"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => void onDrop(e)}
    >
      <aside className="bp-files" aria-label="Files of the library">
        <span className="fg-faint bp-files-h">{library.length} files</span>
        {!inLibrary && (
          <button type="button" className="bp-file fg-mono" aria-current="true">
            {name}
          </button>
        )}
        {library.map((x) => (
          <button
            key={x.name}
            type="button"
            className="bp-file fg-mono"
            aria-current={x.name === name ? "true" : undefined}
            onClick={() => open(x.name)}
          >
            {x.name}
          </button>
        ))}
        <span className="fg-faint bp-files-h">or drop a .bp file on the page</span>
      </aside>
      <div className="bp-pane">
        <div className="bp-pane-bar fg-mono fg-faint">
          <span>{name}</span>
          <span className="fg-grow" />
          <span>{text ? text.split("\n").length.toLocaleString("en") : 0} lines</span>
        </div>
        <Textarea
          mono
          spellCheck={false}
          value={text}
          onChange={(e) => setText(e.currentTarget.value)}
          className="bp-text"
          aria-label={`Text of ${name}`}
        />
      </div>
      <div className="bp-pane bp-pane-art">
        <div className="bp-pane-bar">
          <Select
            aria-label="Scene"
            value={scene ?? scenes[0] ?? ""}
            onChange={(e) => setScene(e.currentTarget.value)}
            options={scenes.map((s) => ({ value: s, label: s }))}
          />
          <span className="fg-grow" />
          <Segmented
            label="Pixel size"
            value={pixel}
            onChange={setPixel}
            options={[
              { value: "1", label: "1×" },
              { value: "2", label: "2×" },
              { value: "3", label: "3×" },
            ]}
          />
          <Switch
            label="Dither"
            checked={dith}
            onChange={(e) => setDith(e.currentTarget.checked)}
          />
        </div>
        <Live
          text={shown}
          name={name}
          scene={scene}
          pixel={Number(pixel)}
          dither={dith}
          className="bp-canvas"
          label={`The scene of ${name}, drawn live`}
          onStatus={onStatus}
        />
        <StatusBar status={status} ok="valid · drawn by the engine" />
      </div>
    </section>
  );
}
