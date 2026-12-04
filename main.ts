import { mkdirSync, writeFileSync } from "node:fs";
const day = "June 31, 2026";
const entry = `The world ends on ${day}, the morning every fridge calendar flips to a blank page where June 31 was supposed to be.`;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
