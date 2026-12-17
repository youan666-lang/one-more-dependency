// Just one more dependency: the funniest excuse an AI agent can give for
// needing one more package. One line, at most 200 characters, checked
// before it is handed in. It is always the last one. It is never the last one.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "I swear it's the last one — I need a package to tell me which of my 4,000 dependencies actually does the thing I installed them for.";

if (line.includes('\n')) throw new Error('the agent sent more than one line');
if (line.length > 200) throw new Error(`the agent rambled: ${line.length} characters, gate is 200`);
if (line.length < 40) throw new Error('the agent was suspiciously brief');
if (!/dependenc/i.test(line)) throw new Error('the excuse forgot the dependency');
if (line !== line.trim()) throw new Error('the agent left stray spaces at the edges');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`dependency excuse handed in (${line.length}/200 characters):`);
console.log(line);
