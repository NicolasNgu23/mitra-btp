import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import MobileMenu from "@/components/MobileMenu";
import { navigation, site } from "@/data/site";
import logo from "@/images/logo.png";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 bg-page/95 shadow-[0_1px_0_rgb(26_28_23/0.08)]">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name}, accueil`} className="flex items-center gap-2 rounded-lg">
          <Image src={logo} alt="" className="h-12 w-auto" loading="eager" />
          <span className="text-body font-medium">{site.name}</span>
        </Link>
        <nav aria-label="Principale" className="hidden items-center gap-6 md:flex">
          {navigation.map(({ label, href }) => (
            <Link key={href} href={href} className="flex h-10 items-center text-body text-muted transition-colors hover:text-ink">
              {label}
            </Link>
          ))}
          <ButtonLink href="/contact" size="medium">
            Demander un devis
          </ButtonLink>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
