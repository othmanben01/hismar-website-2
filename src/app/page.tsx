import type { Metadata } from "next";
import { HomeV2 } from "./accueil-v2/HomeV2";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Menuiserie Bois Sur Mesure pour Villas | Portes, Placards, Cuisines",
  description: "Depuis 1968 : portes, placards, dressings et cuisines sur mesure, clé en main pour votre villa. Fabriqué dans notre atelier à Casablanca, posé partout au Maroc.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: "Hismar Menuiserie",
    title: "Menuiserie Bois Sur Mesure pour Villas | Portes, Placards, Cuisines",
    description: "Depuis 1968 : portes, placards, dressings et cuisines sur mesure, clé en main pour votre villa. Fabriqué dans notre atelier à Casablanca, posé partout au Maroc.",
    url: "/",
    images: [{ url: "/og-hismar.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Hismar Menuiserie — menuiserie bois sur mesure pour villas depuis 1968" }],
  },
};

export default function Home() {
  return <HomeV2 />;
}
