import { useEffect, useRef, useState } from "react";

/** Passe à vrai une seule fois, quand l'élément entre dans l'écran. */
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Un élément déjà dépassé (ancre, retour arrière) s'affiche aussi.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        setIsInView(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isInView };
}
