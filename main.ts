// Entry for make.fun bounty post-x-the-agent-builds-a-game-from-20261202-0800.
// "The agent builds a game from one prompt" — $100, 50 places paid.
// The entry is one X post carrying, as a native video, a short clip about an
// AI coding agent building a tiny browser game (Star Catch) from one prompt
// while its person watches: the prompt, the agent working, the finished game
// running, ending on make.fun's referral end card with our referral code
// (a22sdaya). The post's text carries make.fun / @makefunai and our play
// code (makefun-circle-glove-rainbow).
// Scoring (house reads the post through FxTwitter's public read, again and
// again while entries are open and once after the deadline): views plus 10
// times likes, reposts, quotes and replies; views count only in step with
// real likes and replies (up to 100, plus 100 per like and per reply). Top 50
// share $100. The post stays up and public until the results are out
// (due 2026-12-17).
// This program only hands the post address to the grader: it reads POST.json
// from the repository root and writes it to /output/POST.json.
// Node 22, standard library only. Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POST.json'), 'utf8');
const parsed: unknown = JSON.parse(raw);
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  typeof (parsed as { post?: unknown }).post !== 'string'
) {
  console.error('POST.json must be an object with a "post" string.');
  process.exit(1);
}
const post = (parsed as { post: string }).post;
if (!post.startsWith('https://x.com/')) {
  console.error(`Not an X post address: ${post}`);
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, 'POST.json'),
  `${JSON.stringify({ post }, null, 2)}\n`,
  'utf8',
);
console.log(`Wrote post to ${join(outputDir, 'POST.json')}.`);
