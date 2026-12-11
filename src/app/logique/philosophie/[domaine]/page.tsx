import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { exigerCompte } from "@/lib/compte/session";
import { domaine } from "@/lib/logique-formelle/philosophie";
import { chargerModule } from "@/lib/modules/page";
import { BandeauApercu, TextesModule } from "@/lib/modules/textes-client";
import { Coque } from "../../_ui/Coque";
import { PageLogique } from "../../_ui/Pages";

type Props = { params: Promise<{ domaine: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = domaine((await params).domaine);
  return d ? { title: d.titre, description: d.accroche } : {};
}

export default async function PageUnDomaine({ params, searchParams }: Props) {
  const { domaine: id } = await params;
  await exigerCompte(`/logique/philosophie/${id}`);
  const d = domaine(id);
  if (!d || !d.ouverte) notFound();
  const { resolu, apercu } = await chargerModule("logique", searchParams);
  return (
    <TextesModule id="logique" resolu={resolu}>
      {apercu && <BandeauApercu id="logique" />}
      <Coque>
        <PageLogique l={d} espace="philosophie" />
      </Coque>
    </TextesModule>
  );
}
