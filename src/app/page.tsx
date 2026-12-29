import Image from "next/image";
import BeforeAfter from "@/components/BeforeAfter";
import ButtonLink from "@/components/ButtonLink";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import ProjectList from "@/components/ProjectList";
import RisingWords from "@/components/RisingWords";
import { clients, projects, testimonial } from "@/data/projects";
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

      <Hero />

      <section className="container-page grid gap-8 py-20 lg:grid-cols-2 lg:gap-12 lg:py-28">
        <div className="lg:order-2">
          <p className="max-w-[24ch] text-hero font-[450]">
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

      <section id="chantiers" className="container-inset py-20 lg:py-28">
        <div className="mb-14 grid gap-6 md:grid-cols-[28%_1fr] lg:mb-26">
          <h2 className="text-label md:pt-1">
            <RisingWords text="Nos chantiers" />
          </h2>
          <p className="max-w-[34em] text-intro">
            <RisingWords text="Nous posons les sols de programmes de logements en Île-de-France, et nous avons aussi mené des chantiers d’électricité." />
          </p>
        </div>
        <ProjectList projects={projects} />
      </section>

      <section id="realisations" className="rounded-t-[32px] bg-night py-20 text-white md:rounded-t-[72px] lg:py-34">
        <div className="container-inset">
          <h2 className="mb-10 text-display lg:mb-26">
            <RisingWords text="Nos réalisations" />
          </h2>
          <Gallery />
          <div className="mt-14 grid sm:justify-center lg:mt-26">
            <ButtonLink href="/contact" variant="outline">
              Demander un devis
            </ButtonLink>
          </div>
        </div>
      </section>

      <section id="entreprise" className="bg-surface py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-title">De père en fils depuis 25 ans</h2>
            <p className="mt-4 max-w-[56ch] text-body text-muted">
              Mitra BTP est une entreprise familiale. Nous posons du carrelage, de la faïence et des sols PVC, d’une
              salle de bain chez un particulier à 4 500 m² de sols dans un programme neuf.
            </p>
          </div>
          <figure>
            <blockquote className="text-title font-[450]">« {testimonial.quote} »</blockquote>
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
