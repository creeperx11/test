#!/bin/bash
# Starts the forge's own server code (cloudflare/worker.js) on http://127.0.0.1:8787 with
# Cloudflare's local runtime, for tests/realnet.js. Build first: node tools/build.js
# Usage: bash tests/realnet-server.sh [folder for the temporary site copy]
set -e
R=$(cd "$(dirname "$0")/.." && pwd); S=${1:-/tmp/forge-site}
rm -rf "$S"; mkdir -p "$S/cloudflare"
cp "$R"/GrandForge.html "$R"/Player.html "$R"/index.html "$R"/sw.js "$R"/version.json "$S"/
cp "$R"/manifest-*.webmanifest "$S"/ 2>/dev/null || true
cp "$R/cloudflare/worker.js" "$S/cloudflare/"
sed 's/"keep_vars": true,//' "$R/wrangler.jsonc" > "$S/wrangler.jsonc"
printf 'cloudflare\nwrangler.jsonc\n.wrangler\n' > "$S/.assetsignore"
cd "$S" && exec npx --yes wrangler@4 dev --port 8787 --ip 127.0.0.1 --local
