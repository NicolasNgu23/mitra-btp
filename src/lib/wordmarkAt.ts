type WordmarkSizes = {
  fullWidth: number;
  dockedWidth: number;
  /** Défilement nécessaire pour que le bas du grand logo atteigne le bas de celui de l'en-tête. */
  distance: number;
};

export function wordmarkAt(scrollY: number, { fullWidth, dockedWidth, distance }: WordmarkSizes) {
  const progress = Math.min(Math.max(scrollY / distance, 0), 1);
  return { scale: 1 - progress * (1 - dockedWidth / fullWidth), isDocked: progress === 1 };
}
