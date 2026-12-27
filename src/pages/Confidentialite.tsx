import SeoHead from "@/components/SeoHead";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PRIVACY_META } from "@/data/routeMeta";
import { openCookieSettings } from "@/lib/consent";

const Confidentialite = () => (
  <div className="min-h-screen">
    <SeoHead meta={PRIVACY_META} />
    <Navigation />
    <main className="container mx-auto max-w-3xl px-4 pb-16 pt-32 sm:pt-40">
      <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary">Politique de confidentialité</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-heading [&_h2]:font-semibold [&_h2]:text-primary [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        <p>
          Cette page explique quelles données personnelles sont utilisées sur hn-renovation.fr, pourquoi, et comment
          exercer vos droits.
        </p>

        <h2>Responsable du traitement</h2>
        <p>
          HN Rénovation, 103 rue Saint Ladre, 59400 Cambrai. Téléphone :{" "}
          <a href="tel:+33602228001" className="underline">06 02 22 80 01</a>. E-mail :{" "}
          <a href="mailto:hn.renovation.fr@gmail.com" className="underline">hn.renovation.fr@gmail.com</a>.
        </p>

        <h2>Demande de devis</h2>
        <p>
          Le formulaire recueille votre nom, votre e-mail et la description de votre projet. Le téléphone, la commune, la
          surface et le type de prestation sont facultatifs. La page depuis laquelle vous écrivez est aussi transmise.
          Ces informations servent uniquement à répondre à votre demande et à établir un devis. Elles ne sont ni vendues
          ni cédées.
        </p>
        <p>
          Le formulaire est acheminé par Formspree, un prestataire établi aux États-Unis, puis reçu dans notre
          messagerie. Vos informations sont conservées le temps nécessaire au suivi de votre demande et, si le chantier
          est réalisé, le temps exigé par nos obligations légales.
        </p>

        <h2>Mesure d’audience</h2>
        <p>
          Google Analytics n’est chargé que si vous l’acceptez. Il nous indique les pages consultées, les demandes de
          devis envoyées et les clics sur le téléphone ou l’e-mail, sans nous transmettre le contenu de vos messages.
          Votre choix est gardé six mois dans votre navigateur.{" "}
          <button type="button" onClick={openCookieSettings} className="underline">Modifier mon choix</button>
        </p>

        <h2>Services externes</h2>
        <ul>
          <li>Google Maps affiche une carte sur certaines pages. Google reçoit alors votre adresse IP et peut déposer des cookies.</li>
          <li>Render et Cloudflare hébergent et acheminent le site et ses photos. Ils traitent les données techniques de connexion, comme l’adresse IP.</li>
        </ul>

        <h2>Vos droits</h2>
        <p>
          Vous pouvez demander l’accès à vos données, leur correction ou leur suppression, limiter leur utilisation ou
          vous y opposer, en écrivant à l’adresse e-mail ci-dessus. Vous pouvez aussi adresser une réclamation à la{" "}
          <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer" className="underline">CNIL</a>.
        </p>
      </div>
    </main>
    <Footer />
  </div>
);

export default Confidentialite;
