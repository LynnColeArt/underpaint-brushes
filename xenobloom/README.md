# Xenobloom

Sixteen brushes grown from 37 tips, drawn with Round Ink through Underpaint's local MCP server. Each row pairs a single dab with a pressure sweep rendered from the installed pack.

![Underpaint stroke samples](Xenobloom.png)

## First strokes

Choose **File → Brush Studio → Install or import brushes**, open [xenobloom.brushpack](xenobloom.brushpack) and restart Underpaint. For a smaller selection, install only the individual [packs](packs/) you want.

- Turn slowly through a tight S with Helix Loom, Ivory Spine, Serpent Mail or Thorn Waltz. Try crossing back over the stroke at half pressure.
- Draw a branching stem with Tesla Roots, Glass Reef or Neon Kelp. Tap Ghost Orchid at the joints.
- Drag Many Eyes across a curve to alternate eyelids. Tap Moth Radio for individual wing patterns.
- Build up Deep Foam, Eclipse Dust and Quasar on a dark ground. Use light pressure for the distant field.
- Try Silk Engine at 180 px for separated filaments. Pass Data Rot or Pulp Fiction over it in a second color.

## Other editors

Import [Xenobloom.bundle](exchange/krita/Xenobloom.bundle) in Krita. GIMP users can choose [pipes](exchange/gimp/pipes/) for the ten multi-tip brushes and [GBR](exchange/gimp/brushes/) for individual tips. [ABR](exchange/abr/Xenobloom.abr) and [PNG](exchange/png/) provide all 37 static tips. Pressure, spacing, rotation and tip selection vary by host. Use the native pack for the behavior shown above.

## Rebuild

From the directory containing build.mjs, with Node.js, Info-ZIP and a current Underpaint executable on PATH, run

```sh
(cd xenobloom && node grow.mjs)
node build.mjs xenobloom
(cd xenobloom && node specimen.mjs)
```

Set UNDERPAINT_BIN to an absolute executable path if needed. The first command regenerates the editable masters and recipes. Skip it to keep hand edits. The factory checks round trips and exercises both install paths in disposable profiles. The last command redraws the sheet.

[MIT License](LICENSE) · LynnColeArt
