import type { Metadata } from "next";
import { HomeV2 } from "./accueil-v2/HomeV2";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Hismar — Menuiserie clé en main pour villas neuves · Casablanca",
  description: "Hismar Menuiserie, Casablanca depuis 1968. Menuiserie clé en main pour villas nouvellement construites : portes, placards et cuisines sur mesure. Plans 2D & 3D offerts.",
};

export default function Home() {
  return <HomeV2 />;
}
