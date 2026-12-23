import { NextResponse } from "next/server";

export const runtime = "nodejs";

const CHOIX = {
  type: ["festival", "concert", "foire", "sport", "reception", "prestataire", "autre"],
  taille: ["moins-1000", "1000-5000", "plus-5000", "nsp"],
  paiement: ["oui-49", "oui-99", "oui-149", "peut-etre", "non"],
} as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function texte(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  if (!t || t.length > max) return null;
  return t;
}

function erreur(message: string, status = 400) {
  return NextResponse.json({ erreur: message }, { status });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 5000) return erreur("Requête trop volumineuse.", 413);
    body = JSON.parse(raw);
  } catch {
    return erreur("Requête invalide.");
  }
  if (!body || typeof body !== "object") return erreur("Requête invalide.");

  // Honeypot : on répond « ok » sans rien enregistrer.
  if (typeof body.site_web === "string" && body.site_web.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const nom = texte(body.nom, 120);
  const email = texte(body.email, 254);
  const ville = texte(body.ville, 120);
  const type = texte(body.type, 40);
  const taille = texte(body.taille, 40);
  const paiement = texte(body.paiement, 40);

  if (!nom || !email || !ville || !type || !taille || !paiement) {
    return erreur("Merci de remplir tous les champs (longueur maximale respectée).");
  }
  if (!EMAIL.test(email)) return erreur("Adresse e-mail invalide.");
  if (!(CHOIX.type as readonly string[]).includes(type)) return erreur("Type d’événement invalide.");
  if (!(CHOIX.taille as readonly string[]).includes(taille)) return erreur("Taille invalide.");
  if (!(CHOIX.paiement as readonly string[]).includes(paiement)) return erreur("Réponse sur le prix invalide.");
  if (body.consentement !== true) return erreur("Le consentement est obligatoire.");

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    console.error("waitlist: SUPABASE_URL ou SUPABASE_SECRET_KEY manquant");
    return erreur("Service momentanément indisponible.", 503);
  }

  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/waitlist`, {
    method: "POST",
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      nom,
      email: email.toLowerCase(),
      type_evenement: type,
      taille,
      ville,
      paiement,
      consentement: true,
      consentement_at: new Date().toISOString(),
      source: "www.ecopreuve.fr",
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    console.error("waitlist: insertion Supabase échouée", res.status);
    return erreur("L’envoi a échoué. Réessayez ou écrivez à contact@ecopreuve.fr.", 502);
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}

export function GET() {
  return erreur("Méthode non autorisée.", 405);
}
