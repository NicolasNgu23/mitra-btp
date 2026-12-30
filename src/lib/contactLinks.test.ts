import { expect, test } from "vitest";
import { contactLinks } from "@/lib/contactLinks";

test("les coordonnées deviennent des liens pour appeler et écrire", () => {
  expect(contactLinks({ phone: "01 00 00 00 00", email: "contact@exemple.fr" })).toEqual({
    phoneLink: { href: "tel:0100000000", label: "01 00 00 00 00" },
    emailLink: { href: "mailto:contact@exemple.fr", label: "contact@exemple.fr" },
  });
});

test("sans coordonnées, aucun lien", () => {
  expect(contactLinks({ phone: null, email: null })).toEqual({ phoneLink: null, emailLink: null });
});
