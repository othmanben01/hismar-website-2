import type { Metadata } from "next";
import { CatalogPage } from "@/components/CatalogPage";
import { getRealizationsData, getCategoriesData } from "@/lib/api";

export const revalidate = 60;

// Ancienne page d'accueil, gardée pour comparaison
export const metadata: Metadata = { robots: "noindex, follow" };

export default async function AccueilV1() {
  const [realizations, categories] = await Promise.all([
    getRealizationsData(),
    getCategoriesData(),
  ]);

  return (
    <CatalogPage initialProjects={realizations} initialCategories={categories} />
  );
}
