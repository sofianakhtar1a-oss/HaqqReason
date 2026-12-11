import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { exigerCompte } from "@/lib/compte/session";
import { chapitre, logique } from "@/lib/logique-formelle/contenu";
import { chargerModule } from "@/lib/modules/page";
import { BandeauApercu, TextesModule } from "@/lib/modules/textes-client";
import { Coque } from "../../../_ui/Coque";
import { PageChapitre } from "../../../_ui/Pages";

type Props = { params: Promise<{ logique: string; chapitre: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const l = logique(p.logique);
  const c = chapitre(p.logique, p.chapitre);
  return l && c ? { title: `${c.titre} · ${l.titre}`, description: c.resume } : {};
}

export default async function PageUnChapitre({ params, searchParams }: Props) {
  const p = await params;
  await exigerCompte(`/logique/formelle/${p.logique}/${p.chapitre}`);
  const l = logique(p.logique);
  const c = chapitre(p.logique, p.chapitre);
  if (!l || !c) notFound();
  const i = l.chapitres.findIndex((x) => x.id === c.id);
  const { resolu, apercu } = await chargerModule("logique", searchParams);
  return (
    <TextesModule id="logique" resolu={resolu}>
      {apercu && <BandeauApercu id="logique" />}
      <Coque>
        <PageChapitre l={l} c={c} precedent={i > 0 ? l.chapitres[i - 1] : null} suivant={i < l.chapitres.length - 1 ? l.chapitres[i + 1] : null} />
      </Coque>
    </TextesModule>
  );
}
