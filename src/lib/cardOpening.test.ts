import { expect, test } from "vitest";
import { cardOpening } from "@/lib/cardOpening";

const viewportHeight = 1000;

test("une carte reste fermée tant que son haut n'a pas atteint 70 % de l'écran", () => {
  expect(cardOpening({ top: 900, height: 300 }, viewportHeight)).toBe(0);
  expect(cardOpening({ top: 700, height: 300 }, viewportHeight)).toBe(0);
});

test("elle est ouverte quand son bas, une fois dépliée, atteint 80 % de l'écran", () => {
  expect(cardOpening({ top: 500, height: 300 }, viewportHeight)).toBe(1);
  expect(cardOpening({ top: -400, height: 300 }, viewportHeight)).toBe(1);
});

test("entre les deux, elle s'ouvre au rythme du défilement", () => {
  expect(cardOpening({ top: 600, height: 300 }, viewportHeight)).toBeCloseTo(0.5);
});

test("une carte plus basse que l'écart entre les deux repères s'ouvre d'un coup", () => {
  expect(cardOpening({ top: 701, height: 80 }, viewportHeight)).toBe(0);
  expect(cardOpening({ top: 699, height: 80 }, viewportHeight)).toBe(1);
});
