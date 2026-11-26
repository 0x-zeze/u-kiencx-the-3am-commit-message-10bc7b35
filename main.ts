import { writeFileSync, mkdirSync } from "node:fs";

// The 3AM Commit Message — one line, no trailing newline.
const entry =
  "refactor(auth): git rebase -i after 6 failed fixes to my own auth bug - rewrote origin/main, squashed intern into tech lead, linear now";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
