import { describe, expect, it } from "vitest";
import { elasticOut, shuffledOrder, toLinearEasing } from "./footerLetters";

describe("rebond des lettres", () => {
  it("part de 0, dépasse 1 puis s'y pose", () => {
    const highest = Math.max(...Array.from({ length: 100 }, (_, index) => elasticOut(index / 100)));

    expect(elasticOut(0)).toBeCloseTo(0);
    expect(highest).toBeGreaterThan(1);
    expect(elasticOut(1)).toBeCloseTo(1, 2);
  });

  it("s'écrit en courbe CSS", () => {
    expect(toLinearEasing((t) => t, 2)).toBe("linear(0, 0.5, 1)");
  });
});

describe("ordre d'apparition", () => {
  it("donne un rang différent à chaque lettre", () => {
    const ranks = shuffledOrder(8, () => 0.3);

    expect([...ranks].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect(ranks).not.toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
  });
});
