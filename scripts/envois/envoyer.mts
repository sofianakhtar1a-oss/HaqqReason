/**
 * Envois directs : ajouter ou corriger le contenu du site sans le mode créateur (voir docs/ENVOIS-DIRECTS.md).
 *
 *   tsx scripts/envois/envoyer.mts essai                                    la porte est-elle ouverte ?
 *   tsx scripts/envois/envoyer.mts plan --vers plan.json                    blocs, catégories, liste des articles
 *   tsx scripts/envois/envoyer.mts chercher "mot" [--vers fichier.json]     dans les articles et les traductions d'images
 *   tsx scripts/envois/envoyer.mts lire <id> [<id>…] --vers articles.json   articles complets
 *   tsx scripts/envois/envoyer.mts fonds fichier.json [--images dossier] [--brouillon]
 *   tsx scripts/envois/envoyer.mts images dossier                           les images encore attendues par les articles
 *   tsx scripts/envois/envoyer.mts traductions fichier.json
 *   tsx scripts/envois/envoyer.mts telecharger <id> --vers image.webp
 *   tsx scripts/envois/envoyer.mts joindre <id de l'article> fichier.pdf    un document ou une vidéo
 *   tsx scripts/envois/envoyer.mts operations fichier.json                  [{ "operation": "corriger_article", "donnees": {…} }, …]
 *
 * « --resume "…" » : la ligne qui s'affichera dans le journal du créateur (exigée pour tout ce qui modifie le site).
 * Aucune dépendance : Node, git, et le droit d'écrire dans le dépôt.
 */
import { execFileSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { nouvelleCleReponse, ouvrirReponse, sceller, type Contenu } from "../../src/lib/envois/scelle";

const ICI = dirname(fileURLToPath(import.meta.url));
const DEPOT = join(ICI, "..", "..");
/** La limite du serveur est de 4,5 Mo par demande : un peu de marge pour le sceau. */
const LOT_AU_PLUS = 3_600_000;
const ATTENTE_AU_PLUS = 45 * 60_000;

export type Paquet = { operation: string; donnees?: Record<string, unknown>; fichiers?: Uint8Array[] };
export type Reponse = { operation: string; code: string; resultat: Record<string, unknown> | null; fichiers: Buffer[] };

const git = (dossier: string, ...a: string[]): string => execFileSync("git", a, { cwd: dossier, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 1 << 28 }).trim();
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
const adresse = (): string => {
  const noms = git(DEPOT, "remote").split("\n");
  return git(DEPOT, "remote", "get-url", noms.includes("github") ? "github" : "origin");
};
const pointe = (url: string, branche: string): string => git(DEPOT, "ls-remote", url, `refs/heads/${branche}`).split("\t")[0] ?? "";

/** Pose les paquets sur la branche « envois », attend la réponse, et rapporte la branche « retours ». */
async function passage(url: string, paquets: Buffer[], sujet: string): Promise<string> {
  const dossier = mkdtempSync(join(tmpdir(), "envois-"));
  cpSync(join(ICI, "branche"), dossier, { recursive: true });
  mkdirSync(join(dossier, "paquets"));
  paquets.forEach((p, k) => writeFileSync(join(dossier, "paquets", `${String(k + 1).padStart(4, "0")}.bin`), p));
  git(dossier, "init", "-q", "-b", "envois");
  git(dossier, "config", "user.name", "Claude");
  git(dossier, "config", "user.email", "noreply@anthropic.com");
  git(dossier, "add", "-A");
  // Un identifiant dans le message : deux envois identiques restent deux envois.
  git(dossier, "commit", "-q", "-m", `Envoi ${sujet} ${randomUUID().slice(0, 8)}`);
  const attendu = `Retour ${git(dossier, "rev-parse", "HEAD")}`;
  git(dossier, "push", "-q", "--force", url, "envois");
  const debut = Date.now();
  for (let avant = ""; Date.now() - debut < ATTENTE_AU_PLUS; ) {
    await pause(Date.now() - debut < 120_000 ? 5000 : 15_000);
    const maintenant = pointe(url, "retours");
    if (!maintenant || maintenant === avant) continue;
    avant = maintenant;
    git(dossier, "fetch", "-q", "--depth", "1", url, "retours");
    if (git(dossier, "log", "-1", "--format=%s", "FETCH_HEAD") !== attendu) continue;
    const retours = join(dossier, "retours-lus");
    mkdirSync(retours);
    git(dossier, "--work-tree", retours, "checkout", "-q", "FETCH_HEAD", "--", ".");
    return retours;
  }
  throw new Error("Aucune réponse du site : regarde l'onglet Actions du dépôt.");
}

type Site = { ok: boolean; ouverte?: boolean; cle?: string };
const lireSite = (retours: string): Site => JSON.parse(readFileSync(join(retours, "site.json"), "utf8")) as Site;

/** La dernière clé publique connue du site, ou un passage à vide pour la demander. */
async function clePubliqueDuSite(url: string): Promise<string> {
  if (pointe(url, "retours")) {
    git(DEPOT, "fetch", "-q", "--depth", "1", url, "retours");
    const site = JSON.parse(git(DEPOT, "show", "FETCH_HEAD:site.json")) as Site;
    if (site.cle) return site.cle;
  }
  const site = lireSite(await passage(url, [], "(clé)"));
  if (!site.cle) throw new Error("Le site n'a pas répondu.");
  return site.cle;
}

/** Envoie des paquets dans l'ordre et rend les réponses du site, dans le même ordre. */
export async function envoyer(paquets: Paquet[]): Promise<Reponse[]> {
  const url = adresse();
  let cle = await clePubliqueDuSite(url);
  for (let essai = 0; ; essai++) {
    const reponses = paquets.map(() => nouvelleCleReponse());
    const cree = Math.floor(Date.now() / 1000);
    const scelles = paquets.map((p, k) => sceller(cle, { operation: p.operation, donnees: p.donnees ?? {}, reponse: reponses[k], cree }, p.fichiers));
    const retours = await passage(url, scelles, `(${paquets.length})`);
    const site = lireSite(retours);
    const codes = new Map(readFileSync(join(retours, "etat.txt"), "utf8").trim().split("\n").filter(Boolean).map((l) => l.split(" ") as [string, string]));
    // La clé du site a changé depuis la dernière fois : rien n'a été lu, on recommence avec la nouvelle.
    if (essai === 0 && site.cle && site.cle !== cle) {
      cle = site.cle;
      continue;
    }
    if (site.ouverte === false) throw new Error("Le créateur a coupé les envois directs (Outils › Envois directs).");
    return paquets.map((p, k) => {
      const nom = String(k + 1).padStart(4, "0");
      const chemin = join(retours, `${nom}.bin`);
      const lue: Contenu | null = codes.get(nom) === "200" && existsSync(chemin) ? ouvrirReponse(reponses[k], readFileSync(chemin)) : null;
      return { operation: p.operation, code: codes.get(nom) ?? "non remis", resultat: (lue?.fiche.resultat as Record<string, unknown> | undefined) ?? null, fichiers: lue?.fichiers ?? [] };
    });
  }
}

/** Coupe une liste en lots, par nombre et par poids. */
export function lots<T>(liste: T[], nombre: number, poids: (x: T) => number, auPlus = LOT_AU_PLUS): T[][] {
  const sortie: T[][] = [];
  let charge = 0;
  for (const x of liste) {
    const p = poids(x);
    const dernier = sortie[sortie.length - 1];
    if (!dernier || dernier.length >= nombre || charge + p > auPlus) {
      sortie.push([x]);
      charge = p;
    } else {
      dernier.push(x);
      charge += p;
    }
  }
  return sortie;
}

const poidsJson = (x: unknown): number => Buffer.byteLength(JSON.stringify(x));
const json = (chemin: string): Record<string, unknown> => JSON.parse(readFileSync(chemin, "utf8").replace(/^\ufeff/, "")) as Record<string, unknown>;

/** Les images d'un dossier, par identifiant : les seize signes hexadécimaux de la fin du nom, ou l'identifiant entier. */
function imagesDuDossier(dossier: string): Map<string, string> {
  const sortie = new Map<string, string>();
  for (const nom of readdirSync(dossier)) {
    const base = basename(nom, extname(nom)).toLowerCase();
    const entier = /[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.exec(base)?.[0];
    const court = /[0-9a-f]{16}$/.exec(base)?.[0];
    if (entier) sortie.set(entier, join(dossier, nom));
    else if (court) sortie.set(court, join(dossier, nom));
  }
  return sortie;
}

/** Les images attendues par les articles et présentes dans le dossier, prêtes à partir. */
export async function paquetsImages(dossier: string): Promise<{ paquets: Paquet[]; absentes: string[] }> {
  const [attente] = await envoyer([{ operation: "images_attendues" }]);
  const ids = [...((attente.resultat?.ids as string[] | undefined) ?? []), ...((attente.resultat?.documents as string[] | undefined) ?? [])];
  const locales = imagesDuDossier(dossier);
  const trouvees = ids.map((id) => ({ id, chemin: locales.get(id) ?? locales.get(id.replaceAll("-", "").slice(0, 16)) })).filter((x): x is { id: string; chemin: string } => Boolean(x.chemin));
  const connues = new Set(trouvees.map((x) => x.id));
  const petites = trouvees.filter((x) => statSync(x.chemin).size <= LOT_AU_PLUS);
  const paquets: Paquet[] = lots(petites, 40, (x) => statSync(x.chemin).size).map((lot) => ({ operation: "images", donnees: { ids: lot.map((x) => x.id) }, fichiers: lot.map((x) => readFileSync(x.chemin)) }));
  for (const x of trouvees.filter((y) => !petites.includes(y))) {
    const { depot, morceaux } = enMorceaux(readFileSync(x.chemin));
    paquets.push(...morceaux, { operation: "images", donnees: { ids: [x.id], ...depot } });
  }
  if (paquets.length > 0) paquets.push({ operation: "images_fin", donnees: { envoyees: trouvees.length } });
  return { paquets, absentes: ids.filter((id) => !connues.has(id)) };
}

/** Un gros fichier part en morceaux, que le site assemble et vérifie. */
export function enMorceaux(octets: Buffer): { depot: Record<string, unknown>; morceaux: Paquet[] } {
  const depot = randomUUID();
  const morceaux: Paquet[] = [];
  for (let k = 0; k * LOT_AU_PLUS < octets.length; k++)
    morceaux.push({ operation: "deposer", donnees: { depot, rang: k }, fichiers: [octets.subarray(k * LOT_AU_PLUS, (k + 1) * LOT_AU_PLUS)] });
  return { depot: { depot, morceaux: morceaux.length, sha256: createHash("sha256").update(octets).digest("hex") }, morceaux };
}

export function paquetsFonds(fonds: Record<string, unknown>, publier: boolean): Paquet[] {
  const { source } = fonds;
  const articles = (fonds.articles as { cle: string }[] | undefined) ?? [];
  const fusions = (fonds.fusions as unknown[] | undefined) ?? [];
  return [
    { operation: "fonds_categories", donnees: { source, categories: fonds.categories ?? [] } },
    ...lots(articles, 5, poidsJson).map((lot) => ({ operation: "fonds_articles", donnees: { source, articles: lot, publier } })),
    ...(fusions.length > 0 ? [{ operation: "fonds_fusions", donnees: { source, fusions } }] : []),
    { operation: "fonds_fin", donnees: { source, crees: 0, modifies: articles.length, cles: articles.map((a) => a.cle) } },
  ];
}

export function paquetsTraductions(fichier: Record<string, unknown>): Paquet[] {
  const lignes = Object.entries((fichier.traductions as Record<string, string> | undefined) ?? {}).map(([id, texte]) => ({ id, texte }));
  return [...lots(lignes, 100, poidsJson).map((lot) => ({ operation: "traductions", donnees: { lignes: lot } })), { operation: "traductions_fin", donnees: { enregistrees: lignes.length } }];
}

// ----------------------------------------------------------------------
// Ligne de commande
// ----------------------------------------------------------------------

async function principal(): Promise<void> {
  const mots: string[] = [];
  const options = new Map<string, string>();
  const recu = process.argv.slice(2);
  for (let k = 0; k < recu.length; k++) {
    if (recu[k] === "--brouillon") options.set("brouillon", "oui");
    else if (recu[k].startsWith("--")) options.set(recu[k].slice(2), recu[++k] ?? "");
    else mots.push(recu[k]);
  }
  const [commande, ...suite] = mots;
  const vers = options.get("vers");
  const montrer = (x: unknown) => (vers ? (writeFileSync(vers, JSON.stringify(x, null, 1)), console.log(`Rangé dans ${vers}.`)) : console.log(JSON.stringify(x, null, 1)));
  const lire = async (p: Paquet): Promise<Reponse> => {
    const [r] = await envoyer([p]);
    if (!r.resultat?.ok) throw new Error(String(r.resultat?.message ?? `Réponse ${r.code}.`));
    return r;
  };
  /** Tout ce qui modifie le site finit par une ligne au journal du créateur. */
  const ecrire = async (paquets: Paquet[]): Promise<Reponse[]> => {
    const resume = options.get("resume")?.trim();
    if (!resume) throw new Error("Ajoute --resume \"…\" : la ligne que le créateur lira dans son journal.");
    const reponses = await envoyer([...paquets, { operation: "terminer", donnees: { resume } }]);
    const total = { crees: 0, modifies: 0, inchanges: 0, enregistrees: 0, retirees: 0, inconnues: 0, pretes: 0 };
    let ennuis = 0;
    for (const [k, r] of reponses.entries()) {
      const bilan = (r.resultat?.bilan ?? {}) as Record<string, unknown>;
      for (const nom of Object.keys(total) as (keyof typeof total)[]) if (typeof bilan[nom] === "number") total[nom] += bilan[nom] as number;
      if (Array.isArray(r.resultat?.pretes)) total.pretes += r.resultat.pretes.length;
      const mal = [...((bilan.erreurs as string[] | undefined) ?? []), ...((bilan.laisses as string[] | undefined) ?? [])];
      if (r.resultat === null || r.resultat.ok === false || r.resultat.statut === "erreur") mal.push(String(r.resultat?.message ?? `réponse ${r.code}`));
      for (const m of mal) console.log(`  ${k + 1}. ${r.operation} : ${m}`);
      ennuis += mal.length;
    }
    console.log(`${reponses.length} paquets remis, ${ennuis} à regarder.`, Object.entries(total).filter(([, v]) => v > 0).map(([n, v]) => `${n} ${v}`).join(", "));
    return reponses;
  };

  if (commande === "essai") montrer(lireSite(await passage(adresse(), [], "(essai)")));
  else if (commande === "plan") montrer((await lire({ operation: "plan" })).resultat);
  else if (commande === "chercher") montrer((await lire({ operation: "chercher", donnees: { mot: suite.join(" ") } })).resultat);
  else if (commande === "lire") montrer((await lire({ operation: "lire_articles", donnees: { ids: suite } })).resultat);
  else if (commande === "telecharger") {
    const morceaux: Buffer[] = [];
    for (let taille = 1, debut = 0; debut < taille; ) {
      const r = await lire({ operation: "telecharger", donnees: { id: suite[0], debut } });
      if (!r.fichiers[0]?.length) break;
      morceaux.push(r.fichiers[0]);
      debut += r.fichiers[0].length;
      taille = Number(r.resultat?.taille) || debut;
    }
    writeFileSync(vers ?? `${suite[0]}.bin`, Buffer.concat(morceaux));
  } else if (commande === "fonds") {
    await ecrire(paquetsFonds(json(suite[0]), options.get("brouillon") !== "oui"));
    const dossier = options.get("images");
    if (dossier) {
      const { paquets, absentes } = await paquetsImages(dossier);
      if (paquets.length > 0) await ecrire(paquets);
      console.log(`Images attendues et absentes du dossier : ${absentes.length}.`, absentes.slice(0, 20).join(" "));
    }
  } else if (commande === "images") {
    const { paquets, absentes } = await paquetsImages(suite[0]);
    if (paquets.length > 0) await ecrire(paquets);
    console.log(`Images attendues et absentes du dossier : ${absentes.length}.`, absentes.slice(0, 20).join(" "));
  } else if (commande === "traductions") await ecrire(paquetsTraductions(json(suite[0])));
  else if (commande === "joindre") {
    const octets = readFileSync(suite[1]);
    const donnees = { cible: { type: options.get("dans") === "categorie" ? "categorie" : "article", id: suite[0] }, nom: basename(suite[1]), type: options.get("type") ?? "" };
    const gros = octets.length > LOT_AU_PLUS ? enMorceaux(octets) : null;
    await ecrire(gros ? [...gros.morceaux, { operation: "joindre", donnees: { ...donnees, ...gros.depot } }] : [{ operation: "joindre", donnees, fichiers: [octets] }]);
  } else if (commande === "operations") {
    const reponses = await ecrire(json(suite[0]) as unknown as Paquet[]);
    if (vers) montrer(reponses.map(({ operation, code, resultat }) => ({ operation, code, resultat })));
  } else {
    console.log(readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0].replace(/^\/\*\*\n| \* ?/gm, ""));
    process.exitCode = commande ? 1 : 0;
  }
  for (const d of readdirSync(tmpdir())) if (/^envois-[\w-]{6}$/.test(d)) rmSync(join(tmpdir(), d), { recursive: true, force: true });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  principal().catch((e: unknown) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  });
}
