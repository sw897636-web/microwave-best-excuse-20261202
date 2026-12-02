import { mkdirSync, writeFileSync } from "node:fs";

// The Microwave's Best Excuse — make.fun
// One line: the microwave's excuse when it stops heating food but keeps spinning.
// Candidate B (parts blame, specific detail): the turntable did its job, the
// magnetron slacked off. First-person appliance voice, single sentence, clean.
// Revision: "took its lunch break" -> "went on strike". A lunch break is the
// magnetron merely being tired (close to the generic tired-complaint the brief
// penalises); a strike is a deliberate third-act betrayal — the part quits on
// purpose while the speaker keeps spinning — a sharper twist, and 6:47 stays
// the last-word specific detail.
const entry =
  "I spun your plate eleven times while the magnetron went on strike at 6:47.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
