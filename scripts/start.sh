#!/usr/bin/env bash
set -Eeuo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is required. Install Docker Engine and the Compose plugin first." >&2
  exit 1
fi
if ! docker compose version >/dev/null 2>&1; then
  echo "Docker Compose plugin is required." >&2
  exit 1
fi

if [[ ! -f .env ]]; then
  cp .env.example .env
  echo "Created .env from .env.example."
fi

docker compose up --build -d
echo
echo "PrivateWrite services started."
echo "Web UI:  http://127.0.0.1:5173"
echo "API:     http://127.0.0.1:8000/docs"
echo "Health:  http://127.0.0.1:8000/api/v1/health"
echo
echo "View logs with: docker compose logs -f"
