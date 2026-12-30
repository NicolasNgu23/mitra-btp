"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import FormField from "@/components/FormField";
import { phoneLink } from "@/data/site";
import { contactRequestSchema, getContactErrors, type ContactErrors } from "@/lib/contactRequest";

type Status = "idle" | "sending" | "sent" | "failed";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>("[aria-invalid]")?.focus();
  }, [errors]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const values = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = contactRequestSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(getContactErrors(parsed.error));
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website: values.website }),
        signal: AbortSignal.timeout(20_000),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div>
        <h3 ref={sentRef} tabIndex={-1} className="text-heading outline-none">
          Votre demande est envoyée
        </h3>
        <p className="mt-2 text-body text-muted">Nous vous répondrons à l’adresse que vous avez indiquée.</p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      aria-label="Demander un devis"
      noValidate
      onSubmit={handleSubmit}
      className="relative grid gap-6 sm:grid-cols-2"
    >
      <FormField name="name" label="Nom" autoComplete="name" error={errors.name} className="sm:col-span-2" />
      <FormField name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
      <FormField name="phone" label="Téléphone (facultatif)" type="tel" autoComplete="tel" error={errors.phone} />
      <FormField
        name="message"
        label="Votre projet"
        hint="La pièce, la surface en m² et le revêtement voulu."
        multiline
        error={errors.message}
        className="sm:col-span-2"
      />

      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          aria-disabled={status === "sending"}
          className="press h-12 w-full rounded-lg bg-accent px-6 text-label text-white hover:bg-accent-strong aria-disabled:opacity-70"
        >
          {status === "sending" ? "Envoi en cours…" : "Demander un devis"}
        </button>
        <div role="alert">
          {status === "failed" && (
            <p className="mt-4 text-body text-danger">
              Votre demande n’est pas partie. Votre texte est toujours là, réessayez dans quelques minutes
              {phoneLink ? ` ou appelez le ${phoneLink.label}` : ""}.
            </p>
          )}
        </div>
        <p className="mt-4 text-small text-muted">
          Vos coordonnées servent uniquement à répondre à cette demande.{" "}
          <Link href="/mentions-legales#donnees" className="underline underline-offset-2">
            Vos droits sur vos données
          </Link>
        </p>
      </div>
    </form>
  );
}
