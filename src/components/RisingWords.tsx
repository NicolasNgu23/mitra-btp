"use client";

import { useInView } from "@/lib/useInView";

/** Les mots montent l'un après l'autre à l'arrivée du texte dans l'écran. */
export default function RisingWords({ text }: { text: string }) {
  const { ref, isInView } = useInView<HTMLSpanElement>();

  const words = text.split(" ");
  // Un long texte est en place en une seconde au plus tard après son premier mot.
  const step = Math.min(60, 1000 / words.length);

  return (
    <span ref={ref} data-in-view={isInView}>
      {words.map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          <span className="rising-word">
            <span style={{ transitionDelay: `${Math.round(index * step)}ms` }}>{word}</span>
          </span>
        </span>
      ))}
    </span>
  );
}
