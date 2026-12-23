import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Éco-Preuve Belgique - Prouvez le taux de retour de vos gobelets",
  description:
    "Éco-Preuve aide les organisateurs, loueurs de gobelets et prestataires belges à réunir les preuves du taux de retour des gobelets réutilisables pour la commune.",
};

const html = fs.readFileSync(path.join(process.cwd(), "app/be/landing-be.html"), "utf8");

export default function Belgique() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Script src="/liste.js" strategy="afterInteractive" />
    </>
  );
}
