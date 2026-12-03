/*
 * Pour regarder le site dans un navigateur, sans base réelle : le site de
 * production (npm run build) démarre avec une base PostgreSQL locale (toutes les migrations).
 * Les cookies des comptes d'essai sont écrits dans le fichier donné en argument.
 *   npx tsx tests/outils/serveur-apercu.mts /tmp/apercu.json [port]
 */
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import http from "node:http";
import { SignJWT } from "jose";
import { ouvrirBase, servirPostgrest } from "./postgrest-pglite.mjs";

const sortie = process.argv[2] ?? "/tmp/apercu.json";
const port = Number(process.argv[3] ?? 3110);
const SECRET = "essai-".repeat(8);

const db = await ouvrirBase();
await servirPostgrest(db, 9931);

/* Un petit « Storage » en mémoire devant PostgREST (téléversement, lecture, liste, suppression). */
const objets = new Map<string, { corps: Buffer; type: string; quand: string }>();
const lireCorps = (req: http.IncomingMessage) => new Promise<Buffer>((ok) => { const m: Buffer[] = []; req.on("data", (c) => m.push(c)); req.on("end", () => ok(Buffer.concat(m))); });
const json = (res: http.ServerResponse, statut: number, o: unknown) => { res.writeHead(statut, { "content-type": "application/json" }); res.end(JSON.stringify(o)); };
http
  .createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://x");
    const corps = await lireCorps(req);
    if (!url.pathname.startsWith("/storage/v1/")) {
      const amont = http.request({ host: "127.0.0.1", port: 9931, path: req.url, method: req.method, headers: { ...req.headers, host: "127.0.0.1:9931" } }, (r) => { res.writeHead(r.statusCode ?? 500, r.headers); r.pipe(res); });
      amont.on("error", () => json(res, 502, { message: "amont" }));
      amont.end(corps);
      return;
    }
    const reste = decodeURIComponent(url.pathname.slice("/storage/v1/".length));
    // Le navigateur envoie et lit directement dans le stockage (autre origine) : en-têtes CORS.
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, PUT, POST, OPTIONS");
    res.setHeader("Access-Control-Expose-Headers", "Content-Range, Accept-Ranges, Content-Length");
    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }
    // Réglages d'un espace (lecture, mise à jour), comme l'API Storage de Supabase.
    if (reste.startsWith("bucket/")) {
      const id = reste.slice("bucket/".length);
      const ligne = (await db.query<Record<string, unknown>>(`select id, name, public, file_size_limit, allowed_mime_types from storage.buckets where id = $1`, [id])).rows[0];
      if (!ligne) return json(res, 400, { statusCode: "404", error: "Bucket not found", message: "Bucket not found" });
      if (req.method === "GET") return json(res, 200, { ...ligne, owner: "", created_at: "", updated_at: "" });
      if (req.method === "PUT") {
        const o = JSON.parse(corps.toString() || "{}") as { public?: boolean; file_size_limit?: number; allowed_mime_types?: string[] };
        await db.query(
          `update storage.buckets set public = coalesce($2, public), file_size_limit = coalesce($3, file_size_limit), allowed_mime_types = coalesce($4, allowed_mime_types) where id = $1`,
          [id, o.public ?? null, o.file_size_limit ?? null, o.allowed_mime_types ? `{${o.allowed_mime_types.map((t) => `"${t}"`).join(",")}}` : null],
        );
        return json(res, 200, { message: "Successfully updated" });
      }
    }
    // Liens signés : jeton d'envoi à usage unique, et lien de lecture temporaire.
    if (req.method === "POST" && reste.startsWith("object/upload/sign/")) {
      return json(res, 200, { url: `/object/upload/sign/${reste.slice("object/upload/sign/".length)}?token=essai` });
    }
    if (req.method === "PUT" && reste.startsWith("object/upload/sign/")) {
      const cle = reste.slice("object/upload/sign/".length);
      const [seau] = cle.split("/");
      const type = String(req.headers["content-type"] ?? "application/octet-stream");
      const regles = (await db.query<{ allowed_mime_types: string[] | null; file_size_limit: number | null }>(`select allowed_mime_types, file_size_limit from storage.buckets where id = $1`, [seau])).rows[0];
      if (regles?.allowed_mime_types && !regles.allowed_mime_types.includes(type)) return json(res, 400, { statusCode: "415", error: "invalid_mime_type", message: `mime type ${type} is not supported` });
      if (regles?.file_size_limit && corps.length > Number(regles.file_size_limit)) return json(res, 400, { statusCode: "413", error: "Payload too large", message: "The object exceeded the maximum allowed size" });
      objets.set(cle, { corps, type, quand: new Date().toISOString() });
      return json(res, 200, { Key: cle });
    }
    if (req.method === "POST" && reste.startsWith("object/sign/")) {
      return json(res, 200, { signedURL: `/object/sign/${reste.slice("object/sign/".length)}?token=essai` });
    }
    if (req.method === "GET" && reste.startsWith("object/sign/")) {
      const v = objets.get(reste.slice("object/sign/".length));
      if (!v) return json(res, 400, { statusCode: "404", error: "not_found", message: "Object not found" });
      const plage = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range ?? ""));
      if (plage) {
        const debut = plage[1] ? Number(plage[1]) : Math.max(0, v.corps.length - Number(plage[2]));
        const fin = plage[1] && plage[2] ? Math.min(Number(plage[2]), v.corps.length - 1) : v.corps.length - 1;
        res.writeHead(206, { "content-type": v.type, "accept-ranges": "bytes", "content-range": `bytes ${debut}-${fin}/${v.corps.length}`, "content-length": String(fin - debut + 1) });
        res.end(v.corps.subarray(debut, fin + 1));
        return;
      }
      res.writeHead(200, { "content-type": v.type, "accept-ranges": "bytes", "content-length": String(v.corps.length) });
      res.end(v.corps);
      return;
    }
    if (req.method === "POST" && reste.startsWith("object/list/")) {
      const seau = reste.slice("object/list/".length);
      const o = JSON.parse(corps.toString() || "{}") as { prefix?: string; limit?: number; offset?: number; sortBy?: { column?: string; order?: string } };
      const dossier = `${seau}/${(o.prefix ?? "").replace(/^\/+|\/+$/g, "")}`.replace(/\/$/, "") + "/";
      const vus = new Map<string, { name: string; id: string | null; metadata: unknown; created_at: string | null; updated_at: string | null }>();
      for (const [cle, v] of objets) {
        if (!cle.startsWith(dossier)) continue;
        const suite = cle.slice(dossier.length);
        const [tete, ...autre] = suite.split("/");
        if (autre.length) vus.set(tete, { name: tete, id: null, metadata: null, created_at: null, updated_at: null });
        else vus.set(tete, { name: tete, id: cle, metadata: { size: v.corps.length, mimetype: v.type }, created_at: v.quand, updated_at: v.quand });
      }
      const liste = [...vus.values()].sort((a, b) => a.name.localeCompare(b.name));
      if (o.sortBy?.order === "desc") liste.reverse();
      return json(res, 200, liste.slice(o.offset ?? 0, (o.offset ?? 0) + (o.limit ?? 100)));
    }
    if (req.method === "DELETE" && reste.startsWith("object/")) {
      const seau = reste.slice("object/".length);
      const { prefixes = [] } = JSON.parse(corps.toString() || "{}") as { prefixes?: string[] };
      const partis = prefixes.filter((p) => objets.delete(`${seau}/${p}`)).map((p) => ({ name: p }));
      return json(res, 200, partis);
    }
    if ((req.method === "POST" || req.method === "PUT") && reste.startsWith("object/")) {
      const cle = reste.slice("object/".length);
      const ecraser = req.method === "PUT" || req.headers["x-upsert"] === "true";
      if (objets.has(cle) && !ecraser) return json(res, 400, { statusCode: "409", error: "Duplicate", message: "The resource already exists" });
      let donnees = corps;
      let type = String(req.headers["content-type"] ?? "application/octet-stream");
      if (type.startsWith("multipart/form-data")) {
        const fd = await new Request("http://x", { method: "POST", headers: { "content-type": type }, body: corps }).formData();
        for (const [, v] of fd) if (typeof v !== "string") { donnees = Buffer.from(await v.arrayBuffer()); type = v.type || "application/octet-stream"; }
      }
      objets.set(cle, { corps: donnees, type, quand: new Date().toISOString() });
      return json(res, 200, { Id: cle, Key: cle });
    }
    if (req.method === "GET" && reste.startsWith("object/")) {
      const cle = reste.slice("object/".length).replace(/^(authenticated|public)\//, "");
      const v = objets.get(cle);
      if (!v) return json(res, 400, { statusCode: "404", error: "not_found", message: "Object not found" });
      res.writeHead(200, { "content-type": v.type });
      res.end(v.corps);
      return;
    }
    json(res, 400, { message: "non géré" });
  })
  .listen(9932, "127.0.0.1");

