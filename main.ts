import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Bitcoin Next Friday: One Number, One Reason.
// Spot measured 2026-12-13T14:14Z: about $47,895, down about 46% year to
// date, fear gauge extreme, weekly recovery underway after a long losing
// streak, with $50k as the nearby magnet/resistance.
// Revised call: $49,500 was a round midpoint that wasted the magnet logic.
// If the $50k magnet is the pull, price should test just under it and stall
// at resistance, so the exact number sits $80 below the round level.
const LINE =
  "$49,920 by Friday: extreme-fear short covering in the weekly recovery pulls BTC to the $50k magnet, resistance stalls it there.";

function writeEntry(): void {
  const targets = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastError: unknown = null;
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, LINE + "\n", "utf8");
      return;
    } catch (error) {
      lastError = error;
    }
  }
  // Graceful fallback: never crash the entry; emit the line on stdout.
  console.log(LINE);
  if (lastError instanceof Error) {
    console.error(`entry.txt write failed: ${lastError.message}`);
  }
}

writeEntry();
