import React from "react";
import styles from "@/app/page.module.css";
import { PageSection, ImageSlot } from "@/components/UI";
import {
  CategoryHeader,
  CategoryFooter,
  CategoryHeroCTAs,
  FeatureHighlight,
  TextFeaturesGrid,
  ImageFeaturesGrid,
  SectionDivider,
} from "@/components/UI";

export const PortesInterieures1Section: React.FC = () => {
  return (
    <PageSection
      theme="night"
      id="interieur"
      label="05B Portes intérieures 1/2"
      className={styles.pageHeadNight}
    >
      <CategoryHeader meta="S — 02 · Portes intérieures" />

      <div
        className={styles.bodyPad}
        style={{
          paddingTop: "32px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "36px",
          alignItems: "start",
        }}
      >
        <div>

          <h2
            style={{
              marginTop: "13px",
              color: "var(--cream)",
              fontSize: "43.2px",
              lineHeight: "1.1",
              maxWidth: "420px",
            }}
          >
            Portes intérieures en bois sur mesure
          </h2>
          <p
            style={{
              marginTop: "16px",
              fontSize: "15.6px",
              lineHeight: "1.76",
              color: "rgba(249,248,246,.65)",
              maxWidth: "370px",
            }}
          >
            Portes battantes classiques et portes invisibles fabriquées à Casablanca.
            Sur la porte invisible, le vantail et le chambranle sont dans le même plan lorsque la porte est fermée.
          </p>

          <CategoryHeroCTAs />

          <FeatureHighlight
            title="Fabrication de précision"
            description="Vantaux pressés sur notre presse hydraulique italienne ORMA. Finitions selon le modèle : bois massif, placage naturel ou laque."
          />
        </div>
        <ImageSlot
          id="pi-hero"
          defaultLabel="PHOTO — PORTE INVISIBLE FLUSH"
          style={{ width: "100%", height: "58vh", minHeight: "420px" }}
        />
      </div>

      <div className={styles.bodyPad} style={{ marginTop: "30px" }}>
        <SectionDivider />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "36px", alignItems: "start" }}>
          <TextFeaturesGrid
            features={[
              {
                title: "Option isolation",
                description:
                  "Laine de verre à l’intérieur du vantail et calfeutrement à la mousse polyuréthane entre le cadre et le faux-cadre.",
              },
              {
                title: "Quincaillerie de la porte invisible",
                description: null,
                list: [
                  "Paumelles invisibles encastrées",
                  "Serrure magnétique au choix du client",
                ],
              },
            ]}
          />
        </div>
      </div>

      <div className={styles.bodyPad} style={{ marginTop: "30px" }}>
        <SectionDivider marginBottom="22px" />
        <span className="eyebrow">5 essences de placage au choix</span>
        <ImageFeaturesGrid
          images={[
            { id: "pi-bois-1", label: "EUCALYPTUS", caption: "EUCALYPTUS" },
            { id: "pi-bois-2", label: "NOYER", caption: "NOYER" },
            { id: "pi-bois-3", label: "DIBETOU", caption: "DIBETOU" },
            { id: "pi-bois-4", label: "IROKO", caption: "IROKO" },
            { id: "pi-bois-5", label: "CHÊNE", caption: "CHÊNE" },
          ]}
          height="80px"
        />
      </div>

      <CategoryFooter title="Portes intérieures — 1 / 2" />
    </PageSection>
  );
};
