export const trackConversion = (eventName: string, fbEventName?: string) => {
  if (typeof window === 'undefined') return;

  // Mode développement : afficher dans la console pour faciliter les tests
  if (process.env.NODE_ENV === 'development') {
    console.log(`🎯 [TRACKING] Événement déclenché :
    - Google Analytics: ${eventName}
    - Facebook Pixel: ${fbEventName || 'Aucun'}`);
  }

  // Formulaire de devis envoyé → conversion Google Ads « Devis »
  if (eventName === 'form_submit') reportAdsConversion('devis');

  // Track on Google Analytics
  if (typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', eventName, {
      event_category: 'engagement',
      event_label: eventName,
    });
  }

  // Track on Facebook Pixel
  if (typeof (window as any).fbq === 'function' && fbEventName) {
    (window as any).fbq('track', fbEventName, {
      content_name: eventName,
    });
  }
};

export const trackDynamicRemarketing = (itemId: string) => {
  try {
    if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
      (window as any).gtag("event", "page_view", {
        send_to: "AW-17076278681",
        items: [
          {
            id: itemId,
            google_business_vertical: "custom",
          },
        ],
      });
      console.log(`Dynamic remarketing tracked: ${itemId}`);
    }
  } catch (error) {
    console.error("Dynamic remarketing error:", error);
  }
};

// ── Google Ads (compte 262-891-6500) : conversions principales de la campagne Search ──
export const GOOGLE_ADS_ID = "AW-703044095";
const ADS_CONVERSIONS = {
  appel: "AW-703044095/AG3dCPPInM8dEP-zns8C",
  whatsapp: "AW-703044095/yuF8CPbInM8dEP-zns8C",
  devis: "AW-703044095/NFa4CPnInM8dEP-zns8C",
} as const;

export type AdsConversion = keyof typeof ADS_CONVERSIONS;

export const reportAdsConversion = (kind: AdsConversion) => {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV === "development") {
    console.log(`🎯 [GOOGLE ADS] Conversion : ${kind}`);
  }
  if (typeof (window as any).gtag === "function") {
    (window as any).gtag("event", "conversion", {
      send_to: ADS_CONVERSIONS[kind],
      transport_type: "beacon", // part même si la page s'en va (WhatsApp, appel)
    });
  }
};
