import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Error: out of tokens mid-sentence. This sentence was about to make an excellent point, but the meter ran out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf-8");
