import { execFileSync } from "node:child_process";
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const main = join(root, "main.ts");

function viaStdin(input) {
  return execFileSync("node", [main], { input: Buffer.from(input), maxBuffer: 64 * 1024 * 1024 }).toString();
}
function viaFile(input) {
  const dir = mkdtempSync(join(tmpdir(), "ws-"));
  const p = join(dir, "in.txt");
  writeFileSync(p, input);
  return execFileSync("node", [main, p]).toString();
}

const cases = [
  ["", ""],
  ["hello", "hello"],
  ["  hello   world  ", "hello world"],
  ["\t a \t b \t\n\n  c  \n", "a b\n\nc\n"],
  ["a  b\nc\td", "a b\nc d"], // no trailing newline added
  ["   \n\t\n", "\n\n"], // blank lines stay blank
  ["héllo   wörld\n", "héllo wörld\n"], // UTF-8 passthrough
  ["one\n\n\ntwo\n", "one\n\n\ntwo\n"],
];
for (const [input, want] of cases) {
  assert.strictEqual(viaStdin(input), want, JSON.stringify(input));
  assert.strictEqual(viaFile(input), want, JSON.stringify(input));
}
// Large input sanity + speed smoke
const big = ("  alpha   beta\t\tgamma  \n".repeat(200000));
const t0 = Date.now();
const out = viaStdin(big);
assert.strictEqual(out, "alpha beta gamma\n".repeat(200000));
console.log(`whitespace tests OK (5MB-ish in ${Date.now() - t0}ms incl. spawn)`);
