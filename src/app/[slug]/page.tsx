import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRealizationsData } from "@/lib/api";
import { SEO_PAGES, SEO_PAGE_BY_SLUG, labelFor, hrefFor, type SeoPage } from "@/content/seo-pages";
import { garamond, lato } from "../accueil-v2/fonts";
import { SiteHeader, SiteFooter, WHATSAPP } from "../accueil-v2/SiteChrome";
import { LeadForm } from "../accueil-v2/LeadForm";
import { DynamicRemarketing } from "@/components/UI";
import styles from "../accueil-v2/accueil-v2.module.css";

// Pages thèmes et villes (contenu dans src/content/seo-pages.ts)
export const revalidate = 60;
export const dynamicParams = false; // toute autre adresse → 404

export function generateStaticParams() {
  return SEO_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = SEO_PAGE_BY_SLUG[slug];
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      type: "website",
      locale: "fr_MA",
      siteName: "Hismar Menuiserie",
      title: page.title,
      description: page.description,
      images: [{ url: page.image.src, alt: page.image.alt }],
    },
  };
}

type Projet = { id: string; title?: string; description?: string; category?: string; image?: string; thumbnail?: string; position?: number };
const norm = (t = "") => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

async function projetsPour(page: SeoPage): Promise<Projet[]> {
  const all = (await getRealizationsData()) as Projet[];
  const list = (Array.isArray(all) ? all : [])
    .filter((p) => p.image || p.thumbnail)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  if (page.galleryKeywords.length === 0) return list.slice(0, 6);
  const keys = page.galleryKeywords.map(norm);
  return list.filter((p) => keys.some((k) => norm(`${p.title} ${p.description} ${p.category}`).includes(k))).slice(0, 6);
}

export default async function SeoPageView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = SEO_PAGE_BY_SLUG[slug];
  if (!page) notFound();

  const projets = await projetsPour(page);
  const menu = [
    { href: "/#produits", label: "Produits" },
    ...(projets.length ? [{ href: "#realisations", label: "Réalisations" }] : []),
    { href: "#devis", label: "Devis gratuit" },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hismarmenuiserie.ma/" },
        { "@type": "ListItem", position: 2, name: page.h1, item: `https://www.hismarmenuiserie.ma/${page.slug}` },
      ],
    },
  ];

  return (
    <div className={`${garamond.variable} ${lato.variable} ${styles.page}`}>
      {page.remarketingId && <DynamicRemarketing itemId={page.remarketingId} />}
      <SiteHeader menu={menu} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main>
        {/* EN-TÊTE */}
        <section className={styles.cream}>
          <div className={`${styles.wrap} ${styles.hero}`}>
            <div className={styles.heroText}>
              <nav aria-label="Fil d'Ariane" className={styles.breadcrumb}>
                <Link href="/">Accueil</Link> <span aria-hidden="true">›</span> <span>{page.h1}</span>
              </nav>
              <p className={styles.eyebrow}>{page.eyebrow}</p>
              <h1 className={styles.h1}>{page.h1}</h1>
              {page.intro.map((p, i) => (
                <p key={i} className={styles.lede}>{p}</p>
              ))}
              <div className={styles.actions}>
                <a href="#devis" className={styles.btnPrimary}>Demander un devis gratuit</a>
                <a href={WHATSAPP} className={styles.btnOutline}>Écrire sur WhatsApp</a>
              </div>
            </div>
            <div className={styles.heroImg}>
              <Image
                src={page.image.src}
                alt={page.image.alt}
                fill
                preload
                fetchPriority="high"
                quality={60}
                sizes="(min-width: 960px) 560px, (min-width: 701px) calc(100vw - 48px), calc(100vw - 40px)"
                className={styles.cover}
              />
            </div>
          </div>
        </section>

        {/* CONTENU */}
        <section>
          <div className={`${styles.wrap} ${styles.prose}`}>
            {page.sections.map((s) => (
              <div key={s.h2} className={styles.proseBlock}>
                <h2 className={styles.h2}>{s.h2}</h2>
                {s.paras?.map((p, i) => (
                  <p key={i} className={styles.text}>{p}</p>
                ))}
                {s.bullets && s.ordered && (
                  <ol className={styles.bullets}>
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ol>
                )}
                {s.images && (
                  <div className={styles.productSamples}>
                    {s.images.map(({ src, label }) => (
                      <figure key={src}>
                        <div className={styles.productSampleImage}>
                          <Image src={src} alt={label} fill sizes="(max-width: 700px) 44vw, 180px" className={styles.cover} />
                        </div>
                        <figcaption>{label}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
                {s.bullets && !s.ordered && (
                  <ul className={styles.bullets}>
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* RÉALISATIONS LIÉES */}
        {projets.length > 0 && (
          <section id="realisations" className={styles.cream}>
            <div className={`${styles.wrap} ${styles.block}`}>
              <p className={styles.eyebrow}>RÉALISATIONS</p>
              <h2 className={styles.h2}>Quelques projets</h2>
              <div className={styles.grid3}>
                {projets.map((p) => (
                  <figure key={p.id} className={styles.projet}>
                    <div className={styles.projetImg}>
                      <Image
                        src={(p.thumbnail || p.image) as string}
                        alt={p.title || "Réalisation Hismar"}
                        fill
                        sizes="(min-width: 701px) 380px, 100vw"
                        style={{ objectFit: "contain" }}
                      />
                    </div>
                    {p.title && <figcaption className={styles.text}>{p.title}</figcaption>}
                  </figure>
                ))}
              </div>
              <Link href="/#realisations" className={styles.strong}>Voir toutes nos réalisations →</Link>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section>
          <div className={`${styles.wrap} ${styles.prose}`}>
            <h2 className={styles.h2}>Questions fréquentes</h2>
            <div className={styles.faq}>
              {page.faq.map((f) => (
                <details key={f.q} className={styles.faqItem}>
                  <summary>{f.q}</summary>
                  <p className={styles.text}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* LIENS ASSOCIÉS */}
        <section className={styles.cream}>
          <div className={`${styles.wrap} ${styles.blockSm}`}>
            <div className={styles.proseBlock}>
              <h2 className={styles.h2}>Voir aussi</h2>
              <div className={styles.relatedLinks}>
                {page.related.map((r) => (
                  <Link key={r} href={hrefFor(r)}>{labelFor(r)}</Link>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="devis" aria-labelledby="titre-devis">
          <div className={`${styles.wrap} ${styles.devis}`}>
            <div className={styles.devisText}>
              <h2 id="titre-devis" className={styles.h2}>Demander un devis</h2>
              <p className={styles.lede}>Décrivez votre projet pour que notre équipe puisse vous recontacter.</p>
            </div>
            <LeadForm initialProduct={page.quoteProduct} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
