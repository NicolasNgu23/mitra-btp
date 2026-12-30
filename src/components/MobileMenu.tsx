"use client";

import { Mail, Menu, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ButtonLink from "@/components/ButtonLink";
import Modal from "@/components/Modal";
import Wordmark from "@/components/Wordmark";
import { emailLink, navigation, phoneLink, site } from "@/data/site";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  const contacts = [
    { link: phoneLink, Icon: Phone, action: "Appeler le ", pending: "Téléphone à venir" },
    { link: emailLink, Icon: Mail, action: "Écrire à ", pending: "Email à venir" },
  ];

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Ouvrir le menu"
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
        className="press -mr-2 grid size-10 place-items-center rounded-lg hover:bg-current/10"
      >
        <Menu size={24} strokeWidth={1.5} aria-hidden />
      </button>
      {isOpen && (
        <Modal label="Menu" onClose={close} isFullScreen>
          <div className="container-page flex min-h-dvh flex-col pb-8">
            <div className="flex h-16 shrink-0 items-center">
              <Link href="/" aria-label={`${site.name}, accueil`} onClick={close} className="flex h-10 items-center rounded-lg">
                <Wordmark className="block w-40" />
              </Link>
            </div>
            <nav aria-label="Menu" className="mb-auto flex flex-col gap-2 pt-6 pb-8" onClick={close}>
              {navigation.map(({ label, href }) => (
                <Link key={href} href={href} className="flex min-h-14 items-center text-display">
                  {label}
                </Link>
              ))}
            </nav>
            <div className="grid gap-6">
              <ul aria-label="Contact" className="grid gap-1">
                {contacts.map(({ link, Icon, action, pending }) => (
                  <li key={action} className="flex min-h-12 items-center text-body">
                    {link ? (
                      <a href={link.href} className="flex min-h-12 grow items-center gap-3">
                        <Icon size={16} strokeWidth={1.5} aria-hidden className="shrink-0" />
                        <span className="min-w-0 tracking-normal wrap-anywhere">
                          <span className="sr-only">{action}</span>
                          {link.label}
                        </span>
                      </a>
                    ) : (
                      <span className="flex items-center gap-3 text-muted">
                        <Icon size={16} strokeWidth={1.5} aria-hidden className="shrink-0" />
                        {pending}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <div className="grid" onClick={close}>
                <ButtonLink href="#devis">Demander un devis</ButtonLink>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
