// Say-it-back — rote drilling where the exact words and their order matter.
// Origins and insertions, rep ranges, ordered protocols, the OPT phases.

import { gradeRecitation } from '../grade.js';
import { qualityFromScore } from '../srs.js';

export const meta = {
  id: 'recite',
  name: 'Say it back',
  blurb: 'Recite it word for word. It checks accuracy and order.',
  icon: '🔁',
};

export function promptFor(card) {
  switch (card.type) {
    case 'list':
      return card.prompt;
    case 'def':
      return `Say the definition of ${card.prompt}.`;
    case 'cloze':
      return `Complete this. ${card.prompt.replace(/_+/g, 'blank')}`;
    default:
      return card.prompt;
  }
}

export function grade(card, transcript) {
  const result = gradeRecitation(card.answer, transcript);
  return { ...result, quality: qualityFromScore(result.score) };
}

export function feedbackFor(card, result) {
  if (!result.spokenTokens?.length) {
    return { headline: "Didn't catch that.", spoken: `The answer is: ${card.answer}` };
  }

  if (result.percent === 100) {
    return { headline: 'Word for word.', spoken: 'Word for word.' };
  }

  if (result.missing.length && result.percent >= 60) {
    return {
      headline: `${result.percent}% — you dropped:`,
      detail: result.missing,
      spoken: `${result.percent} percent. You dropped ${result.missing.slice(0, 4).join(', ')}.`,
    };
  }

  if (!result.missing.length && !result.inOrder) {
    return {
      headline: 'All the pieces, wrong order.',
      detail: [card.answer],
      spoken: `All the right pieces, but out of order. In order: ${card.answer}`,
    };
  }

  return {
    headline: `${result.percent}%. Say it with me:`,
    detail: [card.answer],
    spoken: `${result.percent} percent. Say it with me: ${card.answer}`,
  };
}

/** Recitation is the one mode where repeating a miss immediately is worth it. */
export function shouldRepeat(result) {
  return result.percent < 80;
}
