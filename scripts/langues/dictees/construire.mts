/*
 * Range les dictées contrôlées dans le site : donnees/langues/dictees/<niveau>.json et, pour la
 * série longue, donnees/langues/dictees/longues/<niveau>.json
 * (hors du dossier public : servies par /api/langues/dictees/…, après vérification des droits Premium)
 * (forme compacte : [anglais, traduction] pour chaque phrase). Un niveau qui ne passe pas le
 * contrôle n'est pas rangé.
 *   npx tsx scripts/langues/dictees/construire.mts
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { cheminSortie, controlerNiveau, type FichierDictees, NIVEAUX } from "./controle";

for (const longues of [false, true]) {
  const site = `donnees/langues/dictees${longues ? "/longues" : ""}`;
  mkdirSync(site, { recursive: true });
  for (const niveau of NIVEAUX) {
    const nom = `${longues ? "longues " : ""}${niveau}`;
    if (!existsSync(cheminSortie(niveau, longues))) {
      console.log(`ABSENT ${nom}`);
      continue;
    }
    const r = controlerNiveau(niveau, undefined, longues);
    if (r.problemes.length) {
      console.log(`REFUSÉ ${nom} : ${r.problemes.length} problème(s), par exemple : ${r.problemes[0]}`);
      continue;
    }
    const f = JSON.parse(readFileSync(cheminSortie(niveau, longues), "utf8")) as FichierDictees;
    const sortie = f.dictees.map((d) => ({ n: d.n, titre: d.titre.trim(), piege: d.piege.trim(), phrases: d.phrases.map((ph) => [ph.en.trim(), ph.fr.trim()]) }));
    writeFileSync(`${site}/${niveau}.json`, `${JSON.stringify(sortie)}\n`);
    console.log(`RANGÉ ${nom} : ${r.dictees} dictées, ${r.mots} mots`);
  }
}
