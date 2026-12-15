"use client";

import { useState } from "react";
import styles from "./accueil-v2.module.css";

type Item = { href: string; label: string };

export function MobileMenu({ items, whatsapp }: { items: Item[]; whatsapp: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className={styles.mobileMenu}>
      <button
        type="button"
        className={styles.burger}
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOpen(!open)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>
      {open && (
        <nav id="menu-mobile" className={styles.mobilePanel}>
          {items.map((i) => (
            <a key={i.href} href={i.href} onClick={close}>
              {i.label}
            </a>
          ))}
          <a href={whatsapp} className={styles.btnPrimary} onClick={close}>
            WhatsApp
          </a>
        </nav>
      )}
    </div>
  );
}
