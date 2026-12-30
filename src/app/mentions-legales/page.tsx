import type { Metadata } from "next";
import { company, isLegalNoticeComplete, site } from "@/data/site";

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
          <div className="mt-4 grid gap-4">
            <p>
              Le formulaire recueille votre nom, votre email, votre téléphone si vous le donnez et la description de
              vos travaux. {site.name} s’en sert pour répondre à votre demande et préparer votre devis. Le site ne les
              enregistre pas, il les transmet par email à l’entreprise avec le service Resend.
            </p>
            <p>
              Vous pouvez demander à consulter, corriger ou supprimer ces données
              {company.email ? ` en écrivant à ${company.email}` : " en contactant l’entreprise"}. Si la réponse ne vous
              convient pas, vous pouvez saisir la{" "}
              <a href="https://www.cnil.fr/fr/plaintes" className="text-accent underline underline-offset-2">
                CNIL
              </a>
              .
            </p>
            <p>
              Ce site ne dépose aucun cookie de mesure d’audience ni de publicité. L’hébergeur garde des journaux
              techniques qui peuvent contenir votre adresse IP.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
