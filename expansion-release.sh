#!/usr/bin/env bash
# Run in the repository root. Keep the original studio kit independent.
set -euo pipefail
out=$(realpath -m "${1:?Supply a new output directory}")
mkdir "$out"
sha256sum --quiet -c EXPANSION-SHA256SUMS
cp atlas/*/*.brushpack xenobloom/*.brushpack "$out/"
zip -qX "$out/Expansion-Underpaint.zip" atlas/LICENSE xenobloom/LICENSE atlas/*/*.brushpack xenobloom/*.brushpack
for format in krita gimp abr png; do
    zip -qXr "$out/Expansion-$format.zip" atlas/LICENSE xenobloom/LICENSE atlas/*/exchange/"$format" xenobloom/exchange/"$format"
done
cd "$out"
for file in *.zip; do unzip -tqq "$file"; done
sha256sum *.brushpack *.zip > SHA256SUMS