// Pour essayer le message « lance 022_videos.sql » : l'espace revient à ses types d'avant les vidéos.
if (process.env.APERCU_SANS_VIDEOS === "1") {
  await db.query(`update storage.buckets set allowed_mime_types = array(select t from unnest(allowed_mime_types) t where t not like 'video/%') where id = 'fichiers'`);
}

const comptes: Record<string, { id: string; jeton: string }> = {};
for (const [sub, nom] of [
  ["essai-sofian", "Sofian Essai"],
  ["essai-neuf", "Nouveau Compte"],
]) {
  const l = (await db.query<{ id: string; session_version: number }>(`select * from compte_ouvrir($1, $2, $3)`, [sub, `${sub}@exemple.fr`, nom])).rows[0];
  const jeton = await new SignJWT({ uid: l.id, nom, email: `${sub}@exemple.fr`, sv: l.session_version })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject("utilisateur")
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(new TextEncoder().encode(SECRET));
  comptes[sub] = { id: l.id, jeton };
}
// Le créateur : un compte (mot de passe factice) et une session signée, pour regarder son espace.
await db.query(`insert into creator_auth (password_hash, recovery_hash) values ('essai', 'essai') on conflict (id) do nothing`);
const createur = await new SignJWT({ sv: 1, debut: Math.floor(Date.now() / 1000), ina: 120, max: 24 })
  .setProtectedHeader({ alg: "HS256" })
  .setSubject("createur")
  .setIssuedAt()
  .setExpirationTime("120m")
  .sign(new TextEncoder().encode(SECRET));
writeFileSync(sortie, JSON.stringify({ port, cookie: "__Host-hr_compte", comptes, createur: { cookie: "__Host-hr_session", jeton: createur } }, null, 2));

const serveur = spawn("npx", ["next", "start", "-p", String(port), "-H", "127.0.0.1"], {
  env: {
    ...process.env,
    NODE_ENV: "production",
    SUPABASE_URL: "http://127.0.0.1:9932",
    SUPABASE_PUBLISHABLE_KEY: "sb_publishable_essai",
    SUPABASE_SECRET_KEY: "sb_secret_essai",
    SESSION_SECRET: SECRET,
    SETUP_TOKEN: "0123456789abcdef",
  },
  stdio: "inherit",
});
const arreter = () => {
  serveur.kill("SIGTERM");
  process.exit(0);
};
process.on("SIGINT", arreter);
process.on("SIGTERM", arreter);
console.log(`Site d'essai : http://127.0.0.1:${port}/ (cookies dans ${sortie})`);
