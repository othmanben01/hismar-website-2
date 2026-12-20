import type { Metadata } from "next";
import Script from "next/script";
import fs from "fs";
import path from "path";
import { Providers } from "@/components/Providers";
import { AdsClickTracker } from "@/components/AdsClickTracker";
import { GOOGLE_ADS_ID } from "@/utils/tracking";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-DPBNLCDD0V";
// Pixel Meta : chargé seulement si NEXT_PUBLIC_FB_PIXEL_ID est défini (l'ancien ID était un exemple, 1234567890)
const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hismarmenuiserie.ma"),
  title: "Hismar — Menuiserie Bois Sur Mesure pour Villas, depuis 1968",
  description: "Hismar Menuiserie, depuis 1968. Fabriqué à Casablanca, posé partout au Maroc. Porte intérieure, porte d'entrée, placards, dressings et cuisine sur mesure. Bois certifié européen E1, quincaillerie Blum. Devis sous 48 h.",
  keywords: "menuiserie bois, porte interieure sur mesure, porte entree sur mesure, placards sur mesure, dressings sur mesure, cuisine sur mesure, menuiserie Casablanca, menuiserie Maroc, bois sur mesure, Hismar Menuiserie",
  robots: "index, follow",
  verification: {
    google: "FlI4d3uzHTm3lN3opNuC0VzG3VJvTQ1rzfoE_oM_rXo",
  },
  other: {
    "geo.region": "MA-05",
    "geo.placename": "Casablanca, Maroc"
  }
};

function getInitialSlots(): Record<string, any> {
  const configFile = path.join(process.cwd(), "slots-config.json");
  try {
    if (fs.existsSync(configFile)) {
      const data = fs.readFileSync(configFile, "utf8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading slots-config.json in layout.tsx:", err);
  }
  return {};
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialSlots = getInitialSlots();

  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {FB_PIXEL_ID && (
        <Script id="facebook-pixel" strategy="lazyOnload">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${FB_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
        )}
      </head>
      <body suppressHydrationWarning>
        {/* Google Analytics : gtag() est prêt tout de suite (les événements attendent dans dataLayer),
            la librairie de 200 Ko ne se télécharge qu'après le chargement de la page. */}
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
          gtag('config', '${GOOGLE_ADS_ID}');`}
        </Script>
        <Script id="ga-lib" src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="lazyOnload" />
        <AdsClickTracker />
        <Providers initialSlots={initialSlots}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
