"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./accueil-v2.module.css";

export type ProjetCarte = { id: string; title?: string; image: string; video?: string };

// Réalisations en carrousel : glisser sur mobile, flèches sur ordinateur.
// Les vidéos affichent une icône ▶ et se lisent dans la carte au toucher.
export function ProjetsCarousel({ projets }: { projets: ProjetCarte[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [enLecture, setEnLecture] = useState<string | null>(null);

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
          <figure key={p.id} className={styles.projet}>
            <div className={styles.projetImg}>
              {enLecture === p.id && p.video ? (
                <video src={p.video} poster={p.image} controls autoPlay playsInline className={styles.projetVideo} />
              ) : (
                <>
                  <Image
                    src={p.image}
                    alt={p.title || "Réalisation Hismar"}
                    fill
                    sizes="(min-width: 960px) 300px, (min-width: 701px) 40vw, 72vw"
                    style={{ objectFit: "contain" }}
                  />
                  {p.video && (
                    <button
                      type="button"
                      className={styles.playBtn}
                      onClick={() => setEnLecture(p.id)}
                      aria-label={`Lire la vidéo : ${p.title || "réalisation Hismar"}`}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  )}
                </>
              )}
            </div>
            {p.title && <figcaption className={styles.projetTitre}>{p.title}</figcaption>}
          </figure>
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
