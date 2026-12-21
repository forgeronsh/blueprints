/** The file the editor opens with. */
export const START = `{
  "$schema": "https://blueprint.forgeron.sh/schema/v1.json",
  "version": 1,
  "id": "hello/server",
  "parts": {
    "server": {
      "prims": [
        { "kind": "box", "at": [-3, -3, 0],
          "size": [10, 10, 0.6], "layer": -2,
          "tone": [0.03, 0.08, 0.16] },
        { "kind": "box", "at": [0, 0, 0.6],
          "size": [4, 4, 0.6] },
        { "kind": "box", "at": [0, 0, 1.2],
          "size": [4, 4, 1.8], "vents": "+x" },
        { "kind": "box", "at": [0, 0, 3.1],
          "size": [4, 4, 1.8], "vents": "+x" },
        { "kind": "box", "at": [0, 0, 5],
          "size": [4, 4, 1.8], "vents": "+x" },
        { "kind": "box", "at": [1, 1, 6.8],
          "size": [2, 2, 0.8], "look": "accent" },
        { "kind": "label", "at": [2, 2, 11],
          "text": "Server", "to": [2, 2, 7.6] }
      ]
    }
  },
  "scenes": {
    "server": {
      "title": "A server",
      "depth": "painter",
      "camera": { "view": 0, "fit": {} },
      "root": {
        "instances": [{ "id": "server", "use": "server" }]
      }
    }
  }
}`;

/** Sent on `window` by the library: `detail` is the text of the file to open. */
export const OPEN_EVENT = "bp:open";
