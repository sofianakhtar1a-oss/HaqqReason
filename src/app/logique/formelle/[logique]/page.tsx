import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { exigerCompte } from "@/lib/compte/session";
import { logique } from "@/lib/logique-formelle/contenu";
import { chargerModule } from "@/lib/modules/page";
import { BandeauApercu, TextesModule } from "@/lib/modules/textes-client";
import { Coque } from "../../_ui/Coque";
import { PageLogique } from "../../_ui/Pages";

type Props = { params: Promise<{ logique: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = logique((await params).logique);
  return l ? { title: l.titre, description: l.accroche } : {};
}

export default async function PageUneLogique({ params, searchParams }: Props) {
  const { logique: id } = await params;
  await exigerCompte(`/logique/formelle/${id}`);
  const l = logique(id);
  if (!l || !l.ouverte) notFound();
  const { resolu, apercu } = await chargerModule("logique", searchParams);
  return (
    <TextesModule id="logique" resolu={resolu}>
      {apercu && <BandeauApercu id="logique" />}
      <Coque>
        <PageLogique l={l} />
      </Coque>
    </TextesModule>
  );
}
