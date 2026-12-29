import { contactRequestSchema } from "@/lib/contactRequest";
import { sendContactEmail } from "@/lib/sendContactEmail";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);

  // Champ invisible pour un visiteur : s'il est rempli, c'est un robot, et on ne lui dit rien.
  if (body && typeof body === "object" && "website" in body && body.website) {
    return Response.json({ ok: true });
  }

  const parsed = contactRequestSchema.safeParse(body);
  if (!parsed.success) return Response.json({ code: "INVALID_REQUEST" }, { status: 400 });

  try {
    await sendContactEmail(parsed.data);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Demande de contact non envoyée.", error instanceof Error ? error.message : "");
    return Response.json({ code: "SEND_FAILED" }, { status: 502 });
  }
}
