"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import after from "@/images/hall-trappes-apres.jpg";
import during from "@/images/hall-trappes-pendant.jpg";

const sizes = "(min-width: 1024px) 560px, 100vw";

/**
 * Un curseur natif couvre toute la photo, ce qui donne le glisser, le toucher et les flèches du clavier.
 * Sa poignée fait 40 px : la séparation suit le centre de cette poignée, pas la valeur brute.
 */
export default function BeforeAfter() {
  const [position, setPosition] = useState<number | null>(null);
  const style = {
    ...(position !== null && { "--split": position }),
    "--edge": "calc(var(--split) * 1% + (20 - var(--split) * 0.4) * 1px)",
  } as CSSProperties;

  return (
    <figure>
      <div
        className={`relative aspect-square overflow-hidden rounded-2xl bg-ink/10 sm:aspect-[4/3] lg:aspect-auto lg:h-[clamp(480px,100dvh-200px,680px)] ${position === null ? "split-intro" : ""}`}
        style={style}
      >
        <Image
          src={after}
          alt="Le hall une fois tout le carrelage posé"
          fill
          sizes={sizes}
          loading="eager"
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ clipPath: "inset(0 calc(100% - var(--edge)) 0 0)" }}>
          <Image
            src={during}
            alt="Le hall pendant la pose, avec la colle peignée et les outils au sol"
            fill
            sizes={sizes}
            preload
            fetchPriority="high"
            className="object-cover"
          />
        </div>
        <span className="absolute top-4 left-4 rounded-lg bg-surface px-2 py-1 text-small">Pendant la pose</span>
        <span className="absolute top-4 right-4 rounded-lg bg-surface px-2 py-1 text-small">Après</span>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={position ?? 50}
          onChange={(event) => setPosition(event.target.valueAsNumber)}
          aria-label="Comparer le hall pendant et après la pose"
          aria-valuetext={`${position ?? 50} % de la photo prise pendant la pose`}
          className="split-range peer absolute inset-0 size-full"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white peer-focus-visible:[&>span]:outline-2"
          style={{ left: "var(--edge)" }}
        >
          <span className="absolute top-1/2 left-1/2 flex size-10 -translate-1/2 items-center justify-center rounded-full bg-white text-ink shadow-card outline-offset-2 outline-white">
            <ChevronLeft size={16} strokeWidth={1.5} className="-mr-1" />
            <ChevronRight size={16} strokeWidth={1.5} className="-ml-1" />
          </span>
        </div>
      </div>
      <figcaption className="mt-3 text-small text-muted">
        Hall d’entrée à Trappes, pour Nexity. Faites glisser pour comparer.
      </figcaption>
    </figure>
  );
}
