set -eu
cd "$(dirname "$0")"
node build.mjs
node ../scripts/check.cjs Checkout.html frames
node ../scripts/sheet.cjs story.json frames Overview.png 3
