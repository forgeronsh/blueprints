# Writes the new Blueprints library: one visual language (same plate, same module, accent = what
# matters), scenes that say something about how software is made and run.
# python3 scripts/blueprint/labs-scenes.py [out dir]   (default: packages/blueprints/scenes/labs)
import json, math, os, sys

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "packages", "blueprints", "scenes", "labs")
os.makedirs(OUT, exist_ok=True)
SCHEMA = "https://blueprint.forgeron.sh/schema/v1.json"
PLATE_TONE = [0.03, 0.08, 0.16]


def box(at, size, **k):
    return {"kind": "box", "at": list(at), "size": list(size), **k}


def line(*pts, ink="dim", dash=None, **k):
    d = {"kind": "line", "points": [list(p) for p in pts], "ink": ink, **k}
    if dash:
        d["dash"] = dash
    return d


def dot(at, ink="accent", size=2, **k):
    return {"kind": "dot", "at": list(at), "ink": ink, "size": size, **k}


def label(at, text, to, **k):
    return {"kind": "label", "at": list(at), "text": text, "to": list(to), "fixed": True, **k}


def grid(x0, y0, x1, y1, step, z=0):
    out = []
    x = x0
    while x <= x1 + 1e-9:
        out.append(line([x, y0, z], [x, y1, z], ink="faint", dash=1, decor=True))
        x += step
    y = y0
    while y <= y1 + 1e-9:
        out.append(line([x0, y, z], [x1, y, z], ink="faint", dash=1, decor=True))
        y += step
    return out


def plate(x, y, w, d, h=0.6):
    return box([x, y, 0], [w, d, h], tone=PLATE_TONE, layer=-2)


def person(x, y, z=0, accent=False):
    k = {"look": "accent"} if accent else {}
    return [box([x, y, z], [0.9, 0.9, 1.7], tone=[0.1, 0.25, 0.4]), box([x + 0.15, y + 0.15, z + 1.8], [0.6, 0.6, 0.6], **k)]


def arc(c, r, a0, a1, z, n=10, plane="xz"):
    pts = []
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n
        if plane == "xz":
            pts.append([c[0] + r * math.cos(a), c[1], z + r * math.sin(a)])
        else:
            pts.append([c[0], c[1] + r * math.cos(a), z + r * math.sin(a)])
    return pts


def scene_file(name, parts, root, scene=None, assemblies=None):
    sc = {"title": name.replace("-", " ").capitalize(), "depth": "painter", "camera": {"view": 0, "fit": {}}, "root": root}
    if scene:
        sc.update(scene)
    f = {"$schema": SCHEMA, "version": 1, "id": f"labs/{name}", "parts": parts}
    if assemblies:
        f["assemblies"] = assemblies
    f["scenes"] = {name: sc}
    open(os.path.join(OUT, name + ".bp"), "w").write(json.dumps(f, indent=2) + "\n")


def single(name, prims, title=None, **scene):
    scene_file(name, {"body": {"prims": prims}}, {"instances": [{"id": "body", "use": "body"}]}, {"title": title or name.capitalize(), **scene})


# ---------- the rack, used by several scenes ----------
def rack_prims(slots=5, lights=True):
    p = [box([0, 0, 0], [3, 3, 0.5], tone=[0.05, 0.1, 0.2])]
    for i in range(slots):
        z = 0.5 + i * 1.5
        p.append(box([0, 0, z], [3, 3, 1.4], vents="+x"))
        if lights:
            p.append(dot([3.05, 2.5, z + 0.7], ink="ink", size=3, visible=f"@l{i}", layer=1))
            p.append(dot([3.05, 1.6, z + 0.7], ink="dim", size=2, layer=1))
    return p


RACK_PARAMS = {f"l{i}": {"type": "flag", "default": i % 2 == 0} for i in range(5)}

