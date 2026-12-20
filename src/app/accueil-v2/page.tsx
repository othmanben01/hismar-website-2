import type { Metadata } from "next";
import { HomeV2 } from "./HomeV2";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Menuiserie Bois Sur Mesure à Casablanca | Hismar depuis 1968",
  description: "Menuiserie bois sur mesure à Casablanca depuis 1968 : portes, placards, dressings et cuisines clé en main pour villas neuves. Fabrication et pose par nos équipes.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: "Hismar Menuiserie",
    title: "Menuiserie Bois Sur Mesure à Casablanca | Hismar depuis 1968",
    description: "Menuiserie bois sur mesure à Casablanca depuis 1968 : portes, placards, dressings et cuisines clé en main pour villas neuves. Fabrication et pose par nos équipes.",
    images: [{ url: "/uploads/cover-hero.jpg", alt: "Menuiserie bois sur mesure Hismar dans une villa" }],
  },
  robots: "noindex, follow", // doublon de l'accueil : seul / est indexé
};

export default function AccueilV2() {
  return <HomeV2 />;
}
