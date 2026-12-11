"use client";

import { BookMarked, Lightbulb, Scroll, Sigma, Sparkles, TriangleAlert } from "lucide-react";
import type { Bloc } from "@/lib/logique-formelle/contenu/types";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { Formule, Symbole } from "./Formule";
import { symboleSeul } from "@/lib/logique-formelle/syntaxe/meta";
import { Paragraphes, Texte } from "./Texte";
import { ArbreVue, Evaluateur, PreuveVue, SequentVue, TableauVue, TableVue } from "./Vues";
import { EvaluateurPO, LiaisonsVue, StructureVue } from "./Structures";

/* Les blocs d'un cours, chacun avec sa forme : définition, exemple, piège, à retenir, théorème, histoire… */

function Encadre({ classe, Icone, titre, children }: { classe: string; Icone: typeof Sigma; titre: string; children: React.ReactNode }) {
  return (
    <aside className={`lf-encadre ${classe}`} aria-label={titre}>
      <div className="lf-encadre-tete">
        <Icone size={18} aria-hidden="true" />
        <span>{titre}</span>
      </div>
      {children}
    </aside>
  );
}

export function UnBloc({ bloc, l }: { bloc: Bloc; l: LangageId }) {
  switch (bloc.b) {
    case "p":
      return (
        <p className="lf-p lf-texte">
          <Texte t={bloc.t} l={l} />
        </p>
      );
    case "h":
      return (
        <h3 className="lf-h3">
          <Texte t={bloc.t} l={l} />
        </h3>
      );
    case "def":
      return (
        <Encadre classe="lf-def" Icone={BookMarked} titre={bloc.titre ? `Définition — ${bloc.titre}` : "Définition"}>
          <Paragraphes t={bloc.t} l={l} />
        </Encadre>
      );
    case "ex":
      return (
        <Encadre classe="lf-ex" Icone={Lightbulb} titre={bloc.titre ? `Exemple — ${bloc.titre}` : "Exemple"}>
          <Paragraphes t={bloc.t} l={l} />
        </Encadre>
      );
    case "piege":
      return (
        <Encadre classe="lf-piege" Icone={TriangleAlert} titre={bloc.titre ? `Piège — ${bloc.titre}` : "Piège"}>
          <Paragraphes t={bloc.t} l={l} />
        </Encadre>
      );
    case "retenir": {
      const points = Array.isArray(bloc.t) ? bloc.t : [bloc.t];
      return (
        <Encadre classe="lf-retenir" Icone={Sparkles} titre={bloc.titre ?? "À retenir"}>
          <ul>
            {points.map((x, i) => (
              <li key={i}>
                <Texte t={x} l={l} />
              </li>
            ))}
          </ul>
        </Encadre>
      );
    }
    case "thm":
      return (
        <Encadre classe="lf-thm" Icone={Sigma} titre={bloc.nom ?? "Théorème"}>
          <p>
            <Texte t={bloc.t} l={l} />
          </p>
          {bloc.preuve && (
            <div className="lf-preuve">
              <Paragraphes t={Array.isArray(bloc.preuve) ? bloc.preuve.map((p, i) => (i === 0 ? `*Preuve.* ${p}` : p)) : `*Preuve.* ${bloc.preuve}`} l={l} />
            </div>
          )}
        </Encadre>
      );
    case "rem":
      return (
        <p className="lf-rem">
          <Texte t={bloc.t} l={l} />
        </p>
      );
    case "histoire":
      return (
        <Encadre classe="lf-histoire" Icone={Scroll} titre={bloc.titre ?? "Un peu d'histoire"}>
          <Paragraphes t={bloc.t} l={l} />
        </Encadre>
      );
    case "liste": {
      const Balise = bloc.num ? "ol" : "ul";
      return (
        <Balise className="lf-liste">
          {bloc.items.map((x, i) => (
            <li key={i}>
              <Texte t={x} l={l} />
            </li>
          ))}
        </Balise>
      );
    }
    case "formule":
      return (
        <figure className="lf-formule-bloc">
          <Formule f={bloc.f} l={bloc.l ?? l} />
          {bloc.legende && (
            <figcaption className="lf-legende">
              <Texte t={bloc.legende} l={bloc.l ?? l} />
            </figcaption>
          )}
        </figure>
      );
    case "argument":
      return (
        <figure className="lf-formule-bloc lf-argument">
          <div className="lf-argument-corps">
            {bloc.premisses.map((p, i) => (
              <div key={i}>
                <Formule f={p} l={bloc.l ?? l} />
              </div>
            ))}
            <div className="lf-argument-conclusion">
              <span className="lf-f">
                <span className="lf-op" data-f="meta">
                  ∴{" "}
                </span>
              </span>
              <Formule f={bloc.conclusion} l={bloc.l ?? l} />
            </div>
          </div>
          {bloc.legende && (
            <figcaption className="lf-legende">
              <Texte t={bloc.legende} l={bloc.l ?? l} />
            </figcaption>
          )}
        </figure>
      );
    case "table":
      return <TableVue f={bloc.f} l={bloc.l ?? l} colonnes={bloc.colonnes} legende={bloc.legende} />;
    case "evaluateur":
      return <Evaluateur f={bloc.f} l={bloc.l ?? l} />;
    case "arbre":
      return <ArbreVue f={bloc.f} l={bloc.l ?? l} />;
    case "preuve":
      return <PreuveVue lignes={bloc.lignes} premisses={bloc.premisses} conclusion={bloc.conclusion} l={bloc.l ?? l} derivees={bloc.derivees} legende={bloc.legende} />;
    case "tableau":
      return <TableauVue formules={bloc.formules} l={bloc.l ?? l} legende={bloc.legende} />;
    case "sequent":
      return <SequentVue s={bloc.s} legende={bloc.legende} />;
    case "cartes":
      return (
        <div className="lf-cartes">
          {bloc.items.map((c, i) => (
            <div key={i} className="lf-carte">
              <div className="lf-carte-titre">
                <Texte t={c.titre} l={l} />
              </div>
              <div className="lf-tuile-texte">
                <Texte t={c.t} l={l} />
              </div>
            </div>
          ))}
        </div>
      );
    case "structure":
      return <StructureVue structure={bloc.structure} titre={bloc.titre} legende={bloc.legende} />;
    case "evaluateur-po":
      return <EvaluateurPO structure={bloc.structure} formules={bloc.formules} l={bloc.l ?? l} legende={bloc.legende} />;
    case "liaisons":
      return <LiaisonsVue f={bloc.f} l={bloc.l ?? l} legende={bloc.legende} />;
    case "connecteur":
      return (
        <section className="lf-connecteur" aria-label={bloc.nom}>
          <span className="lf-connecteur-glyphe lf-f">{symboleSeul(bloc.op) ? <Symbole texte={bloc.op} nu /> : <Formule f={bloc.op.trim()} l={l} />}</span>
          <span className="lf-connecteur-nom">{bloc.nom}</span>
          <span className="lf-connecteur-lectures">{bloc.lectures.join(", ")}</span>
          <div className="lf-connecteur-corps">
            <div style={{ flex: "0 0 auto" }}>
              <TableVue f={[bloc.f]} l={l} colonnes="finales" />
            </div>
            {bloc.expressions && (
              <div className="lf-connecteur-expressions">
                <strong>En français</strong>
                <ul>
                  {bloc.expressions.map((x, i) => (
                    <li key={i}>
                      <Texte t={x} l={l} />
                    </li>
                  ))}
                </ul>
                {bloc.note && (
                  <p style={{ marginTop: "0.5rem" }}>
                    <Texte t={bloc.note} l={l} />
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      );
  }
}

export function Blocs({ blocs, l }: { blocs: Bloc[]; l: LangageId }) {
  return (
    <>
      {blocs.map((b, i) => (
        <UnBloc key={i} bloc={b} l={l} />
      ))}
    </>
  );
}
