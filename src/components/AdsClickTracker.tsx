"use client";

import { useEffect } from "react";
import { reportAdsConversion } from "@/utils/tracking";
import { captureAttribution, whatsappRefLines } from "@/utils/attribution";

/**
 * Compte, sur tout le site, les clics sur les liens téléphone (tel:) et WhatsApp (wa.me)
 * comme conversions Google Ads « Appel » et « WhatsApp ».
 * Un lien marqué data-no-ads-track n'est pas compté (ex. : bouton WhatsApp après le formulaire,
 * déjà compté comme « Devis »).
 * Garde aussi la source de la visite (Google Ads, Meta…) et l'ajoute au message des liens WhatsApp directs.
 */

function withRef(href: string): string {
  const ref = whatsappRefLines().join("\n");
  if (!ref) return href;
  try {
    const url = new URL(href);
    const text = url.searchParams.get("text");
    url.searchParams.set("text", text ? `${text}\n${ref}` : `Bonjour Hismar,\n${ref}`);
    return url.toString();
  } catch {
    return href;
  }
}
export function AdsClickTracker() {
  useEffect(() => {
    captureAttribution();
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link || link.closest("[data-no-ads-track]")) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) reportAdsConversion("appel");
      else if (/wa\.me|api\.whatsapp\.com|whatsapp:\/\//.test(href)) {
        reportAdsConversion("whatsapp");
        // Ajoute « Réf / Tracking » au message, une seule fois (lien d'origine gardé dans data-wa-href)
        if (!link.hasAttribute("data-no-ref")) {
          const original = link.getAttribute("data-wa-href") || href;
          link.setAttribute("data-wa-href", original);
          link.setAttribute("href", withRef(original));
        }
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
