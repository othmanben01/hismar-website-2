import Image from "next/image";
import Link from "next/link";
import { garamond, lato } from "./fonts";
import { SiteHeader, SiteFooter, WHATSAPP } from "./SiteChrome";
import { getRealizationsData, getCategoriesData } from "@/lib/api";
import { RealisationsGallery } from "@/components/Sections/RealisationsGallery";
import { LeadForm } from "./LeadForm";
import { HeroMedia } from "./HeroMedia";
import styles from "./accueil-v2.module.css";

// Données « entreprise locale » lues par Google (adresse, téléphone, zone d'intervention)
const LOCAL_BUSINESS = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Hismar Menuiserie",
  description:
    "Menuiserie bois sur mesure depuis 1968 : portes, placards, dressings et cuisines clé en main pour villas neuves. Fabriqué à Casablanca, posé partout au Maroc.",
  url: "https://www.hismarmenuiserie.ma",
  image: "https://www.hismarmenuiserie.ma/uploads/cover-hero.jpg",
  telephone: "+212662177069",
  email: "hismar.menuiserie.1968@gmail.com",
  foundingDate: "1968",
  address: {
    "@type": "PostalAddress",
    streetAddress: "48 Rue 10, Bd du Fouarat",
    addressLocality: "Casablanca",
    postalCode: "20020",
    addressCountry: "MA",
  },
  areaServed: ["Casablanca", "Dar Bouazza", "Bouskoura", "Mohammedia", "Bouznika", "Rabat", "Maroc"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "13:00" },
  ],
  sameAs: ["https://www.instagram.com/hismarmenuiserie.ma"],
  knowsAbout: ["Menuiserie bois", "Portes sur mesure", "Placards et dressings", "Cuisines sur mesure"],
};


const PRODUITS = [
  { href: "/portes-entree", titre: "Portes d'entrée", texte: "Pivot ou battante, une entrée qui marque.", img: "/uploads/pe-hero.jpg" },
  { href: "/portes-interieures", titre: "Portes intérieures", texte: "Portes classiques ou invisibles, à fleur du chambranle.", img: "/uploads/pi-hero.jpg" },
  { href: "/placards", titre: "Placards & dressings", texte: "Pleine hauteur, quincaillerie Blum.", img: "/uploads/pl-hero.jpg" },
  { href: "/cuisines", titre: "Cuisines", texte: "Caissons, façades et plans de travail au choix.", img: "/uploads/cu-hero.jpg" },
];


// Nouvelle page d'accueil (utilisée sur / et /accueil-v2)
export async function HomeV2() {
  // Même source et même galerie que la page d'accueil actuelle
  const [projets, categories] = await Promise.all([getRealizationsData(), getCategoriesData()]);
  const hasProjets = Array.isArray(projets) && projets.length > 0;

  // Vidéo du hero : la réalisation « Hismar clé en main » ajoutée dans Kangaroo
  const norm = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  type Media = { title?: string; videoUrl?: string; video?: string; thumbnail?: string; image?: string };
  const heroProjet = hasProjets
    ? (projets as Media[]).find((p) => norm(p.title || "").includes("cle en main") && (p.videoUrl || p.video))
    : undefined;
  const heroVideo = heroProjet ? heroProjet.videoUrl || heroProjet.video : undefined;
  const heroPoster = heroProjet?.thumbnail || heroProjet?.image || "/uploads/cover-hero.jpg";

  const menu = [
    { href: "#produits", label: "Produits" },
    ...(hasProjets ? [{ href: "#realisations", label: "Réalisations" }] : []),
    { href: "#devis", label: "Devis gratuit" },
  ];

  return (
    <div className={`${garamond.variable} ${lato.variable} ${styles.page}`}>
      <SiteHeader menu={menu} logoHref="#top" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS) }}
      />
      <main>
      {/* HERO */}
      <section id="top" className={styles.cream}>
        <span id="accueil" className={styles.anchor} aria-hidden="true" />
        <div className={`${styles.wrap} ${styles.hero}`}>
          <div className={styles.heroText}>
            <h1 className={styles.eyebrow} style={{ textTransform: "uppercase" }}>Menuiserie bois sur mesure pour villas</h1>
            <p className={styles.h1}>1968. Le bois élevé au rang d&apos;art.</p>
            <p className={styles.lede}>
              Menuiserie bois sur mesure pour votre villa nouvellement construite : nous réalisons portes, placards et cuisines, clé en main.
              Conçus et fabriqués dans notre atelier de Casablanca, posés partout au Maroc.
            </p>
            <div className={styles.actions}>
              <a href="#devis" className={styles.btnPrimary}>Demander un devis gratuit</a>
              <a href={hasProjets ? "#realisations" : "#produits"} className={styles.btnOutline}>Découvrez nos réalisations</a>
            </div>
            <p className={styles.small}>Devis sur mesure · Réponse sous 48 h</p>
          </div>
          <div className={styles.heroImg}>
            <HeroMedia poster={heroPoster} video={heroVideo} />
          </div>
        </div>
      </section>

      {/* PRODUITS */}
      <section id="produits">
        <div className={`${styles.wrap} ${styles.block}`}>
          <p className={styles.eyebrow}>NOS PRODUITS</p>
          <h2 className={styles.h2}>Menuiserie bois : tout le bois de votre villa, d&apos;un seul atelier.</h2>
          <div className={styles.grid4}>
            {PRODUITS.map((p) => (
              <Link key={p.href} href={p.href} className={styles.card}>
                <div className={styles.cardImg}>
                  <Image src={p.img} alt={p.titre} fill sizes="(min-width: 701px) 280px, 72vw" className={styles.cover} />
                </div>
                <h3 className={styles.h3}>{p.titre}</h3>
                <p className={styles.text}>{p.texte}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* POURQUOI */}
      <section id="pourquoi" className={styles.cream}>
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
            <p className={styles.text}>Plans 2D et 3D offerts pour les cuisines, placards et dressings.</p>
          </div>
        </div>
      </section>

      {/* REALISATIONS — même galerie que l'accueil actuel */}
      {hasProjets && (
        <section id="realisations" className={styles.realisations}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>RÉALISATIONS</p>
            <h2 className={styles.h2}>Découvrez nos derniers projets</h2>
          </div>
          <RealisationsGallery initialProjects={projets} initialCategories={categories} imageFit="contain" />
        </section>
      )}

      {/* PROCESSUS */}
      <section id="processus" className={styles.cream}>
        <div className={`${styles.wrap} ${styles.blockSm}`}>
          <h2 className={styles.h2}>Simple, en 3 étapes</h2>
          <div className={styles.grid3}>
            {[
              ["1", "Vous nous contactez", "Formulaire ou WhatsApp, en 1 minute."],
              ["2", "Prise de mesures et devis", "Visite et validation des dimensions et finitions."],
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
        <span id="contact" className={styles.anchor} aria-hidden="true" />
        <div className={`${styles.wrap} ${styles.devis}`}>
          <div className={styles.devisText}>
            <p className={styles.eyebrow}>DEVIS GRATUIT</p>
            <h2 className={styles.h2}>Parlons de votre villa</h2>
            <p className={styles.lede}>Quelques clics suffisent. Nous vous recontactons sous 48 h.</p>
            <div className={styles.devisImg}>
              <Image src="/uploads/p2-photo.jpg" alt="Séjour de villa avec habillage bois Hismar" fill sizes="(min-width: 960px) 480px, 100vw" className={styles.cover} />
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

      </main>

      <SiteFooter />
    </div>
  );
}
