"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";

type ModalProps = {
  label: string;
  onClose: () => void;
  onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void;
  className?: string;
  /** Occupe toute la page au lieu de flotter dessus. */
  isFullScreen?: boolean;
  children: ReactNode;
};

/** Le `<dialog>` natif gère Échap, le focus piégé et le retour du focus sur le bouton d'origine. */
export default function Modal({ label, onClose, onKeyDown, className = "", isFullScreen = false, children }: ModalProps) {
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
      className={`modal text-ink outline-none ${isFullScreen ? "modal-page m-0 h-dvh max-h-none w-full max-w-none bg-page" : "rounded-2xl bg-surface"} ${className}`}
    >
      <div className="relative">
        {children}
        <button
          type="button"
          aria-label="Fermer"
          onClick={() => dialogRef.current?.close()}
          className={`press absolute grid size-10 place-items-center rounded-lg text-ink ${isFullScreen ? "top-3 right-[calc(var(--page-margin)-8px)] hover:bg-idle" : "top-2 right-2 bg-surface hover:bg-page"}`}
        >
          <X size={isFullScreen ? 24 : 16} strokeWidth={1.5} aria-hidden />
        </button>
      </div>
    </dialog>
  );
}
