import Link from "next/link";
import { MobileMenu } from "./MobileMenu";
import { SEO_PAGES, EXISTING_PAGES } from "@/content/seo-pages";
import styles from "./accueil-v2.module.css";

export const WHATSAPP = "https://wa.me/212662177069";

type Item = { href: string; label: string };

export function SiteHeader({ menu, logoHref = "/" }: { menu: Item[]; logoHref?: string }) {
  return (
    <header className={styles.header}>
      <div className={`${styles.wrap} ${styles.nav}`}>
        <Link href={logoHref} className={styles.logo}>
          <span className={styles.logoName}>HISMAR</span>
          <span className={styles.logoYear}>DEPUIS 1968</span>
        </Link>
        <nav className={styles.menu}>
          {menu.map((m) => (
            <a key={m.href} href={m.href}>{m.label}</a>
          ))}
        </nav>
        <a href={WHATSAPP} className={`${styles.btnSmall} ${styles.desktopOnly}`}>WhatsApp</a>
        <MobileMenu items={menu} whatsapp={WHATSAPP} />
      </div>
    </header>
  );
}

// Pied de page commun : coordonnées + liens vers toutes les pages (utile pour Google)
export function SiteFooter() {
  const themes = [
    ...SEO_PAGES.filter((p) => p.kind === "theme").map((p) => ({ href: `/${p.slug}`, label: p.navLabel })),
    ...Object.entries(EXISTING_PAGES).map(([href, label]) => ({ href, label })),
  ];
  const villes = SEO_PAGES.filter((p) => p.kind === "ville").map((p) => ({ href: `/${p.slug}`, label: p.navLabel }));
  return (
    <footer className={styles.footer}>
      <div className={`${styles.wrap} ${styles.footerInner}`}>
        <div>
          <Link href="/" className={styles.logoName} style={{ textDecoration: "none" }}>HISMAR</Link>
          <p className={styles.tagline}>1968. Le bois élevé au rang d&apos;art.</p>
        </div>
        <nav aria-label="Nos savoir-faire" className={styles.footerLinks}>
          <span className={styles.footerTitle}>Savoir-faire</span>
          {themes.map((t) => (
            <Link key={t.href} href={t.href}>{t.label}</Link>
          ))}
        </nav>
        <nav aria-label="Zones d'intervention" className={styles.footerLinks}>
          <span className={styles.footerTitle}>Zones d&apos;intervention</span>
          <Link href="/menuiserie-bois-casablanca">Casablanca</Link>
          {villes.map((v) => (
            <Link key={v.href} href={v.href}>{v.label}</Link>
          ))}
        </nav>
        <div className={styles.footerLinks}>
          <span className={styles.footerTitle}>Contact</span>
          <span>48 Rue 10, Bd du Fouarat, Casablanca</span>
          <span>Lun – Ven : 8h – 18h · Sam : 8h – 13h</span>
          <a href="tel:+212662177069">06 62 17 70 69</a>
          <a href="mailto:hismar.menuiserie.1968@gmail.com">hismar.menuiserie.1968@gmail.com</a>
          <a href="https://www.instagram.com/hismarmenuiserie.ma">@hismarmenuiserie.ma</a>
        </div>
      </div>
    </footer>
  );
}
