import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import MobileMenu from "@/components/MobileMenu";
import Wordmark from "@/components/Wordmark";
import { contactLink, navigation, site } from "@/data/site";

export default function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-10 w-full">
      <div className="container-page flex h-16 items-center justify-between gap-4 xl:grid xl:grid-cols-2 xl:gap-12">
        <Link href="/" aria-label={`${site.name}, accueil`} className="header-logo flex h-10 items-center justify-self-start rounded-lg">
          <span data-header-wordmark className="block w-40 lg:w-55 xl:w-70">
            <Wordmark className="block w-full" />
          </span>
        </Link>
        <nav aria-label="Principale" className="header-nav hidden items-center gap-8 lg:flex xl:justify-between">
          <div className="flex items-center gap-8">
            {navigation.map(({ label, href }) => (
              <Link key={href} href={href} className="flex h-10 items-center text-body transition-opacity hover:opacity-70">
                {label}
              </Link>
            ))}
          </div>
          {contactLink && <ButtonLink href={contactLink.href} size="medium">{contactLink.label}</ButtonLink>}
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
