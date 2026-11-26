import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Venus is now 'The Procrastinator': one spin takes 243 days, longer than its whole year around the Sun.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
