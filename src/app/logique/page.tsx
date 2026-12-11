import type { Metadata } from "next";
import { exigerCompte } from "@/lib/compte/session";
import { resumes } from "@/lib/logique-formelle/contenu";
import { resumesPhilo } from "@/lib/logique-formelle/philosophie";
import { chargerModule } from "@/lib/modules/page";
import { BandeauApercu, TextesModule } from "@/lib/modules/textes-client";
import { Coque } from "./_ui/Coque";
import { AccueilLogique } from "./_ui/Pages";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata(): Promise<Metadata> {
  const { resolu } = await chargerModule("logique");
  return { title: resolu.textes["meta.titre"], description: resolu.textes["meta.description"] };
}

export default async function PageAccueilLogique({ searchParams }: Props) {
  await exigerCompte("/logique");
  const { resolu, apercu } = await chargerModule("logique", searchParams);
  return (
    <TextesModule id="logique" resolu={resolu}>
      {apercu && <BandeauApercu id="logique" />}
      <Coque>
        <AccueilLogique logiques={resumes()} philosophie={resumesPhilo()} />
      </Coque>
    </TextesModule>
  );
}
