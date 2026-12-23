import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Politique de confidentialité — Éco-Preuve" };

export default function Confidentialite() {
  return (
    <main className="legal-page">
      <Link className="back" href="/">← Éco-Preuve</Link>
      <h1>Politique de confidentialité</h1>

      <h2>Responsable du traitement</h2>
      <p>
        COQUAZ SAS, Lieu-dit Fortassin l’Oustaou, 32300 Moncassin, France —{" "}
        <a href="mailto:contact@ecopreuve.fr">contact@ecopreuve.fr</a>.
      </p>

      <h2>Finalité</h2>
      <p>
        Gérer la liste d’attente d’Éco-Preuve et vous recontacter au sujet de l’accès au pilote.
        Vos données ne sont ni vendues ni utilisées à d’autres fins.
      </p>

      <h2>Base légale</h2>
      <p>Votre consentement, donné en cochant la case du formulaire. Vous pouvez le retirer à tout moment.</p>

      <h2>Données collectées</h2>
      <ul>
        <li>nom et adresse e-mail ;</li>
        <li>type d’événement, taille (jauge estimée) et ville ;</li>
        <li>votre réponse sur le prix envisagé ;</li>
        <li>la date de votre consentement.</li>
      </ul>

      <h2>Destinataires et sous-traitants</h2>
      <ul>
        <li>Vercel Inc. — hébergement du site et traitement de l’envoi du formulaire ;</li>
        <li>Supabase Inc. — stockage des données, serveurs situés dans l’Union européenne (Irlande).</li>
      </ul>

      <h2>Durée de conservation</h2>
      <p>24 mois à compter de votre inscription, puis suppression.</p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez des droits d’accès, de rectification, d’effacement, de limitation, d’opposition
        et de portabilité, ainsi que du droit de retirer votre consentement. Écrivez à{" "}
        <a href="mailto:contact@ecopreuve.fr">contact@ecopreuve.fr</a>. Vous pouvez aussi introduire
        une réclamation auprès de la CNIL (<a href="https://www.cnil.fr" rel="noopener noreferrer">cnil.fr</a>).
      </p>

      <h2>Cookies et traceurs</h2>
      <p>Ce site n’utilise aucun cookie publicitaire ni traceur de mesure d’audience.</p>

      <p className="maj">Dernière mise à jour : décembre 2026.</p>
    </main>
  );
}
