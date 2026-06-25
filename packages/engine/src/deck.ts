import type { CardDef, CombatState, ContentData } from './types';
import type { PRNG } from './prng';

export function createStarterDeck(content: ContentData): CardDef[] {
  return content.starterDeck.map((cardId) => {
    const def = content.cards.find((c) => c.id === cardId);
    if (!def) {
      throw new Error(`Starter deck references unknown card id: ${cardId}`);
    }
    return { ...def };
  });
}

export function shuffleDiscardIntoDraw(combat: CombatState, prng: PRNG): CombatState {
  const combined = [...combat.drawPile, ...combat.discardPile];
  const shuffled = prng.shuffle(combined);
  return {
    ...combat,
    drawPile: shuffled,
    discardPile: [],
  };
}

export function drawCards(combat: CombatState, count: number, prng: PRNG): CombatState {
  let current = { ...combat, drawPile: [...combat.drawPile], hand: [...combat.hand] };

  for (let i = 0; i < count; i++) {
    if (current.drawPile.length === 0 && current.discardPile.length === 0) {
      break;
    }
    if (current.drawPile.length === 0) {
      current = shuffleDiscardIntoDraw(current, prng);
      current = { ...current, drawPile: [...current.drawPile], hand: [...current.hand] };
    }
    if (current.drawPile.length > 0) {
      const card = current.drawPile[0];
      current = {
        ...current,
        drawPile: current.drawPile.slice(1),
        hand: [...current.hand, card],
      };
    }
  }

  return current;
}

export function discardHand(combat: CombatState): CombatState {
  return {
    ...combat,
    discardPile: [...combat.discardPile, ...combat.hand],
    hand: [],
  };
}

export function addCardToDeck(deck: CardDef[], card: CardDef): CardDef[] {
  return [...deck, card];
}

export function upgradeCard(deck: CardDef[], cardId: string, content: ContentData): CardDef[] {
  return deck.map((card) => {
    if (card.id !== cardId || card.upgraded) return card;
    const upgradedId = card.upgradeOf ? card.id : `${card.id}_plus`;
    const upgradedDef = content.cards.find((c) => c.id === upgradedId && c.upgraded);
    if (upgradedDef) {
      return { ...upgradedDef };
    }
    return {
      ...card,
      upgraded: true,
      damage: card.damage !== undefined ? card.damage + 3 : undefined,
      block: card.block !== undefined ? card.block + 3 : undefined,
      name: `${card.name}+`,
    };
  });
}

export function removeCard(deck: CardDef[], cardId: string): CardDef[] {
  const index = deck.findIndex((c) => c.id === cardId);
  if (index === -1) return deck;
  const result = [...deck];
  result.splice(index, 1);
  return result;
}
