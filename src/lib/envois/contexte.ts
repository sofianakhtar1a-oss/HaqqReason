import "server-only";
import { AsyncLocalStorage } from "node:async_hooks";
import type { CompteCreateur } from "../auth-store";

/*
 * Un envoi direct n'a pas de cookie de session. La route api/envois vérifie d'où il vient, puis exécute l'opération demandée
 * dans ce contexte : sessionCreateur() y répond comme pour le créateur connecté. Rien d'autre n'ouvre ce contexte, et il
 * disparaît avec la requête.
 */
const contexte = new AsyncLocalStorage<CompteCreateur>();

export const compteDeLEnvoi = (): CompteCreateur | null => contexte.getStore() ?? null;
export const dansLEnvoi = <T,>(compte: CompteCreateur, faire: () => Promise<T>): Promise<T> => contexte.run(compte, faire);
