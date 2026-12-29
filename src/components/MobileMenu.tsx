"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ButtonLink from "@/components/ButtonLink";
import Modal from "@/components/Modal";
import { navigation } from "@/data/site";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Ouvrir le menu"
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
        className="press -mr-2 grid size-10 place-items-center rounded-lg hover:bg-current/10"
      >
        <Menu size={20} strokeWidth={1.5} aria-hidden />
      </button>
      {isOpen && (
        <Modal label="Menu" onClose={close} className="mx-auto mt-2 mb-auto w-[calc(100vw-16px)] max-w-none">
          <nav aria-label="Menu" className="flex flex-col p-4" onClick={close}>
            {navigation.map(({ label, href }) => (
              <Link key={href} href={href} className="flex h-12 items-center text-heading">
                {label}
              </Link>
            ))}
            <div className="mt-4 grid">
              <ButtonLink href="/contact">Demander un devis</ButtonLink>
            </div>
          </nav>
        </Modal>
      )}
    </div>
  );
}
