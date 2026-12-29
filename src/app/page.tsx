import ButtonLink from "@/components/ButtonLink";
import ClientLogos from "@/components/ClientLogos";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import ProjectList from "@/components/ProjectList";
import RisingWords from "@/components/RisingWords";
import { projects, testimonial } from "@/data/projects";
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

      <section id="entreprise" className="py-20 lg:py-34">
        <div className="container-inset md:text-center">
          <h2 className="mx-auto max-w-[13em] text-opening font-medium">
            <RisingWords text="De père en fils depuis 25 ans" />
          </h2>
          <p className="mx-auto mt-7 max-w-[35em] text-balance text-intro">
            <RisingWords text={"Mitra BTP est une entreprise familiale. Nous posons du carrelage, de la faïence et des sols PVC, d’une salle de bain chez un particulier à 4\u00a0500\u00a0m² de sols dans un programme neuf."} />
          </p>
        </div>
        <div className="mt-20 lg:mt-34">
          <ClientLogos />
        </div>
      </section>

      <section id="chantiers" className="container-inset py-20 lg:py-28">
        <div className="mb-14 grid gap-6 md:grid-cols-[36%_1fr] md:gap-8 lg:mb-26">
          <h2 className="text-title">
            <RisingWords text="Nos chantiers" />
          </h2>
          <p className="max-w-[34em] text-intro md:pt-2">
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

      <section className="container-inset py-20 lg:py-34">
        <figure className="md:text-center">
          <blockquote className="mx-auto max-w-[20em] text-balance text-title font-[450]">« {testimonial.quote} »</blockquote>
          <figcaption className="mt-4 text-body text-muted">
            {testimonial.author}, {testimonial.role}
          </figcaption>
        </figure>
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
