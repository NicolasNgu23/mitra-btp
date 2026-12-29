"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Modal from "@/components/Modal";
import { gallery } from "@/data/gallery";

const arrowButton =
  "press grid size-10 shrink-0 place-items-center rounded-lg shadow-ring hover:shadow-ring-strong";

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openPhoto = openIndex === null ? null : gallery[openIndex];

  const move = (step: number) =>
    setOpenIndex((index) => (index === null ? null : (index + step + gallery.length) % gallery.length));

  return (
    <>
      {/* Les photos se posent comme des carreaux, avec un joint de 4 px. */}
      <ul className="grid grid-cols-2 gap-1 overflow-hidden rounded-2xl md:grid-cols-3">
        {gallery.map(({ image, title, alt }, index) => (
          <li key={title} className={index === 0 ? "max-md:col-span-2 md:row-span-2" : ""}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Agrandir la photo, ${title}`}
              className={`group relative block size-full overflow-hidden bg-ink/10 -outline-offset-4 focus-visible:outline-white ${index === 0 ? "aspect-[4/3] md:aspect-auto md:min-h-full" : "aspect-square sm:aspect-[4/3]"}`}
            >
              <Image
                src={image}
                alt={alt}
                fill
                sizes={index === 0 ? "(min-width: 768px) 400px, 100vw" : "(min-width: 768px) 400px, 50vw"}
                className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent px-3 pt-12 pb-3 text-left text-body font-medium text-white md:px-4 md:pb-4">
                {title}
              </span>
            </button>
          </li>
        ))}
      </ul>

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
              <p className="font-medium">{openPhoto.title}</p>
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
