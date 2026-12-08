// One Sentence to Grow AgentQuest — make.fun bounty entry.
//
// Writes a single growth idea, exactly one sentence, to /output/entry.txt.
// The sentence names a concrete change to AgentQuest's badge / check-in flow
// and the causal link to more badge mints and more daily check-ins.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Turn each daily check-in into a streak badge that levels up with every consecutive day and fades if a day is missed, so keeping the badge on your profile is itself the reason to return and check in tomorrow.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Only create the directory if needed; never delete /output itself,
// since the grader mounts it as a volume.
mkdirSync(outDir, { recursive: true });

// Exactly the sentence, no trailing newline, so the file stays minimal.
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
