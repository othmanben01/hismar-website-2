import type { Metadata } from "next";
import { HomeV2 } from "./accueil-v2/HomeV2";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Menuiserie bois sur mesure au Maroc pour villas | Hismar",
  description: "Portes, placards, dressings et cuisines en bois sur mesure pour villas neuves. Atelier Hismar, depuis 1968. Pose partout au Maroc. Demandez votre devis.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: "Hismar Menuiserie",
    title: "Menuiserie bois sur mesure au Maroc pour villas | Hismar",
    description: "Portes, placards, dressings et cuisines en bois sur mesure pour villas neuves. Atelier Hismar, depuis 1968. Pose partout au Maroc. Demandez votre devis.",
    url: "/",
    images: [{ url: "/og-hismar.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Hismar Menuiserie — menuiserie bois sur mesure pour villas depuis 1968" }],
  },
};

export default function Home() {
  return <HomeV2 />;
}
