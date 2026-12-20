"use client";

import { useMemo, useState } from "react";
import { ProjetCard, type ProjetCarte } from "../accueil-v2/ProjetCard";
import styles from "../accueil-v2/accueil-v2.module.css";

type Item = ProjetCarte & { categorie?: string };

// Toutes les réalisations : filtres par catégorie + grille
export function RealisationsGrid({ projets, categories }: { projets: Item[]; categories: string[] }) {
  const [active, setActive] = useState("all");
  const filtres = [{ id: "all", label: "Toutes" }, ...categories.map((c) => ({ id: c, label: c }))];
  const visibles = useMemo(
    () => (active === "all" ? projets : projets.filter((p) => p.categorie === active)),
    [projets, active]
  );

  return (
    <div className={styles.realisationsListe}>
      {categories.length > 1 && (
        <div className={styles.filtres} role="group" aria-label="Filtrer les réalisations">
          {filtres.map((f) => (
            <button key={f.id} type="button" className={styles.filtre} aria-pressed={active === f.id} onClick={() => setActive(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
      )}
      <p className={styles.small} aria-live="polite">
        {visibles.length} réalisation{visibles.length > 1 ? "s" : ""}
      </p>
      <div className={styles.projetsGrille}>
        {visibles.map((p) => (
          <ProjetCard key={p.id} p={p} sizes="(min-width: 960px) 280px, (min-width: 701px) 30vw, 46vw" />
        ))}
      </div>
    </div>
  );
}
