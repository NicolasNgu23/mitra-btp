"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";

type ModalProps = {
  label: string;
  onClose: () => void;
  onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void;
  className?: string;
  children: ReactNode;
};

/** Le `<dialog>` natif gère Échap, le focus piégé et le retour du focus sur le bouton d'origine. */
export default function Modal({ label, onClose, onKeyDown, className = "", children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    // Sans cela, le navigateur vise le premier lien et l'encadre, même après un toucher.
    dialog?.focus();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      tabIndex={-1}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className={`modal rounded-2xl bg-surface text-ink outline-none ${className}`}
    >
      <div className="relative">
        {children}
        <button
          type="button"
          aria-label="Fermer"
          onClick={() => dialogRef.current?.close()}
          className="press absolute top-2 right-2 grid size-10 place-items-center rounded-lg bg-surface text-ink hover:bg-page"
        >
          <X size={16} strokeWidth={1.5} aria-hidden />
        </button>
      </div>
    </dialog>
  );
}
