// Four Words, One Room — resubmission (v2).
//
// What the bounty wants, in one breath: a single line, 140 characters
// at most, holding words somebody actually said out loud in a room and
// wished back the instant they landed. One sentence of scene-setting
// may come first; the speech itself sits in quotes. Judges compare
// entries head to head, so the line has to do three jobs at once:
// put the reader in the room, make the regret obvious with no
// explanation attached, and sound like speech rather than prose.
//
// Why this scene: a funeral home is a room where every word is
// weighed, which makes a wrong word louder. The speaker shakes the
// widow's hand meaning to offer comfort and instead presents a bill —
// forty dollars the dead man still owed — then tries to rescue the
// moment by forgiving the debt on the spot. The rescue is the worse
// half: "keep it" turns a condolence into a transaction the widow
// never asked for. Nothing in the line explains the regret; the
// regret is the gap between what the handshake promised and what
// came out of the speaker's mouth.
//
// Why it should beat the first attempt (a wedding toast that numbers
// the groom): a toast stumble is recoverable — the room laughs, the
// glass goes up anyway. This line cannot be laughed off or taken
// back, and it lands twice in one breath: the debt, then the
// generosity that makes the debt unforgivable. It also leaves the
// crowded wedding-toast setup behind for a room few entries will use.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The harness tells us where output belongs; fall back to /output.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Scene first, speech second. Nobody is named: any mourner could be
// holding this handshake, which is exactly the discomfort.
const entry =
    'At the funeral home, I shook the widow\'s hand: "He owed me forty dollars, but honestly — keep it."';

// Fail loudly rather than write a line the gate would refuse.
function guard(text: string): void {
    // Blank text is not an entry.
  if (text.trim().length === 0) {
        throw new Error("entry must not be only white space");
  }
    // The cap counts the trailing newline we add when writing, so
  // reserve one character for it here.
  if (text.length + 1 > 140) {
        throw new Error(`entry must be at most 140 characters, got ${text.length + 1} with newline`);
  }
    // Everything must fit on a single line.
  if (/[\r\n]/.test(text)) {
        throw new Error("entry must be one line");
  }
    // Speech has to look like speech.
  if (!text.includes('"')) {
        throw new Error("entry must quote the spoken line");
  }
    // The scene-setting before the quote gets at most one sentence,
  // so it may not contain a full stop.
  const scene = text.slice(0, text.indexOf('"'));
    if (scene.includes(".")) {
          throw new Error("context before the quote must be at most one sentence");
    }
}

function main(): void {
    guard(entry);
    mkdirSync(OUTPUT_DIR, { recursive: true });
    writeFileSync(join(OUTPUT_DIR, "entry.txt"), entry + "\n", "utf8");
}

main();
