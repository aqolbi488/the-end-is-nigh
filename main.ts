import { mkdirSync, writeFileSync } from "node:fs";
const entry = "The world ends on June 31, 2026, the morning every fridge calendar flips to a blank page no printer ever made.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
