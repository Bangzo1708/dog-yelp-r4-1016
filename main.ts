import { writeFileSync } from "node:fs";

const review =
  "★★★ Apologized to Kevin the floor robot 3 times today for bumping it; told me 'move' twice for sleeping in my own hall. Kevin can't even wag.";

writeFileSync("/output/entry.txt", review + "\n");
