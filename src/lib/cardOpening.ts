const START = 0.7;
const END = 0.8;

/**
 * Ouverture d'une carte, de 0 à 1, mesurée sur cuberto.com. `card` est la place de la carte une fois toutes les cartes
 * dépliées, pour que l'ouverture d'une carte ne décale pas le repère des suivantes.
 */
export function cardOpening(card: { top: number; height: number }, viewportHeight: number): number {
  const distance = Math.max(card.height - (END - START) * viewportHeight, 1);
  return Math.min(Math.max((START * viewportHeight - card.top) / distance, 0), 1);
}
