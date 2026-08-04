/* Deck registry.
   Each file in /data calls registerDeck(...) at load time, so the whole app
   works from a plain file:// open with no server and no build step. */

window.DECKS = [];

function registerDeck(deck) {
  if (!deck || !deck.id || !Array.isArray(deck.cards)) {
    console.warn('registerDeck: bad deck', deck);
    return;
  }
  // Namespace card ids so two decks can't collide in the progress store.
  deck.cards.forEach(function (c, i) {
    c.uid = deck.id + ':' + (c.id || i);
    c.deckId = deck.id;
    c.deckName = deck.name;
  });
  window.DECKS.push(deck);
}
