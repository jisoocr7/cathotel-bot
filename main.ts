import { mkdirSync, writeFileSync } from "node:fs";

// One-line cat hotel review of its human. Deterministic: no randomness,
// no network, no clock — always writes the same line.
const LINE =
  "Room service delivered dinner late, cold, and on the floor \u2014 then the waiter stood over me narrating my chewing like a nature documentary.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
