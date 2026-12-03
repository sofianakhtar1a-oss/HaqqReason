import type { Metadata } from "next";
import { exigerCompte } from "@/lib/compte/session";
import { chargerModule } from "@/lib/modules/page";
import { BandeauApercu, TextesModule } from "@/lib/modules/textes-client";
import { TruchementArabe } from "./TruchementArabe";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export const metadata: Metadata = {
  title: "Le Polyglotte, apprendre l'arabe",
  description:
    "L'alphabet lettre par lettre, avec la bouche en coupe qui montre où placer la langue ; du vocabulaire entièrement vocalisé, des séances de révision, la conjugaison, la grammaire, le tajwīd, des dictées et des lectures, depuis le français.",
};

export default async function PageArabe({ searchParams }: Props) {
  await exigerCompte("/langues/arabe");
  const { resolu, apercu } = await chargerModule("langues", searchParams);
  return (
    <TextesModule id="langues" resolu={resolu}>
      {apercu && <BandeauApercu id="langues" />}
      <TruchementArabe />
    </TextesModule>
  );
}
