import { MoveRight } from "lucide-react";
import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import ContactForm from "@/components/ContactForm";
import FooterWordmark from "@/components/FooterWordmark";
import RisingWords from "@/components/RisingWords";
import { emailLink, navigation, phoneLink, quoteLink, site } from "@/data/site";

/** Reprise du pied de page de nemo-studio-one.vercel.app. Le formulaire n'existe que sur ordinateur, le menu du téléphone appelle ou écrit. */
export default function SiteFooter() {
  const pills = [
    { label: "Voir les chantiers", href: "/#chantiers" },
    { label: "Voir les réalisations", href: "/#realisations" },
  ];
  const contacts = [phoneLink, emailLink].filter((link) => link !== null);
  const invitation = "Un chantier à\u00a0prévoir\u00a0? Parlons-en.";

  return (
    <footer className="container-page flex min-h-svh flex-col justify-end pt-[20vh] pb-4 lg:pt-26">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-8 lg:justify-between">
          <h2 className="max-w-[12em] text-display">
            {quoteLink ? (
              <RisingWords text={invitation} />
            ) : (
              <>
                <span className="lg:hidden">
                  <RisingWords text={"Carrelage, faïence et sols\u00a0PVC."} />
                </span>
                <span className="max-lg:hidden">
                  <RisingWords text={invitation} />
                </span>
              </>
            )}
          </h2>
          <div className="grid gap-8">
            {contacts.length > 0 && (
              <ul aria-label="Coordonnées" className="grid justify-items-start gap-1 text-heading">
                {contacts.map(({ label, href }) => (
                  <li key={href} className="min-w-0 wrap-anywhere">
                    <a href={href} className="footer-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap gap-2">
              {quoteLink && (
                <div className="grid w-full sm:w-auto lg:hidden">
                  <ButtonLink href={quoteLink.href}>{quoteLink.label}</ButtonLink>
                </div>
              )}
              {pills.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="group press inline-flex h-12 items-center gap-4 rounded-full px-6 text-label ring-1 ring-ink/25 ring-inset hover:ring-ink"
                >
                  {label}
                  <MoveRight
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden
                    className="origin-left transition-transform duration-500 ease-out motion-safe:group-hover:scale-x-145"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div id="devis" className="max-lg:hidden">
          <ContactForm />
        </div>
      </div>

      <div className="mt-[12vh] lg:mt-20">
        <FooterWordmark />
      </div>

      <div className="mt-6 flex flex-col gap-3 text-small md:flex-row md:items-center md:justify-between">
        <p className="text-muted">
          © {new Date().getFullYear()} {site.name} · Île-de-France
        </p>
        <nav aria-label="Pied de page" className="flex flex-wrap gap-x-5">
          {[...navigation, { label: "Mentions légales", href: "/mentions-legales" }].map(({ label, href }) => (
            <Link key={href} href={href} className="footer-link">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
