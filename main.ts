import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Error: token budget exhausted mid-sentence. This message will now end abrupt";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_DIR + "/entry.txt", LINE, "utf8");
