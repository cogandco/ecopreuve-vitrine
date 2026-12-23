import type { NextConfig } from "next";

// Plus d'export statique : la route serveur /api/liste a besoin du runtime Vercel.
// En-têtes de sécurité : voir vercel.json.

// Anciennes pages BTP (ex-content/seo) et /ressources, retirées : 301 vers l'accueil.
const ANCIENS_SLUGS = [
  "amende-mention-dechets-devis-artisan",
  "application-mobile-chantier-btp-preuve-environnementale",
  "article-35-loi-climat-resilience-artisan-btp-explication-simple",
  "bordereau-depot-dechets-btp",
  "calcul-distance-fournisseur-chantier-justification",
  "circuit-court-btp-comment-le-prouver",
  "circuit-court-construction-definition-criteres",
  "clause-execution-environnementale-chantier-obligation",
  "comment-artisan-repond-critere-environnemental-marche-public",
  "comment-prendre-photo-horodatee-geolocalisee-chantier",
  "comment-remplir-mention-dechets-devis",
  "dechets-inertes-chantier-gravats-ou-deposer",
  "devis-sans-mention-dechets-que-faire",
  "dossier-candidature-marche-public-preuve-dechets-circuit-court",
  "eco-organisme-batiment-reprise-gratuite-dechets",
  "estimation-quantite-dechets-chantier-devis",
  "fournisseur-materiaux-local-avantage-marche-public",
  "gestion-dechets-chantier-carreleur-gravats",
  "gestion-dechets-chantier-couvreur-zinc-ardoises",
  "gestion-dechets-chantier-electricien-deee",
  "gestion-dechets-chantier-macon",
  "gestion-dechets-chantier-menuisier-chutes-bois",
  "gestion-dechets-chantier-peintre-pots-peinture",
  "gestion-dechets-chantier-plaquiste-ba13",
  "gestion-dechets-chantier-plombier-cuivre-metaux",
  "gestion-dechets-chantier-terrassier-terres-excavees",
  "logiciel-gestion-dechets-chantier-artisan-gratuit",
  "marche-public-btp-21-aout-2026-ce-qui-change-concretement",
  "marche-public-refuse-absence-critere-environnemental-tpe",
  "mention-dechets-devis-btp",
  "mention-dechets-devis-jardinage-travaux-exterieurs",
  "modele-mention-dechets-devis-travaux",
  "modele-rapport-preuve-environnementale-chantier-gratuit",
  "obligation-devis-dechets-renovation-maison",
  "petite-entreprise-btp-marche-public-critere-rse-que-faire",
  "point-de-collecte-dechets-chantier-proche-de-moi",
  "preuve-environnementale-marche-public-sans-service-qualite",
  "que-mettre-mention-dechets-devis",
  "rep-pmcb-obligation-artisan-explication-simple",
  "tri-dechets-chantier-bois-obligation",
  "tri-dechets-chantier-metaux-que-faire",
  "tri-dechets-chantier-papier-carton-btp",
  "tri-dechets-chantier-plastiques-collecte",
  "tri-dechets-chantier-platre-recyclage",
  "tri-dechets-chantier-verre-point-de-collecte"
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: "/ressources", destination: "/", statusCode: 301 },
      { source: "/ressources/:path*", destination: "/", statusCode: 301 },
      ...ANCIENS_SLUGS.map((s) => ({ source: `/${s}`, destination: "/", statusCode: 301 as const })),
    ];
  },
};

export default nextConfig;
