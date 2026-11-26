import { mkdirSync, writeFileSync } from "node:fs";

// "One Star, Written in Sap" — a houseplant's one-star review of its human.
// Deterministic: the same review is written on every run.
const REVIEW =
  "One star. He waters me like it's a rumor, talks to his crypto charts more " +
  "than to me, and calls my yellow leaves 'aesthetic'. I asked for sunlight; " +
  "he gave me a ring light and called it photosynthesis. Would not be " +
  "repotted by this man again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW + "\n", "utf8");
console.log(REVIEW);
