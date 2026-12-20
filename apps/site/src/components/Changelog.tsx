import { Timeline, TimelineItem } from "@forgeron/ui";

/** The dated changelog of the project. */
export function Changelog({ compact }: { compact?: boolean }) {
  return (
    <Timeline compact={compact}>
      <TimelineItem
        state="current"
        title="v0.1.1: the site moves to blueprint.forgeron.sh"
        meta="Dec 20, 2026"
      >
        The site gets its own address, the library and the playground.
      </TimelineItem>
      <TimelineItem
        state="done"
        title="v0.1.0: Blueprints becomes a repository of its own"
        meta="Dec 20, 2026"
      >
        Out of Stackforge, with its history; the package @forgeronsh/blueprints on GitHub Packages.
      </TimelineItem>
      <TimelineItem state="done" title="Files are named .bp" meta="Nov 19, 2026">
        Until then they were .bp.json. The content stays JSON.
      </TimelineItem>
    </Timeline>
  );
}
