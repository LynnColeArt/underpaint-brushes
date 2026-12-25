# Atlas

Eight collections for Underpaint, drawn with Round Ink through the local MCP server. The 64 brushes use 144 masks. The [overview](Atlas.png) shows one dab per brush. Each sheet pairs a dab with a pressure sweep.

| Collection | Try this | Sheet |
| --- | --- | --- |
| [Bestiary](bestiary/bestiary.brushpack) | Taper Kraken through a tight spiral. Brush Winter Pelt in overlapping tufts. | [Strokes](bestiary/bestiary.png) |
| [Cathedral](cathedral/cathedral.brushpack) | Lay down a row of Lancet windows and stamp Rose Window above them. | [Strokes](cathedral/cathedral.png) |
| [Event Horizon](event-horizon/event-horizon.brushpack) | Sweep Solar Wind across a dark ground and tap Andromeda into the gaps. | [Strokes](event-horizon/event-horizon.png) |
| [Mycelium](mycelium/mycelium.brushpack) | Grow Hyphae beneath a line of Chanterelle caps. | [Strokes](mycelium/mycelium.png) |
| [Machine Dreams](machine-dreams/machine-dreams.brushpack) | Thread Patch Bay between Escapement gears. | [Strokes](machine-dreams/machine-dreams.png) |
| [Witchcraft](witchcraft/witchcraft.brushpack) | Trace Lunar Thread over a cloud of Incense. | [Strokes](witchcraft/witchcraft.png) |
| [Cartographer](cartographer/cartographer.brushpack) | Vary pressure on High Pass. Follow the foothills with Black Forest. | [Strokes](cartographer/cartographer.png) |
| [Fracture](fracture/fracture.brushpack) | Radiate Fulgurite from an Impact stamp and dust the edges with Scree. | [Strokes](fracture/fracture.png) |

## Install

In File → Brush Studio → Install or import brushes, choose a collection pack and restart the app. Each packs directory also contains individual brushes. Choose one installation method to avoid duplicates. Each exchange directory includes Krita bundles and presets, GIMP tips and animated pipes, ABR and PNG. Import behavior varies by editor. ABR and PNG carry static tips.

## Paint through MCP

Restart an existing host to refresh its catalog. Call brushes to confirm the ID. [brushes.json](brushes.json) records the IDs for these exact collection packs. Installing singles or recompiling a pack changes the prefix. Use the ID returned by the live catalog.

On a fresh private canvas at least 480 × 280, call stroke with the following arguments. Use your session's identity and revision guards for shared work.

```json
{
  "tool": "pencil",
  "brush_id": "dc7d10b4bff7ed30-firebird",
  "color": "#CE531C",
  "diameter": 118,
  "seed": 12,
  "points": [[65,140,0.35],[205,110,1],[387,165,0.55]]
}
```

For wet media, configure pigment on the target layer before drawing. The [media test](media.mjs) demonstrates watercolor deposition, two simulation steps and depth gating on disposable documents. It checks both an included and an excluded depth for every brush. These are native layer controls. The presets contain no simulation state.

## Rebuild

Use Node.js, zip, unzip and a current Underpaint executable. Set UNDERPAINT_BIN to the absolute executable path if needed. From the atlas directory run

```sh
set -e
for pack in bestiary cathedral event-horizon mycelium machine-dreams witchcraft cartographer fracture
do
  node grow.mjs "$pack"
  (cd .. && node build.mjs "$pack")
  node sheet.mjs "$pack"
done
node catalog.mjs
node media.mjs
```

Skip grow.mjs to preserve hand edits in masters. Keep the recipe layer IDs intact. The factory verifies exchange files by reimporting them, then installs and exercises both the single and collection packs in temporary catalogs. After installing all eight collections, run `node catalog.mjs --verify-profile` to check the user catalog in a new headless process.

[MIT License](LICENSE) · LynnColeArt
