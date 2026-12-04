import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Selling a comb to a bald man: this is not for your hair, sir, it is for the day you almost have some again, and for the scalp massage that will make you the most relaxed bald man in the room.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + " (" + ENTRY_TEXT.length + " chars)");
