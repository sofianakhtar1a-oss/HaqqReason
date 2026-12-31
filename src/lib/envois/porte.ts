import "server-only";
import { dbAdmin } from "../supabase";

/** L'interrupteur des envois directs, tenu par le créateur (Outils › Envois directs). */
const CLE = "module_envois";

export type Porte = { ouverte: boolean; depuis: string | null };

export async function lirePorte(): Promise<Porte> {
  const { data, error } = await dbAdmin().from("reglages").select("valeur").eq("cle", CLE).maybeSingle();
  // La base ne répond pas : dans le doute, rien n'entre.
  if (error) return { ouverte: false, depuis: null };
  const v = (data?.valeur ?? {}) as Partial<Porte>;
  return { ouverte: v.ouverte !== false, depuis: typeof v.depuis === "string" ? v.depuis : null };
}

export async function reglerPorte(ouverte: boolean): Promise<boolean> {
  const { error } = await dbAdmin()
    .from("reglages")
    .upsert({ cle: CLE, valeur: { ouverte, depuis: new Date().toISOString() } as never }, { onConflict: "cle" });
  return !error;
}
