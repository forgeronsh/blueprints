// The real Blueprints engine in the page: files are read and compiled by
// `@forgeronsh/blueprints/format` and played by `playCompiled`. When the engine cannot start (a
// page that refuses WebAssembly), the canvas says so.
import { dither, initBlueprint, pixelate } from "@forgeronsh/blueprints";
import { type Player, playCompiled } from "@forgeronsh/blueprints/dom";
import {
  type CompiledBlueprint,
  compileBlueprint,
  readBlueprint,
} from "@forgeronsh/blueprints/format";
import { useEffect, useRef, useState } from "react";

let started: Promise<boolean> | null = null;

/** Starts the engine once; false when the page refuses WebAssembly. */
function engine(): Promise<boolean> {
  started ??= initBlueprint().then(
    () => true,
    (e: unknown) => {
      console.warn("Blueprints engine did not start", e);
      return false;
    },
  );
  return started;
}

const compiled = new Map<string, Promise<CompiledBlueprint>>();

/** Reads and compiles a file's text; rejects with the reader's message (a JSON Pointer). */
function compile(text: string, name: string): Promise<CompiledBlueprint> {
  const key = `${name}\u0000${text}`;
  let hit = compiled.get(key);
  if (!hit) {
    hit = readBlueprint(text, { location: name }).then(compileBlueprint);
    compiled.set(key, hit);
    if (compiled.size > 200) compiled.delete(compiled.keys().next().value as string);
  }
  return hit;
}

/** What a canvas reports after reading a file. */
export interface LiveStatus {
  ok: boolean;
  error?: string;
  scenes?: string[];
}

export interface LiveProps {
  text: string;
  name: string;
  /** The scene to play; the file's first when missing or unknown. */
  scene?: string | undefined;
  pixel?: number;
  dither?: boolean;
  /** One frame, no loop (cards). */
  still?: boolean;
  className?: string;
  label: string;
  onStatus?: (s: LiveStatus) => void;
}

/** A canvas that plays a scene of `text`. */
export function Live({
  text,
  name,
  scene,
  pixel = 2,
  dither: dith = true,
  still,
  className,
  label,
  onStatus,
}: LiveProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fail, setFail] = useState(false);
  const status = useRef(onStatus);
  status.current = onStatus;
  useEffect(() => {
    const el = ref.current;
    if (!el || !text) return;
    let live = true;
    let player: Player | undefined;
    void engine().then(async (ok) => {
      if (!live) return;
      if (!ok) {
        setFail(true);
        status.current?.({ ok: false, error: "The engine could not start in this page." });
        return;
      }
      try {
        const c = await compile(text, name);
        if (!live) return;
        const names = Object.keys(c.scenes);
        const s = scene && c.scenes[scene] ? scene : names[0];
        if (!s) throw new Error(`${name}: the file has no scene`);
        player = playCompiled(
          el,
          { compiled: c, scene: s },
          {
            filters: [pixelate(pixel), ...(dith ? [dither({ matrix: 4 })] : [])],
            ...(still ? { reducedMotion: true } : {}),
          },
        );
        status.current?.({ ok: true, scenes: names });
      } catch (e) {
        if (live)
          status.current?.({ ok: false, error: e instanceof Error ? e.message : String(e) });
      }
    });
    return () => {
      live = false;
      player?.destroy();
    };
  }, [text, name, scene, pixel, dith, still]);
  if (fail)
    return (
      <div className={`bp-fail ${className ?? ""}`} role="img" aria-label={label}>
        The engine does not run in this page.
      </div>
    );
  return <canvas ref={ref} className={className} role="img" aria-label={label} />;
}
