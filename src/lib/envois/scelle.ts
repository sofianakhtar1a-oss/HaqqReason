/**
 * Paquets scellés des envois directs (voir docs/ENVOIS-DIRECTS.md).
 *
 * Le dépôt GitHub du site est public : ce qui y passe doit rester illisible. Chaque paquet est scellé avec la clé publique
 * du site (X25519, HKDF-SHA256, AES-256-GCM). Seul le serveur l'ouvre : sa clé privée est calculée à partir de
 * SESSION_SECRET, et n'est écrite nulle part. La réponse est scellée avec une clé à usage unique, glissée dans le paquet.
 *
 * Un paquet contient une fiche (JSON) et, à la suite, les fichiers qu'elle annonce.
 * Module sans dépendance : il sert au serveur, au script d'envoi et aux tests.
 */
import { createCipheriv, createDecipheriv, createPrivateKey, createPublicKey, diffieHellman, generateKeyPairSync, hkdfSync, randomBytes, type KeyObject } from "node:crypto";
import { gunzipSync, gzipSync } from "node:zlib";

const SIGNE = Buffer.from("HRE1");
/** En-têtes fixes d'une clé X25519 aux formats PKCS#8 et SPKI : les 32 octets de la clé viennent juste après. */
const TETE_PRIVEE = Buffer.from("302e020100300506032b656e04220420", "hex");
const TETE_PUBLIQUE = Buffer.from("302a300506032b656e032100", "hex");
/** Un paquet ouvert ne dépasse jamais ce poids : une archive piégée ne peut pas remplir la mémoire. */
const OUVERT_AU_PLUS = 64 * 1024 * 1024;

export type Fiche = Record<string, unknown>;
export type Contenu = { fiche: Fiche; fichiers: Buffer[] };

const derivee = (matiere: string | Buffer, sel: string | Buffer, usage: string): Buffer => Buffer.from(hkdfSync("sha256", matiere, sel, usage, 32));
const brute = (cle: KeyObject): Buffer => (cle.export({ format: "der", type: "spki" }) as Buffer).subarray(-32);
const lirePublique = (octets: Buffer): KeyObject => createPublicKey({ key: Buffer.concat([TETE_PUBLIQUE, octets]), format: "der", type: "spki" });

function clePrivee(secret: string): KeyObject {
  return createPrivateKey({ key: Buffer.concat([TETE_PRIVEE, derivee(secret, "haqqreason", "envois-x25519-v1")]), format: "der", type: "pkcs8" });
}

/** La clé publique du site : elle sert à sceller un paquet, jamais à l'ouvrir. Elle peut être montrée à tout le monde. */
export const clePublique = (secret: string): string => brute(createPublicKey(clePrivee(secret))).toString("base64url");

function emballer(fiche: Fiche, fichiers: Uint8Array[]): Buffer {
  const tete = Buffer.from(JSON.stringify({ ...fiche, tailles: fichiers.map((f) => f.length) }));
  const longueur = Buffer.alloc(4);
  longueur.writeUInt32BE(tete.length);
  return gzipSync(Buffer.concat([longueur, tete, ...fichiers]));
}

function deballer(octets: Buffer): Contenu | null {
  try {
    const brut = gunzipSync(octets, { maxOutputLength: OUVERT_AU_PLUS });
    let place = 4 + brut.readUInt32BE(0);
    const { tailles, ...fiche } = JSON.parse(brut.subarray(4, place).toString("utf8")) as Fiche;
    const fichiers: Buffer[] = [];
    for (const taille of Array.isArray(tailles) ? tailles : []) {
      if (!Number.isInteger(taille) || taille < 0 || place + taille > brut.length) return null;
      fichiers.push(brut.subarray(place, place + taille));
      place += taille;
    }
    return place === brut.length ? { fiche, fichiers } : null;
  } catch {
    return null;
  }
}

function chiffrer(cle: Buffer, clair: Buffer): Buffer {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", cle, iv);
  c.setAAD(SIGNE);
  const corps = Buffer.concat([c.update(clair), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), corps]);
}

function dechiffrer(cle: Buffer, boite: Buffer): Buffer | null {
  if (boite.length < 28) return null;
  try {
    const d = createDecipheriv("aes-256-gcm", cle, boite.subarray(0, 12), { authTagLength: 16 });
    d.setAAD(SIGNE);
    d.setAuthTag(boite.subarray(12, 28));
    return Buffer.concat([d.update(boite.subarray(28)), d.final()]);
  } catch {
    return null;
  }
}

/** Scelle un paquet pour le site. */
export function sceller(publique: string, fiche: Fiche, fichiers: Uint8Array[] = []): Buffer {
  const site = Buffer.from(publique, "base64url");
  if (site.length !== 32) throw new Error("Clé publique du site illisible.");
  const { privateKey, publicKey } = generateKeyPairSync("x25519");
  const passage = brute(publicKey);
  const cle = derivee(diffieHellman({ privateKey, publicKey: lirePublique(site) }), Buffer.concat([passage, site]), "haqqreason-envoi");
  return Buffer.concat([SIGNE, passage, chiffrer(cle, emballer(fiche, fichiers))]);
}

/** Ouvre un paquet ; null s'il est abîmé, modifié, ou scellé pour une autre clé. */
export function ouvrir(secret: string, paquet: Uint8Array): Contenu | null {
  const octets = Buffer.from(paquet);
  if (octets.length < 64 || !octets.subarray(0, 4).equals(SIGNE)) return null;
  try {
    const privee = clePrivee(secret);
    const passage = octets.subarray(4, 36);
    const cle = derivee(diffieHellman({ privateKey: privee, publicKey: lirePublique(passage) }), Buffer.concat([passage, brute(createPublicKey(privee))]), "haqqreason-envoi");
    const clair = dechiffrer(cle, octets.subarray(36));
    return clair && deballer(clair);
  } catch {
    return null;
  }
}

/** Une clé à usage unique, pour la réponse à un paquet. */
export const nouvelleCleReponse = (): string => randomBytes(32).toString("base64url");
export const estCleReponse = (v: unknown): v is string => typeof v === "string" && Buffer.from(v, "base64url").length === 32;

export const scellerReponse = (cle: string, fiche: Fiche, fichiers: Uint8Array[] = []): Buffer => chiffrer(Buffer.from(cle, "base64url"), emballer(fiche, fichiers));
export function ouvrirReponse(cle: string, reponse: Uint8Array): Contenu | null {
  const clair = dechiffrer(Buffer.from(cle, "base64url"), Buffer.from(reponse));
  return clair && deballer(clair);
}
