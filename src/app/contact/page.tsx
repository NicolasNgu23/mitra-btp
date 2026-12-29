import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { company } from "@/data/site";

export const metadata: Metadata = {
  title: "Demander un devis",
  description: "Décrivez vos travaux de carrelage, de faïence ou de sols PVC à Mitra BTP pour recevoir un devis.",
};

export default function ContactPage() {
  return (
    <main className="container-page grid gap-8 py-12 lg:grid-cols-2 lg:gap-12 lg:py-20">
      <div>
        <h1 className="text-title">Demander un devis</h1>
        <p className="mt-2 max-w-[48ch] text-body text-muted">
          Indiquez la pièce, la surface en m² et le revêtement voulu. Plus la description est précise, plus le devis le
          sera.
        </p>
        {(company.phone || company.email) && (
          <ul className="mt-8 text-body font-medium">
            {company.phone && (
              <li>
                <a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className="flex h-10 items-center text-accent">
                  {company.phone}
                </a>
              </li>
            )}
            {company.email && (
              <li>
                <a href={`mailto:${company.email}`} className="flex h-10 items-center text-accent">
                  {company.email}
                </a>
              </li>
            )}
          </ul>
        )}
      </div>
      <ContactForm />
    </main>
  );
}
