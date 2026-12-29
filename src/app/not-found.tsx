import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFoundPage() {
  return (
    <main className="container-page py-20">
      <h1 className="text-title">Cette page n’existe pas</h1>
      <p className="mt-2 text-body text-muted">L’adresse a changé ou contient une erreur.</p>
      <div className="mt-8">
        <ButtonLink href="/">Revenir à l’accueil</ButtonLink>
      </div>
    </main>
  );
}
