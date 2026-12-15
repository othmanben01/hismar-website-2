"use client";

import { useState, FormEvent } from "react";
import styles from "./accueil-v2.module.css";
import { trackConversion } from "@/utils/tracking";

const WHATSAPP_NUMBER = "212662177069";

const CHANTIERS = ["Nouvelle construction", "Rénovation"];
const BIENS = ["Villa", "Immeuble", "Appartement", "Autre"];
const PRODUITS = ["Portes", "Placards", "Cuisines"];
const VILLES = ["Casablanca", "Dar Bouazza", "Bouskoura", "Mohammedia", "Bouznika", "Rabat", "Marrakech", "Autre ville"];
const SURFACES = ["Moins de 300 m²", "300 à 600 m²", "Plus de 600 m²"];
const DELAIS = ["Moins de 3 mois", "3 à 6 mois", "Plus tard"];

type Status = "idle" | "sending" | "sent" | "error";

function Chips({
  options,
  isOn,
  onPick,
}: {
  options: string[];
  isOn: (v: string) => boolean;
  onPick: (v: string) => void;
}) {
  return (
    <div className={styles.chips}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={isOn(o)}
          className={`${styles.chip} ${isOn(o) ? styles.chipOn : ""}`}
          onClick={() => onPick(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function LeadForm() {
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [chantier, setChantier] = useState<string | null>(null);
  const [bien, setBien] = useState<string | null>(null);
  const [produits, setProduits] = useState<string[]>([]);
  const [ville, setVille] = useState("Casablanca");
  const [surface, setSurface] = useState("");
  const [delai, setDelai] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const whatsappLink = () => {
    const lines = [
      "Bonjour Hismar,",
      "",
      `Nom : ${nom.trim()}`,
      `Tél : ${tel.trim()}`,
      `Chantier : ${chantier ?? "-"}`,
      `Bien : ${bien ?? "-"}`,
      produits.length ? `Besoin : ${produits.join(", ")}` : "",
      `Ville : ${ville}`,
      surface ? `Surface : ${surface}` : "",
      delai ? `Démarrage : ${delai}` : "",
    ].filter((l, i) => l !== "" || i === 1);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const toggleProduit = (p: string) =>
    setProduits((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!chantier || !bien) {
      setError("Merci de choisir le type de chantier et le type de bien.");
      return;
    }
    if (tel.replace(/\D/g, "").length < 9) {
      setError("Merci de vérifier votre numéro de téléphone.");
      return;
    }
    setError("");
    setStatus("sending");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: nom,
          phone_number: tel,
          construction_state: chantier,
          construction_type: bien,
          products: produits,
          city: ville,
          surface,
          start_delay: delai ?? "",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      // La conversion n'est comptée que si la demande est bien reçue
      trackConversion("form_submit", "Lead");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className={styles.formCard} role="status">
        <h3 className={styles.formTitle}>Merci, votre demande est bien reçue.</h3>
        <p className={styles.text}>
          Nous vous recontactons sous 48 h. Pour aller plus vite, envoyez-nous aussi votre demande sur WhatsApp.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.btnPrimary}
          onClick={() => trackConversion("contact_whatsapp")}
        >
          Continuer sur WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form className={styles.formCard} onSubmit={handleSubmit} noValidate={false}>
      <div className={styles.row2}>
        <label className={styles.label}>
          Nom complet *
          <input
            className={styles.input}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Votre nom"
            required
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />
        </label>
        <label className={styles.label}>
          Téléphone (WhatsApp) *
          <input
            className={styles.input}
            type="tel"
            name="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="06 00 00 00 00"
            required
            value={tel}
            onChange={(e) => setTel(e.target.value)}
          />
        </label>
      </div>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Type de chantier *</legend>
        <Chips options={CHANTIERS} isOn={(v) => chantier === v} onPick={(v) => { setChantier(v); setError(""); }} />
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Type de bien *</legend>
        <Chips options={BIENS} isOn={(v) => bien === v} onPick={(v) => { setBien(v); setError(""); }} />
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>
          Vous avez besoin de <span className={styles.light}>(facultatif, plusieurs choix)</span>
        </legend>
        <Chips options={PRODUITS} isOn={(v) => produits.includes(v)} onPick={toggleProduit} />
      </fieldset>

      <div className={styles.row2}>
        <label className={styles.label}>
          Ville du projet
          <select
            className={styles.input}
            name="city"
            autoComplete="address-level2"
            value={ville}
            onChange={(e) => setVille(e.target.value)}
          >
            {VILLES.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label className={styles.label}>
          Surface de la villa
          <select className={styles.input} name="surface" value={surface} onChange={(e) => setSurface(e.target.value)}>
            <option value="">Choisir…</option>
            {SURFACES.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Quand souhaitez-vous commencer ?</legend>
        <Chips options={DELAIS} isOn={(v) => delai === v} onPick={(v) => setDelai(delai === v ? null : v)} />
      </fieldset>

      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className={styles.error}>
          L&apos;envoi n&apos;a pas fonctionné.{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            Envoyez-nous votre demande sur WhatsApp
          </a>
          .
        </p>
      )}

      <button type="submit" className={styles.btnPrimary} disabled={status === "sending"}>
        {status === "sending" ? "Envoi en cours…" : "Recevoir mon devis gratuit"}
      </button>
      <p className={styles.small}>* obligatoire · Vos informations restent confidentielles.</p>
    </form>
  );
}
