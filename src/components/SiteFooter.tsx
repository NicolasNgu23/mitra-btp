import Link from "next/link";
import { company, navigation, site } from "@/data/site";

export default function SiteFooter() {
  const links = [...navigation, { label: "Contact", href: "/contact" }, { label: "Mentions légales", href: "/mentions-legales" }];

  return (
    <footer className="container-page flex flex-col gap-4 py-8 text-body text-muted md:flex-row md:items-center md:justify-between">
      <p>
        {site.name}, carrelage et sols en Île-de-France
        {company.phone && (
          <>
            {" · "}
            <a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className="text-ink">
              {company.phone}
            </a>
          </>
        )}
      </p>
      <nav aria-label="Pied de page" className="flex flex-wrap gap-x-6">
        {links.map(({ label, href }) => (
          <Link key={href} href={href} className="flex h-8 items-center transition-colors hover:text-ink">
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
