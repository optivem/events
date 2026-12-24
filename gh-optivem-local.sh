#!/usr/bin/env bash
# TEMPORARY: builds gh optivem from the gh-optivem clone next to this repo and
# runs that build with the given parameters, to try unreleased changes here.
# The installed `gh optivem` is not touched. Delete this script when testing is
# done: optivem/events#1
#
# Limit: an agent that runs `gh optivem ...` itself still gets the installed one.
#
# Usage: ./gh-optivem-local.sh <gh optivem parameters>
#   ./gh-optivem-local.sh kickoff
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
clone="$here/../gh-optivem"
if [[ ! -f "$clone/go.mod" ]]; then
  echo "ERROR: no gh-optivem clone next to this repo (looked in $clone). Clone it with: gh repo clone optivem/gh-optivem \"$clone\"" >&2
  exit 1
fi
command -v go >/dev/null 2>&1 || { echo "ERROR: go not found on PATH. Install Go: https://go.dev/dl/" >&2; exit 1; }

version="dev-$(git -C "$clone" rev-parse --short HEAD)"
changes="$(git -C "$clone" status --porcelain)"
[[ -z "$changes" ]] || version="$version-dirty"

# Built outside the clone: an extension installed from the clone would run a binary in it.
bin="${XDG_CACHE_HOME:-$HOME/.cache}/gh-optivem-local/gh-optivem$(go env GOEXE)"
echo "[local] building gh optivem $version" >&2
if ! (cd "$clone" && go build -ldflags "-X github.com/optivem/gh-optivem/internal/kernel/version.Version=$version" -o "$bin" .); then
  echo "ERROR: the build failed, see above (unfinished changes in $clone, or another local run still open?)." >&2
  exit 1
fi
exec "$bin" "$@"
