import { MoveRight } from "lucide-react";
import Link from "next/link";
import FooterWordmark from "@/components/FooterWordmark";
import RisingWords from "@/components/RisingWords";
import { company, contactLink, navigation, site } from "@/data/site";

/** Reprise du pied de page de nemo-studio-one.vercel.app. */
export default function SiteFooter() {
  const pills = [
    ...(contactLink ? [contactLink] : []),
    { label: "Voir les chantiers", href: "/#chantiers" },
    { label: "Voir les réalisations", href: "/#realisations" },
  ];
  const links = [
    ...(company.phone ? [{ label: company.phone, href: `tel:${company.phone.replace(/[^\d+]/g, "")}` }] : []),
    ...(company.email ? [{ label: company.email, href: `mailto:${company.email}` }] : []),
    { label: "Mentions légales", href: "/mentions-legales" },
  ];

  return (
    <footer className="container-page flex min-h-svh flex-col justify-end bg-night pt-[20vh] pb-4 text-white">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="max-w-[12em] text-display">
            <RisingWords text={contactLink ? "Un chantier à prévoir\u00a0? Parlons-en." : "Carrelage, faïence et sols\u00a0PVC."} />
          </h2>
          <div className="mt-8 flex flex-wrap gap-2">
            {pills.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="group press inline-flex h-12 items-center gap-4 rounded-full px-6 text-label ring-1 ring-white/30 ring-inset hover:ring-white focus-visible:outline-white"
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
        <ul className="grid gap-1 text-body md:mr-[8vw]">
          {links.map(({ label, href }) => (
            <li key={href} className="min-w-0 wrap-anywhere">
              <Link href={href} className="footer-link focus-visible:outline-white">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-[12vh]">
        <FooterWordmark />
      </div>

      <div className="mt-6 flex flex-col gap-3 text-small md:flex-row md:items-center md:justify-between">
        <p className="text-white/70">
          © {new Date().getFullYear()} {site.name} · Île-de-France
        </p>
        <nav aria-label="Pied de page" className="flex flex-wrap gap-x-5">
          {navigation.map(({ label, href }) => (
            <Link key={href} href={href} className="footer-link focus-visible:outline-white">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
