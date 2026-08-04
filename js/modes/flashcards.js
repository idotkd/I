// Hands-free flashcards — eyes off the screen entirely. It reads the front,
// you say the answer, then you say "got it" or "again" to grade yourself.
// Built for the drive to class or while you're practising a technique.

export const meta = {
  id: 'flashcards',
  name: 'Hands-free cards',
  blurb: 'Eyes-free drilling. Grade yourself out loud.',
  icon: '🚗',
};

export const silenceMs = 3000;

export function promptFor(card) {
  switch (card.type) {
    case 'def':
      return card.prompt;
    case 'cloze':
      return card.prompt.replace(/_+/g, 'blank');
    default:
      return card.prompt;
  }
}

export function answerFor(card) {
  return card.answer;
}

/** Voice command -> SM-2 quality. Null means "not a grading command". */
export function qualityForCommand(command) {
  switch (command) {
    case 'easy': return 5;
    case 'good': return 4;
    case 'again': return 1;
    default: return null;
  }
}

/**
 * States: 'asking' (front read, waiting for your spoken answer) ->
 * 'revealed' (back read, waiting for a grade). Commands are handled in both.
 */
export function nextAction(phase, command) {
  if (command === 'stop') return { action: 'end' };
  if (command === 'repeat') return { action: 'repeat' };
  if (command === 'skip') return { action: 'advance' };

  if (phase === 'asking') {
    // Any speech that isn't a command means you've had your attempt — show it.
    return { action: 'reveal' };
  }

  const quality = qualityForCommand(command);
  if (quality !== null) return { action: 'grade', quality };
  // Silence or something unrecognized at the grading step: ask again rather
  // than guessing a grade on your behalf.
  return { action: 'reprompt' };
}

export const helpLine =
  'Say "got it" or "again" to grade. Also: "repeat", "skip", "stop".';
