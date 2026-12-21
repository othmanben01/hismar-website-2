import type { Metadata } from "next";
import Link from "next/link";
import { DRESSING_DAR_BOUAZZA } from "@/content/dressing-dar-bouazza";
import { getRealizationsData, getCategoriesData } from "@/lib/api";
import { garamond, lato } from "../accueil-v2/fonts";
import { SiteHeader, SiteFooter, WHATSAPP } from "../accueil-v2/SiteChrome";
import { RealisationsGrid } from "./RealisationsGrid";
import styles from "../accueil-v2/accueil-v2.module.css";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Nos Réalisations | Menuiserie Bois sur Mesure – Hismar Casablanca",
  description:
    "Portes d'entrée, portes intérieures, placards, dressings et cuisines réalisés par Hismar dans des villas à Casablanca et ses environs. Photos et vidéos de nos chantiers.",
  alternates: { canonical: "/realisations" },
  openGraph: { type: "website", locale: "fr_MA", siteName: "Hismar Menuiserie", url: "/realisations", images: [{ url: "/og-hismar.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Hismar Menuiserie — menuiserie bois sur mesure à Casablanca depuis 1968" }] },
};

type Projet = { id: string; title?: string; description?: string; category?: string; image?: string; thumbnail?: string; videoUrl?: string; video?: string; position?: number };
type Categorie = { name: string; position?: number };

export default async function RealisationsPage() {
  const [rawProjets, rawCategories] = await Promise.all([getRealizationsData(), getCategoriesData()]);
  const projets = ((Array.isArray(rawProjets) ? rawProjets : []) as Projet[])
    .filter((p) => p.thumbnail || p.image)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((p) => ({
      id: p.id,
      title: p.title,
      sousTitre: p.description,
      image: (p.thumbnail || p.image) as string,
      video: p.videoUrl || p.video || undefined,
      categorie: p.category,
      lien: undefined as string | undefined,
    }));

  // Article « Dressing Dar Bouazza » : lien « Lire l'article » sur la carte correspondante,
  // ou carte ajoutée en tête si elle n'existe pas dans la liste.
  const carteDarBouazza = projets.find((p) => /bouazza/i.test(`${p.title ?? ""} ${p.sousTitre ?? ""}`));
  if (carteDarBouazza) {
    carteDarBouazza.lien = DRESSING_DAR_BOUAZZA.href;
  } else {
    projets.unshift({
      id: "dressing-dar-bouazza",
      title: DRESSING_DAR_BOUAZZA.title,
      sousTitre: undefined,
      image: DRESSING_DAR_BOUAZZA.photos[0].src,
      video: DRESSING_DAR_BOUAZZA.video,
      categorie: undefined,
      lien: DRESSING_DAR_BOUAZZA.href,
    });
  }
  // uniquement les catégories qui ont des projets (sans « Uncategorized »)
  const categories = ((Array.isArray(rawCategories) ? rawCategories : []) as Categorie[])
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((c) => c.name)
    .filter((n) => n && !/^uncategori[sz]ed$/i.test(n) && projets.some((p) => p.categorie === n));

  const menu = [
    { href: "/#produits", label: "Produits" },
    { href: "/#devis", label: "Devis gratuit" },
  ];

  return (
    <div className={`${garamond.variable} ${lato.variable} ${styles.page}`}>
      <SiteHeader menu={menu} />
      <main>
        <section className={styles.cream}>
          <div className={`${styles.wrap} ${styles.block}`}>
            <nav aria-label="Fil d'Ariane" className={styles.breadcrumb}>
              <Link href="/">Accueil</Link> <span aria-hidden="true">›</span> <span>Réalisations</span>
            </nav>
            <p className={styles.eyebrow}>RÉALISATIONS</p>
            <h1 className={styles.h1}>Nos réalisations</h1>
            <p className={styles.lede}>
              Portes, placards, dressings et cuisines fabriqués dans notre atelier de Casablanca, et posés dans votre villa, où que vous soyez au Maroc.
            </p>
          </div>
        </section>

        <section>
          <div className={`${styles.wrap} ${styles.block}`}>
            {projets.length > 0 ? (
              <RealisationsGrid projets={projets} categories={categories} />
            ) : (
              <p className={styles.text}>Les réalisations seront bientôt affichées ici.</p>
            )}
          </div>
        </section>

        <section className={styles.cream}>
          <div className={`${styles.wrap} ${styles.block}`}>
            <h2 className={styles.h2}>Un projet pour votre villa ?</h2>
            <p className={styles.text}>Décrivez-nous votre projet, nous vous répondons sous 48 h.</p>
            <div className={styles.actions}>
              <Link href="/#devis" className={styles.btnPrimary}>Demander un devis gratuit</Link>
              <a href={WHATSAPP} className={styles.btnOutline}>Écrire sur WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