# ---------- 1. ship: from your code to your team (hero) ----------
def ship():
    g = 0.6
    prims = [plate(-2, -2, 40, 28, g)] + grid(-2, -2, 38, 26, 2, g)
    # Row one, back: your code, Builds, Seal. Row two, front: your server, your team.
    # Your code: a desk, a laptop, its author.
    prims += [box([0, 0, g], [6, 4, 2.8], tone=[0.05, 0.1, 0.2]), box([1, 1, g + 2.8], [3.4, 2.2, 0.25]), box([1, 0.8, g + 3.05], [3.4, 0.25, 2.2], tone=[0.02, 0.4, 0.4]), dot([2.7, 1.08, g + 4.2], ink="accent", size=3)]
    prims += person(2.5, 5, g)
    # Builds: the anvil, sparks flying.
    ax = 15
    prims += [box([ax, 0.5, g], [4, 3, 1.8], tone=[0.05, 0.14, 0.3]), box([ax + 1.1, 1.2, g + 1.8], [1.8, 1.6, 1.3]), box([ax - 0.9, 0.6, g + 3.1], [5.8, 2.8, 1.4], floors=0.7), box([ax - 1.9, 1.2, g + 3.6], [1, 1.6, 0.9])]
    prims.append({"kind": "rig", "rig": "sparks", "with": {"at": [ax + 2, 2, g + 4.6], "t": "@t", "n": 12, "seed": 3}, "layer": 1})
    # Seal: a press stamps the bundle.
    sx = 29
    prims += [box([sx, 0, g], [5, 5, 0.9], tone=[0.05, 0.1, 0.2]), box([sx + 3.8, 1.9, g + 0.9], [1, 1.2, 7]), box([sx + 0.4, 1.5, g + 6.6], [4.6, 2, 1.3]), box([sx + 1.2, 1.3, g + 0.9], [2.4, 2.4, 0.4], look="accent")]
    # Your server, in Europe.
    vx, vy = 29, 17
    prims += [box([vx, vy, g], [8, 7, 0.6], tone=[0.04, 0.12, 0.26]), box([vx + 1.5, vy + 1, g + 0.6], [5, 5, 9], floors=1.5, vents="+x"), box([vx + 3, vy + 2.5, g + 9.6], [2, 2, 1.2], look="accent")]
    for i in range(5):
        prims.append(dot([vx + 6.55, vy + 4.5, g + 1.6 + i * 1.5], ink="ink", size=3, visible=f"@l{i}", layer=1))
    # Your team, around a table.
    tx, ty = 8, 19
    prims += [box([tx, ty, g], [5, 3, 1.6], tone=[0.05, 0.1, 0.2])]
    for (x, y, a) in [(tx - 1.6, ty + 0.6, False), (tx + 0.8, ty + 3.8, True), (tx + 3.2, ty + 3.8, False), (tx + 5.8, ty + 0.6, False), (tx + 2, ty - 2, False)]:
        prims += person(x, y, g, a)
    # The road the bundles travel.
    road = [[3, 9, g + 0.05], [17, 9, g + 0.05], [31.5, 9, g + 0.05], [33, 9, g + 0.05], [33, 14, g + 0.05], [10.5, 14, g + 0.05], [10.5, 17, g + 0.05]]
    prims.append(line(*road, ink="dim", dash=2))
    prims += [line([17, 3.6, g + 0.05], [17, 9, g + 0.05], ink="faint", dash=1), line([31.5, 5, g + 0.05], [31.5, 9, g + 0.05], ink="faint", dash=1), line([33, 14, g + 0.05], [33, 17, g + 0.05], ink="faint", dash=1)]
    prims += [
        label([3, 2, 10], "Your code", [3, 2, g + 5.3]),
        label([17, 2, 12], "Builds", [17, 2, g + 4.8]),
        label([31.5, 2.5, 13], "Seal", [31.5, 2.5, g + 8]),
        label([33, 20.5, 16], "Your server", [33, 20.5, g + 10.8]),
        label([10.5, 20.5, 8], "Your team", [10.5, 20.5, g + 3]),
    ]
    params = {"t": {"type": "number", "default": 0.4}, **RACK_PARAMS}
    parts = {
        "body": {"params": params, "prims": prims},
        "bundle": {"prims": [box([-0.6, -0.6, 0], [1.2, 1.2, 1.2], look="accent")]},
    }
    tracks = [{"kind": "spin", "target": "body", "channel": "param:t", "rate": 1}]
    tracks += [{"kind": "blink", "target": "body", "channel": f"param:l{i}", "rate": 3, "period": 5, "on": 2, "seed": i * 2} for i in range(5)]
    tracks.append({"kind": "conveyor", "use": "bundle", "path": [[p[0], p[1], g + 0.1] for p in road], "count": 5, "speed": 4})
    scene_file(
        "ship",
        parts,
        {"instances": [{"id": "body", "use": "body"}]},
        {"title": "From your code to your team", "camera": {"view": 0, "fit": {"fill": 0.98}}, "description": "A change is written, built, sealed, sent to the Organization's server in Europe and used by the team.", "timelines": {"motion": {"tracks": tracks}}},
    )


# ---------- 2. rack (the editor's sample, small) ----------
# The editor keeps its own text; this file is the same idea for the library.

