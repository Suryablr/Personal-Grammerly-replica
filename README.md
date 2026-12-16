# PrivateWrite

A local-first personal writing assistant. Phase 1 provides a web editor and a local grammar-checking API powered by a self-hosted LanguageTool service.

**Status:** Phase 1 foundation. AI rewriting, desktop packaging, browser extensions and a complete offline installer are planned, not yet implemented.

## Features in this milestone

- React + TypeScript writing interface.
- FastAPI backend with versioned API.
- Local LanguageTool integration (no hosted grammar API).
- Structured findings with character offsets, categories, rule IDs and replacements.
- Debounced checking; text is never changed automatically.
- Loopback-bound host API in Docker Compose.
- Initial backend tests.

## Run with Docker

Requires Docker Engine and the Docker Compose plugin.

    cp .env.example .env
    docker compose up --build

Open:
- Web UI: http://127.0.0.1:5173
- API docs: http://127.0.0.1:8000/docs
- Health: http://127.0.0.1:8000/api/v1/health

The API is published on loopback only. LanguageTool is reachable only on the internal Compose network.

## Run without Docker

Requirements: Python 3.11+, Node.js 20+, npm, and a local LanguageTool HTTP server.

Backend:

    cd backend
    python -m venv .venv
    . .venv/bin/activate
    pip install -r requirements-dev.txt
    export LANGUAGETOOL_URL=http://127.0.0.1:8010
    uvicorn app.main:app --reload --host 127.0.0.1 --port 8000

Frontend in another terminal:

    cd apps/web
    npm install
    npm run dev

Vite proxies API requests to http://127.0.0.1:8000.

## API

- GET /api/v1/health
- POST /api/v1/grammar/check

Example:

    curl http://127.0.0.1:8000/api/v1/grammar/check \
      -H 'Content-Type: application/json' \
      -d '{"text":"She go to office yesterday.","language":"en-GB"}'

## Configuration

Copy .env.example to .env before using Docker.

- API_HOST defaults to 127.0.0.1.
- LANGUAGETOOL_URL defaults to the Docker service.
- DEFAULT_LANGUAGE defaults to en-GB.
- MAX_TEXT_CHARS limits request size.

Supported language variants depend on the LanguageTool version and available dictionaries. English UK and US are selectable. Auto-detection support depends on the server. English (India) is not promised by this initial milestone.

## Tests

Backend:

    cd backend
    pip install -r requirements-dev.txt
    pytest

Frontend production build:

    cd apps/web
    npm install
    npm run build

## Privacy

- No cloud AI or external grammar API is configured.
- Text is processed by the local API and LanguageTool service.
- Application requests are not persisted.
- Do not expose the backend to a LAN or public network.
- The current stylesheet uses a remote Google Fonts import; strict network-isolated distribution requires replacing it with bundled/system fonts first.
- Docker images and package dependencies must be acquired before fully offline operation.

See docs/ for architecture, security, implementation plan and offline limitations.

## Roadmap

1. Phase 1: grammar engine + web editor (this milestone).
2. Phase 2: Ollama local AI rewriting, tone and explanations.
3. Phase 3: opt-in history, personal dictionary and preferences.
4. Phase 4: Tauri Linux desktop application.
5. Phase 5: Chrome and Firefox extensions.
6. Phase 6: offline provisioning bundle, security review and release packaging.

## License

Project code is intended to be MIT licensed. Third-party software and any future model weights retain their own licenses; see docs/LICENSES.md.
