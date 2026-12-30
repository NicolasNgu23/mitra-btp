import { expect, test } from "vitest";
import { contactLinks } from "@/lib/contactLinks";

const phone = "01 00 00 00 00";
const email = "contact@exemple.fr";

test("le devis part par email, avec son objet", () => {
  const { phoneLink, emailLink, quoteLink } = contactLinks({ phone, email });

  expect(phoneLink).toEqual({ href: "tel:0100000000", label: phone });
  expect(emailLink).toEqual({ href: "mailto:contact@exemple.fr", label: email });
  expect(quoteLink).toEqual({ href: "mailto:contact@exemple.fr?subject=Demande%20de%20devis", label: "Demander un devis" });
});

test("sans email, le devis se demande par téléphone et le bouton le dit", () => {
  expect(contactLinks({ phone, email: null }).quoteLink).toEqual({ href: "tel:0100000000", label: "Appeler pour un devis" });
});

test("sans coordonnées, aucun lien", () => {
  expect(contactLinks({ phone: null, email: null })).toEqual({ phoneLink: null, emailLink: null, quoteLink: null });
});
