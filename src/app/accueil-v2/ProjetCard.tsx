"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./accueil-v2.module.css";

export type ProjetCarte = { id: string; title?: string; sousTitre?: string; image: string; video?: string; lien?: string };

// Carte réalisation : photo entière ; pour une vidéo, bouton ▶ et lecture dans la carte.
export function ProjetCard({ p, sizes }: { p: ProjetCarte; sizes: string }) {
  const [enLecture, setEnLecture] = useState(false);
  return (
    <figure className={styles.projet}>
      <div className={styles.projetImg}>
        {enLecture && p.video ? (
          <video src={p.video} poster={p.image} controls autoPlay playsInline className={styles.projetVideo} />
        ) : (
          <>
            <Image src={p.image} alt={p.title || "Réalisation Hismar"} fill sizes={sizes} style={{ objectFit: "contain" }} />
            {p.video && (
              <button
                type="button"
                className={styles.playBtn}
                onClick={() => setEnLecture(true)}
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
      {(p.title || p.sousTitre || p.lien) && (
        <figcaption className={styles.projetLegende}>
          {p.title && <span className={styles.projetTitre}>{p.title}</span>}
          {p.sousTitre && <span className={styles.projetSous}>{p.sousTitre}</span>}
          {p.lien && (
            <Link href={p.lien} className={styles.projetLien}>
              Lire l’article →
            </Link>
          )}
        </figcaption>
      )}
    </figure>
  );
}
