#!/usr/bin/env bash
# TEMPORARY: rebuilds `gh optivem` from the gh-optivem clone next to this repo,
# to try unreleased changes here. Delete it when testing is done: optivem/events#1
#
# Usage: ./rebuild-gh-optivem.sh
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
installer="$here/../gh-optivem/scripts/install.sh"
if [[ ! -f "$installer" ]]; then
  echo "ERROR: no gh-optivem clone next to this repo (looked for $installer). Clone it with: gh repo clone optivem/gh-optivem \"$here/../gh-optivem\"" >&2
  exit 1
fi
exec bash "$installer"
