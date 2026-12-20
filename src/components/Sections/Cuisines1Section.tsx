import React from "react";
import styles from "@/app/page.module.css";
import { PageSection, ImageSlot } from "@/components/UI";
import {
  CategoryHeader,
  CategoryFooter,
  CategoryHeroCTAs,
  FeatureHighlight,
  ImageFeaturesGrid,
  SectionDivider,
} from "@/components/UI";

export const Cuisines1Section: React.FC = () => {
  return (
    <PageSection
      theme="night"
      id="cuisines"
      label="05D Cuisines 1/2"
      className={styles.pageHeadNight}
    >
      <CategoryHeader meta="S — 04 · Cuisines sur mesure" />

      <div
        className={styles.bodyPad}
        style={{
          paddingTop: "30px",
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
              fontSize: "40.8px",
              lineHeight: "1.1",
              maxWidth: "400px",
            }}
          >
            La cuisine qui résiste à tout. Et impressionne pour toujours.
          </h2>
          <p
            style={{
              marginTop: "14px",
              fontFamily: "var(--mono)",
              fontSize: "10.8px",
              letterSpacing: ".22em",
              color: "var(--gold)",
            }}
          >
            5 FAÇADES · 5 PLANS DE TRAVAIL
          </p>
          <p
            style={{
              marginTop: "12px",
              fontSize: "15.6px",
              lineHeight: "1.76",
              color: "rgba(249,248,246,.65)",
              maxWidth: "360px",
            }}
          >
            Cuisines sur mesure conçues et fabriquées dans notre atelier à Casablanca, de la conception 3D à la pose.
          </p>

          <CategoryHeroCTAs />

          <FeatureHighlight
            title="Caissons au choix du client"
            description="Le matériau des caissons est défini avec vous. Le bois latté fait partie des options proposées."
          />
        </div>
        <ImageSlot
          id="cu-hero"
          defaultLabel="PHOTO — CUISINE RÉALISATION VILLA"
          style={{ width: "100%", height: "58vh", minHeight: "420px" }}
        />
      </div>

      <div className={styles.bodyPad} style={{ marginTop: "26px" }}>
        <SectionDivider marginBottom="18px" />
        <span className="eyebrow">5 Plans de travail sur mesure</span>
        <ImageFeaturesGrid
          images={[
            { id: "cu-pt-1", label: "DEKTON", caption: "DEKTON" },
            { id: "cu-pt-2", label: "CÉRAMIQUE", caption: "CÉRAMIQUE" },
            { id: "cu-pt-3", label: "QUARTZ", caption: "QUARTZ" },
            { id: "cu-pt-4", label: "GRANIT", caption: "GRANIT" },
            { id: "cu-pt-5", label: "STRATIFIÉ COMPACT", caption: "STRATIFIÉ COMPACT" },
          ]}
          height="75px"
          fontSize="8.4px"
          letterSpacing=".16em"
        />
      </div>

      <div className={styles.bodyPad} style={{ marginTop: "22px" }}>
        <SectionDivider marginBottom="18px" />
        <span className="eyebrow">5 façades au choix</span>
        <p style={{ marginTop: "10px" }}>
          Les portes vitrées à cadre aluminium sont fabriquées sur mesure dans notre atelier.
        </p>
        <ImageFeaturesGrid
          images={[
            { id: "cu-fac-1", label: "MDF MÉLAMINÉ", caption: "MDF MÉLAMINÉ" },
            { id: "cu-fac-2", label: "HDF LAQUÉ", caption: "HDF LAQUÉ" },
            { id: "cu-fac-3", label: "VERRE AVEC CADRE ALUMINIUM", caption: "VERRE ET ALUMINIUM" },
            { id: "cu-fac-4", label: "PLACAGE NAT.", caption: "PLACAGE NAT." },
            { id: "cu-fac-5", label: "ROTIN", caption: "ROTIN" },
          ]}
          height="75px"
          fontSize="8.4px"
          letterSpacing=".16em"
        />
      </div>

      <CategoryFooter title="Cuisines sur mesure — 1 / 2" />
    </PageSection>
  );
};
