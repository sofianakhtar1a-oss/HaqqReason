/** Envois directs : le sceau, l'origine, et la préparation des paquets. Aucune connexion. */
import assert from "node:assert/strict";
import { createHash, randomBytes } from "node:crypto";
import { enMorceaux, lots, paquetsFonds, paquetsTraductions } from "../scripts/envois/envoyer.mts";
import { origineAttendue } from "../src/lib/envois/origine";
import { clePublique, estCleReponse, nouvelleCleReponse, ouvrir, ouvrirReponse, sceller, scellerReponse } from "../src/lib/envois/scelle";

let faits = 0;
function verifier(nom: string, essai: () => void) {
  essai();
  faits++;
  console.log(`ok  ${nom}`);
}

const secret = randomBytes(48).toString("base64");
const publique = clePublique(secret);
const fiche = { operation: "traductions", donnees: { lignes: [{ id: "x", texte: "« Raḥmānān » ʿ ﷺ" }] }, cree: 1 };

verifier("un paquet se referme et se rouvre à l'identique, fichiers compris", () => {
  const image = randomBytes(300_000);
  const lu = ouvrir(secret, sceller(publique, fiche, [image, new Uint8Array(0), Buffer.from("fin")]));
  assert.ok(lu);
  assert.deepEqual(lu.fiche, fiche);
  assert.deepEqual(lu.fichiers.map((f) => f.length), [300_000, 0, 3]);
  assert.ok(lu.fichiers[0].equals(image));
});

verifier("la clé publique est stable, et ne dit rien du secret", () => {
  assert.equal(clePublique(secret), publique);
  assert.equal(Buffer.from(publique, "base64url").length, 32);
  assert.notEqual(clePublique(`${secret}x`), publique);
});

verifier("rien ne se lit dans un paquet scellé, et deux paquets identiques ne se ressemblent pas", () => {
  const a = sceller(publique, fiche);
  assert.ok(!a.toString("latin1").includes("operation"));
  assert.ok(!a.equals(sceller(publique, fiche)));
});

verifier("un autre secret, un octet changé, un paquet coupé ou rallongé : refusés", () => {
  const p = sceller(publique, fiche, [randomBytes(50)]);
  assert.equal(ouvrir(randomBytes(48).toString("base64"), p), null);
  for (const place of [0, 5, 37, 50, 70, p.length - 1]) {
    const abime = Buffer.from(p);
    abime[place] ^= 1;
    assert.equal(ouvrir(secret, abime), null, `octet ${place}`);
  }
  assert.equal(ouvrir(secret, p.subarray(0, p.length - 1)), null);
  assert.equal(ouvrir(secret, Buffer.concat([p, Buffer.from([0])])), null);
  assert.equal(ouvrir(secret, new Uint8Array(0)), null);
  assert.equal(ouvrir(secret, randomBytes(5000)), null);
});

verifier("la réponse ne s'ouvre qu'avec sa clé à usage unique", () => {
  const cle = nouvelleCleReponse();
  assert.ok(estCleReponse(cle));
  assert.ok(!estCleReponse("court") && !estCleReponse(undefined));
  const r = scellerReponse(cle, { resultat: { ok: true } }, [Buffer.from("octets")]);
  assert.deepEqual(ouvrirReponse(cle, r)?.fiche, { resultat: { ok: true } });
  assert.equal(ouvrirReponse(cle, r)?.fichiers[0].toString(), "octets");
  assert.equal(ouvrirReponse(nouvelleCleReponse(), r), null);
});

const jeton = {
  repository_id: "1456742569",
  repository: "sofianakhtar1a-oss/HaqqReason",
  ref: "refs/heads/envois",
  event_name: "push",
  runner_environment: "github-hosted",
  workflow_ref: "sofianakhtar1a-oss/HaqqReason/.github/workflows/envois.yml@refs/heads/envois",
};
verifier("seul l'automatisme des envois, sur sa branche et dans ce dépôt, est reconnu", () => {
  assert.ok(origineAttendue(jeton));
  for (const [champ, valeur] of Object.entries({
    repository_id: "1456742570",
    ref: "refs/heads/main",
    event_name: "pull_request",
    runner_environment: "self-hosted",
    workflow_ref: "sofianakhtar1a-oss/HaqqReason/.github/workflows/autre.yml@refs/heads/envois",
  }))
    assert.ok(!origineAttendue({ ...jeton, [champ]: valeur }), champ);
  for (const champ of ["repository_id", "ref", "event_name", "runner_environment", "workflow_ref"]) assert.ok(!origineAttendue({ ...jeton, [champ]: undefined }), `sans ${champ}`);
  assert.ok(!origineAttendue({}));
});

verifier("les lots respectent le nombre et le poids, sans rien perdre", () => {
  const l = lots([5, 5, 5, 20, 1, 1, 1, 1], 3, (x) => x, 12);
  assert.deepEqual(l, [[5, 5], [5], [20], [1, 1, 1], [1]]);
  assert.deepEqual(lots([], 3, () => 1), []);
});

verifier("un gros fichier part en morceaux qui se recollent", () => {
  const f = randomBytes(8_000_123);
  const { depot, morceaux } = enMorceaux(f);
  assert.equal(depot.morceaux, morceaux.length);
  assert.ok(morceaux.length > 1 && morceaux.every((m, k) => m.operation === "deposer" && m.donnees?.rang === k && m.donnees.depot === depot.depot));
  const entier = Buffer.concat(morceaux.map((m) => m.fichiers![0]));
  assert.ok(entier.equals(f));
  assert.equal(createHash("sha256").update(entier).digest("hex"), depot.sha256);
});

verifier("un fonds et des traductions partent en entier, dans le bon ordre", () => {
  const articles = Array.from({ length: 12 }, (_, k) => ({ cle: `a${k}`, titre: "x".repeat(50) }));
  const p = paquetsFonds({ source: "essai", categories: [{ cle: "c" }], articles, fusions: [] }, true);
  assert.deepEqual([p[0].operation, p[p.length - 1].operation], ["fonds_categories", "fonds_fin"]);
  assert.deepEqual(p.filter((x) => x.operation === "fonds_articles").flatMap((x) => (x.donnees!.articles as { cle: string }[]).map((a) => a.cle)), articles.map((a) => a.cle));
  const t = paquetsTraductions({ traductions: Object.fromEntries(Array.from({ length: 250 }, (_, k) => [`id${k}`, "texte"])) });
  assert.deepEqual(t.map((x) => x.operation), ["traductions", "traductions", "traductions", "traductions_fin"]);
  assert.equal(t.slice(0, 3).reduce((s, x) => s + (x.donnees!.lignes as unknown[]).length, 0), 250);
});

console.log(`\n${faits} vérifications réussies.`);
