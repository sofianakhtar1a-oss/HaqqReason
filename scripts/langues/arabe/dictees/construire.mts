/*
 * Range les dictées arabes contrôlées dans le site : donnees/langues/arabe/dictees/<niveau>.json et,
 * pour la série longue, donnees/langues/arabe/dictees/longues/<niveau>.json
 * (hors du dossier public : la liste et le texte sont servis par /api/langues/dictees/<niveau>?langue=ar).
 * Un niveau qui ne passe pas le contrôle n'est pas rangé.
 *   npx tsx scripts/langues/arabe/dictees/construire.mts
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { cheminSortie, controlerNiveau, NIVEAUX } from "./controle";

for (const longues of [false, true]) {
  const site = `donnees/langues/arabe/dictees${longues ? "/longues" : ""}`;
  mkdirSync(site, { recursive: true });
  for (const niveau of NIVEAUX) {
    const nom = `${longues ? "longues " : ""}${niveau}`;
    if (!existsSync(cheminSortie(niveau, longues))) {
      console.log(`ABSENT ${nom}`);
      continue;
    }
    const { problemes, fichier } = controlerNiveau(niveau, longues);
    if (problemes.length || !fichier) {
      console.log(`REFUSÉ ${nom} : ${problemes.length} problème(s), par exemple : ${problemes[0]}`);
      continue;
    }
    const sortie = fichier.dictees.map((d) => ({ n: d.n, titre: d.titre.trim(), piege: d.piege.trim(), phrases: d.phrases.map((p) => [p.ar.normalize("NFC").trim(), p.fr.trim()]) }));
    writeFileSync(`${site}/${niveau}.json`, `${JSON.stringify(sortie)}\n`);
    console.log(`OK ${nom} : ${sortie.length} dictées`);
  }
}
