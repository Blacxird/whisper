#!/usr/bin/env bash
# Downloads PocketBase (pinned) on first run, then serves it with this project's schema migrations.
set -euo pipefail
cd "$(dirname "$0")/.."
VER="${PB_VERSION:-0.26.6}"
BIN="bin/pocketbase"
if [ ! -x "$BIN" ]; then
  case "$(uname -s)-$(uname -m)" in
    Linux-x86_64) T=linux_amd64;; Linux-aarch64|Linux-arm64) T=linux_arm64;;
    Darwin-x86_64) T=darwin_amd64;; Darwin-arm64) T=darwin_arm64;;
    *) echo "Unsupported platform; download PocketBase manually into bin/"; exit 1;;
  esac
  echo "Downloading PocketBase v$VER ($T)…"
  curl -fsSL -o bin/pb.zip "https://github.com/pocketbase/pocketbase/releases/download/v$VER/pocketbase_${VER}_$T.zip"
  unzip -qo bin/pb.zip pocketbase -d bin && rm bin/pb.zip && chmod +x "$BIN"
fi
exec "$BIN" serve --http="${PB_HTTP:-127.0.0.1:8090}" --dir=pb_data --migrationsDir=pb_migrations
