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
node tools/romano75.js
node tools/partite75.js "$TRACES"
for test in books/03-the-ninth-oath/qa/*75.js; do node "$test"; done
node tools/terzo744.js
for test in percorso scelta sea6 island6 pact6 house6 chest6 continuity75 words751 wall752 tempesta752 staging752 epilogo752; do
    node "books/01-house-of-tides/qa/$test.js" dist/Maree.swiftpm/Resources/gioco.js
done
node tools/testi801.js dist
node tools/art801.js dist
node tools/marks801.js dist
node tools/oaths801.js "$TRACES" dist
node tools/staging801.js "$TRACES" dist
