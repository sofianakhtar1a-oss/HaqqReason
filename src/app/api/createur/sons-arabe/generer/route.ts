import { NextResponse } from "next/server";
import { journaliser } from "@/lib/audit";
import { memeOrigine } from "@/lib/compte/session";
import liste from "@/lib/langues/arabe/sons/a-generer.json";
import { jetonPasserelle, synthetiser } from "@/lib/langues/arabe/sons/generation";
import { CHEMINS, empreinteSon, extensionSon, type Registre } from "@/lib/langues/arabe/sons/registre";
import { basePublique, ecrireRegistre, envoyerSon, lireRegistre } from "@/lib/langues/arabe/sons/serveur";
import { TEXTES_ESSAI, voixGeneree, VOIX_GENEREES } from "@/lib/langues/arabe/sons/voix-generees";
import { sessionCreateur } from "@/lib/session";

/*
 * La voix générée, pour le créateur seulement : où en est-on (GET), essayer une voix sur huit textes,
 * ou générer le lot suivant (POST). Chaque lot ne part que sur un geste du créateur dans le studio,
 * prix affiché avant ; les sons générés entrent « à valider » et ne jouent qu'après son ✓.
 */

export const maxDuration = 300;

const SANS_CACHE = { "Cache-Control": "private, no-store" };
const LOT_MAX = 40;

const NOMS_RANGS: Record<string, string> = {
  "1": "Parcours de lecture",
  "2": "Vocabulaire A1",
  "3": "Vocabulaire A2",
  "4": "Jeux de lettres, symboles, familles de mots",
  "5": "Vocabulaire B1 à C2",
  "6": "Phrases A1 et A2, cours, conjugueur",
  "7": "Les autres phrases : exemples B1 à C2, dictées, textes, histoires",
};

type Element = { dit: string; p: number; cle: string };
let elements: Element[] | null = null;
/** Tous les textes à générer, dans l'ordre de la validation (calculé une fois par instance). */
function tous(): Element[] {
  elements ??= Object.keys(liste.p)
    .sort((a, b) => Number(a) - Number(b))
    .flatMap((p) => (liste.p as Record<string, string[]>)[p].map((dit) => ({ dit, p: Number(p), cle: empreinteSon(dit) })));
  return elements;
}

const manquants = (r: Registre) => tous().filter((x) => !r.sons[x.cle]);

async function refus(requete: Request) {
  if (!memeOrigine(requete)) return NextResponse.json({ message: "Refusé." }, { status: 403, headers: SANS_CACHE });
  if (!(await sessionCreateur())) return NextResponse.json({ message: "Ta session a expiré. Reconnecte-toi." }, { status: 401, headers: SANS_CACHE });
  return null;
}

export async function GET(requete: Request) {
  const r = await refus(requete);
  if (r) return r;
  const registre = await lireRegistre();
  const reste = manquants(registre);
  const parRang = Object.keys(NOMS_RANGS).map((p) => {
    const x = reste.filter((e) => e.p === Number(p));
    return { p: Number(p), nom: NOMS_RANGS[p], n: x.length, c: x.reduce((s, e) => s + [...e.dit].length, 0) };
  });
  return NextResponse.json(
    {
      acces: jetonPasserelle(requete.headers) !== null,
      total: tous().length,
      restants: reste.length,
      caracteres: parRang.reduce((s, x) => s + x.c, 0),
      parRang,
      generes: Object.values(registre.sons).filter((x) => x.o === "generation").length,
    },
    { headers: SANS_CACHE },
  );
}

/** Fait plusieurs choses à la fois, sans dépasser `n` en même temps. */
async function parPaquets<T, R>(liste: T[], n: number, faire: (x: T) => Promise<R>): Promise<R[]> {
  const sortie: R[] = new Array(liste.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, liste.length) }, async () => {
      while (i < liste.length) {
        const k = i++;
        sortie[k] = await faire(liste[k]);
      }
    }),
  );
  return sortie;
}

export async function POST(requete: Request) {
  const r = await refus(requete);
  if (r) return r;
  let corps: { voix?: unknown; voixPerso?: unknown; essai?: unknown; combien?: unknown };
  try {
    corps = await requete.json();
  } catch {
    return NextResponse.json({ message: "Demande illisible." }, { status: 400, headers: SANS_CACHE });
  }
  const v = voixGeneree(String(corps.voix ?? ""));
  if (!v) return NextResponse.json({ message: `Voix inconnue (${VOIX_GENEREES.map((x) => x.id).join(", ")}).` }, { status: 400, headers: SANS_CACHE });
  const voixPerso = v.voixLibre && typeof corps.voixPerso === "string" && /^[\w.-]{2,80}$/.test(corps.voixPerso.trim()) ? corps.voixPerso.trim() : undefined;
  const acces = jetonPasserelle(requete.headers);
  if (!acces) return NextResponse.json({ message: "Ce serveur n'a pas d'accès à l'AI Gateway de Vercel (ni jeton OIDC, ni clé AI_GATEWAY_API_KEY)." }, { status: 503, headers: SANS_CACHE });
  const qui = `${v.nom}${voixPerso ? ` (voix ${voixPerso})` : ""}`;

  // L'essai : huit textes difficiles, pour comparer les voix à l'oreille (rien n'entre au registre).
  if (corps.essai === true) {
    const essais = await parPaquets(TEXTES_ESSAI, 4, async (texte) => {
      const s = await synthetiser(v, texte, acces, voixPerso);
      if (!s.ok) return { texte, message: s.message };
      const chemin = `essais/${v.id}/${empreinteSon(texte)}-${Date.now().toString(36)}.${extensionSon(s.type)}`;
      return (await envoyerSon(chemin, s.octets, s.type)) ? { texte, url: `${basePublique()}${chemin}` } : { texte, message: "L'espace des sons a refusé le fichier." };
    });
    await journaliser("sons_arabe_essai", { voix: qui });
    return NextResponse.json({ essais }, { headers: SANS_CACHE });
  }

  const combien = Math.max(1, Math.min(LOT_MAX, Number(corps.combien) || 20));
  const registre = await lireRegistre();
  const reste = manquants(registre);
  const lot = reste.slice(0, combien);
  let arret: string | null = null;
  const resultats = await parPaquets(lot, 4, async (e) => {
    if (arret) return false;
    const s = await synthetiser(v, e.dit, acces, voixPerso);
    if (!s.ok) {
      // Accès refusé, plus de crédits : inutile d'insister sur le reste du lot.
      if ([401, 402, 403, 503].includes(s.statut)) arret = s.message;
      return s.message;
    }
    const chemin = CHEMINS.fichier(e.cle, `g${Date.now().toString(36)}`, extensionSon(s.type));
    if (!(await envoyerSon(chemin, s.octets, s.type))) return "L'espace des sons a refusé le fichier.";
    registre.sons[e.cle] = { t: e.dit, c: chemin, s: "a-valider", o: "generation", q: qui, m: new Date().toISOString(), p: e.p };
    return true;
  });
  const faits = resultats.filter((x) => x === true).length;
  if (faits && !(await ecrireRegistre(registre, []))) return NextResponse.json({ message: "Le registre n'a pas pu être enregistré. Réessaie." }, { status: 500, headers: SANS_CACHE });
  if (faits) await journaliser("sons_arabe_generes", { voix: qui, n: faits });
  const erreurs = [...new Set(resultats.filter((x): x is string => typeof x === "string"))];
  return NextResponse.json({ faits, restants: reste.length - faits, erreurs, arret }, { headers: SANS_CACHE });
}
