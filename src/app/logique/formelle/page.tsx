import type { Metadata } from "next";
import { exigerCompte } from "@/lib/compte/session";
import { resumes } from "@/lib/logique-formelle/contenu";
import { chargerModule } from "@/lib/modules/page";
import { BandeauApercu, TextesModule } from "@/lib/modules/textes-client";
import { Coque } from "../_ui/Coque";
import { CarteLogiques } from "../_ui/Pages";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata(): Promise<Metadata> {
  const { resolu } = await chargerModule("logique");
  return { title: `${resolu.textes["formelle.titre"]} · ${resolu.textes["tete.titre"]}`, description: resolu.textes["formelle.chapo"] };
}

export default async function PageLogiqueFormelle({ searchParams }: Props) {
  await exigerCompte("/logique/formelle");
  const { resolu, apercu } = await chargerModule("logique", searchParams);
  return (
    <TextesModule id="logique" resolu={resolu}>
      {apercu && <BandeauApercu id="logique" />}
      <Coque>
        <CarteLogiques logiques={resumes()} />
      </Coque>
    </TextesModule>
  );
}
