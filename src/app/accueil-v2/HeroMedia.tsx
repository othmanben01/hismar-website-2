"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./accueil-v2.module.css";

/**
 * Hero rapide : l'image s'affiche tout de suite (optimisée, prioritaire),
 * la vidéo ne se charge qu'après le chargement complet de la page.
 * Pas de lecture auto si le visiteur a activé l'économie de données ou réduit les animations.
 * Un bouton « Regarder la vidéo » montre clairement qu'il s'agit d'une vidéo (et active le son).
 */
export function HeroMedia({ poster, video }: { poster: string; video?: string }) {
  const [showVideo, setShowVideo] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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

  // Clic : relance la vidéo du début avec le son, ou coupe le son
  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) {
      // vidéo pas encore chargée : on la monte, elle démarre avec le son (onLoadedData)
      setSound(true);
      setShowVideo(true);
      return;
    }
    if (sound) {
      el.muted = true;
      setSound(false);
    } else {
      el.currentTime = 0;
      el.muted = false;
      el.play().catch(() => {});
      setSound(true);
    }
  };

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
          ref={videoRef}
          className={`${styles.heroVideo} ${playing ? styles.heroVideoOn : ""}`}
          src={video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Vidéo Hismar : menuiserie clé en main"
          onPlaying={() => setPlaying(true)}
          onLoadedData={(e) => {
            if (sound) {
              e.currentTarget.muted = false;
              e.currentTarget.play().catch(() => {});
            }
          }}
        />
      )}
      {video && (
        <button
          type="button"
          className={styles.videoBtn}
          onClick={toggleSound}
          aria-label={sound ? "Couper le son de la vidéo" : "Regarder la vidéo avec le son"}
        >
          <span className={styles.videoBtnIcon} aria-hidden="true">
            {sound ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                <path d="M17 9l4 6M21 9l-4 6" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </span>
          {sound ? "Couper le son" : "Regarder la vidéo"}
        </button>
      )}
    </>
  );
}