# ---------- 3. rack room (pixels) ----------
def rack_room():
    prims = [plate(-4, -4, 34, 24, 0.5)] + grid(-4, -4, 30, 20, 2, 0.5)
    parts = {"rack": {"params": RACK_PARAMS, "prims": rack_prims()}}
    inst = []
    for row, y in enumerate((0, 8)):
        for i in range(5):
            inst.append({"id": f"r{row}{i}", "use": "rack", "at": [i * 3.4, y, 0.5], "params": {f"l{j}": (i + j + row) % 3 == 0 for j in range(5)}})
    # Cable trays above the rows.
    for y in (1.5, 9.5):
        prims.append(line([0, y, 9], [16.6, y, 9], ink="ink"))
        prims.append(line([0, y + 0.6, 9], [16.6, y + 0.6, 9], ink="dim"))
    prims.append(line([16.6, 1.8, 9], [20, 1.8, 9], [20, 9.8, 9], [16.6, 9.8, 9], ink="dim"))
    # Cooling units on the wall side.
    prims += [box([21, 0, 0.5], [4, 3, 7], vents="+x", floors=3.5), box([21, 8, 0.5], [4, 3, 7], vents="+x", floors=3.5)]
    # The operator's desk.
    prims += [box([20, 14, 0.5], [6, 3, 2.4], tone=[0.05, 0.1, 0.2]), box([21, 14.4, 2.9], [3, 0.3, 2], tone=[0.02, 0.4, 0.4]), dot([22.5, 14.75, 4], ink="accent", size=3)]
    prims += person(22, 18, 0.5)
    prims.append(label([8, 4, 15], "Racks", [8, 1.5, 9]))
    parts["room"] = {"prims": prims}
    scene_file("rack-room", parts, {"instances": [{"id": "room", "use": "room"}] + inst}, {"title": "A rack room", "description": "Two rows of racks, their cable trays, the cooling and the person who watches them."})


# ---------- 4. motion: timeline, state machine, conveyor ----------
def servers():
    parts = {"rack": {"params": RACK_PARAMS, "prims": rack_prims()}, "floor": {"prims": [plate(-2, -2, 16, 8, 0.4)] + grid(-2, -2, 14, 6, 2, 0.4)}}
    inst = [{"id": "floor", "use": "floor"}] + [{"id": f"r{i}", "use": "rack", "at": [i * 4, 0.5, 0.4]} for i in range(3)]
    tracks = []
    for i in range(3):
        for j in range(5):
            tracks.append({"kind": "blink", "target": f"r{i}", "channel": f"param:l{j}", "rate": 3, "period": 7, "on": 2, "seed": (i * 5 + j * 3) % 7 + i})
    scene_file("servers", parts, {"instances": inst}, {"title": "Servers at work", "timelines": {"motion": {"tracks": tracks}}})


def deploy():
    g = 0.6
    parts = {
        "ground": {"prims": [plate(-2, -2, 34, 10, g)] + grid(-2, -2, 32, 8, 2, g) + [line([6, 3, g + 0.05], [22, 3, g + 0.05], ink="dim", dash=2)]},
        "anvil": {
            "params": {"t": {"type": "number", "default": 0}, "hot": {"type": "flag", "default": True}},
            "prims": [box([0, 1, g], [4, 3, 1.8], tone=[0.05, 0.14, 0.3]), box([1.1, 1.7, g + 1.8], [1.8, 1.6, 1.3]), box([-0.9, 1.1, g + 3.1], [5.8, 2.8, 1.4], floors=0.7), {"kind": "rig", "rig": "sparks", "with": {"at": [2, 2.5, g + 4.6], "t": "@t", "n": 12, "seed": 1}, "visible": "@hot", "layer": 1}, label([2, 2.5, 10], "Build", [2, 2.5, g + 4.6])],
        },
        "server": {
            "params": {"on": {"type": "flag", "default": False}},
            "prims": [box([0, 0, g], [6, 6, 0.6], tone=[0.04, 0.12, 0.26]), box([1, 1, g + 1.2], [4, 4, 7], floors=1.4, vents="+x"), box([2, 2, g + 8.2], [2, 2, 1], look={"if": "@on", "then": "accent", "else": "plain"}), dot([5.0, 4.4, g + 6], ink="accent", size=3, visible="@on"), label([3, 3, 14], "Live", [3, 3, g + 9.2], active="@on")],
        },
        "bundle": {"prims": [box([-0.8, -0.8, 0], [1.6, 1.6, 1.6], look="accent")]},
    }
    start, end = [7, 3, g + 0.1], [24, 3, g + 1.2]
    root = {
        "instances": [
            {"id": "ground", "use": "ground"},
            {"id": "anvil", "use": "anvil", "params": {"hot": "@building"}},
            {"id": "server", "use": "server", "at": [22, 0, 0], "params": {"on": "@live"}},
            {"id": "bundle", "use": "bundle", "at": start},
        ],
    }
    scene_file(
        "deploy",
        parts,
        root,
        {
            "title": "A deploy, step by step",
            "vars": {"building": {"type": "int", "default": 1}, "live": {"type": "int", "default": 0}},
            "timelines": {
                "fire": {"tracks": [{"kind": "spin", "target": "anvil", "channel": "param:t", "rate": 1}]},
                "ship": {"length": 2.2, "loop": "once", "tracks": [{"kind": "path", "target": "bundle", "path": [start, [20, 3, g + 0.1], [24, 3, g + 0.1], end], "duration": 2.2, "ease": "in-out"}]},
                "rest": {"tracks": [{"kind": "key", "target": "bundle", "channel": "at", "keys": [{"t": 0, "v": end}]}]},
            },
            "machines": {
                "deploy": {
                    "initial": "build",
                    "states": {
                        "build": {"play": ["fire"], "set": {"building": 1, "live": 0}},
                        "ship": {"play": ["ship"], "set": {"building": 0, "live": 0}},
                        "live": {"play": ["rest"], "set": {"building": 0, "live": 1}},
                    },
                    "transitions": [
                        {"from": "build", "to": "ship", "when": {"after": 2}},
                        {"from": "ship", "to": "live", "when": {"after": 2.4}},
                        {"from": "live", "to": "build", "when": {"after": 2.6}},
                    ],
                }
            },
        },
    )


