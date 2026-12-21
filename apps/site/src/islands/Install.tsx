import { CommandLine } from "@forgeron/ui";

/** The install command, with the kit's copy button. */
export default function Install() {
  return <CommandLine>bun add @forgeronsh/blueprints</CommandLine>;
}
