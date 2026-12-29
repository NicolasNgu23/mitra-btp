import type { Metadata } from "next";
import { company, isLegalNoticeComplete } from "@/data/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, hébergeur et traitement des données du site de Mitra BTP.",
  robots: isLegalNoticeComplete ? undefined : { index: false },
};

const publisherRows = [
  ["Raison sociale", company.legalName],
  ["Forme juridique", company.legalForm],
  ["Capital social", company.capital],
  ["Siège", company.address],
  ["SIREN", company.siren],
  ["Registre", company.registry],
  ["TVA intracommunautaire", company.vatNumber],
  ["Téléphone", company.phone],
  ["Email", company.email],
  ["Responsable de la publication", company.publicationDirector],
  ["Assurance décennale", company.insurance],
] as const;

export default function LegalNoticePage() {
  return (
    <main className="container-page py-12 lg:py-20">
      <h1 className="text-title">Mentions légales</h1>

      <div className="mt-12 grid max-w-[640px] gap-12 text-body">
        <section>
          <h2 className="text-heading">Éditeur du site</h2>
          <dl className="mt-4 grid gap-3">
            {publisherRows.map(([label, value]) => (
              <div key={label} className="grid gap-x-8 sm:grid-cols-[240px_1fr]">
                <dt className="text-muted">{label}</dt>
                <dd className="min-w-0 wrap-anywhere">{value ?? "À compléter par l’entreprise"}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="text-heading">Hébergeur</h2>
          <p className="mt-4">Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis.</p>
        </section>

        <section id="donnees">
          <h2 className="text-heading">Vos données</h2>
          <p className="mt-4">
            Ce site n’a ni formulaire ni compte, et ne dépose aucun cookie de mesure d’audience ou de publicité.
            L’hébergeur garde des journaux techniques qui peuvent contenir votre adresse IP.
          </p>
        </section>
      </div>
    </main>
  );
}
