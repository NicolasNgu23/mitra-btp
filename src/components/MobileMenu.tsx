"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ButtonLink from "@/components/ButtonLink";
import Modal from "@/components/Modal";
import { contactLink, navigation } from "@/data/site";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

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
        <Modal label="Menu" onClose={close} className="mx-auto mt-2 mb-auto w-[calc(100vw-16px)] max-w-none">
          <nav aria-label="Menu" className="flex flex-col p-4" onClick={close}>
            {navigation.map(({ label, href }) => (
              <Link key={href} href={href} className="flex h-14 items-center text-title">
                {label}
              </Link>
            ))}
            {contactLink && (
              <div className="mt-4 grid">
                <ButtonLink href={contactLink.href}>{contactLink.label}</ButtonLink>
              </div>
            )}
          </nav>
        </Modal>
      )}
    </div>
  );
}
