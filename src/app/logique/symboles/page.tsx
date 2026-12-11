import type { Metadata } from "next";
import { exigerCompte } from "@/lib/compte/session";
import { resumes } from "@/lib/logique-formelle/contenu";
import { SYMBOLES } from "@/lib/logique-formelle/symboles";
import { chargerModule } from "@/lib/modules/page";
import { BandeauApercu, TextesModule } from "@/lib/modules/textes-client";
import { Coque } from "../_ui/Coque";
import { PageSymboles } from "../_ui/Symboles";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata(): Promise<Metadata> {
  const { resolu } = await chargerModule("logique");
  return { title: `${resolu.textes["symboles.titre"]} · ${resolu.textes["tete.titre"]}`, description: resolu.textes["symboles.chapo"] };
}

export default async function PageLesSymboles({ searchParams }: Props) {
  await exigerCompte("/logique/symboles");
  const { resolu, apercu } = await chargerModule("logique", searchParams);
  return (
    <TextesModule id="logique" resolu={resolu}>
      {apercu && <BandeauApercu id="logique" />}
      <Coque>
        <PageSymboles symboles={SYMBOLES} logiques={resumes()} />
      </Coque>
    </TextesModule>
  );
}
