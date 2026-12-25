import { mkdirSync, writeFileSync } from "node:fs";

// Funniest one-line world prediction for 2030.
// Pattern: object-witness (Pola 219 #163) — first-person object narrator
// (the toothbrush, never named) + one number refuting the owner's claim
// ("flossed twice... same tooth") + last-clause kicker flipping the
// judgement back to the owner. One beat, one read.
const ENTRY =
  "By 2030, I'll report to your dentist every Sunday: 'He flossed twice this week. Same tooth, both times.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
