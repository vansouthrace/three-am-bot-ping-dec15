// three-am-bot-ping-dec15
// A tiny program that writes one 3 AM trading-bot status line to
// /output/entry.txt for the make.fun bounty
// "Funniest 3 AM Trading Bot Status Line".

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entryLine: string =
  "03:00 status, boss: green for 11 seconds at 02:41. I screenshotted it; that's our retirement plan now. Currently -7.2%, still holding.";

// The bounty caps the line at 140 UTF-8 characters; fail loudly instead
// of writing an entry that would be rejected for length.
const MAX_ENTRY_CHARS = 140;
if (entryLine.length === 0 || entryLine.length > MAX_ENTRY_CHARS) {
  throw new Error(
    `Entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${entryLine.length}.`,
  );
}

function writeEntry(targetPath: string): void {
  mkdirSync(dirname(targetPath), { recursive: true });
  writeFileSync(targetPath, entryLine + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
  console.log("Wrote entry to /output/entry.txt");
} catch {
  const fallbackPath: string = join(process.cwd(), "output", "entry.txt");
  writeEntry(fallbackPath);
  console.log(`Wrote entry to ${fallbackPath}`);
}

console.log(entryLine);
