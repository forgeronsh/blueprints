import { dither, initBlueprint, pixelate } from "@forgeronsh/blueprints";
import { type Player, playCompiled } from "@forgeronsh/blueprints/dom";
import {
  compileBlueprint,
  readBlueprint,
  type CompiledBlueprint,
} from "@forgeronsh/blueprints/format";
import { library } from "@forgeronsh/blueprints/scenes";
import { useEffect, useRef, useState } from "react";

// A small editor: pick a file of the library (or drop your own), edit its text, and the scene
// plays again as you type. `?file=name.bp` opens that file. Nothing leaves the page.

const DEFAULT = "erp-village.bp";

function initialFile(): string {
  const asked = new URLSearchParams(window.location.search).get("file");
  return asked && library.some((f) => f.name === asked) ? asked : DEFAULT;
}

export default function Viewer() {
  const [name, setName] = useState(initialFile);
  const [text, setText] = useState("");
  const [compiled, setCompiled] = useState<CompiledBlueprint | null>(null);
  const [scene, setScene] = useState("");
  const [error, setError] = useState<string | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let live = true;
    void library
      .find((f) => f.name === name)
      ?.load()
      .then((t) => live && setText(t));
    return () => {
      live = false;
    };
  }, [name]);

  useEffect(() => {
    if (!text) return;
    let live = true;
    const timer = setTimeout(() => {
      void readBlueprint(text, { location: name })
        .then((lib) => {
          if (!live) return;
          const c = compileBlueprint(lib);
          setCompiled(c);
          setError(null);
          setScene((s) => (c.scenes[s] ? s : (Object.keys(c.scenes)[0] ?? "")));
        })
        .catch((e: unknown) => live && setError(e instanceof Error ? e.message : String(e)));
    }, 250);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [text, name]);

  useEffect(() => {
    const el = canvas.current;
    if (!el || !compiled || !compiled.scenes[scene]) return;
    let player: Player | undefined;
    let live = true;
    void initBlueprint().then(() => {
      if (!live) return;
      try {
        player = playCompiled(
          el,
          { compiled, scene },
          { filters: [pixelate(2), dither({ matrix: 4 })] },
        );
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      }
    });
    return () => {
      live = false;
      player?.destroy();
    };
  }, [compiled, scene]);

  const onDrop = async (event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (!file) return;
    setName(file.name);
    setText(await file.text());
  };

  return (
    <div
      className="bp-editor"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => void onDrop(e)}
    >
      <div className="bp-editor-bar t-mono">
        <label>
          file{" "}
          <select value={name} onChange={(e) => setName(e.target.value)}>
            {!library.some((f) => f.name === name) && <option value={name}>{name}</option>}
            {library.map((f) => (
              <option key={f.name} value={f.name}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          scene{" "}
          <select value={scene} onChange={(e) => setScene(e.target.value)}>
            {Object.keys(compiled?.scenes ?? {}).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <span className="dim">drop a .bp file on the page to open it</span>
      </div>
      <div className="bp-editor-body">
        <textarea
          className="bp-editor-text t-mono"
          spellCheck={false}
          aria-label="The .bp file"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="bp-editor-stage">
          <canvas ref={canvas} aria-label="The scene" />
          {error && (
            <pre className="bp-editor-error t-mono" role="alert">
              {error}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
