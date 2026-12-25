// Whitespace Squeezer: collapse space/tab runs to one space, trim each
// line, preserve line structure exactly (no newline added or removed).
// Modes: `node main.ts <file>` -> stdout (brief); make.fun program
// harness /input/<id>.in -> /output/<id>.out; else stdin -> stdout.
// One in-place byte pass; UTF-8 bytes pass through untouched.
// AI-built entry; see README.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";

export function squeeze(buf: Buffer): Buffer {
  let w = 0; // write index (never ahead of read index)
  let pendingSpace = false; // a space/tab run seen after content on this line
  let lineHasContent = false;
  for (let r = 0; r < buf.length; r++) {
    const b = buf[r];
    if (b === 0x20 || b === 0x09) {
      if (lineHasContent) pendingSpace = true;
    } else if (b === 0x0a) {
      buf[w++] = 0x0a;
      pendingSpace = false;
      lineHasContent = false;
    } else {
      if (pendingSpace) {
        buf[w++] = 0x20;
        pendingSpace = false;
      }
      buf[w++] = b;
      lineHasContent = true;
    }
  }
  return buf.subarray(0, w);
}

function main(): void {
  const arg = process.argv[2];
  if (arg) {
    process.stdout.write(squeeze(readFileSync(arg)));
    return;
  }
  const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  let names: string[] = [];
  try {
    names = readdirSync(inDir).filter((n) => n.endsWith(".in")).sort();
  } catch {
    names = [];
  }
  if (names.length) {
    mkdirSync(outDir, { recursive: true });
    for (const name of names) {
      const out = squeeze(readFileSync(join(inDir, name)));
      writeFileSync(join(outDir, name.slice(0, -3) + ".out"), out);
    }
    return;
  }
  process.stdout.write(squeeze(readFileSync(0)));
}

main();
