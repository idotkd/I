// Quiz — the app asks, you answer out loud, it grades whether you hit the
// key points. Closest thing here to a viva.

import { gradeAnswer } from '../grade.js';
import { qualityFromScore } from '../srs.js';

export const meta = {
  id: 'quiz',
  name: 'Quiz me',
  blurb: 'It asks, you answer out loud, it tells you what you missed.',
  icon: '🎙️',
};

export function promptFor(card) {
  switch (card.type) {
    case 'def':
      return `Define ${card.prompt}.`;
    case 'cloze':
      return `Fill in the blank. ${card.prompt.replace(/_+/g, 'blank')}`;
    case 'list':
    case 'concept':
    case 'qa':
    default:
      return card.prompt;
  }
}

export function grade(card, transcript) {
  const result = gradeAnswer(card.answer, transcript, {
    points: card.points,
    required: card.type === 'cloze' ? [card.answer] : [],
  });
  return { ...result, quality: qualityFromScore(result.score) };
}

/** What the app says back after grading. Kept short — it gets read aloud. */
export function feedbackFor(card, result) {
  if (result.spokenWordCount === 0) {
    return { headline: "Didn't catch that.", spoken: "I didn't catch that. Let's try the next one." };
  }
  const missed = [...result.missed, ...result.partial].slice(0, 3);
  switch (result.verdict) {
    case 'strong':
      return { headline: 'Nailed it.', spoken: 'Nailed it.' };
    case 'solid':
      return missed.length
        ? {
          headline: 'Close. You left out:',
          detail: missed.map((m) => m.text),
          spoken: `Good. You left out ${missed.map((m) => m.text).join(', and ')}.`,
        }
        : { headline: 'Good.', spoken: 'Good.' };
    case 'shaky':
      return {
        headline: 'Partly there. Missing:',
        detail: missed.map((m) => m.text),
        spoken: `Partly there. The full answer is: ${card.answer}`,
      };
    default:
      return {
        headline: 'The answer is:',
        detail: [card.answer],
        spoken: `Not quite. The answer is: ${card.answer}`,
      };
  }
}
