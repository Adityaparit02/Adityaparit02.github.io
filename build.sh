#!/usr/bin/env bash
# Minify the readable sources in src/ into the site root, which the live site serves.
set -euo pipefail
cd "$(dirname "$0")"
for f in app.js data.js; do
  npx -y terser@5.51.4 "src/$f" --compress --mangle --ecma 2020 --comments false -o "$f"
done
npx -y lightningcss-cli@1.33.0 --minify --targets '>= 0.25%' src/styles.css -o styles.css
for f in app.js data.js styles.css; do
  printf '%-11s %6s -> %6s bytes\n' "$f" "$(wc -c < "src/$f" | tr -d ' ')" "$(wc -c < "$f" | tr -d ' ')"
done
