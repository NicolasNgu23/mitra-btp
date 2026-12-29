"use client";

import { Maximize2 } from "lucide-react";
import Image from "next/image";
import type { PointerEvent } from "react";
import type { GalleryPhoto } from "@/data/gallery";
import { useInView } from "@/lib/useInView";

type GalleryCardProps = {
  photo: GalleryPhoto;
  onOpen: () => void;
};

export default function GalleryCard({ photo, onOpen }: GalleryCardProps) {
  const { ref, isInView } = useInView<HTMLLIElement>();

  const followPointer = (event: PointerEvent<HTMLButtonElement>) => {
    const { left, top } = event.currentTarget.getBoundingClientRect();
    const badge = event.currentTarget.querySelector<HTMLElement>(".gallery-badge");
    if (badge) badge.style.translate = `${event.clientX - left}px ${event.clientY - top}px`;
  };

  return (
    <li ref={ref} data-in-view={isInView} className="gallery-card">
      <button
        type="button"
        onClick={onOpen}
        onPointerEnter={followPointer}
        onPointerMove={followPointer}
        className="group relative block w-full rounded-[18px] text-left focus-visible:outline-white"
      >
        <span className={`relative block overflow-hidden rounded-[18px] bg-white/10 ${photo.isTall ? "aspect-[20/27]" : "aspect-square"}`}>
          <Image
            src={photo.image}
            alt={photo.alt}
            fill
            sizes="(min-width: 1320px) 500px, (min-width: 768px) 40vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
          />
        </span>
        <span className="mt-5 block text-body md:mt-7">
          <span className="sr-only">Agrandir la photo, </span>
          {photo.title}
        </span>
        <span className="block text-body text-white/70">{photo.description}</span>
        <span aria-hidden className="gallery-badge pointer-events-none absolute top-0 left-0">
          <span className="grid size-16 -translate-1/2 place-items-center rounded-full bg-white text-ink">
            <Maximize2 size={16} strokeWidth={1.5} />
          </span>
        </span>
      </button>
    </li>
  );
}
