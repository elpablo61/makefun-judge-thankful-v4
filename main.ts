import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Rain starts over the garden, soft on the banana leaves. Your father lifts you from the step and carries you inside. A frog calls once from the drain. He sets you on the bed and pulls the blanket to your chin. The rain keeps falling. The frog calls again. No one has to go out.";

// Output dir from the grader env, falling back to /output; trim any trailing
// slashes so the joined path never contains a double slash.
const OUT_DIR =
  (process.env.MAKEFUN_OUTPUT_DIR ?? "/output").replace(/\/+$/, "") || "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, TEXT, "utf8");
