import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { exigerCompte } from "@/lib/compte/session";
import { chapitrePhilo, domaine } from "@/lib/logique-formelle/philosophie";
import { chargerModule } from "@/lib/modules/page";
import { BandeauApercu, TextesModule } from "@/lib/modules/textes-client";
import { Coque } from "../../../_ui/Coque";
import { PageChapitre } from "../../../_ui/Pages";

type Props = { params: Promise<{ domaine: string; chapitre: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const d = domaine(p.domaine);
  const c = chapitrePhilo(p.domaine, p.chapitre);
  return d && c ? { title: `${c.titre} · ${d.titre}`, description: c.resume } : {};
}

export default async function PageUnChapitrePhilo({ params, searchParams }: Props) {
  const p = await params;
  await exigerCompte(`/logique/philosophie/${p.domaine}/${p.chapitre}`);
  const d = domaine(p.domaine);
  const c = chapitrePhilo(p.domaine, p.chapitre);
  if (!d || !c) notFound();
  const i = d.chapitres.findIndex((x) => x.id === c.id);
  const { resolu, apercu } = await chargerModule("logique", searchParams);
  return (
    <TextesModule id="logique" resolu={resolu}>
      {apercu && <BandeauApercu id="logique" />}
      <Coque>
        <PageChapitre l={d} c={c} precedent={i > 0 ? d.chapitres[i - 1] : null} suivant={i < d.chapitres.length - 1 ? d.chapitres[i + 1] : null} espace="philosophie" />
      </Coque>
    </TextesModule>
  );
}
