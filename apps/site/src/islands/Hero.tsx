import { Led, Segmented, Switch } from "@forgeron/ui";
import { library } from "@forgeronsh/blueprints/scenes";
import { useEffect, useState } from "react";
import { Live } from "./Live";

const NAME = "host-servers.bp";

/** The home page's stage: a big live scene with the pixel size and the dither the engine takes. */
export default function Hero() {
  const [pixel, setPixel] = useState("2");
  const [dith, setDith] = useState(true);
  const [text, setText] = useState("");
  useEffect(() => {
    void library
      .find((f) => f.name === NAME)
      ?.load()
      .then(setText);
  }, []);
  return (
    <figure className="bp-stage">
      <Live
        text={text}
        name={NAME}
        pixel={Number(pixel)}
        dither={dith}
        className="bp-canvas"
        label="A room of server racks, lights blinking, drawn live by the engine"
      />
      <figcaption className="bp-stage-bar">
        <span className="fg-b-row bp-gap8 fg-mono">
          <Led tone="success" /> host-servers.bp · live in your browser
        </span>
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
        <Switch label="Dither" checked={dith} onChange={(e) => setDith(e.currentTarget.checked)} />
      </figcaption>
    </figure>
  );
}
