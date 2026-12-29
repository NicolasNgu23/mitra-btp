/** Courbe « elastic.out(1, 0.8) » de GSAP, celle du rebond des lettres. */
const period = 0.8;
const phase = (period / (2 * Math.PI)) * Math.asin(1);

export function elasticOut(t: number) {
  return 2 ** (-10 * t) * Math.sin(((t - phase) * 2 * Math.PI) / period) + 1;
}

export function toLinearEasing(curve: (t: number) => number, steps: number) {
  const points = Array.from({ length: steps + 1 }, (_, index) => Number(curve(index / steps).toFixed(4)));
  return `linear(${points.join(", ")})`;
}

/** Rang d'apparition de chaque lettre, tiré au hasard (mélange de Fisher-Yates). */
export function shuffledOrder(count: number, random: () => number) {
  const ranks = [...Array(count).keys()];
  for (let index = count - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [ranks[index], ranks[other]] = [ranks[other], ranks[index]];
  }
  return ranks;
}
