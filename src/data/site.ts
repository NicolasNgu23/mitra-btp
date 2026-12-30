import { contactLinks } from "@/lib/contactLinks";

export const SITE_URL = "https://mitra-btp.com";

export const site = {
  name: "Mitra BTP",
  title: "Mitra BTP, pose de carrelage et sols en Île-de-France",
  description:
    "Mitra BTP pose du carrelage, de la faïence et des sols PVC en Île-de-France, chez les particuliers et dans les programmes neufs. Entreprise familiale depuis 25 ans.",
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

/** Ces liens apparaissent dès que le téléphone ou l'email est renseigné. */
export const { phoneLink, emailLink, quoteLink } = contactLinks(company);

export const isLegalNoticeComplete = Object.values(company).every((value) => value !== null);

export const navigation = [
  { label: "L’entreprise", href: "/#entreprise" },
  { label: "Chantiers", href: "/#chantiers" },
  { label: "Réalisations", href: "/#realisations" },
];
