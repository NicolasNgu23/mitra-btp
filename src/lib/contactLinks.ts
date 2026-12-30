export type ContactLink = { href: string; label: string };

/**
 * Liens de contact tirés des coordonnées confirmées. La demande de devis part par email avec son objet, ou par téléphone
 * sans adresse email. Sans coordonnées, il n'y a aucun lien.
 */
export function contactLinks({ phone, email }: { phone: string | null; email: string | null }) {
  const phoneLink: ContactLink | null = phone ? { href: `tel:${phone.replace(/[^\d+]/g, "")}`, label: phone } : null;
  const emailLink: ContactLink | null = email ? { href: `mailto:${email}`, label: email } : null;

  let quoteLink: ContactLink | null = null;
  if (emailLink) quoteLink = { href: `${emailLink.href}?subject=Demande%20de%20devis`, label: "Demander un devis" };
  else if (phoneLink) quoteLink = { href: phoneLink.href, label: "Appeler pour un devis" };

  return { phoneLink, emailLink, quoteLink };
}
