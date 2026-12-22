#!/usr/bin/env bash
# A throwaway FSM to photograph, and the pictures of it. See ../AGENTS.md.
#   ./shots.sh start [version]   start it (the latest release unless you give one) and fill it with example servers
#   ./shots.sh take [name…]      take every picture, or only these, into out/
#   ./shots.sh link-preview      draw public/link-preview.png again; no FSM needed
#   ./shots.sh stop              delete its servers, its container and its data
set -euo pipefail
cd "$(dirname "$0")"
name=fsm-shots port=34395 image=brennanwoodbury/factorio-stack-manager
pw=mcr.microsoft.com/playwright:v1.49.0-noble
data=${FSM_SHOTS_DATA:-$HOME/.cache/fsm-shots}
run() {
  docker run --rm --network host -u "$(id -u):$(id -g)" -e HOME=/tmp --env-file "$data/env" -e FSM_DATA_DIR="$data/data" -e HIDE_NAME="$(id -un)" -v "$PWD":/w -w /w "$pw" "$@"
}
case "${1:-}" in
  start)
    [ -z "$(docker ps -aq -f "name=^$name$")" ] || { echo "$name is already there. Run stop first."; exit 1; }
    mkdir -p "$data/data" out
    (umask 077; echo "ADMIN_PASSWORD=$(openssl rand -hex 12)" > "$data/env")
    [ -d node_modules/playwright ] || run npm install --no-save --no-package-lock playwright@1.49.0
    docker run -d --name $name --env-file "$data/env" -e PORT=8080 -e DATA_DIR=/data -e TELEMETRY_ENABLED=false \
      -e GAME_PORT_RANGE=34400-34420 -e RCON_PORT_RANGE=27400-27420 -p 127.0.0.1:$port:8080 \
      -v "$data/data":/data -v /var/run/docker.sock:/var/run/docker.sock "$image:${2:-latest}" > /dev/null
    until curl -sf -o /dev/null http://127.0.0.1:$port/; do sleep 1; done
    run node seed.mjs ;;
  take) shift; mkdir -p out; run node pictures.mjs "$@" ;;
  link-preview)
    [ -d node_modules/playwright ] || docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/w -w /w "$pw" npm install --no-save --no-package-lock playwright@1.49.0
    docker run --rm --network none -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$(cd ../.. && pwd)":/site -w /site/screenshots/tools "$pw" node link-preview.mjs ;;
  stop) run node stop.mjs; docker rm -f $name > /dev/null
    docker run --rm -v "$data":/d "$pw" sh -c 'rm -rf /d/data /d/env'; echo "Stopped and deleted." ;;
  *) sed -n '2,6p' "$0"; exit 1 ;;
esac
