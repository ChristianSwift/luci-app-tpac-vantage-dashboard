#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node ci/test.js
mkdir -p artifacts
rm -f artifacts/*.ipk
python3 -B ci/package.py
(cd artifacts && sha256sum -c SHA256SUMS)
