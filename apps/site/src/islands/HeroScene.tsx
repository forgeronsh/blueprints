import { useEffect, useState } from "react";
import { labs } from "../lib/labs";
import { Live } from "./Live";

const ship = labs("ship.bp");
const PHONE = "(max-width: 640px)";

/** The big scene of the top of the page. On a phone, finer pixels keep the tags apart. */
export default function HeroScene() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(PHONE);
    setPhone(m.matches);
    const on = () => setPhone(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return (
    <Live
      className="bp-hero-canvas"
      text={ship.text}
      name={ship.name}
      pixel={phone ? 1 : 2}
      label="From your code to your team: a change is built, sealed, sent to the server and used by the team"
    />
  );
}