def queue():
    g = 0.5
    prims = [plate(-2, -3, 30, 10, g)] + grid(-2, -3, 28, 7, 2, g)
    # The belt and its rollers.
    prims.append(box([0, 0, g], [18, 3, 1], tone=[0.05, 0.1, 0.2]))
    for x in range(0, 19, 2):
        prims.append(line([x, 0, g + 1.01], [x, 3, g + 1.01], ink="faint"))
    # The worker that takes jobs one by one.
    prims += [box([18, -1, g], [6, 5, 6], floors=2, vents="+x"), box([18.2, 0.3, g + 1], [0.3, 2.4, 2.2], tone=[0.02, 0.4, 0.4]), dot([24, 3.4, g + 4.5], ink="accent", size=3)]
    prims += [label([4, 1.5, 7], "Jobs waiting", [4, 1.5, g + 2]), label([21, 1.5, 11], "Worker", [21, 1.5, g + 6])]
    parts = {"body": {"prims": prims}, "job": {"prims": [box([-0.8, 0.4, 0], [1.6, 2.2, 1.4], floors=0.7)]}}
    scene_file("queue", parts, {"instances": [{"id": "body", "use": "body"}]}, {"title": "A queue of jobs", "timelines": {"motion": {"tracks": [{"kind": "conveyor", "use": "job", "path": [[0.5, 0, g + 1.02], [18, 0, g + 1.02]], "count": 5, "speed": 2.2}]}}})


# ---------- 5. the library: the blocks every app gets ----------
def on_plate(name, title, prims, text, top):
    p = [plate(0, 0, 12, 12, 0.6)] + grid(-2, -2, 14, 14, 2, 0) + prims + [label([6, 6, top + 4], text, [6, 6, top])]
    single(name, p, title)


