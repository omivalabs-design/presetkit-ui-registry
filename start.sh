#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-3000}"

echo "Checking for existing process on port ${PORT}..."
if command -v lsof >/dev/null 2>&1; then
  PIDS=$(lsof -ti:"${PORT}" || true)
  if [ -n "${PIDS}" ]; then
    echo "Killing existing process(es) on port ${PORT}: ${PIDS}"
    echo "${PIDS}" | xargs -r kill -9 || true
    sleep 0.5
  fi
elif command -v fuser >/dev/null 2>&1; then
  fuser -k "${PORT}/tcp" >/dev/null 2>&1 || true
  sleep 0.5
fi

echo "Starting PresetKit on http://localhost:${PORT}..."
exec node /home/antigravity/presetkit/server.js
