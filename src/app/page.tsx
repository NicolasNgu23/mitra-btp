import Image from "next/image";
import BeforeAfter from "@/components/BeforeAfter";
import ButtonLink from "@/components/ButtonLink";
import Gallery from "@/components/Gallery";
import ProjectList from "@/components/ProjectList";
import SectionHeading from "@/components/SectionHeading";
import { clients, electricalProjects, flooringProjects, testimonial } from "@/data/projects";
import { SITE_URL, site } from "@/data/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.description,
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon.png`,
};

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />

      <section className="container-page grid gap-8 pt-8 pb-20 lg:grid-cols-2 lg:items-center lg:gap-12 lg:pt-12 lg:pb-28">
        <div>
          <h1 className="text-hero">Carreleurs et poseurs de sols en Île-de-France</h1>
          <p className="mt-4 max-w-[44ch] text-heading text-muted">
            Carrelage, faïence et sols PVC pour les promoteurs, les entreprises générales et les particuliers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Demander un devis</ButtonLink>
            <ButtonLink href="#chantiers" variant="secondary">
              Voir les chantiers
            </ButtonLink>
          </div>
        </div>
        <BeforeAfter />
      </section>

      <section id="realisations" className="container-page pb-20 lg:pb-28">
        <SectionHeading title="Nos réalisations" intro="Salles de bain, cuisines, halls et locaux techniques." />
        <Gallery />
      </section>

      <section id="chantiers" className="container-page pb-20 lg:pb-28">
        <SectionHeading title="Nos chantiers" intro="Des programmes de logements où nous avons posé les sols." />
        <ProjectList projects={flooringProjects} />
        <div className="mt-20">
          <SectionHeading title="Aussi en électricité" intro="Éclairage de parkings et installation complète de logements." />
          <ProjectList projects={electricalProjects} />
        </div>
      </section>

      <section id="entreprise" className="bg-surface py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-title">De père en fils depuis 25 ans</h2>
            <p className="mt-4 max-w-[56ch] text-body text-muted">
              Mitra BTP est une entreprise familiale. Nous posons du carrelage, de la faïence et des sols PVC, d’une
              salle de bain chez un particulier à 4 500 m² de sols dans un programme neuf.
            </p>
          </div>
          <figure>
            <blockquote className="text-title">« {testimonial.quote} »</blockquote>
            <figcaption className="mt-4 text-body text-muted">
              {testimonial.author}, {testimonial.role}
            </figcaption>
          </figure>
        </div>
        <div className="container-page mt-16">
          <h3 className="text-body text-muted">Nous avons travaillé sur des chantiers de</h3>
          <ul className="mt-4 flex flex-wrap items-center gap-x-12 gap-y-6">
            {clients.map(({ name, logo, height }) => (
              <li key={name}>
                <Image src={logo} alt={name} style={{ height, width: "auto" }} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-accent text-white">
        <div className="container-page flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-title">Un sol à poser ou à refaire</h2>
            <p className="mt-2 max-w-[56ch] text-body text-white/85">
              Décrivez la pièce, la surface et le revêtement voulu. Nous préparons votre devis à partir de là.
            </p>
          </div>
          <div>
            <ButtonLink href="/contact" variant="inverted">
              Demander un devis
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
