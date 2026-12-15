import { NextRequest, NextResponse } from "next/server";

// Reçoit le formulaire de /accueil-v2 et le transmet au webhook n8n.
// L'URL du webhook reste côté serveur (variable d'environnement N8N_WEBHOOK_URL).

const LISTS = {
  construction_state: ["Nouvelle construction", "Rénovation"],
  construction_type: ["Villa", "Immeuble", "Appartement", "Autre"],
  products: ["Portes", "Placards", "Cuisines"],
  city: ["Casablanca", "Dar Bouazza", "Bouskoura", "Mohammedia", "Bouznika", "Rabat", "Marrakech", "Autre ville"],
  surface: ["", "Moins de 300 m²", "300 à 600 m²", "Plus de 600 m²"],
  start_delay: ["", "Moins de 3 mois", "3 à 6 mois", "Plus tard"],
};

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
  const webhook = process.env.N8N_WEBHOOK_URL;
  if (!webhook) {
    console.error("N8N_WEBHOOK_URL manquant");
    return NextResponse.json({ ok: false, error: "config" }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const full_name = clean(body.full_name, 100);
  const phone_number = clean(body.phone_number, 30);
  const construction_state = pick(body.construction_state, LISTS.construction_state);
  const construction_type = pick(body.construction_type, LISTS.construction_type);
  const city = pick(body.city, LISTS.city) ?? "Casablanca";
  const surface = pick(body.surface ?? "", LISTS.surface) ?? "";
  const start_delay = pick(body.start_delay ?? "", LISTS.start_delay) ?? "";
  const products = Array.isArray(body.products)
    ? body.products.filter((p): p is string => typeof p === "string" && LISTS.products.includes(p))
    : [];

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
    lead_score,
    source: "site_accueil_v2",
    date_added: frenchDate(new Date()),
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`Webhook n8n: ${res.status}`);
      return NextResponse.json({ ok: false, error: "webhook" }, { status: 502 });
    }
  } catch (err) {
    console.error("Webhook n8n injoignable:", err);
    return NextResponse.json({ ok: false, error: "webhook" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
