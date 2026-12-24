import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Reçoit le formulaire de devis du site : e-mail via Gmail (nodemailer) + lead dans le CRM.
// Variables d'environnement (côté serveur uniquement) :
//   GMAIL_USER          adresse Gmail qui envoie (ex. hismar.menuiserie.1968@gmail.com)
//   GMAIL_APP_PASSWORD  mot de passe d'application Google (16 caractères)
//   LEAD_EMAIL_TO       destinataire (par défaut othmanben.vp@gmail.com)

const LISTS = {
  construction_state: ["Nouvelle construction", "Rénovation"],
  construction_type: ["Villa", "Immeuble", "Appartement", "Autre"],
  products: ["Portes", "Placards", "Cuisines"],
  city: ["Casablanca", "Dar Bouazza", "Bouskoura", "Mohammedia", "Bouznika", "Rabat", "Marrakech", "Autre ville"],
  surface: ["", "Moins de 300 m²", "300 à 600 m²", "Plus de 600 m²"],
  start_delay: ["", "Moins de 3 mois", "3 à 6 mois", "Plus tard"],
};

// Source du lead pour le CRM, d'après la provenance détectée par le site
function crmSource(source: string): string {
  if (source === "Google Ads") return "google_ads";
  if (source === "Meta") return "meta_ads";
  if (source === "Google (SEO)") return "google";
  return "website"; // ChatGPT, direct, autres sites… (le détail reste dans « Réf »)
}

