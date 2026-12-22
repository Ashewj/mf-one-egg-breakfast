// Writes the entry for the make.fun "One Egg, One Seriously Upgraded Breakfast" competition.

const fs = process.getBuiltinModule("node:fs") as typeof import("node:fs");
const path = process.getBuiltinModule("node:path") as typeof import("node:path");

const MAX_LENGTH: number = 180;
const ENTRY: string = "Fry one egg in butter until the edges lace, spoon a teaspoon of chile crisp over the yolk, cover for 30 seconds, and slide onto toast: crispy, jammy, smoky, three minutes.";
const characterLength: number = [...ENTRY].length;

if (characterLength === 0 || characterLength > MAX_LENGTH) {
  throw new Error(`Entry must be non-empty and at most ${MAX_LENGTH} characters.`);
}

const outputPath: string = process.platform === "win32" ? "C:\\output\\entry.txt" : "/output/entry.txt";

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, ENTRY, { encoding: "utf8" });
