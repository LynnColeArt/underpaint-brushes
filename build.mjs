// Run from the repository root. All installs go to disposable catalogs.
import { spawn, execFileSync } from "node:child_process";
import { createInterface } from "node:readline";
import {
  mkdtempSync,
  mkdirSync,
  readFileSync as read,
  writeFileSync as write,
  rmSync,
  utimesSync,
  chmodSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const bin = process.env.UNDERPAINT_BIN || "underpaint";
import { titles } from "./atlas/collections.mjs";
const key = process.argv[2];
const atlas = Object.hasOwn(titles, key);
const expansion = atlas || key === "xenobloom";
if (key && !expansion) throw Error("Unknown collection " + key);
const title = atlas ? titles[key] : expansion ? "Xenobloom" : "Underpaint";
if (expansion) process.chdir(atlas ? join("atlas", key) : key);
const recipes = JSON.parse(read("recipes.json"));
const temp = mkdtempSync(join(tmpdir(), "underpaint-brushes-"));
const sha = (data) => createHash("sha256").update(data).digest("hex");
const text = (file) => read(file, "utf8");
const collection = expansion ? key : "underpaint-studio";
process.env.XDG_DATA_HOME = join(temp, "empty");
delete process.env.UNDERPAINT_RECORD_HISTORY;
function open() {
  const child = spawn(bin, ["mcp"], {
    stdio: ["pipe", "pipe", "inherit"],
  });
  const reader = createInterface({ input: child.stdout })[
    Symbol.asyncIterator
  ]();
  let id = 0;
  async function call(name, params = {}) {
    const req = {
      jsonrpc: "2.0",
      id: ++id,
      method: "tools/call",
      params: { name, arguments: params },
    };
    child.stdin.write(JSON.stringify(req) + "\n");
    let msg;
    do {
      msg = JSON.parse((await reader.next()).value);
    } while (msg.id !== id);
    const r = msg.result;
    if (!r || r.isError)
      throw Error(JSON.stringify([name, params, msg]).slice(0, 1100));
    return r.structuredContent || JSON.parse(r.content[0].text);
  }
  return { call, close: () => child.stdin.end() };
}

const native = new Set(["studio", "procedural"]);
const original = atlas
  ? title + " • LynnColeArt\n" + text("../LICENSE")
  : expansion
    ? "Xenobloom • LynnColeArt\nAll sixteen brushes are MIT licensed.\n\n" +
      text("LICENSE")
    : "LynnColeArt • Underpaint Studio\nInk Pearl, Reed Rake, Tidal Wash, Round Ink, Soft Round and Square Stamp.\nThese six presets are available under the MIT License.\n\n" +
      text("LICENSE");

function pack(id, items) {
  const dir = join(temp, id);
  mkdirSync(join(dir, "tips"), { recursive: true });
  const manifest = { schema: 1, id, version: "1.0.0", files: {}, presets: [] };
  const sources = new Set(items.map((i) => i.source));
  const imports = [...sources].filter((s) => !native.has(s));
  const rights = items.some((i) => native.has(i.source)) ? original : "";
  const notice = imports
    .map((s) => {
      const names = items
        .filter((i) => i.source === s)
        .map((i) => i.preset.name)
        .join(", ");
      return (
        names +
        "\nAdapted to editable Underpaint masters and repackaged. Original notice follows.\n" +
        text("credits/" + s + "-NOTICE.txt")
      );
    })
    .join("\n");
  function put(name, data) {
    const path = join(dir, name);
    const bytes = Buffer.from(data);
    write(path, bytes);
    chmodSync(path, 0o644);
    utimesSync(path, 946684800, 946684800);
    if (name !== "manifest.json")
      manifest.files[name] = { bytes: bytes.length, sha256: sha(bytes) };
  }
  let license = rights;
  if (imports.length) {
    const apache = text("credits/" + imports[0] + "-LICENSE.txt");
    for (const s of imports)
      assert.equal(text("credits/" + s + "-LICENSE.txt"), apache);
    license +=
      "\nThe following license covers the adapted presets listed in NOTICE.\n" +
      apache;
  }
  put("LICENSE", license);
  put(
    "NOTICE",
    "Underpaint Brushes • LynnColeArt\nhttps://github.com/LynnColeArt/underpaint-brushes\n" +
      notice,
  );
  for (const { preset, masks } of items) {
    const tips = masks.map((data, i) => {
      const name = "tips/" + preset.id + "-" + i + ".png";
      put(name, data);
      return name;
    });
    manifest.presets.push({ ...preset, tips });
  }
  put("manifest.json", JSON.stringify(manifest));
  const target = join(temp, id + ".brushpack");
  execFileSync(
    "zip",
    ["-q", "-0", "-X", target, ...Object.keys(manifest.files), "manifest.json"],
    { cwd: dir, env: { ...process.env, TZ: "UTC" } },
  );
  return target;
}

async function build() {
  const { call, close } = open();
  const items = [];
  try {
    for (const { source, recipe } of recipes) {
      const { id } = recipe;
      assert.match(id, /^[a-z0-9-]+$/);
      assert.ok(
        native.has(source) ||
          ["dry-bristle", "makeup-atelier", "studio-media"].includes(source),
      );
      const path = join(temp, id + ".raw.brushpack");
      await call("load", {
        path: resolve("masters", id + ".underpaint"),
        discard_unsaved: true,
      });
      await call("brush_master", { ...recipe, action: "compile", path });
      await call("brush_master", {
        ...recipe,
        action: "proof",
        path: join(temp, id + ".png"),
      });
      const entry = (name) =>
        execFileSync("unzip", ["-p", path, name], {
          maxBuffer: 64 * 1024 * 1024,
        });
      const [preset] = JSON.parse(entry("manifest.json")).presets;
      assert.equal(preset.id, id);
      items.push({ source, preset, masks: preset.tips.map(entry) });
    }
  } finally {
    close();
  }
  assert.equal(
    new Set(items.map((i) => i.preset.id)).size,
    atlas ? 8 : expansion ? 16 : 45,
  );
  return items;
}

async function test(packs, home) {
  process.env.XDG_DATA_HOME = join(temp, home);
  const ids = [];
  for (const [file, items] of packs) {
    execFileSync(bin, ["--install-brush-pack", file], { stdio: "pipe" });
    const prefix = sha(read(file)).slice(0, 16);
    for (const item of items) ids.push(prefix + "-" + item.preset.id);
  }
  const { call, close } = open();
  try {
    const catalog = (await call("brushes")).brushes;
    await call("canvas_new", { width: 256, height: 128 });
    for (const brush_id of ids) {
      assert.ok(
        catalog.some((p) => p.id === brush_id),
        brush_id,
      );
      await call("stroke", {
        tool: "pencil",
        brush_id,
        diameter: 40,
        seed: 16,
        color: "#346596",
        points: [
          [20, 64, 0.1],
          [128, 80, 1],
          [230, 64, 0.2],
        ],
      });
    }
    console.log(home, ids.length, "brushes installed and exercised");
  } finally {
    close();
  }
}

try {
  const items = await build();
  const singles = items.map((item) => [pack(item.preset.id, [item]), [item]]);
  const all = pack(collection, items);
  await exchange(all, singles, items);
  await test(singles, "individual");
  await test([[all, items]], "collection");
  for (const {
    preset: { id },
  } of items) {
    for (const [folder, ext] of [
      ["packs", ".brushpack"],
      ["proofs", ".png"],
    ])
      write(join(folder, id + ext), read(join(temp, id + ext)));
  }
  write(collection + ".brushpack", read(all));
} finally {
  rmSync(temp, { recursive: true, force: true });
}

// Use Underpaint's native codecs for every interchange file. Reimport every
// output before publishing it, including the samples in each library.
async function exchange(all, singles, items) {
  process.env.XDG_DATA_HOME = join(temp, "empty");
  const { call, close } = open();
  let serial = 0;
  const results = [];
  async function convert(source, relative, expected, tip) {
    const path = join(temp, "exchange", relative);
    mkdirSync(join(path, ".."), { recursive: true });
    const report = await call("brush_exchange", {
      source,
      path,
      ...(tip === undefined ? {} : { tip }),
    });
    const back = join(temp, "check-" + serial++ + ".brushpack");
    const input = await call("brush_exchange", { source: path, path: back });
    const manifest = JSON.parse(
      execFileSync("unzip", ["-p", back, "manifest.json"]),
    );
    const actual = manifest.presets.flatMap((p) =>
      p.tips.map((t) => manifest.files[t].sha256),
    );
    const procedural = relative.endsWith(".myb");
    const masks = expected.flatMap((item) =>
      tip === undefined ? item.masks : [item.masks[tip]],
    );
    if (procedural) assert.equal(actual.length, 1);
    else assert.deepEqual(actual, masks.map(sha), relative);
    if (relative.endsWith(".bundle") || relative.endsWith(".kpp")) {
      assert.equal(manifest.presets.length, expected.length);
      for (const [i, p] of manifest.presets.entries()) {
        const ref = expected[i].preset;
        for (const key of [
          "size",
          "opacity",
          "flow",
          "rotation",
          "spacing",
          "pressure_size",
          "pressure_opacity",
          "smudge",
        ])
          assert.deepEqual(
            p[key],
            ref[key],
            relative + " " + ref.id + " " + key,
          );
        if (ref.pressure_opacity_curve?.length)
          assert.deepEqual(
            p.pressure_opacity_curve,
            ref.pressure_opacity_curve,
          );
      }
    }
    results.push({
      file: relative,
      presets: input.items.length,
      masks: actual.length,
      exact_masks: !procedural,
      fidelity: report.output_note,
    });
  }
  try {
    await convert(all, "krita/" + title.replaceAll(" ", "") + ".bundle", items);
    await convert(all, "abr/" + title.replaceAll(" ", "") + ".abr", items);
    const names = [];
    for (const [pack, [item]] of singles) {
      const id = item.preset.id;
      await convert(pack, "krita/presets/" + id + ".kpp", [item]);
      if (!expansion)
        await convert(pack, "mypaint/Underpaint/" + id + ".myb", [item]);
      names.push("Underpaint/" + id);
      if (item.masks.length > 1)
        await convert(pack, "gimp/pipes/" + id + ".gih", [item]);
      for (const i of item.masks.keys()) {
        const stem = id + (item.masks.length > 1 ? "-" + (i + 1) : "");
        await convert(pack, "gimp/brushes/" + stem + ".gbr", [item], i);
        await convert(pack, "png/" + stem + ".png", [item], i);
      }
    }
    for (const r of results) {
      const target = join("exchange", r.file);
      mkdirSync(join(target, ".."), { recursive: true });
      write(target, read(join(temp, target)));
    }
    if (!expansion)
      write(
        "exchange/mypaint/order.conf",
        "Group: Underpaint\n" + names.join("\n") + "\n",
      );
    write("exchange/report.json", JSON.stringify(results, null, 2) + "\n");
    console.log(results.length, "interchange files verified");
  } finally {
    close();
  }
}
