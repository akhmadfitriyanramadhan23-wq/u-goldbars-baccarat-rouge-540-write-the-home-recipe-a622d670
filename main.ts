// Amber No. 540 — a home Baccarat Rouge 540 — make.fun entry
// Bounty: u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670 ($2, 10 places)
// Recipe shape: three beats — build the concentrate, macerate, dilute and wear.
// Formula maths: 90 drops of materials + perfumer's alcohol top-up = 100 drops
// (5 ml); 5 ml concentrate into 20 ml alcohol = a true 20% eau de parfum.
// All nine public notes are in the bottle: saffron, jasmine, amberwood,
// ambergris, fir balsam, cedar, sugar cane (ethyl maltol), ambroxan, oakmoss.
// Oakmoss is used diluted to 10% and saffron kept to 4 drops: both are potent
// and a first-time blender should never dose them neat or heavy.
// Why these numbers: ambroxan at 20 drops carries the airy amberwood spine
// the original is known for, while saffron stays a whisper on top — 4 drops
// is enough to colour the opening without turning it medicinal.
// Writes one recipe (979 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Amber No. 540: a home Baccarat Rouge 540.\n" +
  "\n" +
  "In a 10 ml amber bottle, build the base: 16 drops amberwood, 10 drops cedarwood, 8 drops fir balsam, 6 drops ambergris tincture and 4 drops oakmoss absolute, diluted 10%. Heart: 20 drops ambroxan at 10%, 12 drops jasmine absolute. Top: 4 drops saffron absolute, 10 drops ethyl maltol at 10% for sugar-cane sweetness. Top up to 5 ml with perfumer's alcohol from a perfumery supplier, 100 drops in all, and roll it between your palms.\n" +
  "\n" +
  "Macerate four weeks in a cool, dark cupboard; shake daily week one, then leave it alone. At week four, pour it into 20 ml perfumer's alcohol, 190 proof, in a 30 ml spray bottle — a true 20% eau de parfum — and rest one more week.\n" +
  "\n" +
  "Patch-test one spray on your wrist; wait a day. Wear two sprays on warm pulse points, never rub. It is ready when the saffron's edge has softened into amberwood and one spray still hums on your collar at midnight. Store upright, away from light and heat; it keeps a year.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
