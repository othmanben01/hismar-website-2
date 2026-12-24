// D'où vient le visiteur ? (Google Ads, Meta, Google SEO, direct…)
// Lu une fois à l'arrivée sur le site, gardé pendant la visite (sessionStorage),
// puis ajouté aux demandes de devis (WhatsApp, e-mail, CRM).

const KEY = "hismar_attribution";

export interface Attribution {
  source: string; // Google Ads · Meta · Google (SEO) · ChatGPT · Direct · nom du site
  keyword?: string; // mot-clé Google Ads ({keyword} dans l'adresse)
  matchType?: string; // exact · expression · large
  campaign?: string; // utm_campaign
  device: string; // mobile · ordinateur · tablette
  landingPage: string; // page d'arrivée
}

const MATCH_TYPES: Record<string, string> = { e: "exact", p: "expression", b: "large" };
const DEVICES: Record<string, string> = { m: "mobile", c: "ordinateur", t: "tablette" };

function detect(): Attribution {
  const p = new URLSearchParams(window.location.search);
  let refHost = "";
  try {
    refHost = document.referrer ? new URL(document.referrer).hostname : "";
  } catch {}
  if (refHost === window.location.hostname) refHost = "";

  const utmSource = (p.get("utm_source") || "").toLowerCase();
  const utmMedium = (p.get("utm_medium") || "").toLowerCase();

  let source = "Direct";
  if (/chatgpt|openai/.test(utmSource) || /(^|\.)(chatgpt\.com|openai\.com)$/.test(refHost)) {
    source = "ChatGPT";
  } else if (p.get("gclid") || p.get("gbraid") || p.get("wbraid") || (utmSource === "google" && /cpc|ppc|paid/.test(utmMedium))) {
    source = "Google Ads";
  } else if (p.get("fbclid") || /facebook|^fb$|instagram|^ig$|meta/.test(utmSource) || /facebook\.|instagram\.|fb\.me/.test(refHost)) {
    source = "Meta";
  } else if (utmSource) {
    source = utmSource;
  } else if (/(^|\.)google\./.test(refHost)) {
    source = "Google (SEO)";
  } else if (/(^|\.)(bing|yahoo|duckduckgo)\./.test(refHost)) {
    source = `SEO (${refHost})`;
  } else if (refHost) {
    source = refHost;
  }

  const dev = p.get("dev") || "";
  const device = DEVICES[dev] || (/Mobi|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "ordinateur");

  return {
    source,
    keyword: p.get("utm_term") || undefined,
    matchType: MATCH_TYPES[p.get("mt") || ""],
    campaign: p.get("utm_campaign") || undefined,
    device,
    landingPage: window.location.pathname,
  };
}

/** À appeler au chargement : garde la première source de la visite. */
export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    if (!sessionStorage.getItem(KEY)) sessionStorage.setItem(KEY, JSON.stringify(detect()));
  } catch {}
}

export function getAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) return JSON.parse(saved) as Attribution;
  } catch {}
  return detect();
}

/** Ligne « Tracking : … » (mot-clé, campagne, appareil, pages). */
export function trackingText(a: Attribution | null): string {
  if (!a) return "";
  const parts: string[] = [];
  if (a.keyword) parts.push(`mot-clé « ${a.keyword} »${a.matchType ? ` (${a.matchType})` : ""}`);
  if (a.campaign) parts.push(`campagne ${a.campaign}`);
  parts.push(a.device);
  parts.push(`arrivée ${a.landingPage}`);
  if (typeof window !== "undefined" && window.location.pathname !== a.landingPage) {
    parts.push(`envoi ${window.location.pathname}`);
  }
  return parts.join(" · ");
}

/** Lignes à ajouter à la fin d'un message WhatsApp : la source, et le mot-clé s'il y en a un.
 *  (Le détail complet — appareil, pages, campagne — va seulement dans l'e-mail et le CRM.) */
export function whatsappRefLines(): string[] {
  const a = getAttribution();
  if (!a) return [];
  return ["", `Origine : ${a.source}`, ...(a.keyword ? [`Recherche : ${a.keyword}`] : [])];
}

/** Données envoyées à /api/lead (e-mail + CRM). */
export function attributionPayload() {
  const a = getAttribution();
  if (!a) return undefined;
  return { ...a, submitPage: typeof window !== "undefined" ? window.location.pathname : "" };
}
