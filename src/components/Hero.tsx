"use client";

import Lenis from "lenis";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Wordmark from "@/components/Wordmark";
import photo from "@/images/sol-en-cours.jpg";
import { wordmarkAt } from "@/lib/wordmarkAt";

/**
 * Le logo géant rétrécit au défilement jusqu'à recouvrir celui de l'en-tête, qui prend alors sa place.
 * L'état est posé sur <html> pour que l'en-tête, hors de ce composant, change de logo et de couleur.
 */
export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const hero = heroRef.current;
    const wordmark = wordmarkRef.current;
    const headerWordmark = document.querySelector<HTMLElement>("[data-header-wordmark]");
    if (!hero || !wordmark || !headerWordmark) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let sizes = { fullWidth: 0, dockedWidth: 0, distance: 1, heroHeight: 0 };

    const update = () => {
      const { scale, isDocked } = wordmarkAt(window.scrollY, sizes);
      wordmark.style.transform = reducedMotion.matches ? "" : `scale(${scale})`;
      const isPast = window.scrollY > sizes.heroHeight - 64;
      root.dataset.hero = isPast ? "past" : isDocked ? "docked" : "top";
    };
    const measure = () => {
      sizes = {
        fullWidth: wordmark.offsetWidth,
        dockedWidth: headerWordmark.offsetWidth,
        distance: wordmark.offsetTop + wordmark.offsetHeight - (headerWordmark.offsetTop + headerWordmark.offsetHeight),
        heroHeight: hero.offsetHeight,
      };
      update();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(hero);
    observer.observe(headerWordmark);
    window.addEventListener("scroll", update, { passive: true });

    const lenis = reducedMotion.matches
      ? null
      : new Lenis({ lerp: 0.09, autoRaf: true, prevent: () => document.querySelector("dialog[open]") !== null });

    return () => {
      lenis?.destroy();
      observer.disconnect();
      window.removeEventListener("scroll", update);
      delete root.dataset.hero;
    };
  }, []);

  return (
    <section ref={heroRef} data-hero-section className="relative h-svh min-h-[480px] overflow-hidden">
      <div className="hero-media absolute inset-0 overflow-hidden">
        <div className="hero-photo absolute inset-0">
          <Image
            src={photo}
            alt="Sol en grands carreaux beiges en cours de pose, avec la colle peignée et les outils du carreleur"
            fill
            sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
            preload
            placeholder="blur"
            fetchPriority="high"
            className="object-cover object-[78%_50%] md:object-center"
          />
        </div>
        <div className="hero-shade absolute inset-0" />
      </div>
      <div className="container-page relative h-full">
        <h1 className="hero-title max-w-[17ch] pt-4 text-heading text-white md:max-w-none md:pt-20 lg:max-w-[14em] lg:pt-4 lg:text-title">
          Carreleurs et poseurs de sols en Île-de-France
        </h1>
      </div>
      <div ref={wordmarkRef} className="hero-wordmark absolute inset-x-(--page-margin) bottom-6 text-white md:bottom-10">
        <Wordmark className="block w-full" />
      </div>
    </section>
  );
}