function pick(value: unknown, allowed: string[]): string | null {
  return typeof value === "string" && allowed.includes(value) ? value : null;
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function frenchDate(d: Date): string {
  const parts = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Africa/Casablanca",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("day")}-${get("month")}-${get("year")} ${get("hour")}:${get("minute")}`;
}

export async function POST(req: NextRequest) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.LEAD_EMAIL_TO || "othmanben.vp@gmail.com";

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const full_name = clean(body.full_name, 100);
  const description = clean(body.description, 1200);
  const phone_number = clean(body.phone_number, 30);
  const construction_state = pick(body.construction_state, LISTS.construction_state);
  const construction_type = pick(body.construction_type, LISTS.construction_type);
  const city = pick(body.city, LISTS.city) ?? "Casablanca";
  const surface = pick(body.surface ?? "", LISTS.surface) ?? "";
  const start_delay = pick(body.start_delay ?? "", LISTS.start_delay) ?? "";
  const products = Array.isArray(body.products)
    ? body.products.filter((p): p is string => typeof p === "string" && LISTS.products.includes(p))
    : [];

  // Provenance (Google Ads, Meta, SEO…) envoyée par le site
  const t = (body.tracking && typeof body.tracking === "object" ? body.tracking : {}) as Record<string, unknown>;
  const tracking = {
    source: clean(t.source, 60) || "Inconnue",
    keyword: clean(t.keyword, 120),
    match_type: clean(t.matchType, 20),
    campaign: clean(t.campaign, 80),
    device: clean(t.device, 20),
    landing_page: clean(t.landingPage, 200),
    submit_page: clean(t.submitPage, 200),
  };
  const trackingLine = [
    tracking.keyword ? `mot-clé « ${tracking.keyword} »${tracking.match_type ? ` (${tracking.match_type})` : ""}` : "",
    tracking.campaign ? `campagne ${tracking.campaign}` : "",
    tracking.device,
    tracking.landing_page ? `arrivée ${tracking.landing_page}` : "",
    tracking.submit_page && tracking.submit_page !== tracking.landing_page ? `envoi ${tracking.submit_page}` : "",
  ].filter(Boolean).join(" · ");

  const digits = phone_number.replace(/\D/g, "");
  if (!full_name || digits.length < 9 || !construction_state || !construction_type) {
    return NextResponse.json({ ok: false, error: "missing" }, { status: 400 });
  }

  // Score de 0 à 4 : un point par critère du client idéal
  const lead_score =
    (construction_state === "Nouvelle construction" ? 1 : 0) +
    (construction_type === "Villa" ? 1 : 0) +
    (surface === "Plus de 600 m²" ? 1 : 0) +
    (start_delay === "Moins de 3 mois" ? 1 : 0);

  const lead = {
    full_name,
    phone_number,
    construction_state,
    construction_type,
    products,
    city,
    surface,
    start_delay,
    description,
    lead_score,
    source: "site_accueil_v2",
    date_added: frenchDate(new Date()),
  };

  // Lien WhatsApp direct vers le client (06… → 2126…)
  const waNumber = digits.startsWith("0") ? "212" + digits.slice(1) : digits;
  const lines = [
    `Nom : ${full_name}`,
    `Téléphone : ${phone_number}`,
    `WhatsApp client : https://wa.me/${waNumber}`,
    "",
    `Chantier : ${construction_state}`,
    `Type de bien : ${construction_type}`,
    `Besoin : ${products.length ? products.join(", ") : "-"}`,
    `Ville : ${city}`,
    `Surface : ${surface || "-"}`,
    `Démarrage : ${start_delay || "-"}`,
    ...(description ? [`Projet : ${description}`] : []),
    "",
    `Score : ${lead_score}/4`,
    `Réf : ${tracking.source}`,
    `Tracking : ${trackingLine || "-"}`,
    `Formulaire : ${lead.source}`,
    `Date : ${lead.date_added}`,
  ];

  // 1. E-mail via Gmail (comme l'ancien site hismar-menuiserie-v3)
  const sendMail = async () => {
    if (!user || !pass) throw new Error("GMAIL_USER ou GMAIL_APP_PASSWORD manquant");
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: (process.env.SMTP_PORT || "465") === "465",
      auth: { user, pass },
    });
    await transporter.sendMail({
      from: `"Site Hismar" <${user}>`,
      to,
      subject: `Lead ${lead_score}/4 · ${tracking.source} · ${construction_type} · ${construction_state} · ${full_name}`,
      text: lines.join("\n"),
    });
  };

  // 2. CRM (même appel que l'ancien site)
  const sendCrm = async () => {
    const [first_name, ...rest] = full_name.split(/\s+/);
    const res = await fetch("https://manager-crm-ivory.vercel.app/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({
        first_name,
        last_name: rest.join(" "),
        phone: phone_number,
        source: crmSource(tracking.source),
        business_name: "",
        created_time: new Date().toISOString(),
        construction_state,
        construction_type,
        meta_message: [
          `Besoin : ${products.length ? products.join(", ") : "-"}`,
          `Ville : ${city}`,
          `Surface : ${surface || "-"}`,
          `Démarrage : ${start_delay || "-"}`,
        ...(description ? [`Projet : ${description}`] : []),
          `Score : ${lead_score}/4`,
          `Page : ${lead.source}`,
          `Réf : ${tracking.source}`,
          `Tracking : ${trackingLine || "-"}`,
        ].join(" | "),
      }),
    });
    if (!res.ok) throw new Error(`CRM ${res.status}`);
  };

  const [mail, crm] = await Promise.allSettled([sendMail(), sendCrm()]);
  if (mail.status === "rejected") console.error("Envoi e-mail impossible:", mail.reason);
  if (crm.status === "rejected") console.error("Envoi CRM impossible:", crm.reason);
  if (mail.status === "rejected" && crm.status === "rejected") {
    return NextResponse.json({ ok: false, error: "send" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

// Diagnostic : GET /api/lead → indique si Gmail est configuré et si la connexion marche.
// N'envoie aucun e-mail et ne montre aucun secret.
export async function GET() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const result: Record<string, unknown> = {
    gmail_user_set: Boolean(user),
    gmail_app_password_set: Boolean(pass),
    destinataire: process.env.LEAD_EMAIL_TO || "othmanben.vp@gmail.com",
  };
  if (user && pass) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: (process.env.SMTP_PORT || "465") === "465",
        auth: { user, pass },
      });
      await transporter.verify();
      result.gmail_connexion = "ok";
    } catch (err) {
      const code = (err as { code?: string; responseCode?: number })?.code;
      result.gmail_connexion = `échec${code ? ` (${code})` : ""}`;
    }
  }
  return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
}
