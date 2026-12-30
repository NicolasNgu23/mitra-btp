export type ContactLink = { href: string; label: string };

export function contactLinks({ phone, email }: { phone: string | null; email: string | null }) {
  const phoneLink: ContactLink | null = phone ? { href: `tel:${phone.replace(/[^\d+]/g, "")}`, label: phone } : null;
  const emailLink: ContactLink | null = email ? { href: `mailto:${email}`, label: email } : null;

  return { phoneLink, emailLink };
}
