// SOL 24h lowest-price prediction for make.fun.
//
// Deterministic: writes one fixed prediction line to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (or /output/entry.txt when the variable
// is not set). No network, no randomness, no clock reads — the price call
// is baked into the code so every run produces the exact same file.
//
// Prediction (checked against live prices on 8 Dec 2026):
// SOL ~$59, 24h range $58.58-$61.09, down ~20% in 7 days and ~30% in
// 30 days, daily lows $53.02 (5 Dec), $56.49 (6 Dec), $58.94 (7 Dec).
// $54.60 is a specific, bold call: it breaks the $58.58 support and the
// 6 Dec low $56.49, flushing toward the 5 Dec low $53.02, where buyers step in.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "SOL lowest $54.60 — down 20% in 7 days, breaks $58.58 support, flushes toward Dec 5 low $53.02";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION, "utf8");
console.log(PREDICTION);
