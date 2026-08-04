/* ---------------------------------------------------------------
   PTContent — the content registry.

   Every deck file calls PTContent.addDeck({...}). Decks are plain
   data, so adding your workbook means writing a new file in
   content/ and adding one <script> tag to index.html.

   See CONTENT_GUIDE.md for the authoring format.
----------------------------------------------------------------*/
window.PTContent = (function () {
  const decks = [];

  /* A "keyword" is a synonym set: "flexion|bending" means saying
     either word scores the point. Authors write strings; we expand
     them into arrays here so scoring stays simple. */
  function expandKeywords(list) {
    return (list || []).map(function (entry) {
      if (Array.isArray(entry)) return entry.map(String);
      return String(entry).split('|').map(function (s) { return s.trim(); }).filter(Boolean);
    }).filter(function (group) { return group.length > 0; });
  }

  function addDeck(deck) {
    if (!deck || !deck.id) throw new Error('Deck needs an id');

    deck.cards = (deck.cards || []).map(function (card, i) {
      return Object.assign({}, card, {
        id: card.id || deck.id + '-' + (i + 1),
        deckId: deck.id,
        deckName: deck.name,
        mode: card.mode || 'recall',
        keywords: expandKeywords(card.keywords),
        // Cards with choices are quiz-able; everything else is spoken recall.
        choices: card.choices || null
      });
    });

    decks.push(deck);
    return deck;
  }

  function allDecks() { return decks.slice(); }

  function getDeck(id) {
    return decks.filter(function (d) { return d.id === id; })[0] || null;
  }

  /**
   * All cards belonging to the given deck ids.
   * Omitting the argument means every deck; passing an empty array means
   * an empty selection, and must yield nothing rather than everything.
   */
  function cardsFor(deckIds) {
    const want = Array.isArray(deckIds) ? deckIds : null;
    const out = [];
    decks.forEach(function (deck) {
      if (want && want.indexOf(deck.id) === -1) return;
      deck.cards.forEach(function (card) { out.push(card); });
    });
    return out;
  }

  function allCards() {
    return decks.reduce(function (acc, d) { return acc.concat(d.cards); }, []);
  }

  return {
    addDeck: addDeck,
    allDecks: allDecks,
    getDeck: getDeck,
    cardsFor: cardsFor,
    allCards: allCards
  };
})();
