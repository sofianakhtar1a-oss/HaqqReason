/*
 * Vérifie un fichier de corrections de la relecture du sens (corrections/NN.txt) sans rien écrire :
 *   npx tsx scripts/langues/arabe/unifie/verifier-corrections.mts NN
 * Chaque ligne « id | champ | valeur » vise une fiche qui existe, un champ connu, une valeur bien formée
 * (arabe entièrement vocalisé, niveau et nature connus). Le vocabulaire n'est reconstruit qu'à la fin,
 * une seule fois, par construire.mts.
 */
import { readdirSync, readFileSync } from "node:fs";
import { motsMalVocalises, soukounsQuiSeSuivent } from "../../../../src/lib/langues/arabe/ecriture";

const nn = process.argv[2];
if (!nn) throw new Error("Donne le numéro du lot : verifier-corrections.mts 07");
const RANGES = "src/lib/langues/arabe/themes/unifie";
const ids = new Map<string, string[]>();
for (const f of readdirSync(RANGES).filter((x) => x.endsWith(".ts") && x !== "index.ts"))
  for (const l of readFileSync(`${RANGES}/${f}`, "utf8").split("\n")) if (l.startsWith("ar:")) ids.set(l.split(" | ")[0], l.split(" | "));
const CHAMPS = new Set(["ar", "fr", "nature", "niveau", "api", "formes", "exAr", "exFr", "retirer"]);
const NATURES = new Set(["n", "v", "adj", "adv", "expr", "prep", "pron", "conj", "det"]);
const NIVEAUX = new Set(["A1", "A2", "B1", "B2", "C1", "C2"]);
const problemes: string[] = [];
let n = 0;
const lignes = readFileSync(`scripts/langues/arabe/unifie/corrections/${nn}.txt`, "utf8").split("\n");
lignes.forEach((brut, i) => {
  const l = brut.trim();
  if (!l || l.startsWith("#")) return;
  const ou = `ligne ${i + 1}`;
  const champs = l.split("|").map((x) => x.trim());
  if (champs.length !== 3) return void problemes.push(`${ou} : 3 champs attendus (id | champ | valeur), ${champs.length} trouvés`);
  const [id, quoi, valeur] = champs;
  n++;
  // Une fiche déjà retirée n'est plus dans le vocabulaire rangé ; construire.mts vérifie qu'elle existait.
  if (!ids.has(id) && quoi !== "retirer") problemes.push(`${ou} : fiche inconnue « ${id} »`);
  if (!CHAMPS.has(quoi)) problemes.push(`${ou} : champ inconnu « ${quoi} »`);
  if (!valeur && quoi !== "formes") problemes.push(`${ou} : valeur vide`);
  if (quoi === "nature" && !NATURES.has(valeur)) problemes.push(`${ou} : nature inconnue « ${valeur} »`);
  if (quoi === "niveau" && !NIVEAUX.has(valeur)) problemes.push(`${ou} : niveau inconnu « ${valeur} »`);
  if ((quoi === "ar" || quoi === "exAr" || (quoi === "formes" && valeur !== "-")) && valeur) {
    const mal = motsMalVocalises(valeur);
    if (mal.length) problemes.push(`${ou} : arabe mal vocalisé : ${mal.join(", ")}`);
    const ss = soukounsQuiSeSuivent(valeur);
    if (ss.length) problemes.push(`${ou} : deux soukouns qui se suivent : ${ss.join(" ; ")}`);
  }
  if (quoi === "exAr" && !/[.؟!]$/.test(valeur)) problemes.push(`${ou} : l'exemple arabe finit par . ؟ ou !`);
  if (quoi === "exFr" && !/[.?!»…]$/.test(valeur)) problemes.push(`${ou} : l'exemple français finit par une ponctuation`);
  if ((quoi === "fr" || quoi === "exFr" || quoi === "api") && /[؀-ۿ]/.test(valeur)) problemes.push(`${ou} : de l'arabe dans le champ ${quoi}`);
  if (quoi === "ar" && /[A-Za-z]/.test(valeur)) problemes.push(`${ou} : des lettres latines dans l'arabe`);
});
for (const p of problemes) console.log(`PROBLÈME ${p}`);
console.log(`${n} correction(s), ${problemes.length} problème(s)`);
