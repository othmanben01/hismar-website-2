import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DRESSING_DAR_BOUAZZA as project } from "@/content/dressing-dar-bouazza";
import { garamond, lato } from "../../accueil-v2/fonts";
import { SiteFooter, SiteHeader } from "../../accueil-v2/SiteChrome";
import styles from "../../accueil-v2/accueil-v2.module.css";
import projectStyles from "./project.module.css";

export const metadata: Metadata = {
  title: "Dressing sur mesure à Dar Bouazza | Hismar Menuiserie",
  description: project.description,
  alternates: { canonical: project.href },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: "Hismar Menuiserie",
    url: project.href,
    title: project.title,
    description: project.description,
    images: [{ url: project.photos[0].src, alt: project.photos[0].alt }],
  },
};

const menu = [
  { href: "/placards", label: "Placards et dressings" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/placards#devis", label: "Devis gratuit" },
];

export default function DressingDarBouazzaPage() {
  return (
    <div className={`${garamond.variable} ${lato.variable} ${styles.page}`}>
      <SiteHeader menu={menu} />
      <main>
        <section className={styles.cream}>
          <div className={`${styles.wrap} ${projectStyles.hero}`}>
            <div className={styles.heroText}>
              <h1 className={styles.h1}>{project.title}</h1>
              <p className={styles.lede}>
                Dans cette villa de Dar Bouazza, les façades du dressing épousent l’angle de la pièce et
                montent du sol au plafond. Les portes fermées dessinent un habillage continu. Derrière elles,
                les penderies et les étagères exploitent l’angle.
              </p>
              <div className={styles.actions}>
                <Link href="/placards#devis" className={styles.btnPrimary}>Demander un devis gratuit</Link>
                <a href="#video" className={styles.btnOutline}>Voir la vidéo</a>
              </div>
            </div>
            <div className={projectStyles.photos}>
              {project.photos.map((photo, index) => (
                <figure key={photo.src}>
                  <Image src={photo.src} alt={photo.alt} width={280} height={498} preload={index === 0} />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section id="video">
          <div className={`${styles.wrap} ${styles.blockSm} ${projectStyles.videoSection}`}>
            <div className={styles.heroText}>
              <h2 className={styles.h2}>La réalisation en vidéo</h2>
              <Link href="/placards">Découvrir nos placards et dressings sur mesure</Link>
            </div>
            <video
              aria-label="Visite du dressing affleurant à Dar Bouazza"
              src={project.video}
              poster={project.photos[0].src}
              preload="none"
              playsInline
              controls
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
