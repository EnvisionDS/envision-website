#!/usr/bin/env bash
# The checks that must pass before a push. Run it by hand from anywhere:   bash scripts/push-gate.sh
# Exit 0 means every check passed. On a failure it stops, says which check failed on stderr, and exits 1.
#
#   1. No colour is typed outside styles/tokens.css          (scripts/check-colours.cjs)
#   2. The typecheck                                         (tsc --noEmit)
#   3. The production build                                  (next build)
#   4. The behaviour checks, in a real browser, against the site just built: the nav bar and the homepage's first
#      screen (scripts/remake/verify.cjs), then every other page (scripts/remake/verify-pages.cjs). This script starts
#      its own server on a free port for them and stops it afterwards. No check can send the contact form.
#
# Step 4 needs Playwright's Chromium on the machine (scripts/remake/browser.cjs finds it). Without it the script fails
# and says how to install it: a push is never passed on the strength of checks that did not run.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1

log="$(mktemp -t push-gate.XXXXXX)"
server=""
cleanup() { [ -n "$server" ] && kill "$server" 2>/dev/null; rm -f "$log"; }
trap cleanup EXIT

fail() {
  echo "push-gate: FAILED at: $1" >&2
  [ -s "$log" ] && tail -n "${2:-40}" "$log" >&2
  exit 1
}
step() { echo "push-gate: $1"; }

step "1/4 colours"
node scripts/check-colours.cjs >"$log" 2>&1 || fail "the colour check (a colour is typed outside styles/tokens.css)" 60

step "2/4 typecheck"
node node_modules/typescript/bin/tsc --noEmit >"$log" 2>&1 || fail "the typecheck"

step "3/4 production build"
node node_modules/next/dist/bin/next build >"$log" 2>&1 || fail "the production build"

step "4/4 behaviour checks in a browser"
node -e "require('./scripts/remake/browser.cjs')" >"$log" 2>&1 \
  || fail "the behaviour checks: no Playwright Chromium on this machine. Run once: npx playwright install chromium" 3
port="$(node -e "const s = require('net').createServer().listen(0, () => { console.log(s.address().port); s.close(); });")"
node node_modules/next/dist/bin/next start -p "$port" >"$log" 2>&1 &
server=$!
ready=""
for _ in $(seq 1 60); do
  if curl -s -o /dev/null "http://localhost:$port/"; then ready=1; break; fi
  kill -0 "$server" 2>/dev/null || break
  sleep 0.5
done
[ -n "$ready" ] || fail "starting the built site on port $port"
export SITE_URL="http://localhost:$port"
# their pictures go to a folder of their own, removed afterwards, not into the working folder
export SHOTS_DIR="$(mktemp -d -t push-gate-shots.XXXXXX)"
node scripts/remake/verify.cjs >"$log" 2>&1 || { grep -E '^(FAIL  |SCRIPT FAILED)' "$log" >&2; rm -rf "$SHOTS_DIR"; fail "the nav bar and first-screen checks (scripts/remake/verify.cjs)" 3; }
node scripts/remake/verify-pages.cjs >"$log" 2>&1 || { grep -E '^(FAIL  |SCRIPT FAILED)' "$log" >&2; rm -rf "$SHOTS_DIR"; fail "the page checks (scripts/remake/verify-pages.cjs)" 3; }
rm -rf "$SHOTS_DIR"

step "all checks passed"
