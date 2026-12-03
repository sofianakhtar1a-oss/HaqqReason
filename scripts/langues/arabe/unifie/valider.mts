/*
 * Contrôle du vocabulaire arabe unifié.
 *   npx tsx scripts/langues/arabe/unifie/valider.mts classes        (les mots rangés)
 *   npx tsx scripts/langues/arabe/unifie/valider.mts nouveaux [NN]  (les mots nouveaux, un fichier ou tous)
 * Finit sur « N problème(s) » ; 0 problème : c'est bon.
 */
import { formeArabe } from "../../../../src/lib/langues/arabe/ecriture";
import { lireClasses, lireExistants, lireHomographes, lireNouveaux, nfc } from "./controle";

const [quoi, num] = process.argv.slice(2);
let problemes: string[] = [];
let avis: string[] = [];

if (quoi === "classes") {
  const r = lireClasses();
  problemes = r.problemes;
  const par = new Map<string, number>();
  for (const t of r.theme.values()) par.set(t, (par.get(t) ?? 0) + 1);
  console.log(`${r.theme.size} mots rangés : ${[...par].map(([t, n]) => `${t} ${n}`).join(", ")}`);
} else if (quoi === "nouveaux") {
  const seul = num ? `${num.padStart(2, "0")}.txt` : undefined;
  const r = lireNouveaux(seul);
  problemes = r.problemes;
  avis = r.avis;
  // Les doublons : un mot déjà là (même écriture vocalisée), ou deux fois parmi les nouveaux.
  const deja = new Map(lireExistants().map((e) => [e.ar, e]));
  const toutes = num ? lireNouveaux().mots : r.mots;
  const vus = new Map<string, string>();
  const homographes = lireHomographes();
  for (const m of toutes) {
    const e = homographes.has(`${nfc(m.ar)}|${m.nature}`) ? undefined : deja.get(nfc(m.ar));
    const ici = !seul || m.fichier === seul;
    if (e && ici) problemes.push(`${m.ou} : « ${m.ar} » est déjà dans le vocabulaire (${e.id}, « ${e.fr} »)`);
    const cle = homographes.has(`${nfc(m.ar)}|${m.nature}`) ? `${nfc(m.ar)}|${m.nature}` : nfc(m.ar);
    if (vus.has(cle) && ici) problemes.push(`${m.ou} : « ${m.ar} » figure déjà (${vus.get(cle)})`);
    if (!vus.has(cle)) vus.set(cle, m.ou);
  }
  const nus = new Map<string, string[]>();
  const sansArticle = (s: string) => s.replace(/^ال(?=..)/, "");
  for (const e of lireExistants()) nus.set(sansArticle(e.nu), [...(nus.get(sansArticle(e.nu)) ?? []), `${e.ar} « ${e.fr} »`]);
  for (const m of r.mots) {
    const memes = nus.get(sansArticle(formeArabe(m.ar)));
    if (memes && !deja.has(nfc(m.ar))) avis.push(`${m.ou} : « ${m.ar} » (« ${m.fr} ») s'écrit comme ${memes.join(" ; ")} : vérifie que ce n'est pas le même mot`);
  }
  const parNiveau: Record<string, number> = {};
  for (const m of r.mots) parNiveau[m.niveau] = (parNiveau[m.niveau] ?? 0) + 1;
  console.log(`${r.mots.length} mots nouveaux valides (${Object.entries(parNiveau).sort().map(([n, c]) => `${n} ${c}`).join(", ")})`);
} else {
  console.log("Usage : valider.mts classes | nouveaux [NN]");
  process.exit(2);
}
for (const a of avis.slice(0, 400)) console.log(`avis    ${a}`);
if (avis.length > 400) console.log(`… et ${avis.length - 400} avis de plus`);
for (const p of problemes) console.log(`PROBLÈME ${p}`);
console.log(`\n${problemes.length} problème(s), ${avis.length} avis.`);
process.exit(problemes.length ? 1 : 0);
