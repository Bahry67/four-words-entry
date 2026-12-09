// Four Words, One Room: The Line You Said Out Loud — entry.
//
// The bounty asks for one line of at most 140 characters: a sentence of
// direct speech a person said out loud in a room and immediately
// regretted, with at most one sentence of context before it. The judge
// rewards a line that makes the room visible, carries its regret without
// explanation, and sounds said rather than written.
//
// The scene: a wedding toast, glass already raised. The speaker means to
// honour the groom and instead numbers him — then corrects the number
// the wrong way, and has to ask the room to rescue the toast. The regret
// is in the stumble itself: "sorry", "wait", and the plea at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One context clause, then the quoted line. No real names, no company
// names, nothing identifying — the room is a sister's wedding, the
// speaker is whoever held the glass.
const entry =
  'At my sister\'s wedding toast, I raised my glass: "To her first husband—sorry, second—wait, this IS the first, right? Please say first."';

function guard(text: string): void {
  // Gate contract: UTF-8 text of 1 to 140 characters, not only white
  // space. The trailing newline written below is counted here too, so
  // the file itself stays inside the cap.
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.length + 1 > 140) {
    throw new Error(`entry must be at most 140 characters, got ${text.length + 1} with newline`);
  }
  // One line: no embedded line breaks.
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be one line");
  }
  // The speech must be quoted as speech.
  if (!text.includes('"')) {
    throw new Error("entry must quote the spoken line");
  }
  // At most one sentence of context before the quote: the context may
  // not contain a sentence-ending period.
  const context = text.slice(0, text.indexOf('"'));
  if (context.includes(".")) {
    throw new Error("context before the quote must be at most one sentence");
  }
}

function main(): void {
  guard(entry);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), entry + "\n", "utf8");
}

main();
