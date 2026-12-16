"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./accueil-v2.module.css";

/**
 * Hero rapide : l'image s'affiche tout de suite (optimisée, prioritaire),
 * la vidéo ne se charge qu'après le chargement complet de la page.
 * Pas de vidéo si le visiteur a activé l'économie de données ou réduit les animations.
 */
export function HeroMedia({ poster, video }: { poster: string; video?: string }) {
  const [showVideo, setShowVideo] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!video) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setShowVideo(true), { timeout: 2000 });
      } else {
        timerId = setTimeout(() => setShowVideo(true), 500);
      }
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      window.removeEventListener("load", start);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, [video]);

  return (
    <>
      <Image
        src={poster}
        alt="Menuiserie Hismar dans une villa"
        fill
        preload
        fetchPriority="high"
        quality={60}
        sizes="(min-width: 960px) 560px, (min-width: 701px) calc(100vw - 48px), calc(100vw - 40px)"
        className={styles.cover}
      />
      {showVideo && video && (
        <video
          className={`${styles.heroVideo} ${playing ? styles.heroVideoOn : ""}`}
          src={video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
        />
      )}
    </>
  );
}
