// Teach-back — you explain a concept out loud, uninterrupted, as if to a
// client. It waits, then checks your explanation against the source.

import { gradeTeachBack } from '../grade.js';
import { qualityFromScore } from '../srs.js';

export const meta = {
  id: 'teachback',
  name: 'Teach it back',
  blurb: 'Explain a concept in your own words. It finds the gaps.',
  icon: '🧠',
};

// Longer silence tolerance: thinking pauses mid-explanation are normal and
// cutting someone off at 2.5 seconds makes the mode unusable.
export const silenceMs = 5000;

export function promptFor(card) {
  const topic = card.type === 'def' ? card.prompt : card.prompt.replace(/\?$/, '');
  return `Explain ${topic} as if you were teaching a client. Take your time.`;
}

export function grade(card, transcript) {
  const result = gradeTeachBack(card.answer, transcript, { points: card.points });
  return { ...result, quality: qualityFromScore(result.score) };
}

export function feedbackFor(card, result) {
  if (result.spokenWordCount === 0) {
    return { headline: "Didn't catch that.", spoken: "I didn't catch anything. Want to try again?" };
  }

  const gaps = [...result.missed, ...result.partial].map((m) => m.text);
  const coveredPct = Math.round(result.coverage * 100);

  if (result.rambling) {
    return {
      headline: `You talked for a while but only covered ${coveredPct}% of it.`,
      detail: gaps.slice(0, 4),
      spoken: `You covered ${coveredPct} percent. Try again, shorter and more specific. You still need: ${gaps.slice(0, 3).join(', ')}.`,
    };
  }

  if (result.verdict === 'strong') {
    return {
      headline: `Covered ${coveredPct}%. That's a clean explanation.`,
      spoken: `Covered ${coveredPct} percent. That's a clean explanation.`,
    };
  }

  return {
    headline: `Covered ${coveredPct}%. Still missing:`,
    detail: gaps.slice(0, 4),
    spoken: gaps.length
      ? `Covered ${coveredPct} percent. You still need to mention ${gaps.slice(0, 3).join(', and ')}.`
      : `Covered ${coveredPct} percent.`,
  };
}
