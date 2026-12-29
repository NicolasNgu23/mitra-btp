"use client";

import { useInView } from "@/lib/useInView";

/** Les mots montent l'un après l'autre à l'arrivée du texte dans l'écran. */
export default function RisingWords({ text }: { text: string }) {
  const { ref, isInView } = useInView<HTMLSpanElement>();

  return (
    <span ref={ref} data-in-view={isInView}>
      {text.split(" ").map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          <span className="rising-word">
            <span style={{ transitionDelay: `${index * 60}ms` }}>{word}</span>
          </span>
        </span>
      ))}
    </span>
  );
}
