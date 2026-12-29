"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Wordmark from "@/components/Wordmark";
import { elasticOut, shuffledOrder, toLinearEasing } from "@/lib/footerLetters";

const bounceEasing = toLinearEasing(elasticOut, 60);

/** Survolée, une lettre se réduit presque à rien puis revient en rebondissant. */
function bounce(letter: SVGPathElement) {
  if (letter.getAnimations().some((animation) => !(animation instanceof CSSTransition))) return;
  letter.animate(
    [
      { scale: 1, easing: "cubic-bezier(0.45, 0, 0.55, 1)" },
      { scale: 0.05, offset: 0.25, easing: bounceEasing },
      { scale: 1 },
    ],
    { duration: 2400 },
  );
}

/** Le logo sur toute la largeur. Ses lettres montent dans un ordre tiré au hasard, à chaque arrivée à l'écran. */
export default function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(-1);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const letters = element.querySelectorAll("path");
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
      if (entry.isIntersecting) return;
      const ranks = shuffledOrder(letters.length, Math.random);
      letters.forEach((letter, index) => {
        letter.style.transitionDelay = `${200 + ranks[index] * 30}ms`;
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Les lettres sont fines : on compare à leur cadre, le survol de leur seul tracé se raterait souvent.
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...event.currentTarget.querySelectorAll("path")];
    const hovered = letters.findIndex((letter) => {
      const { left, right } = letter.getBoundingClientRect();
      return event.clientX >= left && event.clientX <= right;
    });
    if (hovered !== -1 && hovered !== hoveredRef.current) bounce(letters[hovered]);
    hoveredRef.current = hovered;
  };

  return (
    <div
      ref={ref}
      data-in-view={isInView}
      className="footer-wordmark"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        hoveredRef.current = -1;
      }}
    >
      <Wordmark className="block w-full" />
    </div>
  );
}
