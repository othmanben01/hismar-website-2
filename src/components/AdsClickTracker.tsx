"use client";

import { useEffect } from "react";
import { reportAdsConversion } from "@/utils/tracking";

/**
 * Compte, sur tout le site, les clics sur les liens téléphone (tel:) et WhatsApp (wa.me)
 * comme conversions Google Ads « Appel » et « WhatsApp ».
 * Un lien marqué data-no-ads-track n'est pas compté (ex. : bouton WhatsApp après le formulaire,
 * déjà compté comme « Devis »).
 */
export function AdsClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link || link.closest("[data-no-ads-track]")) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) reportAdsConversion("appel");
      else if (/wa\.me|api\.whatsapp\.com|whatsapp:\/\//.test(href)) reportAdsConversion("whatsapp");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
