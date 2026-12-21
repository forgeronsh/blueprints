import { Segmented, Slider } from "@forgeron/ui";
import { useState } from "react";
import { labs } from "../lib/labs";
import { Live } from "./Live";

const SCENES = ["rack-room.bp", "organization.bp", "database.bp"];

/** One scene, its pixel size and its dither, changed by hand. */
export default function Pixels() {
  const [px, setPx] = useState(3);
  const [dith, setDith] = useState("on");
  const [scene, setScene] = useState(SCENES[0]!);
  const f = labs(scene);
  return (
    <>
      <Live
        className="bp-pixels-canvas"
        text={f.text}
        name={f.name}
        pixel={px}
        dither={dith === "on"}
        label={`${f.name} at ${px} px`}
      />
      <div className="v2-tools bp-pixels-tools">
        <div style={{ width: 260 }}>
          <Slider
            label="Pixel"
            min={1}
            max={6}
            step={1}
            value={px}
            onChange={(v) => setPx(v as number)}
            showValue
            formatValue={(v) => `${v} px`}
          />
        </div>
        <Segmented
          label="Dither"
          size="sm"
          value={dith}
          onChange={(v) => setDith(v as string)}
          options={[
            { value: "on", label: "Dither" },
            { value: "off", label: "Flat" },
          ]}
        />
        <Segmented
          label="Scene"
          size="sm"
          value={scene}
          onChange={(v) => setScene(v as string)}
          options={SCENES.map((n) => ({ value: n, label: n.replace(".bp", "") }))}
        />
      </div>
    </>
  );
}
