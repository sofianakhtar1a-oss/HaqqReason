/*
 * Range les histoires arabes contrôlées dans le site :
 *   donnees/langues/arabe/histoires/<id>.json        (le texte vocalisé, les traductions, la glose de chaque mot ;
 *                                                     servi par /api/langues/histoires/<id> après vérification des droits)
 *   src/lib/langues/arabe/histoires/catalogue.json   (la bibliothèque arabe : titres, niveaux, résumés, tailles)
 * Même format que les histoires anglaises : la phrase arabe occupe la place de l'anglais.
 * Une histoire qui ne passe pas le contrôle n'est pas rangée.
 *   npx tsx scripts/langues/arabe/histoires/construire.mts
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { formeArabe } from "../../../../src/lib/langues/arabe/ecriture";
import { TOUTES_LES_ENTREES_AR } from "../../../../src/lib/langues/arabe/themes/index";
import { estMot, type Glose, motsDe } from "../../../../src/lib/langues/histoires/texte";
import { cleArabe, controlerHistoire, DOSSIER, gloseDe, gloseFinale, type LotSource, lots, type Meta } from "./controle";

const NIVEAUX = ["A1", "A2", "B1", "B2", "C1", "C2"];
/** Vitesse de lecture d'un élève en arabe, en mots par minute, selon le niveau. */
const VITESSE: Record<string, number> = { A1: 35, A2: 45, B1: 55, B2: 65, C1: 75, C2: 85 };
const NIVEAU_MOT = new Map<string, number>();
for (const e of TOUTES_LES_ENTREES_AR) {
  const cle = formeArabe(e.en);
  const n = NIVEAUX.indexOf(e.niveau);
  if (!NIVEAU_MOT.has(cle) || n < NIVEAU_MOT.get(cle)!) NIVEAU_MOT.set(cle, n);
}
const CONTENU = new Set(["n", "v", "a", "d", "x", ""]);

type PhraseFinale = [ar: string, fr: string, g: (number | null)[]];
type PageFinale = { t?: string; tf?: string; p: PhraseFinale[][]; m: number[] };

const SITE = "donnees/langues/arabe/histoires";
mkdirSync(SITE, { recursive: true });
mkdirSync("src/lib/langues/arabe/histoires", { recursive: true });
const catalogue: Record<string, unknown>[] = [];
const ids = (existsSync(`${DOSSIER}/sortie`) ? readdirSync(`${DOSSIER}/sortie`) : []).filter((id) => existsSync(`${DOSSIER}/sortie/${id}/meta.json`));
const metas = new Map(ids.map((id) => [id, JSON.parse(readFileSync(`${DOSSIER}/sortie/${id}/meta.json`, "utf8")) as Meta]));
// La bibliothèque, du plus simple au plus avancé.
ids.sort((a, b) => NIVEAUX.indexOf(metas.get(a)!.niveau) - NIVEAUX.indexOf(metas.get(b)!.niveau) || a.localeCompare(b));

for (const id of ids) {
  const { problemes } = controlerHistoire(id);
  if (problemes.length) {
    console.log(`REFUSÉE ${id} : ${problemes.length} problème(s), par exemple : ${problemes[0]}`);
    continue;
  }
  const meta = metas.get(id)!;
  const table: Glose[] = [];
  const index = new Map<string, number>();
  const outils = new Set<number>();
  const ranger = (g: Glose) => {
    const k = JSON.stringify(g);
    if (!index.has(k)) {
      index.set(k, table.length);
      table.push(g);
    }
    return index.get(k)!;
  };
  const pages: PageFinale[] = [];
  let mots = 0;
  for (const f of lots(id)) {
    const lot = JSON.parse(readFileSync(`${DOSSIER}/sortie/${id}/${f}`, "utf8")) as LotSource;
    for (const page of lot.pages) {
      const cles = new Map<string, { i: number; rang: number }>();
      const p = page.p.map((para) =>
        para.map((ph): PhraseFinale => {
          const vus = new Map<string, number>();
          const ar = ph.ar.normalize("NFC").trim();
          const g = motsDe(ar).map((t) => {
            if (!estMot(t)) return null;
            mots++;
            const cle = cleArabe(t);
            const rang = (vus.get(cle) ?? 0) + 1;
            vus.set(cle, rang);
            const trouve = gloseDe(cle, rang, ph, lot.lexique)!;
            const finale = gloseFinale(trouve.glose, cle);
            const i = ranger(finale);
            if (trouve.ou === "outil") outils.add(i);
            if (trouve.ou !== "outil" && CONTENU.has(finale[2])) {
              const lemme = formeArabe(finale[1]);
              const n = NIVEAU_MOT.get(lemme) ?? 6;
              if (!cles.has(lemme)) cles.set(lemme, { i, rang: n });
            }
            return i;
          });
          return [ar, ph.fr.trim(), g];
        }),
      );
      const niveau = NIVEAUX.indexOf(meta.niveau);
      const m = [...cles.values()]
        .filter((c) => c.rang >= Math.max(0, niveau - 1))
        .sort((a, b) => b.rang - a.rang)
        .slice(0, 12)
        .map((c) => c.i);
      const finale: PageFinale = { p, m };
      if (page.titre) finale.t = page.titre.normalize("NFC").trim();
      if (page.titreFr) finale.tf = page.titreFr.trim();
      pages.push(finale);
    }
  }
  const histoire = {
    v: 1,
    id,
    titre: meta.titre.normalize("NFC"),
    titreFr: meta.titreFr,
    auteur: meta.auteur,
    niveau: meta.niveau,
    genre: meta.genre,
    resume: meta.resume,
    langue: "ar",
    mots,
    gloses: table,
    o: [...outils].sort((a, b) => a - b),
    pages,
    questions: meta.questions,
  };
  const texte = JSON.stringify(histoire);
  writeFileSync(`${SITE}/${id}.json`, texte);
  const version = createHash("sha1").update(texte).digest("hex").slice(0, 10);
  catalogue.push({
    id,
    titre: histoire.titre,
    titreFr: meta.titreFr,
    auteur: meta.auteur,
    niveau: meta.niveau,
    genre: meta.genre,
    resume: meta.resume,
    pages: pages.length,
    mots,
    minutes: Math.max(5, Math.round(mots / (VITESSE[meta.niveau] ?? 55))),
    chapitres: pages.filter((p) => p.t).length,
    ...(meta.longue ? { longue: true } : {}),
    version,
  });
  console.log(`OK ${id} : ${meta.niveau}, ${pages.length} pages, ${mots} mots, ${table.length} gloses, ${Math.round(Buffer.byteLength(texte) / 1024)} Ko`);
}
writeFileSync("src/lib/langues/arabe/histoires/catalogue.json", `${JSON.stringify(catalogue, null, 1)}\n`);
console.log(`${catalogue.length} histoire(s) dans la bibliothèque arabe`);
