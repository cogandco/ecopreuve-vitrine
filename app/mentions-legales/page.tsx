import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Mentions légales — Éco-Preuve" };

export default function MentionsLegales() {
  return (
    <main className="legal-page">
      <Link className="back" href="/">← Éco-Preuve</Link>
      <h1>Mentions légales</h1>

      <h2>Éditeur du site</h2>
      <p>
        Le site www.ecopreuve.fr est édité par la société <strong>COQUAZ</strong>, société par actions
        simplifiée (SAS) au capital social de 1 000 €, immatriculée au Registre du Commerce et des
        Sociétés d’Auch sous le numéro SIREN 821 561 115 (SIRET 821 561 115 00022), dont le siège
        social est situé Lieu-dit Fortassin l’Oustaou, 32300 Moncassin, France.
      </p>

      <h2>Directrice de la publication</h2>
      <p>Natali France, en sa qualité de représentante légale de COQUAZ.</p>

      <h2>Contact</h2>
      <p><a href="mailto:contact@ecopreuve.fr">contact@ecopreuve.fr</a></p>

      <h2>Hébergement</h2>
      <p>
        Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis
        (vercel.com).
      </p>
      <p>
        Les données collectées via le formulaire de liste d’attente sont hébergées par Supabase Inc.,
        sur des serveurs situés dans l’Union européenne (région Irlande).
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        L’ensemble des éléments composant ce site (textes, logos, mise en page) est la propriété de
        COQUAZ, sauf mention contraire. Toute reproduction non autorisée est interdite. Les deux
        photographies de festival sont des images générées par intelligence artificielle ; le
        portrait d’Édouard Coquaz est une photographie réelle.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Voir la <Link href="/confidentialite">politique de confidentialité</Link>.
      </p>
    </main>
  );
}
