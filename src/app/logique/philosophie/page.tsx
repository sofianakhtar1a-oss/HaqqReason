import type { Metadata } from "next";
import { exigerCompte } from "@/lib/compte/session";
import { resumesPhilo } from "@/lib/logique-formelle/philosophie";
import { chargerModule } from "@/lib/modules/page";
import { BandeauApercu, TextesModule } from "@/lib/modules/textes-client";
import { Coque } from "../_ui/Coque";
import { CarteLogiques } from "../_ui/Pages";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata(): Promise<Metadata> {
  const { resolu } = await chargerModule("logique");
  return { title: `${resolu.textes["philosophie.titre"]} · ${resolu.textes["tete.titre"]}`, description: resolu.textes["philosophie.chapo"] };
}

export default async function PagePhilosophie({ searchParams }: Props) {
  await exigerCompte("/logique/philosophie");
  const { resolu, apercu } = await chargerModule("logique", searchParams);
  return (
    <TextesModule id="logique" resolu={resolu}>
      {apercu && <BandeauApercu id="logique" />}
      <Coque>
        <CarteLogiques logiques={resumesPhilo()} espace="philosophie" />
      </Coque>
    </TextesModule>
  );
}
