import { Segmented } from "@forgeron/ui";
import { useState } from "react";
import { labs } from "../lib/labs";
import { Live } from "./Live";

const MOTION: Array<[file: string, kind: string, line: string]> = [
  ["servers.bp", "Timeline", "Each light blinks on a clock of its own."],
  ["deploy.bp", "State machine", "Build, ship, live: each state plays its own motion."],
  ["queue.bp", "Conveyor", "Jobs travel along a path, one copy of a part per job."],
];

/** The three kinds of motion, on a poster in the other theme. */
export default function Motion() {
  const [i, setI] = useState(0);
  const [name, kind, line] = MOTION[i]!;
  const f = labs(name);
  return (
    <>
      <div className="v2-sec-h">
        <h2>Motion</h2>
        <Segmented
          label="Scene"
          size="sm"
          value={String(i)}
          onChange={(v) => setI(Number(v))}
          options={MOTION.map(([, k], j) => ({ value: String(j), label: k }))}
        />
      </div>
      <div className="v2-poster">
        <span className="v2-meta">
          {kind} · {name}
        </span>
        <Live
          key={name}
          className="bp-motion-canvas"
          text={f.text}
          name={f.name}
          pixel={2}
          label={`${name}, moving`}
        />
        <p>{line}</p>
      </div>
    </>
  );
}
