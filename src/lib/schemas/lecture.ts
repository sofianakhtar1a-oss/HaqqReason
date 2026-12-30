import type { DonneesSchema, LienSchema, NoeudSchema } from "./modele";

/*
 * Lecture d'un graphe comme un texte : des étapes qui se suivent, et des branches quand un élément en ouvre plusieurs.
 * Sert aux écrans étroits, où le dessin serait trop petit pour être lu, et montre aussi les commentaires des éléments.
 */

export type Etape = {
  noeud: NoeudSchema;
  /** Texte du lien qui mène à cette étape (« donc », « si oui »…). */
  lien: string;
  nature: LienSchema["nature"];
  /** L'élément a déjà été lu plus haut : on y renvoie sans le répéter. */
  renvoi: boolean;
  branches: Etape[][];
};

export type Lecture = { departs: Etape[][]; suites: Etape[][] };

/** Les suites de départ (les éléments vers lesquels rien ne mène), puis celles où plusieurs d'entre elles se rejoignent. */
export function ordreDeLecture(d: Pick<DonneesSchema, "noeuds" | "liens">): Lecture {
  const noeuds = new Map(d.noeuds.map((n) => [n.id, n]));
  const liens = d.liens.filter((l) => l.de !== l.vers && noeuds.has(l.de) && noeuds.has(l.vers));
  const sortants = new Map<string, LienSchema[]>();
  const entrants = new Map<string, LienSchema[]>();
  for (const l of liens) {
    sortants.set(l.de, [...(sortants.get(l.de) ?? []), l]);
    entrants.set(l.vers, [...(entrants.get(l.vers) ?? []), l]);
  }
  const lus = new Set<string>();
  const parcourus = new Set<LienSchema>();
  const pret = (id: string) => !lus.has(id) && (entrants.get(id) ?? []).every((l) => parcourus.has(l));
  const textes = (id: string) => [...new Set((entrants.get(id) ?? []).map((l) => l.texte).filter(Boolean))];
  /** Une conclusion où mènent plusieurs questions, par des réponses différentes (« non », « oui »), se lit au bout de chacune. */
  const conclusion = (id: string) => !sortants.has(id) && textes(id).length > 1 && entrants.get(id)!.some((l) => noeuds.get(l.de)!.forme === "losange");
  /** Quand plusieurs chemins se rejoignent, la flèche porte tout ce qui est écrit sur eux. */
  const etape = (id: string, l?: LienSchema, renvoi = false): Etape => ({ noeud: noeuds.get(id)!, lien: l ? (renvoi || conclusion(id) ? l.texte : textes(id).join(", ")) : "", nature: l?.nature ?? "", renvoi, branches: [] });

  /**
   * Lit une suite à partir d'un élément. Un élément où plusieurs chemins se rejoignent n'est pas lu dans l'un d'eux :
   * il est mis en attente, et la lecture le reprend là où ces chemins s'étaient séparés.
   */
  function suite(depart: string, lienDepart: LienSchema | undefined, attente: LienSchema[]): Etape[] {
    const etapes: Etape[] = [];
    let id: string | undefined = depart;
    let l = lienDepart;
    while (id) {
      const ici: string = id;
      lus.add(ici);
      const e = etape(ici, l);
      etapes.push(e);
      const rejoints: LienSchema[] = [];
      const directs: LienSchema[] = [];
      const suivants = sortants.get(ici) ?? [];
      suivants.forEach((s) => parcourus.add(s));
      for (const s of suivants) {
        if (conclusion(s.vers)) {
          lus.add(s.vers);
          e.branches.push([etape(s.vers, s)]);
        } else if (lus.has(s.vers)) e.branches.push([etape(s.vers, s, true)]);
        else if (!pret(s.vers)) rejoints.push(s);
        else if (entrants.get(s.vers)!.every((x) => x.de === ici)) {
          if (!directs.some((x) => x.vers === s.vers)) directs.push(s);
        } else attente.push(s);
      }
      if (directs.length === 1 && e.branches.length === 0 && rejoints.length === 0) {
        id = directs[0].vers;
        l = directs[0];
        continue;
      }
      for (const s of directs) e.branches.push(suite(s.vers, s, rejoints));
      const repris = rejoints.find((r) => pret(r.vers));
      attente.push(...rejoints.filter((r) => r.vers !== repris?.vers));
      id = repris?.vers;
      l = repris;
    }
    return etapes;
  }

  const attente: LienSchema[] = [];
  const departs = d.noeuds.filter((n) => !entrants.has(n.id)).map((n) => suite(n.id, undefined, attente));
  const suites: Etape[][] = [];
  const reprendre = () => {
    for (let a = attente.find((x) => pret(x.vers)); a; a = attente.find((x) => pret(x.vers))) suites.push(suite(a.vers, a, attente));
  };
  reprendre();
  // Un schéma qui tourne en rond n'a pas de début : on part du premier élément qui n'a pas encore été lu.
  for (const n of d.noeuds)
    if (!lus.has(n.id)) {
      suites.push(suite(n.id, attente.find((x) => x.vers === n.id), attente));
      reprendre();
    }
  return { departs, suites };
}

/** Le dessin est-il lisible sans zoom ? Sinon, on lit la version en texte : toujours, ou seulement sur un écran étroit. */
export function modeDeLecture(d: Pick<DonneesSchema, "genre" | "noeuds">, largeur: number): "toujours" | "etroit" | undefined {
  if (d.genre !== "graphe") return undefined;
  if (largeur > 1000 || d.noeuds.some((n) => n.commentaire)) return "toujours";
  return largeur > 440 ? "etroit" : undefined;
}
