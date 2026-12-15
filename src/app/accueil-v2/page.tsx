import type { Metadata } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import { getRealizationsData } from "@/lib/api";
import { LeadForm } from "./LeadForm";
import { MobileMenu } from "./MobileMenu";
import styles from "./accueil-v2.module.css";

// Polices de la charte, hébergées dans le projet (licence SIL OFL 1.1)
const garamond = localFont({
  src: [
    { path: "./fonts/eb-garamond-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/eb-garamond-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/eb-garamond-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-serif",
  display: "swap",
});
const lato = localFont({
  src: [
    { path: "./fonts/lato-latin-300-normal.woff2", weight: "300" },
    { path: "./fonts/lato-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/lato-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Hismar — Menuiserie clé en main pour villas neuves · Casablanca",
  description:
    "Hismar Menuiserie, Casablanca depuis 1968. Menuiserie clé en main pour villas nouvellement construites : portes, placards et cuisines sur mesure. Plans 2D & 3D offerts.",
  robots: "noindex, nofollow", // page de test : pas d'indexation Google
};

const WHATSAPP = "https://wa.me/212662177069";

const PRODUITS = [
  { titre: "Portes d'entrée", texte: "Pivot ou battante, une entrée qui marque.", img: "/uploads/pe-hero.jpg" },
  { titre: "Portes intérieures", texte: "Classiques ou invisibles, affleurantes au mur.", img: "/uploads/pi-hero.jpg" },
  { titre: "Placards & dressings", texte: "Pleine hauteur, quincaillerie Blum.", img: "/uploads/pl-hero.jpg" },
  { titre: "Cuisines", texte: "Îlots et façades bois, pensés au millimètre.", img: "/uploads/cu-hero.jpg" },
];

type Projet = { id: string; title?: string; image?: string; thumbnail?: string; position?: number };

export default async function AccueilV2() {
  const all: Projet[] = await getRealizationsData();
  const projets = (Array.isArray(all) ? all : [])
    .filter((p) => p.image || p.thumbnail)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .slice(0, 6);

  const menu = [
    { href: "#produits", label: "Produits" },
    ...(projets.length > 0 ? [{ href: "#realisations", label: "Réalisations" }] : []),
    { href: "#devis", label: "Devis gratuit" },
  ];

  return (
    <div className={`${garamond.variable} ${lato.variable} ${styles.page}`}>
      {/* NAV */}
      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.nav}`}>
          <a href="#top" className={styles.logo}>
            <span className={styles.logoName}>HISMAR</span>
            <span className={styles.logoYear}>DEPUIS 1968</span>
          </a>
          <nav className={styles.menu}>
            {menu.map((m) => (
              <a key={m.href} href={m.href}>{m.label}</a>
            ))}
          </nav>
          <a href={WHATSAPP} className={`${styles.btnSmall} ${styles.desktopOnly}`}>WhatsApp</a>
          <MobileMenu items={menu} whatsapp={WHATSAPP} />
        </div>
      </header>

      {/* HERO */}
      <section id="top" className={styles.cream}>
        <div className={`${styles.wrap} ${styles.hero}`}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>MENUISERIE CLÉ EN MAIN · VILLAS NEUVES</p>
            <h1 className={styles.h1}>1968. Le bois élevé au rang d&apos;art.</h1>
            <p className={styles.lede}>
              Nous réalisons toute la menuiserie de votre villa nouvellement construite : portes, placards et cuisines.
              Conçus et fabriqués dans notre atelier de Casablanca, posés partout au Maroc.
            </p>
            <div className={styles.actions}>
              <a href="#devis" className={styles.btnPrimary}>Demander un devis gratuit</a>
              <a href={WHATSAPP} className={styles.btnOutline}>Écrire sur WhatsApp</a>
            </div>
            <p className={styles.small}>Plans 2D &amp; 3D offerts · Réponse sous 48 h</p>
          </div>
          <div className={styles.heroImg}>
            <Image
              src="/uploads/cover-hero.jpg"
              alt="Intérieur de villa en bois sur mesure Hismar"
              fill
              preload
              sizes="(max-width: 900px) 100vw, 560px"
              className={styles.cover}
            />
          </div>
        </div>
      </section>

      {/* PRODUITS */}
      <section id="produits">
        <div className={`${styles.wrap} ${styles.block}`}>
          <p className={styles.eyebrow}>NOS PRODUITS</p>
          <h2 className={styles.h2}>Tout le bois de votre villa, d&apos;un seul atelier.</h2>
          <div className={styles.grid4}>
            {PRODUITS.map((p) => (
              <a key={p.titre} href="#devis" className={styles.card}>
                <div className={styles.cardImg}>
                  <Image src={p.img} alt={p.titre} fill sizes="(max-width: 600px) 100vw, 280px" className={styles.cover} />
                </div>
                <h3 className={styles.h3}>{p.titre}</h3>
                <p className={styles.text}>{p.texte}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* POURQUOI */}
      <section className={styles.cream}>
        <div className={`${styles.wrap} ${styles.grid3} ${styles.blockSm}`}>
          <div className={styles.stat}>
            <span className={styles.statNum}>58 ans</span>
            <p className={styles.text}>de savoir-faire familial, depuis 1968, dans un atelier de 1 000 m² à Casablanca.</p>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>E1</span>
            <p className={styles.text}>Bois européen certifié et machines italiennes, pour des finitions qui durent.</p>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>3D</span>
            <p className={styles.text}>Plans 2D et 3D offerts : vous voyez votre projet avant la fabrication.</p>
          </div>
        </div>
      </section>

      {/* REALISATIONS */}
      {projets.length > 0 && (
        <section id="realisations">
          <div className={`${styles.wrap} ${styles.block}`}>
            <p className={styles.eyebrow}>RÉALISATIONS</p>
            <h2 className={styles.h2}>Quelques villas récentes</h2>
            <div className={styles.grid3}>
              {projets.map((p) => (
                <div key={p.id} className={styles.galleryImg}>
                  <Image
                    src={(p.image || p.thumbnail) as string}
                    alt={p.title || "Réalisation Hismar"}
                    fill
                    sizes="(max-width: 600px) 100vw, 380px"
                    className={styles.cover}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROCESSUS */}
      <section className={styles.cream}>
        <div className={`${styles.wrap} ${styles.blockSm}`}>
          <h2 className={styles.h2}>Simple, en 3 étapes</h2>
          <div className={styles.grid3}>
            {[
              ["1", "Vous nous contactez", "Formulaire ou WhatsApp, en 1 minute."],
              ["2", "Plan 3D et devis", "Visite, prise de mesures et plan offert."],
              ["3", "Fabrication et pose", "Dans notre atelier, posé par nos équipes."],
            ].map(([n, t, d]) => (
              <div key={n} className={styles.step}>
                <span className={styles.stepNum}>{n}</span>
                <div>
                  <h3 className={styles.stepTitle}>{t}</h3>
                  <p className={styles.text}>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVIS */}
      <section id="devis">
        <div className={`${styles.wrap} ${styles.devis}`}>
          <div className={styles.devisText}>
            <p className={styles.eyebrow}>DEVIS GRATUIT</p>
            <h2 className={styles.h2}>Parlons de votre villa</h2>
            <p className={styles.lede}>Quelques clics suffisent. Nous vous recontactons sous 48 h.</p>
            <div className={styles.devisImg}>
              <Image src="/uploads/p2-photo.jpg" alt="Séjour de villa avec habillage bois Hismar" fill sizes="(max-width: 900px) 100vw, 480px" className={styles.cover} />
            </div>
            <p className={styles.text}>
              Vous préférez écrire ?<br />
              <a href={WHATSAPP} className={styles.strong}>WhatsApp : 06 62 17 70 69</a>
              <br />
              <a href="mailto:hismar.menuiserie.1968@gmail.com">hismar.menuiserie.1968@gmail.com</a>
            </p>
          </div>
          <LeadForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.footerInner}`}>
          <div>
            <span className={styles.logoName}>HISMAR</span>
            <p className={styles.tagline}>1968. Le bois élevé au rang d&apos;art.</p>
          </div>
          <div className={styles.footerLinks}>
            <span>48 Rue 10, Bd du Fouarat, Casablanca</span>
            <a href="tel:+212662177069">06 62 17 70 69</a>
            <a href="mailto:hismar.menuiserie.1968@gmail.com">hismar.menuiserie.1968@gmail.com</a>
            <a href="https://www.instagram.com/hismarmenuiserie.ma">@hismarmenuiserie.ma</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
