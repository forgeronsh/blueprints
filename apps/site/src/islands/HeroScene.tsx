import { labs } from "../lib/labs";
import { Live } from "./Live";

const ship = labs("ship.bp");

/** The big scene of the top of the page. */
export default function HeroScene() {
  return (
    <Live
      className="bp-hero-canvas"
      text={ship.text}
      name={ship.name}
      pixel={2}
      label="From your code to your team: a change is built, sealed, sent to the server and used by the team"
    />
  );
}
