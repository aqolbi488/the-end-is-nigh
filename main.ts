import { mkdirSync, writeFileSync } from "node:fs";
const entry = "The world ends on June 31, 2026, when every wall calendar flips to a page nobody ever printed.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
