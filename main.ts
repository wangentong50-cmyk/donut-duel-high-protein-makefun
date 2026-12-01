// Donut Duel: The 1 kg High-Protein Recipe — make.fun entry.
// Writes one complete donut recipe for 1 kg of high-protein flour to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `1kg High-Protein Donuts (makes ~24)\n` +
  `Mix 1kg high-protein flour, 14g instant yeast, 100g sugar, 12g salt. Warm 500ml milk to 38C; whisk in 4 eggs and 80g melted butter. Combine, knead 10 min until smooth, rest 60 min until doubled. Roll 2cm thick, cut 8cm rings, proof 30 min. Fry at 175C, 90 sec per side, until golden. Drain on a rack.\n` +
  `Glazes: (1) vanilla: 200g icing sugar + 60ml milk + 1 tsp vanilla. (2) chocolate: 150g dark chocolate + 40g butter, melted.\n` +
  `Tips: (1) keep oil at 175C — cooler soaks grease, hotter burns the outside. (2) Don't over-proof or rings collapse in the oil. (3) Glaze while warm so it sets thin, not soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one complete recipe, UTF-8, inside the competition's character gate.
