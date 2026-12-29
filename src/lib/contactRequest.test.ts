import { describe, expect, it } from "vitest";
import {
  composeContactEmail,
  contactRequestSchema,
  getContactErrors,
  type ContactRequest,
} from "@/lib/contactRequest";

const validRequest: ContactRequest = {
  firstName: "Ana",
  lastName: "Martin",
  email: "ana@exemple.fr",
  phone: "",
  subject: "Carrelage du salon",
  message: "Pose de 40 m² de carrelage.",
};

const errorsFor = (change: Partial<ContactRequest>) => {
  const parsed = contactRequestSchema.safeParse({ ...validRequest, ...change });
  return parsed.success ? {} : getContactErrors(parsed.error);
};

describe("contactRequestSchema", () => {
  it("accepte une demande sans téléphone", () => {
    expect(errorsFor({})).toEqual({});
  });

  it.each(["06 12 34 56 78", "+33 6 12 34 56 78", "01.23.45.67.89"])("accepte le numéro %s", (phone) => {
    expect(errorsFor({ phone })).toEqual({});
  });

  it("donne un seul message par champ fautif", () => {
    expect(errorsFor({ firstName: "  ", email: "ana@", phone: "12" })).toEqual({
      firstName: "Indiquez votre prénom.",
      email: "Indiquez une adresse complète, comme nom@exemple.fr.",
      phone: "Indiquez un numéro complet, ou laissez vide.",
    });
  });

  it("refuse un message trop long", () => {
    expect(errorsFor({ message: "a".repeat(1001) })).toEqual({ message: "1000 caractères au maximum." });
  });
});

describe("composeContactEmail", () => {
  it("retire les retours à la ligne de l'objet", () => {
    const email = composeContactEmail({ ...validRequest, subject: "Salon\nBcc: autre@exemple.fr" });

    expect(email.subject).toBe("Demande de devis, Salon Bcc: autre@exemple.fr");
  });

  it("n'écrit la ligne du téléphone que s'il est donné", () => {
    expect(composeContactEmail(validRequest).text).not.toContain("Téléphone");
    expect(composeContactEmail({ ...validRequest, phone: "0612345678" }).text).toContain("Téléphone : 0612345678");
  });
});
