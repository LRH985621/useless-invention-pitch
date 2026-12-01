import { mkdirSync, writeFileSync } from "node:fs";

// Meet the Umbrella Hat 2.0: a hat with a built-in umbrella that keeps your
// head dry while funneling all the rain straight down your neck, because
// your shoulders were feeling left out.
const ENTRY =
  "Meet the Umbrella Hat 2.0: a hat with a built-in umbrella that keeps your head dry while funneling all the rain straight down your neck, because your shoulders were feeling left out.";

// The competition only judges a single line of 1 to 200 characters, so
// refuse to write anything that would be thrown out unread.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
