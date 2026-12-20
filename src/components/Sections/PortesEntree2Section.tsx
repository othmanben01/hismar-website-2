import React from "react";
import styles from "@/app/page.module.css";
import { PageSection } from "@/components/UI";
import {
  FeatureCardWithImage,
  TextFeaturesGrid,
  PromoCard,
} from "@/components/UI";

export const PortesEntree2Section: React.FC = () => {
  return (
    <PageSection theme="cream" label="05A Portes d'entrée 2/2">
      <div className={styles.pageHead}>
        <span className={styles.logoSm}>HISMAR</span>
        <span className={styles.meta}>S — 01 · Portes d’entrée</span>
      </div>

      <div
        className={styles.bodyPad}
        style={{
          paddingTop: "42px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "36px",
          alignItems: "start",
        }}
      >
        <FeatureCardWithImage
          imageId="pe-traitement"
          imageLabel="PHOTO — DÉTAIL FINITION / TEXTURE EXTÉRIEURE"
          title="Vernis marin italien"
          description="Les faces extérieures en bois sont finies au vernis marin italien, appliqué dans notre atelier à Casablanca."
        />
        <FeatureCardWithImage
          imageId="pe-acier"
          imageLabel="PHOTO — ENCADREMENT EN FER / COUPE TECHNIQUE"
          title="Encadrement en fer dans le vantail"
          description="Le vantail de la porte pivotante intègre un encadrement en fer."
        />
      </div>

      <div className={styles.bodyPad} style={{ marginTop: "34px" }}>
        <div className="rule-gold" style={{ marginBottom: "22px" }}></div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "36px",
            alignItems: "center",
          }}
        >
          <TextFeaturesGrid
            theme="cream"
            features={[
              {
                title: "Pivots et serrure",
                description: null,
                list: [
                  "Pivots de 600 kg ou 1 tonne selon les dimensions et le poids du vantail",
                  "Serrure de sécurité à 3 points au choix du client",
                ],
              },
            ]}
          />
          <PromoCard highlightLine1="Prise de" highlightLine2="mesures" />
        </div>
      </div>

      <div className={styles.pageFoot}>
        <span>Portes d’entrée — 2 / 2</span>
        <span>Manufacture Hismar — Casablanca</span>
      </div>
    </PageSection>
  );
};
