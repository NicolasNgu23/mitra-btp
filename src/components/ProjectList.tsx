"use client";

import { useEffect, useRef, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/data/projects";
import { cardOpening } from "@/lib/cardOpening";

/**
 * Section « What we do » de cuberto.com : les cartes s'ouvrent une à une au défilement, et au toucher sur téléphone.
 * La hauteur de la liste dépliée est réservée, pour que rien ne bouge sous elle.
 */
export default function ProjectList({ projects }: { projects: Project[] }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [openCards, setOpenCards] = useState<ReadonlySet<number>>(new Set([0]));

  const toggle = (index: number) =>
    setOpenCards((current) => {
      const next = new Set(current);
      if (!next.delete(index)) next.add(index);
      return next;
    });

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const cards = [...frame.querySelectorAll<HTMLElement>(".project-card")];
    const isScrollDriven = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let places: { top: number; height: number }[] = [];

    const reset = () => {
      frame.style.height = "";
      for (const card of cards) {
        card.style.removeProperty("--opening");
        card.style.removeProperty("--panel-height");
      }
      places = [];
    };
    const update = () => {
      if (places.length === 0) return;
      const frameTop = frame.getBoundingClientRect().top;
      cards.forEach((card, index) => {
        if (index === 0) return;
        const { top, height } = places[index];
        card.style.setProperty("--opening", String(cardOpening({ top: frameTop + top, height }, window.innerHeight)));
      });
    };
    const measure = () => {
      reset();
      if (!isScrollDriven.matches) return;
      const frameTop = frame.getBoundingClientRect().top;
      places = cards.map((card) => {
        const { top, height } = card.getBoundingClientRect();
        return { top: top - frameTop, height };
      });
      const panelHeights = cards.map((card) => card.querySelector<HTMLElement>(".project-content")!.offsetHeight);
      frame.style.height = `${frame.offsetHeight}px`;
      cards.forEach((card, index) => card.style.setProperty("--panel-height", `${panelHeights[index]}px`));
      update();
    };

    measure();
    let width = window.innerWidth;
    const onResize = () => {
      // Sur téléphone, la barre d'adresse change la hauteur sans rien changer à la mise en page.
      if (window.innerWidth === width) return update();
      width = window.innerWidth;
      measure();
    };
    const onFocus = (event: FocusEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>(".project-card");
      const place = card && places[cards.indexOf(card)];
      if (!place) return;
      const bottom = frame.getBoundingClientRect().top + place.top + place.height;
      const hidden = bottom - 0.8 * window.innerHeight;
      if (hidden > 0) window.scrollBy({ top: hidden, behavior: "instant" });
    };
    document.fonts.ready.then(measure);
    isScrollDriven.addEventListener("change", measure);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", update, { passive: true });
    frame.addEventListener("focusin", onFocus);
    return () => {
      reset();
      isScrollDriven.removeEventListener("change", measure);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", update);
      frame.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <div ref={frameRef}>
      <ul className="grid gap-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            position={index + 1}
            isOpen={openCards.has(index)}
            onToggle={() => toggle(index)}
          />
        ))}
      </ul>
    </div>
  );
}
