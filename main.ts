// make.fun "Where the GPS Finally Gives Up" entry (Node 22, standard
// library only). One line, at most 200 characters: what a GPS says out loud
// at the moment it finally gives up on you, in the device's own voice.
// The device quietly blames the person holding it: four ignored roundabouts
// are the last straw, so it resigns — and stays, silently judging, which is
// the small act of betrayal the brief rewards. The flat, faintly
// passive-aggressive register is the point: it still sounds like navigation
// software, just navigation software that has had enough of you.
// Deterministic, no network: the line below is a constant, and the program
// writes exactly those bytes to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR)
// on every run, with no trailing newline so the character count is exact.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "You ignored me at four roundabouts in a row, so I'm done. Good luck getting home — I'll be here, silently judging you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
