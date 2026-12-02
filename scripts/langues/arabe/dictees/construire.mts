/*
 * Range les dictées arabes contrôlées dans le site : donnees/langues/arabe/dictees/<niveau>.json
 * (hors du dossier public : la liste et le texte sont servis par /api/langues/dictees/<niveau>?langue=ar).
 * Un niveau qui ne passe pas le contrôle n'est pas rangé.
 *   npx tsx scripts/langues/arabe/dictees/construire.mts
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { controlerNiveau, NIVEAUX } from "./controle";

const SITE = "donnees/langues/arabe/dictees";
mkdirSync(SITE, { recursive: true });
for (const niveau of NIVEAUX) {
  const { problemes, fichier } = controlerNiveau(niveau);
  if (problemes.length || !fichier) {
    console.log(`REFUSÉ ${niveau} : ${problemes.length} problème(s), par exemple : ${problemes[0]}`);
    continue;
  }
  const sortie = fichier.dictees.map((d) => ({ n: d.n, titre: d.titre.trim(), piege: d.piege.trim(), phrases: d.phrases.map((p) => [p.ar.normalize("NFC").trim(), p.fr.trim()]) }));
  writeFileSync(`${SITE}/${niveau}.json`, `${JSON.stringify(sortie)}\n`);
  console.log(`OK ${niveau} : ${sortie.length} dictées`);
}
