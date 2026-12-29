import Image from "next/image";
import RisingWords from "@/components/RisingWords";
import { clients } from "@/data/projects";

/** Une bande de 15 logos dépasse la largeur d'un grand écran. Rendue deux fois, elle glisse de sa moitié et boucle. */
const COPIES = 3;
const strip = Array.from({ length: COPIES * 2 }, () => clients).flat();

export default function ClientLogos() {
  return (
    <div>
      <h3 className="container-inset text-display">
        <RisingWords text="Nous avons travaillé sur des chantiers de" />
      </h3>
      <div className="client-logos mt-10 overflow-hidden lg:mt-14">
        <ul className="flex w-max items-center">
          {strip.map(({ name, logo, height }, index) => {
            const isCopy = index >= clients.length;
            return (
              <li key={index} aria-hidden={isCopy || undefined} className="shrink-0 px-8 lg:px-[5vw]">
                <Image src={logo} alt={isCopy ? "" : name} style={{ height, width: "auto" }} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
