#!/bin/bash
# Practice Lab 6 verify run. Every command a viewer sees, with its real output.
# usage: ./verify.sh <scripts/frameworks-explained folder, with npm install done in each react-receipt>
cd "$(dirname "$0")"
APPS="${1:-../../../frameworks-explained}"
run() { echo "\$ $*"; bash -c "$*" 2>&1; echo "[exit $?]"; echo; }
portfree() { for i in $(seq 1 60); do curl -s -m1 -o /dev/null localhost:3000 || return 0; sleep 1; done; echo "port 3000 busy"; exit 1; }
export -f portfree
echo "# Practice Lab 6 verify.log — $(date -u '+%Y-%m-%d %H:%M UTC') — $(uname -s) — node $(node -v)"
echo "## Level 1"
run "cd js-from-zero/modules && npm run challenge"
run "cd js-from-zero/async && node challenge.js"
run "cd js-from-zero/fetch && portfree && (node server.js & sleep 1; node challenge.js; kill %1)"
echo "## Level 2 (React #8-#10 answers, captured from each lesson's own app on the Vite dev server)"
run "python3 frameworks/capture-states.py '$APPS' > frameworks/react-states.json && cat frameworks/react-states.json"
echo "## Level 3 (React internals #1-#3)"
run "cd react-internals && python3 run-demo.py dom-changes.jsx 'click:20 percent' 'click:Hide thanks'"
run "cd react-internals && python3 run-demo.py console-order.jsx 'click:Add'"
run "cd react-internals && python3 run-demo.py four-updates.jsx 'click:Click once'"
echo "## Cross-track"
run "cd internet-basics && node private-ip.js"
echo "## Lab 5 stretch"
run "cd stretch && node order-report.js"
echo "## Mini build"
run "cd mini-build && portfree && (node server.js & sleep 1; node menu-board.js; kill %1)"
run "cd mini-build && node menu-board.js"
