import * as fs from "node:fs";
import * as path from "node:path";

const NOTE: string =
  "Morning, gorgeous. Looks like you lost an argument with the mirror. Coffee first — I made extra.";

function assertGate(line: string): void {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("Gate failed: note must be non-blank.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Gate failed: note must be a single line.");
  }
  const chars: number = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`Gate failed: note must be 1-140 characters, got ${chars}.`);
  }
  const bytes: number = Buffer.byteLength(line, "utf8");
  if (bytes < 1) {
    throw new Error("Gate failed: note must encode to at least 1 UTF-8 byte.");
  }
}

function main(): void {
  assertGate(NOTE);
  // Grader runs `node /bot/main.ts` with cwd=/ and MAKEFUN_OUTPUT_DIR=/output
  // (script dir is read-only there), so never write next to the script file.
  const outDir: string =
    process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath: string = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, NOTE + "\n", "utf8");
  const written: string = fs.readFileSync(outPath, "utf8").replace(/\n$/, "");
  assertGate(written);
  console.log(`Wrote ${[...written].length} chars to ${outPath}`);
  console.log(written);
}

main();
