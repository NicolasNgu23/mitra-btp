import { z } from "zod";

const trimmed = (min: number, max: number, tooShort: string) =>
  z.string().trim().min(min, tooShort).max(max, `${max} caractères au maximum.`);

export const contactRequestSchema = z.object({
  name: trimmed(2, 100, "Indiquez votre nom."),
  email: z
    .string()
    .trim()
    .max(254, "254 caractères au maximum.")
    .pipe(z.email("Indiquez une adresse complète, comme nom@exemple.fr.")),
  phone: z
    .string()
    .trim()
    .regex(/^$|^\+?[\d\s().-]{8,20}$/, "Indiquez un numéro complet, ou laissez vide."),
  message: trimmed(10, 1000, "Décrivez votre projet en 10 caractères au moins."),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;
export type ContactField = keyof ContactRequest;
export type ContactErrors = Partial<Record<ContactField, string>>;

export function getContactErrors(error: z.ZodError<ContactRequest>): ContactErrors {
  const errors: ContactErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as ContactField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return errors;
}

export function composeContactEmail(request: ContactRequest) {
  // Un retour à la ligne dans un champ d'une ligne pourrait falsifier l'objet du mail.
  const name = request.name.replace(/\s+/g, " ");
  const lines = [
    `Nom : ${name}`,
    `Email : ${request.email}`,
    ...(request.phone ? [`Téléphone : ${request.phone}`] : []),
    "",
    request.message,
  ];
  return { subject: `Demande de devis, ${name}`, text: lines.join("\n") };
}
