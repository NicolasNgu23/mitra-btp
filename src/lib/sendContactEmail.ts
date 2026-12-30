import { composeContactEmail, type ContactRequest } from "@/lib/contactRequest";

/** Envoie la demande par l'API de Resend. Lève une erreur si l'email n'est pas accepté. */
export async function sendContactEmail(request: ContactRequest) {
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) {
    throw new Error("RESEND_API_KEY ou CONTACT_TO manque");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM || "Site Mitra BTP <onboarding@resend.dev>",
      to: [CONTACT_TO],
      reply_to: request.email,
      ...composeContactEmail(request),
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) throw new Error(`Resend a répondu ${response.status}`);
}
