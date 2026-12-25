import { spawn, execFileSync } from "node:child_process";
import { createInterface } from "node:readline";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
export function studio(pack, { profile = false } = {}) {
  const bin = process.env.UNDERPAINT_BIN || "underpaint";
  if (profile && pack)
    throw Error("Install separately before verifying the local profile");
  const home = profile
    ? null
    : mkdtempSync(join(tmpdir(), "underpaint-studio-"));
  const env = {
    ...process.env,
    ...(profile ? {} : { XDG_DATA_HOME: home }),
    UNDERPAINT_RECORD_HISTORY: "0",
  };
  for (const path of [pack].flat().filter(Boolean))
    execFileSync(bin, ["--install-brush-pack", resolve(path)], { env });
  const child = spawn(bin, ["mcp"], {
    env,
    stdio: ["pipe", "pipe", "inherit"],
  });
  const reader = createInterface({ input: child.stdout })[
    Symbol.asyncIterator
  ]();
  let id = 0;
  async function call(name, args = {}) {
    child.stdin.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id: ++id,
        method: "tools/call",
        params: { name, arguments: args },
      }) + "\n",
    );
    let msg;
    do {
      msg = JSON.parse((await reader.next()).value);
    } while (msg.id !== id);
    const r = msg.result;
    if (!r || r.isError)
      throw Error(
        name +
          " " +
          JSON.stringify(msg).slice(0, 800) +
          " " +
          JSON.stringify(args).slice(0, 220),
      );
    return r.structuredContent || JSON.parse(r.content[0].text);
  }
  async function batch(strokes) {
    for (let i = 0; i < strokes.length; i += 48)
      await call("stroke_batch", {
        tool: "pencil",
        brush_id: "round-ink",
        color: "#000000",
        strokes: strokes.slice(i, i + 48),
      });
  }
  return {
    call,
    batch,
    close() {
      child.stdin.end();
      if (home) rmSync(home, { recursive: true, force: true });
    },
  };
}
export const seq = (n, f) =>
  Array.from({ length: n + 1 }, (_, i) => f(n ? i / n : 0, i));
