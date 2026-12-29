"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import GalleryCard from "@/components/GalleryCard";
import Modal from "@/components/Modal";
import { gallery } from "@/data/gallery";

const arrowButton =
  "press grid size-10 shrink-0 place-items-center rounded-lg shadow-ring hover:shadow-ring-strong";

const columns = [0, 1].map((column) => gallery.filter((_, index) => index % 2 === column));

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openPhoto = openIndex === null ? null : gallery[openIndex];

  const move = (step: number) =>
    setOpenIndex((index) => (index === null ? null : (index + step + gallery.length) % gallery.length));

  return (
    <>
      {/* Deux colonnes décalées, comme « Selected work » de cuberto.com. */}
      <div className="grid gap-14 md:grid-cols-[repeat(2,minmax(0,500px))] md:justify-between md:gap-x-10 lg:gap-x-22">
        {columns.map((photos, column) => (
          <ul key={column} className={`grid auto-rows-min gap-14 md:gap-22 ${column === 1 ? "md:mt-34" : ""}`}>
            {photos.map((photo) => (
              <GalleryCard
                key={photo.title}
                photo={photo}
                onOpen={() => setOpenIndex(gallery.indexOf(photo))}
              />
            ))}
          </ul>
        ))}
      </div>

      {openPhoto && openIndex !== null && (
        <Modal
          label="Photos des réalisations"
          onClose={() => setOpenIndex(null)}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") move(1);
            if (event.key === "ArrowLeft") move(-1);
          }}
          className="m-auto w-[min(960px,calc(100vw-32px))] max-w-none overflow-hidden"
        >
          <div className="relative h-[min(64dvh,640px)] bg-[#12140f]">
            {gallery.map(({ image, title, alt }, index) => (
              <Image
                key={title}
                src={image}
                alt={index === openIndex ? alt : ""}
                fill
                sizes="(min-width: 992px) 960px, 100vw"
                loading="eager"
                className={`object-contain ${index === openIndex ? "" : "invisible"}`}
              />
            ))}
          </div>
          <div className="flex min-h-24 items-center gap-4 p-4">
            <div aria-live="polite" className="min-w-0 flex-1 text-body">
              <p className="text-ink">{openPhoto.title}</p>
              <p className="text-muted">{openPhoto.description}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" aria-label="Photo précédente" onClick={() => move(-1)} className={arrowButton}>
                <ChevronLeft size={16} strokeWidth={1.5} aria-hidden />
              </button>
              <button type="button" aria-label="Photo suivante" onClick={() => move(1)} className={arrowButton}>
                <ChevronRight size={16} strokeWidth={1.5} aria-hidden />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