def library():
    g = 0.6
    # Database: three discs.
    p = []
    for i in range(3):
        p.append(box([3, 3, g + i * 2], [6, 6, 1.6], **({"look": "accent"} if i == 2 else {"floors": 0.8})))
    on_plate("database", "Database", p, "Database", g + 6)
    # Files: a stack of sheets and a folder.
    p = [box([2 + i * 0.25, 3 - i * 0.2, g + i * 0.5], [5, 6.5, 0.35]) for i in range(5)]
    p += [box([7.5, 3, g], [3, 6, 4.5], tone=[0.05, 0.14, 0.3]), box([7.5, 3.6, g + 4.5], [3, 2, 0.4], look="accent")]
    on_plate("files", "Files", p, "Files", g + 5)
    # Cache: memory cells, one hot.
    p = []
    for i in range(3):
        for j in range(3):
            p.append(box([2.5 + i * 2.5, 2.5 + j * 2.5, g], [2, 2, 2 + (i + j) % 2], **({"look": "accent"} if (i, j) == (2, 1) else {})))
    on_plate("cache", "Cache", p, "Cache", g + 3)
    # Secrets: a safe.
    p = [box([2.5, 2.5, g], [7, 7, 7], floors=3.5), box([9.5, 4, g + 2.5], [0.3, 4, 2.6], tone=[0.05, 0.1, 0.2]), box([9.8, 5.5, g + 3.3], [0.4, 1, 1], look="accent")]
    on_plate("secrets", "Secrets", p, "Secrets", g + 7)
    # Queue: jobs on a belt into a box.
    p = [box([1, 4.5, g], [7, 3, 0.8], tone=[0.05, 0.1, 0.2])] + [box([1.3 + i * 1.7, 5, g + 0.8], [1.3, 2, 1.1]) for i in range(4)]
    p += [box([8, 3.5, g], [3.5, 5, 4.5], floors=1.5, vents="+x"), dot([11.5, 7.5, g + 3.5], size=3)]
    on_plate("queue-block", "Queue", p, "Queue", g + 4.5)
    # Cron jobs: a clock tower.
    c = [9.2, 6, g + 6]
    p = [box([4, 3.5, g], [5, 5, 9], floors=3), box([9, 4, g + 3.5], [0.2, 4, 4], tone=[0.02, 0.1, 0.1])]
    p += [line([9.25, 6, g + 5.5], [9.25, 6, g + 7], ink="ink"), line([9.25, 6, g + 5.5], [9.25, 7.3, g + 5.5], ink="accent")]
    p += [box([5.5, 5, g + 9], [2, 2, 1.5], look="accent")]
    on_plate("cron", "Cron jobs", p, "Cron jobs", g + 10.5)
    # Observability: bars and their trend.
    hs = [2, 3.5, 2.8, 5, 6.5]
    p = [box([1.5 + i * 2, 4.5, g], [1.4, 3, h], **({"look": "accent"} if i == 4 else {})) for i, h in enumerate(hs)]
    p.append(line(*[[2.2 + i * 2, 4.5, g + h + 1.2] for i, h in enumerate(hs)], ink="ink"))
    on_plate("observability", "Observability", p, "Observability", g + 8)
    # Realtime: a mast and its waves.
    p = [box([5, 5, g], [2, 2, 1]), box([5.6, 5.6, g + 1], [0.8, 0.8, 7]), box([5.4, 5.4, g + 8], [1.2, 1.2, 1.2], look="accent")]
    for r in (2, 3.5, 5):
        p.append(line(*arc([6, 6], r, -0.7, 0.7, g + 8.6, 8, "xz"), ink="dim"))
        p.append(line(*arc([6, 6], r, math.pi - 0.7, math.pi + 0.7, g + 8.6, 8, "xz"), ink="dim"))
    on_plate("realtime", "Realtime", p, "Realtime", g + 13)
    # Server.
    p = [box([4.5, 4.5, g], [3, 3, 0.5], tone=[0.05, 0.1, 0.2])]
    for i in range(4):
        p.append(box([4.5, 4.5, g + 0.5 + i * 1.5], [3, 3, 1.4], vents="+x"))
        p.append(dot([7.5, 7.1, g + 1.2 + i * 1.5], ink="accent" if i % 2 == 0 else "dim", size=2))
    on_plate("server", "Server", p, "Server", g + 6.5)
    # Organization: one building, its people.
    p = [box([3, 2.5, g], [6, 5, 7], floors=1.75, vents="+x"), box([5, 4, g + 7], [2, 2, 1], look="accent")]
    for (x, y) in [(2.5, 9), (4.5, 9.4), (6.5, 9), (9.6, 6.5)]:
        p += person(x, y, g)
    on_plate("organization", "Organization", p, "Organization", g + 8)
    # Gateway: an arch with traffic.
    p = [box([2.5, 4.5, g], [2, 3, 6]), box([7.5, 4.5, g], [2, 3, 6]), box([2.5, 4.5, g + 6], [7, 3, 1.4], look="accent")]
    p += [line([0.5, 6, g + 0.05], [11.5, 6, g + 0.05], ink="dim", dash=2), box([5.3, 5.3, g], [1.4, 1.4, 1.4])]
    on_plate("gateway", "Gateway", p, "Gateway", g + 7.4)
    # Phone.
    p = [box([4, 5, g], [4, 1, 7.5], tone=[0.05, 0.1, 0.2]), box([4.4, 6, g + 0.8], [3.2, 0.1, 6], tone=[0.02, 0.35, 0.35]), box([4.8, 6.1, g + 5.4], [2.4, 0.1, 0.8], look="accent"), box([4.8, 6.1, g + 3.6], [2.4, 0.1, 1.2])]
    on_plate("phone", "Phone", p, "Phone", g + 7.5)


ship()
rack_room()
servers()
deploy()
queue()
library()
print(sorted(os.listdir(OUT)))
