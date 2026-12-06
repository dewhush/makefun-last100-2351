import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "$70 for a bus ticket home, $20 for food on the way, and $10 of prepaid credit to call my mother and tell her I'm coming, because I've been lying about how bad it is.";
const MAX_LENGTH = 280;

function validate(entry: string): number {
  const length = [...entry].length;
  if (length < 1 || length > MAX_LENGTH) {
    throw new Error(`entry must be 1..${MAX_LENGTH} code points, got ${length}`);
  }
  if (/[\n\r]/.test(entry)) {
    throw new Error("entry must be a single line (no \\n or \\r)");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  return length;
}

async function main(): Promise<void> {
  const length = validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), LINE, "utf8");

  console.log(LINE);
  console.log(`length: ${length}`);
}

await main();
