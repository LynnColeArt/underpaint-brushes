#!/usr/bin/env bash
# Run after build.mjs. Keep source notices with each format.
set -euo pipefail
cd "$(dirname "$0")"
out=$(realpath -m "${1:?Choose a fresh output directory}")
mkdir "$out"
cp underpaint-studio.brushpack "$out/"
for product in Krita GIMP ABR PNG; do
    zip -q -X -r "$out/Underpaint-$product.zip" "exchange/${product,,}" LICENSE NOTICE credits recipes.json
done
(cd "$out" && sha256sum *.zip *.brushpack > SHA256SUMS)
