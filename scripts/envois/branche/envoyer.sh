#!/usr/bin/env bash
# Remet chaque paquet au site, dans l'ordre. Le journal ne montre que des numéros : le dépôt est public.
set -u
site="https://haqqreason.vercel.app/api/envois"
mkdir -p retours
curl -fsS -m 60 --retry 3 --retry-all-errors -A "HaqqReason-envois" -o retours/site.json "$site" || echo '{"ok":false}' > retours/site.json
: > retours/etat.txt
for paquet in paquets/*.bin; do
  [ -e "$paquet" ] || break
  nom=$(basename "$paquet" .bin)
  code=000
  for essai in 1 2 3; do
    jeton=$(curl -fsS -m 30 --retry 3 -H "Authorization: bearer $ACTIONS_ID_TOKEN_REQUEST_TOKEN" "$ACTIONS_ID_TOKEN_REQUEST_URL&audience=haqqreason-envois" | jq -r .value)
    code=$(curl -sS -m 310 -A "HaqqReason-envois" -o "retours/$nom.bin" -w '%{http_code}' -H "Authorization: Bearer $jeton" -H "Content-Type: application/octet-stream" --data-binary "@$paquet" "$site" || true)
    case "$code" in
      5??|000|429|"") sleep $((essai * 8)) ;;
      *) break ;;
    esac
  done
  echo "$nom ${code:-000}" | tee -a retours/etat.txt
  # Origine refusée ou porte fermée : la suite le serait aussi.
  case "$code" in 401|403) break ;; esac
done
