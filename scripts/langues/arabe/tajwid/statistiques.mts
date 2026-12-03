/*
 * Le moteur du tajwīd passé sur tout le Coran : combien de fois chaque règle, et les désaccords avec les
 * signes du texte ʿuthmānī.
 *   npx tsx scripts/langues/arabe/tajwid/statistiques.mts [règle] [nombre]
 * Avec une règle : des exemples de cette règle (mot, lettres, prononciation).
 */
import { readFileSync } from "node:fs";
import { analyser, desaccord, lireVerset, prononcer, REGLES, type IdRegle, type Verset } from "../../../../src/lib/langues/arabe/tajwid/moteur";

const [voir, combien] = process.argv.slice(2);
const lignes = readFileSync(new URL("./coran.txt", import.meta.url), "utf8").split("\n");
const versets: Verset[] = [];
for (const l of lignes) {
  if (!l || l.startsWith("#")) continue;
  const [s, v, texte] = l.split("|");
  versets.push(lireVerset(Number(s), Number(v), texte));
}

const compte = new Map<IdRegle, number>();
const desaccords: string[] = [];
const exemples: string[] = [];
for (const v of versets) {
  for (const m of analyser(v)) {
    compte.set(m.regle, (compte.get(m.regle) ?? 0) + 1);
    const d = desaccord(v, m);
    if (d) desaccords.push(`${v.sourate}:${v.verset} ${v.textes[m.mot]} ${v.textes[m.mot + 1] ?? "∎"} — ${m.regle} : ${d}`);
    if (voir && m.regle === voir && exemples.length < Number(combien ?? 30)) {
      const a = m.suite ? Math.min(m.mot + 1, v.mots.length - 1) : m.mot;
      const de = m.avant ? m.mot - 1 : m.mot;
      const lettres = v.mots[m.mot].slice(m.de, m.a + 1).map((g) => g.o).join("");
      exemples.push(`${v.sourate}:${v.verset}  ${v.textes.slice(de, a + 1).join(" ")}  [${lettres}]  « ${prononcer(v, de, a, a === v.mots.length - 1 ? "arret" : "coupe")} »${m.note ? `  (${m.note})` : ""}`);
    }
  }
}
console.log(`${versets.length} versets`);
for (const id of Object.keys(REGLES) as IdRegle[]) console.log(`${String(compte.get(id) ?? 0).padStart(7)}  ${id}`);
console.log(`\n${desaccords.length} désaccord(s)`);
for (const d of desaccords.slice(0, 40)) console.log(`  ${d}`);
if (exemples.length) console.log(`\n${exemples.join("\n")}`);
