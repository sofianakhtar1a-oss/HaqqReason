#!/usr/bin/env bash
# Une seule version à la fois sur la branche « retours » : les anciennes réponses ne s'accumulent pas.
set -eu
mkdir -p retours && cp vercel.json retours/ && cd retours
git init -q -b retours
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git add -A
git commit -q -m "Retour ${GITHUB_SHA}"
git push -q --force "https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}.git" retours
