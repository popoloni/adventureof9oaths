#!/usr/bin/env bash
# Run after python3 tools/build.py all or python3 tools/package_beta8.py.
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ -z "${TRACES:-}" ]]; then
    TRACES=$(mktemp -d)
    trap 'rm -rf -- "$TRACES"' EXIT
fi
export TRACES
mkdir -p "$TRACES"
node books/01-house-of-tides/qa/touch.js
node tools/touch-series.js
node tools/review_seeds73.js "$TRACES" dist --check
node tools/world8.js "$TRACES" dist
node books/01-house-of-tides/qa/percorsi8.js dist/Maree.swiftpm/Resources/gioco.js
node tools/romano8.js
node tools/oriente8.js
node tools/isole8.js
node tools/pace_ipad74.js
node tools/frames72.js "$TRACES" dist
node tools/review_continuity73.js "$TRACES" dist --english
