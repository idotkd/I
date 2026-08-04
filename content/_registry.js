/* _registry.js — decks register themselves here.
 *
 * Loaded as plain <script> rather than fetched JSON so the app also works
 * straight off the filesystem (file://) with no server.
 *
 * Deck shape:
 *   { id, title, category, cards: [...] }
 *
 * Card shape:
 *   id      unique within the deck
 *   q       the prompt, read aloud
 *   a       the full model answer, shown after
 *   key     array of key points that get scored; "|" separates equivalents
 *   tags    optional array, shown as a chip
 *   choices optional array of strings → the card can also run in quiz mode
 *   answer  index into `choices` (required when `choices` is present)
 */
(function (global) {
  'use strict';

  const decks = [];

  /** Give every card the identity the rest of the app relies on. */
  function stampDeck(deck) {
    if (!deck || !deck.id || !Array.isArray(deck.cards)) {
      console.warn('stampDeck: malformed deck', deck);
      return null;
    }
    // Namespace card ids by deck so progress keys never collide.
    deck.cards.forEach((c, i) => {
      c.uid = deck.id + ':' + (c.id || i);
      c.deckId = deck.id;
      c.deckTitle = deck.title;
    });
    return deck;
  }

  global.PTV = {
    decks,
    stampDeck,
    registerDeck(deck) {
      if (stampDeck(deck)) decks.push(deck);
    }
  };
})(window);
