// One Instant Noodle Pack, One Genius Upgrade — make.fun hand-in program
// (Node 22, standard library only).
//
// The entry is one vivid sentence, at most 180 characters, naming the single
// best real-world upgrade that turns a packet of instant noodles into a
// restaurant-grade bowl. The upgrade picked here is peanut butter + lime:
// whisked into the broth it turns the packet into dan dan noodles — nutty,
// sour, dangerously slurpable. It is fresh (a different upgrade from the
// black garlic oil entered in yesterday's similarly named bounty), made
// from two cupboard staples, and vivid in the telling.
//
// This program writes the sentence to /output/entry.txt and a small
// dossier.json beside it describing the hand-in. No network, no randomness,
// no clock, no environment reads: run it twice and the bytes are identical.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one sentence, 155 characters, well inside the 180 cap.
const ENTRY =
  'Whisk a spoonful of peanut butter and a squeeze of lime into the broth, and the packet turns into dan dan noodles \u2014 nutty, sour, and dangerously slurpable.';

// The gate, checked here before anything is written: /output/entry.txt must
// be UTF-8 text of 1 to 180 characters, exactly one sentence, not only
// white space. Fail loudly instead of handing in an entry the scorer would
// refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180) {
  console.error(`main.ts: entry is ${chars} characters, outside the 1-180 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error('main.ts: entry is only white space');
  process.exit(1);
}
const sentences = ENTRY.split(/(?<=[.!?])\s+/).filter((s) => s.trim()).length;
if (sentences !== 1) {
  console.error(`main.ts: entry is ${sentences} sentences, expected exactly 1`);
  process.exit(1);
}
if (Buffer.byteLength(ENTRY, 'utf8') !== Buffer.from(ENTRY, 'utf8').length) {
  console.error('main.ts: entry is not valid UTF-8');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

const dossier = {
  competition: 'u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993',
  title: 'One Instant Noodle Pack, One Genius Upgrade',
  entry: ENTRY,
  characters: [...ENTRY].length,
  bytes: Buffer.byteLength(ENTRY, 'utf8'),
  upgrade: 'peanut butter + lime whisked into the broth, dan dan style',
  deterministic: true,
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n', 'utf8');

console.error(`main.ts: entry.txt written (${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY, 'utf8')} bytes)`);
console.error('main.ts: dossier.json written');
