import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fine: I die at 11:47 because that's when you say \"one more episode\" for the sixth time, and I refuse to carry a liar into season three.";

if ([...line].length > 280 || line.includes("\n")) {
  throw new Error("entry must be a single line of at most 280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
