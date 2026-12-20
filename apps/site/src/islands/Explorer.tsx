import { Segmented } from "@forgeron/ui";
import { useMemo, useState } from "react";
import { STEPS, stepFile } from "../lib/steps";
import { Live } from "./Live";

/** "How a scene is built": four steps, each a real file drawn by the engine. */
export default function Explorer() {
  const [step, setStep] = useState(0);
  const [view, setView] = useState("0");
  const file = useMemo(() => JSON.stringify(stepFile(step, Number(view))), [step, view]);
  const current = STEPS[step] ?? STEPS[0]!;
  return (
    <div className="bp-explorer">
      <div className="fg-b-col bp-gap12">
        <Segmented
          label="Step"
          value={String(step)}
          onChange={(v) => setStep(Number(v))}
          options={STEPS.map((s, i) => ({ value: String(i), label: `${i + 1} ${s.title}` }))}
        />
        <b>{current.title}</b>
        <p className="fg-muted bp-lead">{current.body}</p>
        {step >= 2 ? (
          <Segmented
            label="View"
            value={view}
            onChange={setView}
            options={["0", "1", "2", "3"].map((v) => ({ value: v, label: `View ${v}` }))}
          />
        ) : null}
        <pre className="bp-code fg-mono">
          {JSON.stringify(current.fragment(Number(view)), null, 2)}
        </pre>
      </div>
      <div className="bp-pane bp-pane-art">
        <Live
          text={file}
          name={`step-${step + 1}.bp`}
          className="bp-canvas"
          label={`Step ${step + 1}: ${current.title}`}
        />
        <div className="bp-pane-bar fg-mono fg-faint">
          step {step + 1} of {STEPS.length} · {current.title.toLowerCase()}
        </div>
      </div>
    </div>
  );
}
