import type { StaticImageData } from "next/image";
import clamart from "@/images/chantier-clamart.jpg";
import crespieres from "@/images/chantier-crespieres.jpg";
import parkings from "@/images/chantier-parkings.jpg";
import atland from "@/images/client-atland.png";
import bouygues from "@/images/client-bouygues-immobilier.png";
import nexity from "@/images/client-nexity.png";
import parisOuest from "@/images/client-paris-ouest.png";
import saemes from "@/images/client-saemes.png";
import hallRomainville from "@/images/hall-romainville.jpg";
import hallTrappes from "@/images/hall-trappes.jpg";

export type Project = {
  title: string;
  client: string;
  description: string;
  image: StaticImageData;
  alt: string;
  link: { label: string; href: string };
  surface?: { value: string; label: string };
};

export const projects: Project[] = [
  {
    title: "Trappes Focus",
    client: "Nexity",
    description: "Pose des sols durs de 79 logements, répartis dans 3 bâtiments.",
    surface: { value: "1 300 m²", label: "de carrelage" },
    image: hallTrappes,
    alt: "Sol du hall d’entrée de Trappes en grands carreaux gris",
    link: {
      label: "Voir le programme de Trappes",
      href: "https://www.nexity.fr/neuf/0038__35033_01",
    },
  },
  {
    title: "Crespières Château",
    client: "Atland Résidentiel",
    description: "Pose des sols durs de la résidence, dans les Yvelines.",
    surface: { value: "2 000 m²", label: "de carrelage" },
    image: crespieres,
    alt: "Résidence blanche de Crespières et son jardin, image du programme",
    link: {
      label: "Voir la résidence de Crespières",
      href: "https://www.atland-logement.fr/actualites/article/premiere-pierre-a-crespieres",
    },
  },
  {
    title: "Romainville Fareva",
    client: "Paris Ouest Construction",
    description:
      "Pose des sols de 146 studios et espaces de vie d’artistes.",
    surface: { value: "4 000 m²", label: "de PVC et 500 m² de carrelage" },
    image: hallRomainville,
    alt: "Sol du hall de Romainville en grands carreaux gris foncé aux joints clairs",
    link: {
      label: "Voir le quartier de Romainville",
      href: "https://www.ville-romainville.fr/1073-zac-de-l-horloge.htm",
    },
  },
  {
    title: "Parkings haussmanniens à Paris",
    client: "Saemes",
    description: "Rénovation des luminaires, de l’éclairage de sécurité et des barrières.",
    image: parkings,
    alt: "Entrée du parking Haussmann-Berri à Paris",
    link: {
      label: "Voir le parking Haussmann-Berri",
      href: "https://www.saemes.fr/fr/haussmann-berri-nouveau-parking-saemes",
    },
  },
  {
    title: "Quartier de la gare à Clamart",
    client: "Bouygues Immobilier",
    description: "Installation électrique complète d’un programme de 123 logements.",
    image: clamart,
    alt: "Immeubles du quartier de la gare à Clamart, image du programme",
    link: {
      label: "Voir le quartier de Clamart",
      href: "https://www.valleesud-amenagement.fr/projet/amenagement-du-quartier-gare-a-clamart/",
    },
  },
];

/** `height` équilibre à l'œil des logos de formats très différents. */
export const clients = [
  { name: "Nexity", logo: nexity, height: 32 },
  { name: "Atland", logo: atland, height: 40 },
  { name: "Paris Ouest Construction", logo: parisOuest, height: 52 },
  { name: "Saemes", logo: saemes, height: 48 },
  { name: "Bouygues Immobilier", logo: bouygues, height: 44 },
];
