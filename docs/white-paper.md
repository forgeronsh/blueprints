# White paper

## The problem

A technical product needs small, exact illustrations: a stack, a pipeline, a rack room. Drawn by hand they go stale; drawn as screenshots they cannot be themed, animated or read by a program.

## The thesis

A scene is **data**. Blueprints describes isometric pixel scenes in a small text format (`.bp`, JSON with a schema), renders them with one Rust engine compiled to WebAssembly, and plays them in a page, on a server, or in a Worker with the same pixels everywhere. A scene has parts, timelines, state machines and rigs, so it can move; a program, or a model, can write one because the format is plain and validated.

## What it will not do

- It is not a general 3D engine: one projection (isometric 2:1), boxes, lines, dots and labels.
- It is not a drawing tool: scenes are written as text, or generated.
- It does not own a design system: colours come from the page (CSS variables) or from a palette filter.
