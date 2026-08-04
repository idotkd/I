/* Voice commands.

   Matching is deliberately loose. Speech recognition on a short utterance is
   unreliable, and a study session is a closed world — if the transcript
   contains "next" anywhere, "next" is what they meant. */

const COMMANDS = [
  { name: 'next',    patterns: [/\bnext\b/, /\bcontinue\b/, /\bmove on\b/, /\bgo on\b/, /\bkeep going\b/] },
  { name: 'repeat',  patterns: [/\brepeat\b/, /\bagain please\b/, /\bsay (that )?again\b/, /\bwhat was (that|the question)\b/, /\bone more time\b/] },
  { name: 'skip',    patterns: [/\bskip\b/, /\bpass\b/, /\bdon'?t know\b/, /\bno idea\b/] },
  { name: 'reveal',  patterns: [/\banswer\b/, /\bshow me\b/, /\btell me\b/, /\bgive up\b/] },
  { name: 'pause',   patterns: [/\bpause\b/, /\bstop\b/, /\bhold on\b/, /\bwait\b/] },
  { name: 'resume',  patterns: [/\bresume\b/, /\bplay\b/, /\bstart\b/, /\bgo\b/] },
  { name: 'back',    patterns: [/\bback\b/, /\bprevious\b/, /\bgo back\b/] },
  { name: 'end',     patterns: [/\bend session\b/, /\bi'?m finished\b/, /\bquit\b/, /\bexit\b/, /\bgo home\b/] },
  // Self-rating for the hands-free review loop.
  { name: 'grade-again', patterns: [/\bagain\b/, /\bmissed (it|that)\b/, /\bgot it wrong\b/, /\bno\b$/] },
  { name: 'grade-hard',  patterns: [/\bhard\b/, /\bdifficult\b/, /\bbarely\b/, /\bstruggled\b/] },
  { name: 'grade-good',  patterns: [/\bgood\b/, /\bcorrect\b/, /\bgot it\b/, /\bright\b/, /\byes\b/] },
  { name: 'grade-easy',  patterns: [/\beasy\b/, /\bknew it\b/, /\btoo easy\b/, /\bno problem\b/] },
];

/* Order matters: "again" appears inside "say that again", so `repeat` is
   checked before `grade-again`. The array above is already in that order. */
export function matchCommand(transcript) {
  if (!transcript) return null;
  const text = ` ${String(transcript).toLowerCase().replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim()} `;

  for (const cmd of COMMANDS) {
    if (cmd.patterns.some((p) => p.test(text))) return cmd.name;
  }
  return null;
}

/* Is this utterance a bare command rather than an attempt at an answer?
   Used so "next" doesn't get graded as a wrong answer. A real answer is
   longer — commands are one or two words. */
export function isBareCommand(transcript) {
  const words = String(transcript || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0 || words.length > 3) return false;
  return matchCommand(transcript) !== null;
}

export const GRADE_COMMANDS = {
  'grade-again': 0,
  'grade-hard': 1,
  'grade-good': 2,
  'grade-easy': 3,
};
