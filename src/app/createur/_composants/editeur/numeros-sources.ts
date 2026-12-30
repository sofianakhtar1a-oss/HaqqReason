"use client";

import { Extension, type Editor } from "@tiptap/core";
import type { Node as NoeudPM } from "@tiptap/pm/model";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import { Decoration, DecorationSet } from "@tiptap/pm/view";
import { sourceVide } from "@/lib/document-schema";
import { nouvelleCle, numeroterSources, renvoisDuTexte, type Rencontre } from "@/lib/renvois";
import { nettoyerSchema, transformerTextes } from "@/lib/schemas/modele";

/*
 * Les numéros des sources, pendant qu'on écrit : les mêmes que ceux du lecteur, dans l'ordre où le texte les appelle.
 * Ils sont recalculés à chaque modification, en décorations : rien n'entre dans l'article enregistré.
 */

/** Une source de l'article : où elle est, sa clé (vide si aucun renvoi ne l'appelle encore), son numéro, et combien de fois elle est appelée. */
export type SourceEditeur = { pos: number; cle: string; numero: number; appels: number; attrs: Record<string, string> };

export function sourcesDeLEditeur(doc: NoeudPM): SourceEditeur[] {
  // Les sources de la liste finale : celles après lesquelles il n'y a plus que des sources ou des lignes vides.
  let debutListe = doc.content.size;
  for (let i = doc.childCount - 1, fin = doc.content.size; i >= 0; i--) {
    const n = doc.child(i);
    fin -= n.nodeSize;
    if (n.type.name === "source") debutListe = fin;
    else if (n.type.name !== "paragraph" || n.childCount > 0) break;
  }
  const rencontres: Rencontre<number>[] = [];
  const sources = new Map<number, NoeudPM>();
  doc.descendants((n, pos) => {
    if (n.type.name === "source") {
      if (sourceVide(n.attrs)) return false;
      sources.set(pos, n);
      rencontres.push({ genre: "source", noeud: pos, cle: String(n.attrs.cle ?? ""), finale: pos >= debutListe });
    } else if (n.type.name === "renvoi") rencontres.push({ genre: "renvoi", cle: String(n.attrs.source ?? "") });
    else if (n.type.name === "schema" && JSON.stringify(n.attrs.donnees ?? "").includes("[^"))
      transformerTextes(nettoyerSchema(n.attrs.donnees), (t) => {
        for (const cle of renvoisDuTexte(t)) rencontres.push({ genre: "renvoi", cle });
        return t;
      });
    return !n.isLeaf;
  });
  const appels = new Map<string, number>();
  for (const r of rencontres) if (r.genre === "renvoi") appels.set(r.cle, (appels.get(r.cle) ?? 0) + 1);
  return [...numeroterSources(rencontres).parNoeud].map(([pos, numero]) => {
    const attrs = sources.get(pos)!.attrs as Record<string, string>;
    return { pos, cle: attrs.cle ?? "", numero, appels: attrs.cle ? (appels.get(attrs.cle) ?? 0) : 0, attrs };
  });
}

function decorer(doc: NoeudPM): DecorationSet {
  const sources = sourcesDeLEditeur(doc);
  if (sources.length === 0) return DecorationSet.empty;
  const parCle = new Map<string, SourceEditeur>();
  for (const s of sources) if (s.cle && !parCle.has(s.cle)) parCle.set(s.cle, s);
  const decorations = sources.map((s) => Decoration.node(s.pos, s.pos + doc.nodeAt(s.pos)!.nodeSize, { "data-numero": String(s.numero) }));
  doc.descendants((n, pos) => {
    if (n.type.name === "renvoi") {
      const s = parCle.get(String(n.attrs.source ?? ""));
      const titre = s ? [s.attrs.auteur, s.attrs.ouvrage].filter(Boolean).join(", ") : "Cette source n'est plus dans l'article";
      decorations.push(Decoration.node(pos, pos + n.nodeSize, { "data-numero": s ? String(s.numero) : "?", title: titre }));
    }
    return !n.isLeaf;
  });
  return DecorationSet.create(doc, decorations);
}

const CLE = new PluginKey<DecorationSet>("numerosSources");

export const NumerosSources = Extension.create({
  name: "numerosSources",
  addProseMirrorPlugins() {
    return [
      new Plugin<DecorationSet>({
        key: CLE,
        state: {
          init: (_, etat) => decorer(etat.doc),
          apply: (tr, valeur) => (tr.docChanged ? decorer(tr.doc) : valeur),
        },
        props: { decorations: (etat) => CLE.getState(etat) ?? DecorationSet.empty },
      }),
    ];
  },
});

/** Un numéro se pose dans une phrase : ni entre deux blocs, ni dans une ligne de texte nu (texte arabe, date). */
export function accepteRenvoi(doc: NoeudPM, position: number): boolean {
  const $p = doc.resolve(Math.min(position, doc.content.size));
  return $p.parent.inlineContent && $p.parent.canReplaceWith($p.index(), $p.index(), doc.type.schema.nodes.renvoi);
}

/** Pose, à l'endroit donné, un renvoi vers une source de l'article ; la source reçoit une clé si elle n'en avait pas. */
export function poserRenvoi(editor: Editor, position: number, pos: number): boolean {
  const { state } = editor;
  const source = state.doc.nodeAt(pos);
  if (source?.type.name !== "source") return false;
  const tr = state.tr;
  let cle = String(source.attrs.cle ?? "");
  if (!cle) {
    const prises = new Set<string>();
    state.doc.descendants((n) => {
      if (n.type.name === "source" && n.attrs.cle) prises.add(String(n.attrs.cle));
      return !n.isLeaf;
    });
    cle = nouvelleCle(String(source.attrs.auteur || source.attrs.ouvrage || ""), prises);
    tr.setNodeMarkup(pos, undefined, { ...source.attrs, cle });
  }
  const ici = Math.min(position, tr.doc.content.size);
  if (!accepteRenvoi(tr.doc, ici)) return false;
  tr.insert(ici, state.schema.nodes.renvoi.create({ source: cle }));
  editor.view.dispatch(tr.scrollIntoView());
  editor.commands.focus(ici + 1);
  return true;
}

/** Ajoute une source au bas de l'article et rend sa position. Tout ce qui est après elle avance d'un cran. */
export function ajouterSource(editor: Editor, attrs: { auteur: string; ouvrage: string; edition: string; page: string; lien: string }): number {
  const { doc, schema, tr } = editor.state;
  const dernier = doc.lastChild;
  // Une ligne vide termine souvent l'article : la source se place avant elle, à la suite des autres.
  const fin = dernier?.type.name === "paragraph" && dernier.childCount === 0 ? doc.content.size - dernier.nodeSize : doc.content.size;
  editor.view.dispatch(tr.insert(fin, schema.nodes.source.create({ cle: "", ...attrs })));
  return fin;
}
