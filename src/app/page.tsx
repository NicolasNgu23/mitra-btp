import ButtonLink from "@/components/ButtonLink";
import ClientLogos from "@/components/ClientLogos";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import ProjectList from "@/components/ProjectList";
import RisingWords from "@/components/RisingWords";
import { projects } from "@/data/projects";
import { contactLink, SITE_URL, site } from "@/data/site";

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
            <RisingWords text={"Nous posons du carrelage, de la faïence et des sols PVC, chez un particulier comme sur un programme de 146\u00a0studios."} />
          </p>
        </div>
        <div className="mt-16 lg:mt-20">
          <ClientLogos />
        </div>
      </section>

      <section id="chantiers" className="container-inset py-20 lg:py-28">
        <div className="mb-14 grid gap-6 md:grid-cols-[36%_1fr] md:gap-8 lg:mb-26">
          <h2 className="text-title">
            <RisingWords text="Nos chantiers" />
          </h2>
          <p className="max-w-[34em] text-intro md:pt-2">
            <RisingWords text="Nous avons posé les sols de trois programmes de logements et réalisé deux chantiers d’électricité." />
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
          {contactLink && (
            <div className="mt-14 grid sm:justify-center lg:mt-26">
              <ButtonLink href={contactLink.href} variant="outline">
                {contactLink.label}
              </ButtonLink>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
