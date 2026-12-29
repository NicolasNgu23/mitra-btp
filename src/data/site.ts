export const SITE_URL = "https://mitra-btp.com";

export const site = {
  name: "Mitra BTP",
  title: "Mitra BTP, pose de carrelage et sols en Île-de-France",
  description:
    "Pose de carrelage, faïence et sols PVC en Île-de-France. Entreprise familiale depuis 25 ans. Demandez un devis.",
};

/** Un champ à `null` n'est pas encore confirmé par l'entreprise et ne s'affiche pas sur le site. */
export const company: {
  phone: string | null;
  email: string | null;
  legalName: string | null;
  legalForm: string | null;
  capital: string | null;
  address: string | null;
  siren: string | null;
  registry: string | null;
  vatNumber: string | null;
  publicationDirector: string | null;
  insurance: string | null;
} = {
  phone: null,
  email: null,
  legalName: null,
  legalForm: null,
  capital: null,
  address: null,
  siren: null,
  registry: null,
  vatNumber: null,
  publicationDirector: null,
  insurance: null,
};

export const isLegalNoticeComplete = Object.values(company).every((value) => value !== null);

export const navigation = [
  { label: "Réalisations", href: "/#realisations" },
  { label: "Chantiers", href: "/#chantiers" },
  { label: "L’entreprise", href: "/#entreprise" },
];
