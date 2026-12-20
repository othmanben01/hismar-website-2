"use client";

import { useRef } from "react";
import { ProjetCard, type ProjetCarte } from "./ProjetCard";
import styles from "./accueil-v2.module.css";

export type { ProjetCarte };

// Réalisations en carrousel : glisser sur mobile, flèches sur ordinateur.
export function ProjetsCarousel({ projets }: { projets: ProjetCarte[] }) {
  const track = useRef<HTMLDivElement>(null);

  const defiler = (sens: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const carte = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: sens * ((carte?.offsetWidth ?? 300) + 16), behavior: "smooth" });
  };

  return (
    <div className={styles.carousel}>
      <div ref={track} className={styles.carouselTrack}>
        {projets.map((p) => (
          <ProjetCard key={p.id} p={p} sizes="(min-width: 960px) 300px, (min-width: 701px) 40vw, 72vw" />
        ))}
      </div>
      {projets.length > 1 && (
        <div className={styles.carouselNav}>
          <button type="button" onClick={() => defiler(-1)} aria-label="Projets précédents">‹</button>
          <button type="button" onClick={() => defiler(1)} aria-label="Projets suivants">›</button>
        </div>
      )}
    </div>
  );
}
