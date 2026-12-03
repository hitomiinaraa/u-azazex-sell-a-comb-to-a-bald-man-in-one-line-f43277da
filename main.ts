import { mkdirSync, writeFileSync } from "node:fs";

const line = "For $16, this megaphone carries your silence to the back row, Monsieur Mime.";

mkdirSync("/output", { recursive: true });
// Emit the final line exactly as prepared.
writeFileSync("/output/entry.txt", line, "utf8");
