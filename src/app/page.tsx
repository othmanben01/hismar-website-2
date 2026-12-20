import type { Metadata } from "next";
import { HomeV2 } from "./accueil-v2/HomeV2";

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
    url: "/",
    images: [{ url: "/og-hismar.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Hismar Menuiserie — menuiserie bois sur mesure à Casablanca depuis 1968" }],
  },
};

export default function Home() {
  return <HomeV2 />;
}
