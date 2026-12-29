import { expect, test } from "vitest";
import { wordmarkAt } from "@/lib/wordmarkAt";

const sizes = { fullWidth: 1000, dockedWidth: 200, distance: 500 };

test("le logo garde toute sa largeur en haut de page, même au rebond", () => {
  expect(wordmarkAt(0, sizes)).toEqual({ scale: 1, isDocked: false });
  expect(wordmarkAt(-40, sizes)).toEqual({ scale: 1, isDocked: false });
});

test("le logo rétrécit au rythme du défilement", () => {
  expect(wordmarkAt(250, sizes).scale).toBeCloseTo(0.6);
});

test("le logo a la taille de celui de l'en-tête quand il l'atteint, puis n'en bouge plus", () => {
  expect(wordmarkAt(500, sizes).scale).toBeCloseTo(0.2);
  expect(wordmarkAt(900, sizes)).toEqual(wordmarkAt(500, sizes));
  expect(wordmarkAt(500, sizes).isDocked).toBe(true);
});
