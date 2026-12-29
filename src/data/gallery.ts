import type { StaticImageData } from "next/image";
import cuisine from "@/images/cuisine.jpg";
import grandFormat from "@/images/grand-format.jpg";
import hallRomainville from "@/images/hall-romainville.jpg";
import localTechnique from "@/images/local-technique.jpg";
import salleDeBain from "@/images/salle-de-bain.jpg";

export type GalleryPhoto = {
  image: StaticImageData;
  title: string;
  description: string;
  alt: string;
  /** Cadre en hauteur plutôt que carré. */
  isTall: boolean;
};

export const gallery: GalleryPhoto[] = [
  {
    image: hallRomainville,
    title: "Hall d’entrée à Romainville",
    description: "Carreaux grand format, chantier mené avec Paris Ouest Construction.",
    alt: "Sol de hall en grands carreaux gris foncé aux joints clairs",
    isTall: true,
  },
  {
    image: salleDeBain,
    title: "Salle de bain",
    description: "Fourniture et pose de la faïence autour de la baignoire.",
    alt: "Baignoire blanche entourée de faïence beige, avec un mur du fond à motif",
    isTall: true,
  },
  {
    image: cuisine,
    title: "Cuisine",
    description: "Fourniture et pose de la faïence murale.",
    alt: "Angle de cuisine en travaux avec deux rangs de faïence blanche posés sur les murs",
    isTall: false,
  },
  {
    image: grandFormat,
    title: "Chez un particulier",
    description: "Carrelage grand format posé par-dessus l’ancien carrelage.",
    alt: "Grande pièce au sol carrelé en cours de pose, avec des croisillons rouges entre les carreaux",
    isTall: true,
  },
  {
    image: localTechnique,
    title: "Local à ordures ménagères",
    description: "Fourniture et pose d’un carrelage antidérapant.",
    alt: "Local vide au sol carrelé beige avec un siphon central et des murs en faïence noire",
    isTall: false,
  },
];
